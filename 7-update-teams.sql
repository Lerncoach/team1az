-- =====================================================================
-- Team 1 AZ / Team 2 CZ – Update: zwei Teams auf einer Plattform
-- Jede Lehrperson gehört zu einem Team (az oder cz) und sieht nur
-- die Schülerinnen, Schüler, Ergebnisse, Aufträge, Reflexionen,
-- Klasseneinstellungen und eigenen Aufgaben ihres Teams.
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- Bestehende Konten und Daten werden Team AZ zugeordnet.
-- =====================================================================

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
