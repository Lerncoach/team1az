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

-- =====================================================================
-- 9) Combat-Mode (gleich wie supabase/8-update-combat.sql)
-- =====================================================================
-- 1) Tabellen
create table if not exists public.combat_sessions (
  id          uuid primary key default gen_random_uuid(),
  team        text not null default public.my_team(),
  class_name  text not null,
  kompetenz   text not null,
  started_at  timestamptz not null default now(),
  ends_at     timestamptz not null default now() + interval '15 minutes',
  created_by  uuid default auth.uid()
);
create index if not exists combat_sessions_klasse on public.combat_sessions (team, class_name, started_at desc);

create table if not exists public.combat_duels (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.combat_sessions(id) on delete cascade,
  team        text not null,
  class_name  text not null,
  level       text not null check (level in ('easy', 'medium', 'hard')),
  nr          int  not null check (nr between 1 and 10),
  created_by  uuid not null,
  players     uuid[] not null,
  accepted    uuid[] not null default '{}',
  status      text not null default 'offen' check (status in ('offen', 'laeuft', 'fertig', 'abgelehnt', 'zurueck')),
  declined_by uuid,
  created_at  timestamptz not null default now(),
  decided_at  timestamptz,
  started_at  timestamptz,
  ended_at    timestamptz,
  result      jsonb,
  winner      uuid
);
create index if not exists combat_duels_session on public.combat_duels (session_id);

create table if not exists public.combat_events (
  id          bigserial primary key,
  duel_id     uuid not null references public.combat_duels(id) on delete cascade,
  user_id     uuid not null,
  frage       int  not null,
  art         text not null check (art in ('antwort', 'weiter', 'raus')),
  richtig     boolean,
  punkte      int  not null default 0,
  ms          int,
  antwort     text,
  created_at  timestamptz not null default now(),
  unique (duel_id, user_id, frage, art)
);

create table if not exists public.combat_presence (
  session_id  uuid not null references public.combat_sessions(id) on delete cascade,
  user_id     uuid not null,
  seen_at     timestamptz not null default now(),
  primary key (session_id, user_id)
);

-- 2) Sicherheitsregeln: Kinder sehen nur den Combat ihrer Klasse, Lehrpersonen den ihres Teams.
--    Kinder schreiben nie direkt in die Tabellen, sondern nur über die Funktionen unten.
alter table public.combat_sessions enable row level security;
alter table public.combat_duels    enable row level security;
alter table public.combat_events   enable row level security;
alter table public.combat_presence enable row level security;

drop policy if exists "combat lesen" on public.combat_sessions;
create policy "combat lesen" on public.combat_sessions
  for select to authenticated using (
    team = public.my_team() and (public.is_teacher() or class_name = (select class_name from public.profiles where id = auth.uid()))
  );
drop policy if exists "combat verwalten (lehrperson)" on public.combat_sessions;
create policy "combat verwalten (lehrperson)" on public.combat_sessions
  for all to authenticated using (public.is_teacher() and team = public.my_team())
  with check (public.is_teacher() and team = public.my_team());

drop policy if exists "duelle lesen" on public.combat_duels;
create policy "duelle lesen" on public.combat_duels
  for select to authenticated using (
    team = public.my_team() and (public.is_teacher() or class_name = (select class_name from public.profiles where id = auth.uid()))
  );
drop policy if exists "duelle loeschen (lehrperson)" on public.combat_duels;
create policy "duelle loeschen (lehrperson)" on public.combat_duels
  for delete to authenticated using (public.is_teacher() and team = public.my_team());

drop policy if exists "duell-zuege lesen" on public.combat_events;
create policy "duell-zuege lesen" on public.combat_events
  for select to authenticated using (
    exists (select 1 from public.combat_duels d where d.id = duel_id and d.team = public.my_team()
            and (public.is_teacher() or auth.uid() = any(d.players)))
  );

drop policy if exists "anwesenheit lesen" on public.combat_presence;
create policy "anwesenheit lesen" on public.combat_presence
  for select to authenticated using (
    exists (select 1 from public.combat_sessions s where s.id = session_id and s.team = public.my_team()
            and (public.is_teacher() or s.class_name = (select class_name from public.profiles where id = auth.uid())))
  );

