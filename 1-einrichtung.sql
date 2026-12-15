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
alter table public.profiles add constraint profiles_team_check check (team in ('az', 'cz', 'dm', 'bf'));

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
    case when lower(new.raw_user_meta_data->>'team') in ('az', 'cz', 'dm', 'bf') then lower(new.raw_user_meta_data->>'team') else 'az' end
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

-- =====================================================================
-- 10) Taktikraum (gleich wie supabase/9-update-taktikraum.sql)
-- =====================================================================
-- 1) Tabellen
create table if not exists public.tr_sessions (
  id          uuid primary key default gen_random_uuid(),
  team        text not null default public.my_team(),
  class_name  text not null,
  started_at  timestamptz not null default now(),
  ends_at     timestamptz not null default now() + interval '15 minutes',
  created_by  uuid default auth.uid()
);
create index if not exists tr_sessions_klasse on public.tr_sessions (team, class_name, started_at desc);

-- Saison der Rangliste pro Klasse (Zurücksetzen = neue Saison; alte Partien bleiben gespeichert)
create table if not exists public.tr_saison (
  team        text not null default public.my_team(),
  class_name  text not null,
  saison      int  not null default 1,
  seit        timestamptz not null default now(),
  primary key (team, class_name)
);

create table if not exists public.tr_spiele (
  id            uuid primary key default gen_random_uuid(),
  session_id    uuid not null references public.tr_sessions(id) on delete cascade,
  team          text not null,
  class_name    text not null,
  saison        int  not null default 1,
  spiel         text not null check (spiel in ('vier', 'muehle', 'schach', 'schiffe', 'hangman')),
  created_by    uuid not null,
  players       uuid[] not null,
  accepted      uuid[] not null default '{}',
  status        text not null default 'offen' check (status in ('offen', 'laeuft', 'fertig', 'abgelehnt', 'zurueck')),
  declined_by   uuid,
  created_at    timestamptz not null default now(),
  decided_at    timestamptz,
  started_at    timestamptz,
  ended_at      timestamptz,
  zuege         jsonb not null default '[]',
  am_zug        int  not null default 0,
  letzte_aktion timestamptz,
  aktiv         jsonb not null default '{}',
  bereit        jsonb not null default '[false, false]',
  remis         uuid,
  winner        uuid,
  verlierer     uuid,
  ergebnis      text check (ergebnis in ('sieg', 'remis', 'aufgabe', 'inaktiv', 'abgebrochen', 'beendet', 'verloren')),
  info          jsonb
);
create index if not exists tr_spiele_session on public.tr_spiele (session_id);
create index if not exists tr_spiele_rangliste on public.tr_spiele (team, class_name, saison, status);
create index if not exists tr_spiele_sperre on public.tr_spiele (verlierer, ended_at);

-- Geheime Schiffsaufstellung: niemand kann sie direkt lesen, nur die Funktionen unten
create table if not exists public.tr_geheim (
  spiel_id  uuid not null references public.tr_spiele(id) on delete cascade,
  user_id   uuid not null,
  flotte    jsonb not null,
  primary key (spiel_id, user_id)
);

create table if not exists public.tr_presence (
  session_id  uuid not null references public.tr_sessions(id) on delete cascade,
  user_id     uuid not null,
  seen_at     timestamptz not null default now(),
  primary key (session_id, user_id)
);

-- 2) Sicherheitsregeln
alter table public.tr_sessions enable row level security;
alter table public.tr_saison   enable row level security;
alter table public.tr_spiele   enable row level security;
alter table public.tr_geheim   enable row level security;
alter table public.tr_presence enable row level security;

drop policy if exists "taktikraum lesen" on public.tr_sessions;
create policy "taktikraum lesen" on public.tr_sessions for select to authenticated using (
  team = public.my_team() and (public.is_teacher() or class_name = (select class_name from public.profiles where id = auth.uid())));
drop policy if exists "taktikraum verwalten (lehrperson)" on public.tr_sessions;
create policy "taktikraum verwalten (lehrperson)" on public.tr_sessions for all to authenticated
  using (public.is_teacher() and team = public.my_team()) with check (public.is_teacher() and team = public.my_team());

drop policy if exists "saison lesen" on public.tr_saison;
create policy "saison lesen" on public.tr_saison for select to authenticated using (
  team = public.my_team() and (public.is_teacher() or class_name = (select class_name from public.profiles where id = auth.uid())));

drop policy if exists "partien lesen" on public.tr_spiele;
create policy "partien lesen" on public.tr_spiele for select to authenticated using (
  team = public.my_team() and (public.is_teacher() or class_name = (select class_name from public.profiles where id = auth.uid())));
drop policy if exists "partien loeschen (lehrperson)" on public.tr_spiele;
create policy "partien loeschen (lehrperson)" on public.tr_spiele for delete to authenticated using (public.is_teacher() and team = public.my_team());

drop policy if exists "anwesenheit taktikraum lesen" on public.tr_presence;
create policy "anwesenheit taktikraum lesen" on public.tr_presence for select to authenticated using (
  exists (select 1 from public.tr_sessions s where s.id = session_id and s.team = public.my_team()
          and (public.is_teacher() or s.class_name = (select class_name from public.profiles where id = auth.uid()))));
-- tr_geheim: absichtlich keine Regel → niemand liest direkt

revoke all on public.tr_geheim from anon, authenticated;
revoke insert, update, delete on public.tr_spiele, public.tr_presence, public.tr_saison from anon, authenticated;
grant select on public.tr_sessions, public.tr_saison, public.tr_spiele, public.tr_presence to authenticated;
grant insert, update, delete on public.tr_sessions to authenticated;
grant delete on public.tr_spiele to authenticated;

