-- =====================================================================
-- Update: zwei weitere Teams (Team 3 DM und Team 4 BF)
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

-- 1) Erlaubte Teams
alter table public.profiles drop constraint if exists profiles_team_check;
alter table public.profiles add constraint profiles_team_check check (team in ('az', 'cz', 'dm', 'bf'));

-- 2) Neue Konten bekommen das Team der Lehrperson, die sie erstellt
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

-- Kontrolle
select 'Teams DM und BF sind eingerichtet' as status;