revoke insert, update, delete on public.combat_duels, public.combat_events, public.combat_presence from anon, authenticated;
grant select on public.combat_sessions, public.combat_duels, public.combat_events, public.combat_presence to authenticated;
grant insert, update, delete on public.combat_sessions to authenticated;
grant delete on public.combat_duels to authenticated;

-- 3) Hilfsfunktionen
-- Prüft, ob die angemeldete Person zur Session gehört, und gibt die Session zurück
create or replace function public.combat_session_pruefen(sid uuid)
returns public.combat_sessions language plpgsql stable security definer set search_path = public as $$
declare s public.combat_sessions; p public.profiles;
begin
  select * into p from public.profiles where id = auth.uid();
  select * into s from public.combat_sessions where id = sid;
  if p.id is null or s.id is null or s.team <> p.team or (p.role <> 'teacher' and s.class_name <> p.class_name) then
    raise exception 'Kein Zugriff auf diesen Combat.';
  end if;
  return s;
end $$;

-- Duell abschliessen: Punkte zusammenzählen, Sieger bestimmen (bei Gleichstand: kein Sieger)
create or replace function public.combat_abschluss(did uuid)
returns void language plpgsql security definer set search_path = public as $$
declare d public.combat_duels; pkt jsonb; ric jsonb; raus uuid[]; top int; anz int; sieger uuid;
begin
  select * into d from public.combat_duels where id = did for update;
  if d.id is null or d.status <> 'laeuft' then return; end if;
  select coalesce(jsonb_object_agg(u, p), '{}'), coalesce(jsonb_object_agg(u, r), '{}') into pkt, ric from (
    select u, coalesce(sum(e.punkte), 0)::int p, count(*) filter (where e.richtig)::int r
    from unnest(d.players) u left join public.combat_events e on e.duel_id = did and e.user_id = u and e.art = 'antwort'
    group by u) t;
  -- wer das Duell verlassen hat, kann nicht gewinnen
  raus := array(select distinct user_id from public.combat_events where duel_id = did and art = 'raus');
  select max((value)::int) into top from jsonb_each_text(pkt) where not ((key)::uuid = any(raus));
  select count(*) into anz from jsonb_each_text(pkt) where (value)::int = top and not ((key)::uuid = any(raus));
  if anz = 1 and (top > 0 or cardinality(raus) > 0) then
    select (key)::uuid into sieger from jsonb_each_text(pkt) where (value)::int = top and not ((key)::uuid = any(raus));
  end if;
  update public.combat_duels set status = 'fertig', ended_at = now(), winner = sieger,
    result = jsonb_build_object('punkte', pkt, 'richtig', ric, 'raus', to_jsonb(raus),
      'fragen', (select coalesce(max(frage) + 1, 0) from public.combat_events where duel_id = did and art = 'antwort'))
  where id = did;
end $$;
revoke execute on function public.combat_abschluss(uuid) from public, anon, authenticated;
revoke execute on function public.combat_session_pruefen(uuid) from public, anon;
grant execute on function public.combat_session_pruefen(uuid) to authenticated;

