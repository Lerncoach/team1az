-- =====================================================================
-- ZoPAmP – Datenbank einrichten
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

-- 1) Profile: ein Eintrag pro Konto (Schüler oder Lehrperson)
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text unique not null,
  display_name text not null default '',
  class_name   text not null default '',
  role         text not null default 'student' check (role in ('student','teacher')),
  created_at   timestamptz not null default now()
);

-- 2) Fortschritt: ein Eintrag pro abgeschlossener Aufgabe
create table if not exists public.progress (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  subject        text not null,
  activity_id    text not null,
  activity_title text,
  score          numeric not null default 0,
  max_score      numeric not null default 0,
  details        jsonb,
  completed_at   timestamptz not null default now()
);
create index if not exists progress_user_idx on public.progress(user_id, completed_at desc);
-- Rückmeldung der Lehrperson zu einem Ergebnis (z. B. zu einem Bericht)
alter table public.progress add column if not exists feedback text;
alter table public.progress add column if not exists feedback_at timestamptz;

-- 3) Hilfsfunktion: Ist die angemeldete Person eine Lehrperson?
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;

-- 4) Neues Konto -> automatisch ein Profil als Schüler anlegen.
--    (Lehrperson wird später von Hand freigeschaltet, siehe 2-lehrperson-freischalten.sql)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name, class_name, role)
  values (
    new.id,
    lower(coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1))),
    coalesce(new.raw_user_meta_data->>'display_name',''),
    lower(coalesce(new.raw_user_meta_data->>'class_name','')),
    'student'
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5) Sicherheitsregeln (Row Level Security)
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

drop policy if exists "profil lesen" on public.profiles;
create policy "profil lesen" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_teacher());

drop policy if exists "profil bearbeiten (lehrperson)" on public.profiles;
create policy "profil bearbeiten (lehrperson)" on public.profiles
  for update to authenticated using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "fortschritt lesen" on public.progress;
create policy "fortschritt lesen" on public.progress
  for select to authenticated using (user_id = auth.uid() or public.is_teacher());

drop policy if exists "fortschritt speichern" on public.progress;
create policy "fortschritt speichern" on public.progress
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "fortschritt loeschen (lehrperson)" on public.progress;
create policy "fortschritt loeschen (lehrperson)" on public.progress
  for delete to authenticated using (public.is_teacher());

grant select, update on public.profiles to authenticated;
drop policy if exists "rueckmeldung schreiben (lehrperson)" on public.progress;
create policy "rueckmeldung schreiben (lehrperson)" on public.progress
  for update to authenticated using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, delete on public.progress to authenticated;
-- Lehrpersonen dürfen Rückmeldungen schreiben und Punkte von Hand anpassen
revoke update on public.progress from authenticated;
grant update (feedback, feedback_at, score, details) on public.progress to authenticated;
revoke all on public.profiles, public.progress from anon;

-- Aufträge: Die Lehrperson gibt einer Klasse ein Kapitel auf (das Niveau wählen die Kinder selbst)
create table if not exists public.assignments (
  id          uuid primary key default gen_random_uuid(),
  class_name  text not null,
  kapitel     text not null,
  titel       text not null default '',
  hinweis     text not null default '',
  anzahl      int  not null default 1 check (anzahl between 1 and 50),
  faellig     date,
  created_at  timestamptz not null default now()
);
alter table public.assignments enable row level security;

drop policy if exists "auftraege lesen" on public.assignments;
create policy "auftraege lesen" on public.assignments
  for select to authenticated using (
    public.is_teacher()
    or class_name = (select class_name from public.profiles where id = auth.uid())
  );

drop policy if exists "auftraege verwalten (lehrperson)" on public.assignments;
create policy "auftraege verwalten (lehrperson)" on public.assignments
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.assignments to authenticated;
revoke all on public.assignments from anon;

-- 6) Funktionen nur für Lehrpersonen: Passwort zurücksetzen, Konto löschen
create extension if not exists pgcrypto with schema extensions;

