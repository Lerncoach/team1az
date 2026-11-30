-- =====================================================================
-- ZoPAmP – Update: Korrigieren, Reflexion, Inhalte ein-/ausblenden
-- Nur nötig, wenn die Datenbank schon VOR diesem Update eingerichtet wurde.
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
-- =====================================================================

-- 1) Korrekturstapel: Lehrpersonen dürfen Rückmeldungen schreiben UND Punkte von Hand anpassen
revoke update on public.progress from authenticated;
grant update (feedback, feedback_at, score, details) on public.progress to authenticated;
-- (Die Regel "rueckmeldung schreiben (lehrperson)" erlaubt Änderungen nur Lehrpersonen.)

-- 2) Reflexion: Die Lehrperson startet eine Runde für eine Klasse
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

-- 4) Aufträge auch an einzelne Schülerinnen und Schüler (leer = ganze Klasse)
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