-- 4) Lagebild: Session, alle Duelle mit Zwischenstand, wer online ist. Kinder melden sich dabei als anwesend.
create or replace function public.combat_lage(sid uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.combat_sessions; d record;
begin
  s := public.combat_session_pruefen(sid);
  if not public.is_teacher() and now() < s.ends_at + interval '10 minutes' then
    insert into public.combat_presence (session_id, user_id, seen_at) values (sid, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  -- Einladungen verfallen nach 45 Sekunden
  update public.combat_duels set status = 'zurueck', decided_at = now()
   where session_id = sid and status = 'offen' and (created_at < now() - interval '45 seconds' or now() > s.ends_at);
  -- verlassene Duelle abschliessen (Combat seit 2 Minuten vorbei oder Duell älter als 20 Minuten)
  for d in select id from public.combat_duels where session_id = sid and status = 'laeuft'
            and (now() > s.ends_at + interval '2 minutes' or started_at < now() - interval '20 minutes') loop
    perform public.combat_abschluss(d.id);
  end loop;
  return jsonb_build_object(
    'now', now(),
    'session', to_jsonb(s),
    'duels', coalesce((select jsonb_agg(to_jsonb(x) || jsonb_build_object('stand', coalesce((
        select jsonb_object_agg(e.user_id, jsonb_build_object('p', e.p, 'n', e.n, 'r', e.r)) from (
          select user_id, sum(punkte)::int p, count(*)::int n, count(*) filter (where richtig)::int r
          from public.combat_events where duel_id = x.id and art = 'antwort' group by user_id) e), '{}'::jsonb)) order by x.created_at)
      from public.combat_duels x where x.session_id = sid), '[]'::jsonb),
    'presence', coalesce((select jsonb_object_agg(user_id, seen_at) from public.combat_presence where session_id = sid), '{}'::jsonb)
  );
end $$;

-- 5) Mitschülerinnen und Mitschüler der eigenen Klasse (nur Name)
create or replace function public.combat_klasse()
returns table (id uuid, username text, display_name text) language sql stable security definer set search_path = public as $$
  select p.id, p.username, p.display_name from public.profiles p, public.profiles ich
  where ich.id = auth.uid() and p.role = 'student' and p.team = ich.team and p.class_name = ich.class_name and ich.class_name <> ''
  order by p.display_name, p.username;
$$;

-- 6) Herausfordern
create or replace function public.combat_einladen(sid uuid, gegner uuid[], lvl text)
returns public.combat_duels language plpgsql security definer set search_path = public as $$
declare s public.combat_sessions; ich public.profiles; d public.combat_duels; n int;
begin
  s := public.combat_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler können herausfordern.'; end if;
  if now() >= s.ends_at then raise exception 'Der Combat ist vorbei.'; end if;
  if lvl not in ('easy', 'medium', 'hard') then raise exception 'Unbekannte Stufe.'; end if;
  gegner := array(select distinct g from unnest(gegner) g where g <> ich.id);
  n := cardinality(gegner);
  if n < 1 or n > 2 then raise exception 'Fordere 1 oder 2 Personen heraus.'; end if;
  if (select count(*) from public.profiles p where p.id = any(gegner) and p.role = 'student' and p.team = ich.team and p.class_name = ich.class_name) <> n then
    raise exception 'Nur Personen aus deiner Klasse.';
  end if;
  perform pg_advisory_xact_lock(hashtext(sid::text));
  if exists (select 1 from public.combat_duels where session_id = sid and created_by = ich.id and status = 'abgelehnt' and decided_at > now() - interval '5 seconds') then
    raise exception 'Kurz warten: Nach einer Absage kannst du erst nach 5 Sekunden wieder herausfordern.';
  end if;
  if exists (select 1 from public.combat_duels where session_id = sid and status = 'laeuft' and players && (gegner || ich.id)) then
    raise exception 'Diese Person ist gerade in einem Duell.';
  end if;
  update public.combat_duels set status = 'zurueck', decided_at = now() where session_id = sid and created_by = ich.id and status = 'offen';
  insert into public.combat_duels (session_id, team, class_name, level, nr, created_by, players, accepted)
  values (sid, s.team, s.class_name, lvl, 1 + floor(random() * 10)::int, ich.id, array[ich.id] || gegner, array[ich.id])
  returning * into d;
  return d;
end $$;

-- 7) Annehmen oder ablehnen. Wer annimmt, zieht die eigene offene Herausforderung automatisch zurück.
create or replace function public.combat_antwort(did uuid, ja boolean)
returns public.combat_duels language plpgsql security definer set search_path = public as $$
declare d public.combat_duels; s public.combat_sessions; ich uuid := auth.uid();
begin
  select * into d from public.combat_duels where id = did;
  if d.id is null then raise exception 'Diese Herausforderung gibt es nicht mehr.'; end if;
  s := public.combat_session_pruefen(d.session_id);
  perform pg_advisory_xact_lock(hashtext(d.session_id::text));
  select * into d from public.combat_duels where id = did for update;
  if not (ich = any(d.players)) or ich = d.created_by then raise exception 'Diese Herausforderung gilt nicht dir.'; end if;
  if d.status <> 'offen' then raise exception 'Diese Herausforderung ist nicht mehr offen.'; end if;
  if not ja then
    update public.combat_duels set status = 'abgelehnt', declined_by = ich, decided_at = now() where id = did returning * into d;
    return d;
  end if;
  if now() >= s.ends_at then raise exception 'Der Combat ist vorbei.'; end if;
  if exists (select 1 from public.combat_duels where session_id = d.session_id and status = 'laeuft' and ich = any(players)) then
    raise exception 'Du bist schon in einem Duell.';
  end if;
  update public.combat_duels set status = 'zurueck', decided_at = now() where session_id = d.session_id and created_by = ich and status = 'offen';
  update public.combat_duels set accepted = case when ich = any(accepted) then accepted else accepted || ich end where id = did returning * into d;
  if (select bool_and(p = any(d.accepted)) from unnest(d.players) p) then
    update public.combat_duels set status = 'laeuft', started_at = now(), decided_at = now() where id = did returning * into d;
    -- andere offene Herausforderungen dieser Personen verfallen
    update public.combat_duels set status = 'zurueck', decided_at = now()
     where session_id = d.session_id and status = 'offen' and id <> did and players && d.players;
  end if;
  return d;