create or replace function public.reset_student_password(student_id uuid, new_password text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_teacher() then raise exception 'Keine Berechtigung'; end if;
  if not exists (select 1 from public.profiles where id = student_id and role = 'student') then
    raise exception 'Nur Schülerkonten können zurückgesetzt werden';
  end if;
  if length(new_password) < 6 then raise exception 'Das Passwort braucht mindestens 6 Zeichen'; end if;
  update auth.users
     set encrypted_password = extensions.crypt(new_password, extensions.gen_salt('bf')),
         updated_at = now()
   where id = student_id;
end $$;

create or replace function public.delete_student(student_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'Keine Berechtigung'; end if;
  if not exists (select 1 from public.profiles where id = student_id and role = 'student') then
    raise exception 'Nur Schülerkonten können gelöscht werden';
  end if;
  delete from auth.users where id = student_id;  -- Profil und Fortschritt werden mitgelöscht
end $$;

revoke execute on function public.reset_student_password(uuid, text) from public, anon;
revoke execute on function public.delete_student(uuid) from public, anon;
grant execute on function public.reset_student_password(uuid, text) to authenticated;
grant execute on function public.delete_student(uuid) to authenticated;
grant execute on function public.is_teacher() to authenticated;

-- Reflexion: Die Lehrperson startet eine Runde für eine Klasse
create table if not exists public.reflexion_runden (
  id          uuid primary key default gen_random_uuid(),
  class_name  text not null,
  started_at  timestamptz not null default now(),
  ended_at    timestamptz
);
create index if not exists reflexion_runden_klasse_idx on public.reflexion_runden(class_name, started_at desc);
alter table public.reflexion_runden enable row level security;

drop policy if exists "reflexion runden lesen" on public.reflexion_runden;
create policy "reflexion runden lesen" on public.reflexion_runden
  for select to authenticated using (
    public.is_teacher()
    or class_name = (select class_name from public.profiles where id = auth.uid())
  );
drop policy if exists "reflexion runden verwalten (lehrperson)" on public.reflexion_runden;
create policy "reflexion runden verwalten (lehrperson)" on public.reflexion_runden
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.reflexion_runden to authenticated;
revoke all on public.reflexion_runden from anon;

-- Antworten der Kinder (eine pro Runde und Kind)
create table if not exists public.reflexionen (
  id              uuid primary key default gen_random_uuid(),
  runde_id        uuid not null references public.reflexion_runden(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  gearbeitet      text not null default '',
  gelernt         text not null default '',
  sterne          int  not null check (sterne between 1 and 6),
  nicht_gelungen  text not null default '',
  created_at      timestamptz not null default now(),
  unique (runde_id, user_id)
);
create index if not exists reflexionen_user_idx on public.reflexionen(user_id, created_at desc);
alter table public.reflexionen enable row level security;

drop policy if exists "reflexion lesen" on public.reflexionen;
create policy "reflexion lesen" on public.reflexionen
  for select to authenticated using (user_id = auth.uid() or public.is_teacher());

drop policy if exists "reflexion speichern" on public.reflexionen;
create policy "reflexion speichern" on public.reflexionen
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.reflexion_runden r
      join public.profiles p on p.id = auth.uid()
      where r.id = runde_id and r.class_name = p.class_name and r.ended_at is null
    )
  );

drop policy if exists "reflexion loeschen (lehrperson)" on public.reflexionen;
create policy "reflexion loeschen (lehrperson)" on public.reflexionen
  for delete to authenticated using (public.is_teacher());

grant select, insert, delete on public.reflexionen to authenticated;
revoke all on public.reflexionen from anon;

-- 3) Inhalte pro Klasse ein- und ausblenden
create table if not exists public.class_settings (
  class_name  text primary key,
  hidden      jsonb not null default '[]'::jsonb,
  updated_at  timestamptz not null default now()
);
alter table public.class_settings enable row level security;

drop policy if exists "klassen-einstellungen lesen" on public.class_settings;
create policy "klassen-einstellungen lesen" on public.class_settings
  for select to authenticated using (
    public.is_teacher()
    or class_name = (select class_name from public.profiles where id = auth.uid())
  );
drop policy if exists "klassen-einstellungen verwalten (lehrperson)" on public.class_settings;
create policy "klassen-einstellungen verwalten (lehrperson)" on public.class_settings
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.class_settings to authenticated;
revoke all on public.class_settings from anon;

-- Aufträge auch an einzelne Schülerinnen und Schüler (leer = ganze Klasse)
alter table public.assignments add column if not exists user_ids uuid[];
drop policy if exists "auftraege lesen" on public.assignments;
create policy "auftraege lesen" on public.assignments
  for select to authenticated using (
    public.is_teacher()
    or (
      class_name = (select class_name from public.profiles where id = auth.uid())
      and (user_ids is null or cardinality(user_ids) = 0 or auth.uid() = any(user_ids))
    )
  );