-- 3) Hilfsfunktionen
create or replace function public.tr_session_pruefen(sid uuid)
returns public.tr_sessions language plpgsql stable security definer set search_path = public as $$
declare s public.tr_sessions; p public.profiles;
begin
  select * into p from public.profiles where id = auth.uid();
  select * into s from public.tr_sessions where id = sid;
  if p.id is null or s.id is null or s.team <> p.team or (p.role <> 'teacher' and s.class_name <> p.class_name) then
    raise exception 'Kein Zugriff auf diesen Taktikraum.';
  end if;
  return s;
end $$;

create or replace function public.tr_saison_von(t text, kl text)
returns int language sql stable security definer set search_path = public as $$
  select coalesce((select saison from public.tr_saison where team = t and class_name = kl), 1);
$$;

-- Sperre nach Aufgeben oder Hinausfliegen: 3 Minuten
create or replace function public.tr_sperre_bis(uid uuid)
returns timestamptz language sql stable security definer set search_path = public as $$
  select max(ended_at) + interval '3 minutes' from public.tr_spiele
  where verlierer = uid and ergebnis in ('aufgabe', 'inaktiv') and ended_at > now() - interval '3 minutes';
$$;

-- Partie laden (mit Sperre gegen gleichzeitige Änderungen) und prüfen, ob ich mitspiele
create or replace function public.tr_partie(pid uuid)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele;
begin
  select * into g from public.tr_spiele where id = pid for update;
  if g.id is null then raise exception 'Diese Partie gibt es nicht.'; end if;
  perform public.tr_session_pruefen(g.session_id);
  if not (auth.uid() = any(g.players)) then raise exception 'Du spielst in dieser Partie nicht mit.'; end if;
  return g;
end $$;

revoke execute on function public.tr_saison_von(text, text), public.tr_sperre_bis(uuid), public.tr_partie(uuid) from public, anon;
grant execute on function public.tr_session_pruefen(uuid), public.tr_saison_von(text, text), public.tr_sperre_bis(uuid), public.tr_partie(uuid) to authenticated;

-- 4) Lagebild für die Arena (Kinder melden sich dabei als anwesend)
create or replace function public.tr_lage(sid uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions;
begin
  s := public.tr_session_pruefen(sid);
  if not public.is_teacher() and now() < s.ends_at + interval '10 minutes' then
    insert into public.tr_presence (session_id, user_id, seen_at) values (sid, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now()
   where session_id = sid and status = 'offen' and (created_at < now() - interval '45 seconds' or now() > s.ends_at);
  -- Nachspielzeit: 3 Minuten nach Ende werden laufende Partien ohne Wertung abgebrochen
  update public.tr_spiele set status = 'fertig', ergebnis = 'abgebrochen', ended_at = now()
   where session_id = sid and status = 'laeuft' and now() > s.ends_at + interval '3 minutes';
  return jsonb_build_object(
    'now', now(), 'session', to_jsonb(s), 'sperre', public.tr_sperre_bis(auth.uid()),
    'spiele', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'spiel', g.spiel, 'created_by', g.created_by, 'players', g.players, 'accepted', g.accepted,
        'status', g.status, 'declined_by', g.declined_by, 'created_at', g.created_at, 'decided_at', g.decided_at, 'started_at', g.started_at, 'ended_at', g.ended_at,
        'n', jsonb_array_length(g.zuege), 'winner', g.winner, 'verlierer', g.verlierer, 'ergebnis', g.ergebnis, 'info', g.info) order by g.created_at)
      from public.tr_spiele g where g.session_id = sid), '[]'::jsonb),
    'presence', coalesce((select jsonb_object_agg(user_id, seen_at) from public.tr_presence where session_id = sid), '{}'::jsonb)
  );
end $$;

-- Dauer-Rangliste: alle gewerteten Partien der aktuellen Saison (Elo rechnet die App)
create or replace function public.tr_rangliste(kl text default null, nr int default null)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare p public.profiles; k text; sa int;
begin
  select * into p from public.profiles where id = auth.uid();
  if p.id is null then raise exception 'Nicht angemeldet.'; end if;
  k := case when p.role = 'teacher' then coalesce(kl, '') else p.class_name end;
  sa := coalesce(nr, public.tr_saison_von(p.team, k));
  return jsonb_build_object('saison', sa, 'aktuell', public.tr_saison_von(p.team, k),
    'partien', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'spiel', g.spiel, 'players', g.players, 'winner', g.winner, 'ergebnis', g.ergebnis, 'ended_at', g.ended_at, 'info', g.info) order by g.ended_at)
      from public.tr_spiele g where g.team = p.team and g.class_name = k and g.saison = sa and g.status = 'fertig' and g.ergebnis <> 'abgebrochen'), '[]'::jsonb));
end $$;

create or replace function public.tr_saison_neu(kl text)
returns int language plpgsql security definer set search_path = public as $$
declare t text := public.my_team(); n int;
begin
  if not public.is_teacher() then raise exception 'Nur Lehrpersonen.'; end if;
  insert into public.tr_saison (team, class_name, saison, seit) values (t, kl, 2, now())
  on conflict (team, class_name) do update set saison = public.tr_saison.saison + 1, seit = now()
  returning saison into n;
  return n;
end $$;