end $$;

create or replace function public.combat_zurueckziehen(did uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.combat_duels set status = 'zurueck', decided_at = now() where id = did and created_by = auth.uid() and status = 'offen';
end $$;

-- 8) Während des Duells
create or replace function public.combat_duell(did uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d public.combat_duels; s public.combat_sessions;
begin
  select * into d from public.combat_duels where id = did;
  if d.id is null then raise exception 'Dieses Duell gibt es nicht.'; end if;
  s := public.combat_session_pruefen(d.session_id);
  if not public.is_teacher() and not (auth.uid() = any(d.players)) then raise exception 'Kein Zugriff auf dieses Duell.'; end if;
  if not public.is_teacher() then
    insert into public.combat_presence (session_id, user_id, seen_at) values (d.session_id, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  return jsonb_build_object('now', now(), 'session', to_jsonb(s), 'duel', to_jsonb(d),
    'events', coalesce((select jsonb_agg(to_jsonb(e) order by e.id) from public.combat_events e where e.duel_id = did), '[]'::jsonb));
end $$;

create or replace function public.combat_zug(did uuid, f int, a text, ok boolean, pkt int, dauer int, eingabe text)
returns void language plpgsql security definer set search_path = public as $$
declare d public.combat_duels;
begin
  select * into d from public.combat_duels where id = did;
  if d.id is null or not (auth.uid() = any(d.players)) then raise exception 'Kein Zugriff auf dieses Duell.'; end if;
  if d.status <> 'laeuft' then return; end if;
  if a not in ('antwort', 'weiter', 'raus') or f < 0 or f > 12 then raise exception 'Ungültiger Zug.'; end if;
  insert into public.combat_events (duel_id, user_id, frage, art, richtig, punkte, ms, antwort)
  values (did, auth.uid(), f, a, coalesce(ok, false), case when coalesce(ok, false) then least(greatest(coalesce(pkt, 0), 0), 150) else 0 end, dauer, left(eingabe, 200))
  on conflict (duel_id, user_id, frage, art) do nothing;
end $$;

create or replace function public.combat_fertig(did uuid)
returns public.combat_duels language plpgsql security definer set search_path = public as $$
declare d public.combat_duels; s public.combat_sessions;
begin
  select * into d from public.combat_duels where id = did;
  if d.id is null then raise exception 'Dieses Duell gibt es nicht.'; end if;
  s := public.combat_session_pruefen(d.session_id);
  if not public.is_teacher() and not (auth.uid() = any(d.players)) then raise exception 'Kein Zugriff auf dieses Duell.'; end if;
  perform public.combat_abschluss(did);
  select * into d from public.combat_duels where id = did;
  return d;
end $$;

revoke execute on function public.combat_lage(uuid), public.combat_klasse(), public.combat_einladen(uuid, uuid[], text),
  public.combat_antwort(uuid, boolean), public.combat_zurueckziehen(uuid), public.combat_duell(uuid),
  public.combat_zug(uuid, int, text, boolean, int, int, text), public.combat_fertig(uuid) from public, anon;
grant execute on function public.combat_lage(uuid), public.combat_klasse(), public.combat_einladen(uuid, uuid[], text),
  public.combat_antwort(uuid, boolean), public.combat_zurueckziehen(uuid), public.combat_duell(uuid),
  public.combat_zug(uuid, int, text, boolean, int, int, text), public.combat_fertig(uuid) to authenticated;

-- Kontrolle
select 'Combat-Mode ist eingerichtet' as status, (select count(*) from public.combat_sessions) as sessions;