-- 5) Abmelden durch die Lehrperson (einzeln oder «Black Out» für die ganze Klasse)
alter table public.profiles add column if not exists logout_at timestamptz;
alter table public.profiles add column if not exists gesperrt_bis timestamptz;

-- 6) Aufgabeneditor: eigene Aufgaben der Lehrperson
create table if not exists public.eigene_aufgaben (
  id          text primary key,
  status      text not null default 'entwurf' check (status in ('entwurf', 'frei')),
  data        jsonb not null,
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.eigene_aufgaben enable row level security;

-- Schülerinnen und Schüler sehen nur freigegebene Aufgaben, Lehrpersonen alle
drop policy if exists "eigene aufgaben lesen" on public.eigene_aufgaben;
create policy "eigene aufgaben lesen" on public.eigene_aufgaben
  for select to authenticated using (status = 'frei' or public.is_teacher());

-- Nur Lehrpersonen dürfen Aufgaben erstellen, ändern und löschen
drop policy if exists "eigene aufgaben verwalten (lehrperson)" on public.eigene_aufgaben;
create policy "eigene aufgaben verwalten (lehrperson)" on public.eigene_aufgaben
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.eigene_aufgaben to authenticated;

-- 7) Reflexion: Vorsatz für die nächste Woche (Fächer und Kompetenzen)
alter table public.reflexionen add column if not exists naechste_woche jsonb not null default '[]'::jsonb;

-- 8) Zwei Teams (AZ und CZ) auf einer Plattform

-- 1) Team im Profil
alter table public.profiles add column if not exists team text not null default 'az';
alter table public.profiles drop constraint if exists profiles_team_check;
alter table public.profiles add constraint profiles_team_check check (team in ('az', 'cz'));

create or replace function public.my_team()
returns text language sql stable security definer set search_path = public as $$
  select team from public.profiles where id = auth.uid();
$$;
grant execute on function public.my_team() to authenticated;

-- Darf die angemeldete Lehrperson dieses Konto sehen? (gleiches Team)
create or replace function public.teacher_sees(uid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_teacher() and exists (select 1 from public.profiles where id = uid and team = public.my_team());
$$;
grant execute on function public.teacher_sees(uuid) to authenticated;

-- Neue Konten bekommen das Team der Lehrperson, die sie erstellt
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name, class_name, role, team)
  values (
    new.id,
    lower(coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1))),
    coalesce(new.raw_user_meta_data->>'display_name',''),
    lower(coalesce(new.raw_user_meta_data->>'class_name','')),
    'student',
    case when lower(new.raw_user_meta_data->>'team') in ('az', 'cz') then lower(new.raw_user_meta_data->>'team') else 'az' end
  );
  return new;
end $$;

-- 2) Profile
drop policy if exists "profil lesen" on public.profiles;
create policy "profil lesen" on public.profiles
  for select to authenticated using (id = auth.uid() or (public.is_teacher() and team = public.my_team()));
drop policy if exists "profil bearbeiten (lehrperson)" on public.profiles;
create policy "profil bearbeiten (lehrperson)" on public.profiles
  for update to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

-- 3) Ergebnisse
drop policy if exists "fortschritt lesen" on public.progress;
create policy "fortschritt lesen" on public.progress
  for select to authenticated using (user_id = auth.uid() or public.teacher_sees(user_id));
drop policy if exists "fortschritt loeschen (lehrperson)" on public.progress;
create policy "fortschritt loeschen (lehrperson)" on public.progress
  for delete to authenticated using (public.teacher_sees(user_id));
drop policy if exists "rueckmeldung schreiben (lehrperson)" on public.progress;
create policy "rueckmeldung schreiben (lehrperson)" on public.progress
  for update to authenticated using (public.teacher_sees(user_id)) with check (public.teacher_sees(user_id));

-- 4) Aufträge
alter table public.assignments add column if not exists team text not null default 'az';
alter table public.assignments alter column team set default public.my_team();
drop policy if exists "auftraege lesen" on public.assignments;
create policy "auftraege lesen" on public.assignments
  for select to authenticated using (
    team = public.my_team() and (
      public.is_teacher()
      or (
        class_name = (select class_name from public.profiles where id = auth.uid())
        and (user_ids is null or cardinality(user_ids) = 0 or auth.uid() = any(user_ids))
      )
    )
  );
drop policy if exists "auftraege verwalten (lehrperson)" on public.assignments;
create policy "auftraege verwalten (lehrperson)" on public.assignments
  for all to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