-- 5) Herausfordern, annehmen, ablehnen
create or replace function public.tr_einladen(sid uuid, gegner uuid, sp text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions; ich public.profiles; g public.tr_spiele;
begin
  s := public.tr_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler können herausfordern.'; end if;
  if now() >= s.ends_at then raise exception 'Der Taktikraum ist geschlossen.'; end if;
  if sp not in ('vier', 'muehle', 'schach', 'schiffe') then raise exception 'Unbekanntes Spiel.'; end if;
  if gegner = ich.id or not exists (select 1 from public.profiles where id = gegner and role = 'student' and team = ich.team and class_name = ich.class_name) then
    raise exception 'Nur Personen aus deiner Klasse.';
  end if;
  perform pg_advisory_xact_lock(hashtext(sid::text));
  if public.tr_sperre_bis(ich.id) is not null then raise exception 'Du bist noch gesperrt, weil du ein Spiel verlassen hast.'; end if;
  if exists (select 1 from public.tr_spiele where session_id = sid and created_by = ich.id and status = 'abgelehnt' and decided_at > now() - interval '5 seconds') then
    raise exception 'Kurz warten: Nach einer Absage kannst du erst nach 5 Sekunden wieder herausfordern.';
  end if;
  if exists (select 1 from public.tr_spiele where session_id = sid and status = 'laeuft' and players && array[ich.id, gegner]) then
    raise exception 'Diese Person spielt gerade.';
  end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now() where session_id = sid and created_by = ich.id and status = 'offen';
  insert into public.tr_spiele (session_id, team, class_name, saison, spiel, created_by, players, accepted)
  values (sid, s.team, s.class_name, public.tr_saison_von(s.team, s.class_name), sp, ich.id, array[ich.id, gegner], array[ich.id])
  returning * into g;
  return g;
end $$;

create or replace function public.tr_antwort(pid uuid, ja boolean)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; s public.tr_sessions; ich uuid := auth.uid();
begin
  select * into g from public.tr_spiele where id = pid;
  if g.id is null then raise exception 'Diese Herausforderung gibt es nicht mehr.'; end if;
  s := public.tr_session_pruefen(g.session_id);
  perform pg_advisory_xact_lock(hashtext(g.session_id::text));
  select * into g from public.tr_spiele where id = pid for update;
  if not (ich = any(g.players)) or ich = g.created_by then raise exception 'Diese Herausforderung gilt nicht dir.'; end if;
  if g.status <> 'offen' then raise exception 'Diese Herausforderung ist nicht mehr offen.'; end if;
  if not ja then
    update public.tr_spiele set status = 'abgelehnt', declined_by = ich, decided_at = now() where id = pid returning * into g;
    return g;
  end if;
  if now() >= s.ends_at then raise exception 'Der Taktikraum ist geschlossen.'; end if;
  if public.tr_sperre_bis(ich) is not null then raise exception 'Du bist noch gesperrt, weil du ein Spiel verlassen hast.'; end if;
  if exists (select 1 from public.tr_spiele where session_id = g.session_id and status = 'laeuft' and ich = any(players)) then raise exception 'Du spielst schon.'; end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now() where session_id = g.session_id and created_by = ich and status = 'offen';
  -- Wer beginnt (bzw. Weiss hat), entscheidet der Zufall
  update public.tr_spiele set status = 'laeuft', accepted = players, started_at = now(), decided_at = now(), letzte_aktion = now(), am_zug = 0,
    players = case when random() < 0.5 then players else array[players[2], players[1]] end
  where id = pid returning * into g;
  update public.tr_spiele set status = 'zurueck', decided_at = now()
   where session_id = g.session_id and status = 'offen' and id <> pid and players && g.players;
  return g;
end $$;

create or replace function public.tr_zurueckziehen(pid uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.tr_spiele set status = 'zurueck', decided_at = now() where id = pid and created_by = auth.uid() and status = 'offen';
end $$;

-- 6) Während der Partie
create or replace function public.tr_spiel(pid uuid, aktiv_jetzt boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; s public.tr_sessions;
begin
  select * into g from public.tr_spiele where id = pid;
  if g.id is null then raise exception 'Diese Partie gibt es nicht.'; end if;
  s := public.tr_session_pruefen(g.session_id);
  if not public.is_teacher() and not (auth.uid() = any(g.players)) then raise exception 'Kein Zugriff auf diese Partie.'; end if;
  if aktiv_jetzt and g.status = 'laeuft' and auth.uid() = any(g.players) then
    update public.tr_spiele set aktiv = aktiv || jsonb_build_object(auth.uid()::text, now()) where id = pid returning * into g;
  end if;
  if not public.is_teacher() then
    insert into public.tr_presence (session_id, user_id, seen_at) values (g.session_id, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  return jsonb_build_object('now', now(), 'session', to_jsonb(s), 'spiel', to_jsonb(g),
    'flotte', (select flotte from public.tr_geheim where spiel_id = pid and user_id = auth.uid()));
end $$;

-- Ein Zug in 4 gewinnt, Mühle oder Schach. ende: 'sieg' (der Zug gewinnt) oder 'remis'
create or replace function public.tr_zug(pid uuid, nr int, zug jsonb, ende text default null)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid();
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' then raise exception 'Die Partie ist schon vorbei.'; end if;
  if g.spiel not in ('vier', 'muehle', 'schach') then raise exception 'Falsches Spiel.'; end if;
  if g.players[g.am_zug + 1] <> ich then raise exception 'Du bist nicht am Zug.'; end if;
  if jsonb_array_length(g.zuege) <> nr then raise exception 'Der Zug kam doppelt an.'; end if;
  update public.tr_spiele set zuege = zuege || jsonb_build_array(zug), am_zug = 1 - am_zug, letzte_aktion = now(), remis = null,
    aktiv = aktiv || jsonb_build_object(ich::text, now()),
    status = case when ende in ('sieg', 'remis') then 'fertig' else status end,
    ergebnis = case when ende in ('sieg', 'remis') then ende else null end,
    winner = case when ende = 'sieg' then ich else null end,
    verlierer = case when ende = 'sieg' then (select p from unnest(g.players) p where p <> ich limit 1) else null end,
    ended_at = case when ende in ('sieg', 'remis') then now() else null end
  where id = pid returning * into g;
  return g;
end $$;

-- Schiffe versenken: Flotte aufstellen. Format: [[x, y, länge, waagrecht], ...] in der Reihenfolge 5, 4, 3, 3, 2
create or replace function public.tr_flotte(pid uuid, flotte jsonb)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid(); idx int; schiff jsonb; alle text[] := '{}'; zx int; zy int; x int; y int; len int; h boolean; k int; laengen int[] := array[5, 4, 3, 3, 2]; i int := 0;
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' or g.spiel <> 'schiffe' then raise exception 'Hier kann man keine Schiffe aufstellen.'; end if;
  idx := case when g.players[1] = ich then 0 else 1 end;
  if (g.bereit ->> idx)::boolean then raise exception 'Deine Flotte steht schon.'; end if;
  if jsonb_typeof(flotte) <> 'array' or jsonb_array_length(flotte) <> 5 then raise exception 'Die Flotte braucht 5 Schiffe.'; end if;
  for schiff in select value from jsonb_array_elements(flotte) loop
    i := i + 1;
    x := (schiff ->> 0)::int; y := (schiff ->> 1)::int; len := (schiff ->> 2)::int; h := (schiff ->> 3)::boolean;
    if len <> laengen[i] then raise exception 'Falsche Schiffslänge.'; end if;
    for k in 0 .. len - 1 loop
      zx := case when h then x + k else x end; zy := case when h then y else y + k end;
      if zx not between 0 and 9 or zy not between 0 and 9 then raise exception 'Ein Schiff liegt ausserhalb des Meers.'; end if;
      if (zx || ',' || zy) = any(alle) then raise exception 'Schiffe dürfen sich nicht überlappen.'; end if;
      alle := alle || (zx || ',' || zy);
    end loop;
  end loop;
  insert into public.tr_geheim (spiel_id, user_id, flotte) values (pid, ich, flotte)
  on conflict (spiel_id, user_id) do update set flotte = excluded.flotte;
  update public.tr_spiele set bereit = jsonb_set(bereit, array[idx::text], 'true'::jsonb), letzte_aktion = now(),
    aktiv = aktiv || jsonb_build_object(ich::text, now())
  where id = pid returning * into g;
  return g;
end $$;

-- Schiffe versenken: Schuss. Der Server wertet aus (Treffer, versenkt, Sieg).
create or replace function public.tr_schuss(pid uuid, sx int, sy int)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid(); idx int; geg uuid; fl jsonb; schiff jsonb; treffer boolean := false; zellen text[]; versenkt jsonb := null;
  meine text[]; ziel text := sx || ',' || sy; anzVersenkt int;
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' or g.spiel <> 'schiffe' then raise exception 'Die Partie läuft nicht.'; end if;
  if not ((g.bereit ->> 0)::boolean and (g.bereit ->> 1)::boolean) then raise exception 'Es stehen noch nicht alle Schiffe.'; end if;
  if g.players[g.am_zug + 1] <> ich then raise exception 'Du bist nicht am Zug.'; end if;
  if sx not between 0 and 9 or sy not between 0 and 9 then raise exception 'Ausserhalb des Meers.'; end if;
  idx := g.am_zug; geg := g.players[2 - idx];
  if exists (select 1 from jsonb_array_elements(g.zuege) e where (e.value ->> 'p')::int = idx and (e.value ->> 'x')::int = sx and (e.value ->> 'y')::int = sy) then
    raise exception 'Dorthin hast du schon geschossen.';
  end if;
  select flotte into fl from public.tr_geheim where spiel_id = pid and user_id = geg;
  select coalesce(array_agg((e.value ->> 'x') || ',' || (e.value ->> 'y')), '{}') into meine
    from jsonb_array_elements(g.zuege) e where (e.value ->> 'p')::int = idx and (e.value ->> 't')::boolean;
  meine := meine || ziel;
  for schiff in select value from jsonb_array_elements(fl) loop
    zellen := array(select case when (schiff ->> 3)::boolean then ((schiff ->> 0)::int + gs.i) || ',' || (schiff ->> 1) else (schiff ->> 0) || ',' || ((schiff ->> 1)::int + gs.i) end
                    from generate_series(0, (schiff ->> 2)::int - 1) as gs(i));
    if ziel = any(zellen) then
      treffer := true;
      if zellen <@ meine then
        versenkt := (select jsonb_agg(jsonb_build_array(split_part(c, ',', 1)::int, split_part(c, ',', 2)::int)) from unnest(zellen) c);
      end if;
    end if;
  end loop;
  update public.tr_spiele set
    zuege = zuege || jsonb_build_array(jsonb_strip_nulls(jsonb_build_object('p', idx, 'x', sx, 'y', sy, 't', treffer, 'v', versenkt))),
    am_zug = case when treffer then am_zug else 1 - am_zug end, letzte_aktion = now(), aktiv = aktiv || jsonb_build_object(ich::text, now())
  where id = pid returning * into g;
  select count(*) into anzVersenkt from jsonb_array_elements(g.zuege) e where (e.value ->> 'p')::int = idx and e.value ? 'v';
  if anzVersenkt >= 5 then
    update public.tr_spiele set status = 'fertig', ergebnis = 'sieg', winner = ich, verlierer = geg, ended_at = now() where id = pid returning * into g;
  end if;
  return g;
end $$;

-- Aufgeben (auch bei eigener Inaktivität). Gibt 3 Minuten Sperre.
create or replace function public.tr_aufgeben(pid uuid, grund text default 'aufgabe')
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid();
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' then return g; end if;
  update public.tr_spiele set status = 'fertig', ergebnis = case when grund = 'inaktiv' then 'inaktiv' else 'aufgabe' end,
    winner = (select p from unnest(g.players) p where p <> ich limit 1), verlierer = ich, ended_at = now()
  where id = pid returning * into g;
  return g;
end $$;

-- Der Gegner ist seit 45 Sekunden (30 + 15 Sekunden Warnung) untätig → er fliegt raus
create or replace function public.tr_inaktiv(pid uuid)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid(); andere uuid; oidx int; zuletzt timestamptz; muss boolean;
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' then return g; end if;
  andere := (select p from unnest(g.players) p where p <> ich limit 1);
  oidx := case when g.players[1] = andere then 0 else 1 end;
  -- muss der andere gerade etwas tun?
  muss := case when g.spiel = 'schiffe' and not (g.bereit ->> oidx)::boolean then true
               when g.spiel = 'schiffe' and not (g.bereit ->> (1 - oidx))::boolean then false
               else g.am_zug = oidx end;
  zuletzt := greatest(g.letzte_aktion, g.started_at, (g.aktiv ->> andere::text)::timestamptz);
  if not muss or now() - zuletzt < interval '45 seconds' then raise exception 'Der Gegner ist noch nicht lange genug untätig.'; end if;
  update public.tr_spiele set status = 'fertig', ergebnis = 'inaktiv', winner = ich, verlierer = andere, ended_at = now()
  where id = pid returning * into g;
  return g;
end $$;

-- Unentschieden anbieten / annehmen / ablehnen (Schach und Mühle)
create or replace function public.tr_remis(pid uuid, aktion text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid();
begin
  g := public.tr_partie(pid);
  if g.status <> 'laeuft' or g.spiel not in ('schach', 'muehle') then raise exception 'Hier gibt es kein Unentschieden.'; end if;
  if aktion = 'anbieten' then update public.tr_spiele set remis = ich where id = pid returning * into g;
  elsif aktion = 'annehmen' and g.remis is not null and g.remis <> ich then
    update public.tr_spiele set status = 'fertig', ergebnis = 'remis', ended_at = now(), remis = null where id = pid returning * into g;
  elsif aktion = 'ablehnen' then update public.tr_spiele set remis = null where id = pid returning * into g;
  end if;
  return g;
end $$;

-- Hangman: eine Runde speichern (woerter = erratene Wörter). grund: beendet, verloren, aufgabe, inaktiv
create or replace function public.tr_hangman(sid uuid, sprache text, unit text, woerter int, grund text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions; ich public.profiles; g public.tr_spiele;
begin
  s := public.tr_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler.'; end if;
  if sprache not in ('en', 'fr') or grund not in ('beendet', 'verloren', 'aufgabe', 'inaktiv') then raise exception 'Ungültige Angaben.'; end if;
  insert into public.tr_spiele (session_id, team, class_name, saison, spiel, created_by, players, accepted, status, started_at, decided_at, ended_at, ergebnis, verlierer, info)
  values (sid, s.team, s.class_name, public.tr_saison_von(s.team, s.class_name), 'hangman', ich.id, array[ich.id], array[ich.id], 'fertig', now(), now(), now(), grund,
    case when grund in ('aufgabe', 'inaktiv') then ich.id end,
    jsonb_build_object('sprache', sprache, 'unit', left(unit, 10), 'woerter', least(greatest(woerter, 0), 500)))
  returning * into g;
  return g;
end $$;

revoke execute on function public.tr_lage(uuid), public.tr_rangliste(text, int), public.tr_saison_neu(text), public.tr_einladen(uuid, uuid, text),
  public.tr_antwort(uuid, boolean), public.tr_zurueckziehen(uuid), public.tr_spiel(uuid, boolean), public.tr_zug(uuid, int, jsonb, text),
  public.tr_flotte(uuid, jsonb), public.tr_schuss(uuid, int, int), public.tr_aufgeben(uuid, text), public.tr_inaktiv(uuid), public.tr_remis(uuid, text),
  public.tr_hangman(uuid, text, text, int, text) from public, anon;
grant execute on function public.tr_lage(uuid), public.tr_rangliste(text, int), public.tr_saison_neu(text), public.tr_einladen(uuid, uuid, text),
  public.tr_antwort(uuid, boolean), public.tr_zurueckziehen(uuid), public.tr_spiel(uuid, boolean), public.tr_zug(uuid, int, jsonb, text),
  public.tr_flotte(uuid, jsonb), public.tr_schuss(uuid, int, int), public.tr_aufgeben(uuid, text), public.tr_inaktiv(uuid), public.tr_remis(uuid, text),
  public.tr_hangman(uuid, text, text, int, text) to authenticated;

-- Kontrolle
select 'Taktikraum ist eingerichtet' as status, (select count(*) from public.tr_sessions) as sessions;

-- =====================================================================
-- 11) Size It Up und Spielauswahl (gleich wie supabase/11-update-size-it-up.sql)
-- =====================================================================
-- 1) Spielauswahl der Lehrperson ('alle' oder ein einzelnes Spiel)
alter table public.tr_sessions add column if not exists spiel text not null default 'alle';
alter table public.tr_sessions drop constraint if exists tr_sessions_spiel_check;
alter table public.tr_sessions add constraint tr_sessions_spiel_check check (spiel in ('alle', 'vier', 'muehle', 'schach', 'schiffe', 'hangman', 'size'));

-- 2) Neues Spiel «size» zulassen
alter table public.tr_spiele drop constraint if exists tr_spiele_spiel_check;
alter table public.tr_spiele add constraint tr_spiele_spiel_check check (spiel in ('vier', 'muehle', 'schach', 'schiffe', 'hangman', 'size'));

-- 3) Size It Up zu zweit: Runden weiterschalten und auswerten.
--    Runde r läuft ab letzte_aktion 20 Sekunden (+1,5 s Puffer). Die Schätzungen liegen geheim in tr_geheim,
--    bis beide geschätzt haben oder die Zeit um ist. Danach 6 Sekunden Auflösung, dann die nächste Runde.
--    Gespeichert wird der Faktor: geschätzte Grösse ÷ echte Grösse (1 = genau richtig).
create or replace function public.tr_size_weiter(pid uuid)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; r int; frist timestamptz; zu timestamptz; t0 jsonb; t1 jsonb; f0 numeric; f1 numeric;
  m0 boolean; m1 boolean; e jsonb; p0 numeric; p1 numeric; s0 int := 0; s1 int := 0; sum0 numeric := 0; sum1 numeric := 0;
begin
  select * into g from public.tr_spiele where id = pid for update;
  if g.id is null or g.spiel <> 'size' or g.status <> 'laeuft' then return g; end if;
  loop
    r := g.am_zug;
    exit when r >= 7;
    frist := g.letzte_aktion + interval '21.5 seconds';
    select flotte into t0 from public.tr_geheim where spiel_id = pid and user_id = g.players[1];
    select flotte into t1 from public.tr_geheim where spiel_id = pid and user_id = g.players[2];
    f0 := (t0 ->> r::text)::numeric; f1 := (t1 ->> r::text)::numeric;
    exit when not ((f0 is not null and f1 is not null) or now() > frist);
    zu := least(now(), frist);
    g.zuege := g.zuege || jsonb_build_array(jsonb_build_object('r', r, 'f', jsonb_build_array(f0, f1)));
    g.am_zug := r + 1; g.letzte_aktion := zu + interval '6 seconds';
    -- zwei Runden hintereinander nichts geschätzt → raus
    if r >= 1 then
      m0 := f0 is null and (g.zuege -> (r - 1) -> 'f' ->> 0) is null;
      m1 := f1 is null and (g.zuege -> (r - 1) -> 'f' ->> 1) is null;
      if m0 and m1 then g.status := 'fertig'; g.ergebnis := 'abgebrochen'; g.ended_at := now(); exit;
      elsif m0 then g.status := 'fertig'; g.ergebnis := 'inaktiv'; g.winner := g.players[2]; g.verlierer := g.players[1]; g.ended_at := now(); exit;
      elsif m1 then g.status := 'fertig'; g.ergebnis := 'inaktiv'; g.winner := g.players[1]; g.verlierer := g.players[2]; g.ended_at := now(); exit;
      end if;
    end if;
  end loop;
  if g.status = 'laeuft' and g.am_zug >= 7 then
    for e in select value from jsonb_array_elements(g.zuege) loop
      f0 := (e -> 'f' ->> 0)::numeric; f1 := (e -> 'f' ->> 1)::numeric;
      p0 := case when f0 > 0 then round(100 * least(f0, 1 / f0)) else 0 end;
      p1 := case when f1 > 0 then round(100 * least(f1, 1 / f1)) else 0 end;
      if p0 > p1 then s0 := s0 + 1; elsif p1 > p0 then s1 := s1 + 1; end if;
      sum0 := sum0 + p0; sum1 := sum1 + p1;
    end loop;
    g.status := 'fertig'; g.ended_at := now();
    g.info := jsonb_build_object('siege', jsonb_build_array(s0, s1), 'prozent', jsonb_build_array(round(sum0 / 7), round(sum1 / 7)));
    if s0 > s1 or (s0 = s1 and sum0 > sum1) then g.ergebnis := 'sieg'; g.winner := g.players[1]; g.verlierer := g.players[2];
    elsif s1 > s0 or (s0 = s1 and sum1 > sum0) then g.ergebnis := 'sieg'; g.winner := g.players[2]; g.verlierer := g.players[1];
    else g.ergebnis := 'remis'; end if;
  end if;
  update public.tr_spiele set zuege = g.zuege, am_zug = g.am_zug, letzte_aktion = g.letzte_aktion, status = g.status, ergebnis = g.ergebnis,
    winner = g.winner, verlierer = g.verlierer, ended_at = g.ended_at, info = g.info
  where id = pid returning * into g;
  return g;
end $$;
revoke execute on function public.tr_size_weiter(uuid) from public, anon, authenticated;

-- Schätzung abgeben (einmal pro Runde)
create or replace function public.tr_size_tipp(pid uuid, runde int, faktor numeric)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; ich uuid := auth.uid();
begin
  perform public.tr_partie(pid);
  g := public.tr_size_weiter(pid);
  if g.spiel <> 'size' or g.status <> 'laeuft' then raise exception 'Die Partie ist schon vorbei.'; end if;
  if runde <> g.am_zug then raise exception 'Diese Runde ist schon vorbei.'; end if;
  if now() < g.letzte_aktion - interval '1 second' then raise exception 'Die Runde hat noch nicht begonnen.'; end if;
  if faktor is null or faktor < 0.1 or faktor > 10 then raise exception 'Ungültige Schätzung.'; end if;
  insert into public.tr_geheim (spiel_id, user_id, flotte) values (pid, ich, jsonb_build_object(runde::text, round(faktor, 4)))
  on conflict (spiel_id, user_id) do update set flotte = public.tr_geheim.flotte || excluded.flotte
  where not (public.tr_geheim.flotte ? runde::text);
  update public.tr_spiele set aktiv = aktiv || jsonb_build_object(ich::text, now()) where id = pid;
  return public.tr_size_weiter(pid);
end $$;

-- Size It Up allein: Ergebnis speichern (prozent = Durchschnitt). grund: beendet, aufgabe, inaktiv
create or replace function public.tr_size_solo(sid uuid, prozent int, grund text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions; ich public.profiles; g public.tr_spiele;
begin
  s := public.tr_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler.'; end if;
  if coalesce(s.spiel, 'alle') not in ('alle', 'size') then raise exception 'Size It Up ist im Moment nicht freigegeben.'; end if;
  if grund not in ('beendet', 'aufgabe', 'inaktiv') then raise exception 'Ungültige Angaben.'; end if;
  insert into public.tr_spiele (session_id, team, class_name, saison, spiel, created_by, players, accepted, status, started_at, decided_at, ended_at, ergebnis, verlierer, info)
  values (sid, s.team, s.class_name, public.tr_saison_von(s.team, s.class_name), 'size', ich.id, array[ich.id], array[ich.id], 'fertig', now(), now(), now(), grund,
    case when grund in ('aufgabe', 'inaktiv') then ich.id end, jsonb_build_object('solo', true, 'prozent', least(greatest(prozent, 0), 100)))
  returning * into g;
  return g;
end $$;

-- 4) Bestehende Funktionen ergänzen (Spielauswahl, Size It Up)
create or replace function public.tr_lage(sid uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions;
begin
  s := public.tr_session_pruefen(sid);
  if not public.is_teacher() and now() < s.ends_at + interval '10 minutes' then
    insert into public.tr_presence (session_id, user_id, seen_at) values (sid, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now()
   where session_id = sid and status = 'offen' and (created_at < now() - interval '45 seconds' or now() > s.ends_at);
  -- Nachspielzeit: 3 Minuten nach Ende werden laufende Partien ohne Wertung abgebrochen
  update public.tr_spiele set status = 'fertig', ergebnis = 'abgebrochen', ended_at = now()
   where session_id = sid and status = 'laeuft' and now() > s.ends_at + interval '3 minutes';
  perform public.tr_size_weiter(x.id) from public.tr_spiele x where x.session_id = sid and x.spiel = 'size' and x.status = 'laeuft';
  return jsonb_build_object(
    'now', now(), 'session', to_jsonb(s), 'sperre', public.tr_sperre_bis(auth.uid()),
    'spiele', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'spiel', g.spiel, 'created_by', g.created_by, 'players', g.players, 'accepted', g.accepted,
        'status', g.status, 'declined_by', g.declined_by, 'created_at', g.created_at, 'decided_at', g.decided_at, 'started_at', g.started_at, 'ended_at', g.ended_at,
        'n', jsonb_array_length(g.zuege), 'winner', g.winner, 'verlierer', g.verlierer, 'ergebnis', g.ergebnis, 'info', g.info) order by g.created_at)
      from public.tr_spiele g where g.session_id = sid), '[]'::jsonb),
    'presence', coalesce((select jsonb_object_agg(user_id, seen_at) from public.tr_presence where session_id = sid), '{}'::jsonb)
  );
