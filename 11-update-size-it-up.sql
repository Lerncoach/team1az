-- =====================================================================
-- Team 1 AZ – Update 11: Taktikraum mit «Size It Up» und Spielauswahl für die Lehrperson
-- Voraussetzung: 9-update-taktikraum.sql ist schon ausgeführt.
-- Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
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
