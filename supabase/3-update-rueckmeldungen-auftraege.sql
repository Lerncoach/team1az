-- =====================================================================
-- ZoPAmP – Update: Rückmeldungen und Aufträge
-- Nur nötig, wenn die Datenbank schon VOR diesem Update eingerichtet wurde.
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

-- Rückmeldung der Lehrperson zu einem Ergebnis
alter table public.progress add column if not exists feedback text;
alter table public.progress add column if not exists feedback_at timestamptz;

drop policy if exists "rueckmeldung schreiben (lehrperson)" on public.progress;
create policy "rueckmeldung schreiben (lehrperson)" on public.progress
  for update to authenticated using (public.is_teacher()) with check (public.is_teacher());

-- Lehrpersonen dürfen Rückmeldungen schreiben und Punkte von Hand anpassen
revoke update on public.progress from authenticated;
grant update (feedback, feedback_at, score, details) on public.progress to authenticated;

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