end $$;

create or replace function public.tr_einladen(sid uuid, gegner uuid, sp text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions; ich public.profiles; g public.tr_spiele;
begin
  s := public.tr_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler können herausfordern.'; end if;
  if now() >= s.ends_at then raise exception 'Der Taktikraum ist geschlossen.'; end if;
  if sp not in ('vier', 'muehle', 'schach', 'schiffe', 'size') then raise exception 'Unbekanntes Spiel.'; end if;
  if coalesce(s.spiel, 'alle') not in ('alle', sp) then raise exception 'Dieses Spiel ist im Moment nicht freigegeben.'; end if;
  if gegner = ich.id or not exists (select 1 from public.profiles where id = gegner and role = 'student' and team = ich.team and class_name = ich.class_name) then
    raise exception 'Nur Personen aus deiner Klasse.';
  end if;
  perform pg_advisory_xact_lock(hashtext(sid::text));
  if public.tr_sperre_bis(ich.id) is not null then raise exception 'Du bist noch gesperrt, weil du ein Spiel verlassen hast.'; end if;
  if exists (select 1 from public.tr_spiele where session_id = sid and created_by = ich.id and status = 'abgelehnt' and decided_at > now() - interval '5 seconds') then
    raise exception 'Kurz warten: Nach einer Absage kannst du erst nach 5 Sekunden wieder herausfordern.';
  end if;
  if exists (select 1 from public.tr_spiele where session_id = sid and status = 'laeuft' and players && array[ich.id, gegner]) then
    raise exception 'Diese Person spielt gerade.';
  end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now() where session_id = sid and created_by = ich.id and status = 'offen';
  insert into public.tr_spiele (session_id, team, class_name, saison, spiel, created_by, players, accepted)
  values (sid, s.team, s.class_name, public.tr_saison_von(s.team, s.class_name), sp, ich.id, array[ich.id, gegner], array[ich.id])
  returning * into g;
  return g;
end $$;

create or replace function public.tr_antwort(pid uuid, ja boolean)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; s public.tr_sessions; ich uuid := auth.uid();
begin
  select * into g from public.tr_spiele where id = pid;
  if g.id is null then raise exception 'Diese Herausforderung gibt es nicht mehr.'; end if;
  s := public.tr_session_pruefen(g.session_id);
  perform pg_advisory_xact_lock(hashtext(g.session_id::text));
  select * into g from public.tr_spiele where id = pid for update;
  if not (ich = any(g.players)) or ich = g.created_by then raise exception 'Diese Herausforderung gilt nicht dir.'; end if;
  if g.status <> 'offen' then raise exception 'Diese Herausforderung ist nicht mehr offen.'; end if;
  if not ja then
    update public.tr_spiele set status = 'abgelehnt', declined_by = ich, decided_at = now() where id = pid returning * into g;
    return g;
  end if;
  if now() >= s.ends_at then raise exception 'Der Taktikraum ist geschlossen.'; end if;
  if public.tr_sperre_bis(ich) is not null then raise exception 'Du bist noch gesperrt, weil du ein Spiel verlassen hast.'; end if;
  if exists (select 1 from public.tr_spiele where session_id = g.session_id and status = 'laeuft' and ich = any(players)) then raise exception 'Du spielst schon.'; end if;
  update public.tr_spiele set status = 'zurueck', decided_at = now() where session_id = g.session_id and created_by = ich and status = 'offen';
  -- Wer beginnt (bzw. Weiss hat), entscheidet der Zufall
  update public.tr_spiele set status = 'laeuft', accepted = players, started_at = now(), decided_at = now(), letzte_aktion = now() + case when g.spiel = 'size' then interval '4 seconds' else interval '0 seconds' end, am_zug = 0,
    players = case when random() < 0.5 then players else array[players[2], players[1]] end
  where id = pid returning * into g;
  update public.tr_spiele set status = 'zurueck', decided_at = now()
   where session_id = g.session_id and status = 'offen' and id <> pid and players && g.players;
  return g;
end $$;

create or replace function public.tr_spiel(pid uuid, aktiv_jetzt boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare g public.tr_spiele; s public.tr_sessions;
begin
  select * into g from public.tr_spiele where id = pid;
  if g.id is null then raise exception 'Diese Partie gibt es nicht.'; end if;
  s := public.tr_session_pruefen(g.session_id);
  if not public.is_teacher() and not (auth.uid() = any(g.players)) then raise exception 'Kein Zugriff auf diese Partie.'; end if;
  if g.spiel = 'size' and g.status = 'laeuft' then g := public.tr_size_weiter(pid); end if;
  if aktiv_jetzt and g.status = 'laeuft' and auth.uid() = any(g.players) then
    update public.tr_spiele set aktiv = aktiv || jsonb_build_object(auth.uid()::text, now()) where id = pid returning * into g;
  end if;
  if not public.is_teacher() then
    insert into public.tr_presence (session_id, user_id, seen_at) values (g.session_id, auth.uid(), now())
    on conflict (session_id, user_id) do update set seen_at = now();
  end if;
  return jsonb_build_object('now', now(), 'session', to_jsonb(s), 'spiel', to_jsonb(g),
    'flotte', (select flotte from public.tr_geheim where spiel_id = pid and user_id = auth.uid()));
end $$;

create or replace function public.tr_hangman(sid uuid, sprache text, unit text, woerter int, grund text)
returns public.tr_spiele language plpgsql security definer set search_path = public as $$
declare s public.tr_sessions; ich public.profiles; g public.tr_spiele;
begin
  s := public.tr_session_pruefen(sid);
  select * into ich from public.profiles where id = auth.uid();
  if ich.role <> 'student' then raise exception 'Nur Schülerinnen und Schüler.'; end if;
  if coalesce(s.spiel, 'alle') not in ('alle', 'hangman') then raise exception 'Hangman ist im Moment nicht freigegeben.'; end if;
  if sprache not in ('en', 'fr') or grund not in ('beendet', 'verloren', 'aufgabe', 'inaktiv') then raise exception 'Ungültige Angaben.'; end if;
  insert into public.tr_spiele (session_id, team, class_name, saison, spiel, created_by, players, accepted, status, started_at, decided_at, ended_at, ergebnis, verlierer, info)
  values (sid, s.team, s.class_name, public.tr_saison_von(s.team, s.class_name), 'hangman', ich.id, array[ich.id], array[ich.id], 'fertig', now(), now(), now(), grund,
    case when grund in ('aufgabe', 'inaktiv') then ich.id end,
    jsonb_build_object('sprache', sprache, 'unit', left(unit, 10), 'woerter', least(greatest(woerter, 0), 500)))
  returning * into g;
  return g;
end $$;

grant execute on function public.tr_size_tipp(uuid, int, numeric), public.tr_size_solo(uuid, int, text) to authenticated;
revoke execute on function public.tr_size_tipp(uuid, int, numeric), public.tr_size_solo(uuid, int, text) from public, anon;

-- Kontrolle
select 'Size It Up ist eingerichtet' as status, (select count(*) from public.tr_sessions) as sessions;