-- 5) Reflexion
alter table public.reflexion_runden add column if not exists team text not null default 'az';
alter table public.reflexion_runden alter column team set default public.my_team();
drop policy if exists "reflexion runden lesen" on public.reflexion_runden;
create policy "reflexion runden lesen" on public.reflexion_runden
  for select to authenticated using (
    team = public.my_team() and (
      public.is_teacher()
      or class_name = (select class_name from public.profiles where id = auth.uid())
    )
  );
drop policy if exists "reflexion runden verwalten (lehrperson)" on public.reflexion_runden;
create policy "reflexion runden verwalten (lehrperson)" on public.reflexion_runden
  for all to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

drop policy if exists "reflexion lesen" on public.reflexionen;
create policy "reflexion lesen" on public.reflexionen
  for select to authenticated using (user_id = auth.uid() or public.teacher_sees(user_id));
drop policy if exists "reflexion speichern" on public.reflexionen;
create policy "reflexion speichern" on public.reflexionen
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.reflexion_runden r
      join public.profiles p on p.id = auth.uid()
      where r.id = runde_id and r.class_name = p.class_name and r.team = p.team and r.ended_at is null
    )
  );
drop policy if exists "reflexion loeschen (lehrperson)" on public.reflexionen;
create policy "reflexion loeschen (lehrperson)" on public.reflexionen
  for delete to authenticated using (public.teacher_sees(user_id));

-- 6) Inhalte pro Klasse ein- und ausblenden (Klasse 7a gibt es in beiden Teams)
alter table public.class_settings add column if not exists team text not null default 'az';
alter table public.class_settings drop constraint if exists class_settings_pkey;
alter table public.class_settings add constraint class_settings_pkey primary key (team, class_name);
alter table public.class_settings alter column team set default public.my_team();
drop policy if exists "klassen-einstellungen lesen" on public.class_settings;
create policy "klassen-einstellungen lesen" on public.class_settings
  for select to authenticated using (
    team = public.my_team() and (
      public.is_teacher()
      or class_name = (select class_name from public.profiles where id = auth.uid())
    )
  );
drop policy if exists "klassen-einstellungen verwalten (lehrperson)" on public.class_settings;
create policy "klassen-einstellungen verwalten (lehrperson)" on public.class_settings
  for all to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

-- 7) Eigene Aufgaben aus dem Editor: nur für das eigene Team
alter table public.eigene_aufgaben add column if not exists team text not null default 'az';
alter table public.eigene_aufgaben alter column team set default public.my_team();
drop policy if exists "eigene aufgaben lesen" on public.eigene_aufgaben;
create policy "eigene aufgaben lesen" on public.eigene_aufgaben
  for select to authenticated using (team = public.my_team() and (status = 'frei' or public.is_teacher()));
drop policy if exists "eigene aufgaben verwalten (lehrperson)" on public.eigene_aufgaben;
create policy "eigene aufgaben verwalten (lehrperson)" on public.eigene_aufgaben
  for all to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

-- 8) Passwort zurücksetzen und Konto löschen: nur im eigenen Team
create or replace function public.reset_student_password(student_id uuid, new_password text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_teacher() then raise exception 'Keine Berechtigung'; end if;
  if not exists (select 1 from public.profiles where id = student_id and role = 'student' and team = public.my_team()) then
    raise exception 'Nur Schülerkonten des eigenen Teams können zurückgesetzt werden';
  end if;
  if length(new_password) < 6 then raise exception 'Das Passwort braucht mindestens 6 Zeichen'; end if;
  update auth.users
     set encrypted_password = extensions.crypt(new_password, extensions.gen_salt('bf')),
         updated_at = now()
   where id = student_id;
end $$;

create or replace function public.delete_student(student_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'Keine Berechtigung'; end if;
  if not exists (select 1 from public.profiles where id = student_id and role = 'student' and team = public.my_team()) then
    raise exception 'Nur Schülerkonten des eigenen Teams können gelöscht werden';
  end if;
  delete from auth.users where id = student_id;
end $$;

-- 9) Das Team darf nur über die Datenbank geändert werden, nicht über die App
revoke update on public.profiles from authenticated;
grant update (display_name, class_name, logout_at, gesperrt_bis) on public.profiles to authenticated;

-- Kontrolle: Lehrpersonen und ihr Team
select u.email, p.role, p.team from public.profiles p join auth.users u on u.id = p.id where p.role = 'teacher';
