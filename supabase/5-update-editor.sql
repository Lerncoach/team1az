-- =====================================================================
-- Team 1 AZ – Update: Aufgabeneditor (eigene Aufgaben der Lehrperson)
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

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
