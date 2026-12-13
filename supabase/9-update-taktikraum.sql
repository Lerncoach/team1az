-- =====================================================================
-- Team 1 AZ / Team 2 CZ – Update: Taktikraum (Mühle, 4 gewinnt, Schach, Schiffe versenken, Hangman)
-- Die Lehrperson öffnet den Taktikraum für eine Klasse (5 bis 30 Minuten).
-- Die Kinder fordern sich gegenseitig heraus. Dauer-Rangliste mit Elo-Wertung pro Klasse und Spiel.
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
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
