-- =====================================================================
-- Team 1 AZ – Update: Reflexion mit Vorsatz für die nächste Woche
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

alter table public.reflexionen add column if not exists naechste_woche jsonb not null default '[]'::jsonb;
