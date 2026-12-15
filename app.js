/* ZoPAmP – Lernplattform. Login, Fächer, Fortschritt und Lehrer-Bereich. */
{
const CFG = window.ZOPAMP_CONFIG || {};
const FAECHER = window.ZOPAMP_FAECHER || [];
const DEMO = !CFG.SUPABASE_URL || !CFG.SUPABASE_KEY;
const $ = s => document.querySelector(s);
const app = $('#app'), nav = $('#nav'), dlg = $('#dialog');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fach = id => FAECHER.find(f => f.id === id);
const nebenbei = r => ['training', 'raetsel', 'titel'].includes(r.subject) || /^sprint-/.test(r.activity_id || '');
const fachName = id => fach(id)?.name || (id === 'training' ? 'Trainingsheft' : id === 'raetsel' ? 'Wochenrätsel' : id === 'titel' ? 'Titel' : id);
const pct = r => r.max_score > 0 ? Math.round(100 * r.score / r.max_score) : null;
const tone = p => p == null ? '' : p >= 80 ? 'good' : p >= 50 ? 'mid' : 'low';
const datum = d => d ? new Date(d).toLocaleString('de-CH', {day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit'}) : '–';
const tag = d => d ? new Date(d).toLocaleDateString('de-CH', {day:'2-digit', month:'2-digit', year:'numeric'}) : '–';
const unter = k => k.unterkapitel || [];
const aufgabenIn = k => [...(k.aufgaben || []), ...unter(k).flatMap(aufgabenIn)];
const aufgabenVon = f => f.themen.flatMap(aufgabenIn);
const kapitelBaum = (liste, pfad = []) => liste.flatMap(k => [[...pfad, k], ...kapitelBaum(unter(k), [...pfad, k])]);
const alleAufgaben = () => FAECHER.flatMap(f => kapitelBaum(f.themen).flatMap(pfad => (pfad[pfad.length - 1].aufgaben || []).map(a => ({ a, f, t: pfad[pfad.length - 1], pfad }))));
const kapitelKey = (f, pfad) => `${f.id}-${pfad.map(k => k.id).join('-')}`;
function kapitelAusKey(key) {
  const f = FAECHER.find(x => key === x.id || key.startsWith(x.id + '-'));
  if (!f) return null;
  let rest = key.slice(f.id.length + 1), liste = f.themen; const pfad = [];
  while (rest) {
    const k = liste.find(x => rest === x.id || rest.startsWith(x.id + '-'));
    if (!k) return null;
    pfad.push(k); rest = rest.slice(k.id.length + 1); liste = unter(k);
  }
  return pfad.length ? { f, pfad } : null;
}
const findeAufgabe = id => alleAufgaben().find(x => x.a.id === id);
const woerter = a => a.text ? a.text.reduce((n, [, t]) => n + t.split(/\s+/).length, 0) : a.lesetext ? a.lesetext.absaetze.reduce((n, t) => n + t.split(/\s+/).length, 0) : 0;
const minuten = a => woerter(a) ? Math.max(1, Math.round(woerter(a) / (a.lesetext ? 150 : 140))) : null;
const NIV_STD = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const nivListe = t => (t && t.niveaus) || NIV_STD;
const STERN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
const niveauBadge = (n, t) => { if (!n) return ''; const l = nivListe(t); return `<span class="niv" title="Niveau ${n}" aria-label="Niveau ${n} von ${l.length}"><span class="sterne">${l.map((_, k) => `<i class="${k < n ? 'voll' : ''}">${STERN}</i>`).join('')}</span><span>Niveau ${n} · ${esc(l[n - 1] || '')}</span></span>`; };
const USERNAME_OK = /^[a-z0-9][a-z0-9._-]{1,30}$/;
/* Mehrere Teams auf einer Plattform: Jede Lehrperson sieht nur die Klassen ihres Teams.
   Benutzernamen beginnen mit dem Team («az-7a-ble», «cz-7a-aha»), damit es 7a und 7b in beiden Teams geben kann. */
const TEAMS = { az: 'Team 1 AZ', cz: 'Team 2 CZ', dm: 'Team 3 DM', bf: 'Team 4 BF' };
const teamName = t => TEAMS[t] || TEAMS.az;
const teamPrefix = () => user?.team ? user.team + '-' : '';
/* Gehört ein Benutzername zu einem anderen Team? (z. B. «cz-7a-aha», während eine AZ-Lehrperson angemeldet ist) */
const fremdesTeam = name => Object.keys(TEAMS).find(t => t !== user?.team && name.startsWith(t + '-'));
const mitPrefix = name => { const p = teamPrefix(); return p && !name.startsWith(p) ? p + name : name; };
const ohnePrefix = name => { const p = teamPrefix(); return p && name.startsWith(p) ? name.slice(p.length) : name; };

/* ---------- Speicher (Browser) ---------- */
const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- Icons ---------- */
const ICONS = {
  deutsch: '<path d="M8 14c8-4 16-4 24 2 8-6 16-6 24-2v34c-8-4-16-4-24 2-8-6-16-6-24-2z"/><path d="M32 16v34"/>',
  english: '<path d="M10 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 8v-8h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><path d="M48 22h4a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-2v8l-8-8H30"/>',
  franzoesisch: '<path d="M32 6v8M28 14h8M29 14l-3 20M35 14l3 20M24 34h16M26 34l-8 22M38 34l8 22M22 46h20M14 56h12M38 56h12M26 56q6-10 12 0"/>',
  mathe: '<path d="M18 10v16M10 18h16M38 18h16M12 38l12 12M24 38L12 50M38 44h16"/><circle cx="46" cy="37" r="1.8"/><circle cx="46" cy="51" r="1.8"/>',
  nt: '<path d="M24 8h16M28 8v16L14 50a4 4 0 0 0 3.5 6h29a4 4 0 0 0 3.5-6L36 24V8"/><path d="M19 42h26"/>',
  geographie: '<circle cx="32" cy="32" r="22"/><path d="M10 32h44M32 10c-9 8-9 36 0 44M32 10c9 8 9 36 0 44"/>',
  geschichte: '<path d="M8 22L32 10l24 12zM14 22v24M25 22v24M39 22v24M50 22v24M10 46h44M6 54h52"/>',
  informatik: '<rect x="8" y="12" width="48" height="32" rx="3"/><path d="M22 54h20M32 44v10M27 23l-6 5 6 5M37 23l6 5-6 5"/>'
};
const icon = n => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- Passwörter ---------- */
const WOERTER = ['apfel','birne','wolke','sonne','fluss','berg','vogel','tiger','blume','stern','insel','kugel','pinsel','rakete','kompass','anker','bruecke','laterne','fuchs','dachs','biber','adler','zebra','kiwi','mango','tulpe','eiche','komet','planet','wiese'];
/* Schülerpasswörter: 2 Kleinbuchstaben + 4 Ziffern, z. B. «kb4827» (ohne i, l, o – leicht zu verwechseln) */
const PW_BUCHST = 'abcdefghjkmnpqrstuvwxyz';
const zufall = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const neuesPasswort = () => { let z; do { z = String(1000 + zufall(9000)); } while (/^(\d)\1+$|1234|4321/.test(z)); return PW_BUCHST[zufall(PW_BUCHST.length)] + PW_BUCHST[zufall(PW_BUCHST.length)] + z; };
/* Schülerpasswörter sind nicht auf Gross- und Kleinschreibung angewiesen (Tablets schreiben oft gross) */
const pwSchueler = (name, pw) => String(name).includes('@') ? pw : String(pw).trim().toLowerCase();
/* Supabase verlangt mindestens 6 Zeichen. Kurze Schülerpasswörter (5 Ziffern) werden darum intern
   mit einem festen Zusatz gespeichert. Die Kinder tippen nur die 5 Ziffern. */
const PW_MIN = 5;
const pwIntern = pw => pw.length < 6 ? pw + '-zp' : pw;

/* ---------- Daten: Demo-Modus (nur Browser) ---------- */
/* Nur für die Vorschau: Klassen mit Demo-Passwort 12345. Die echten Passwörter stehen NICHT im Code. */
const DEMO_KLASSEN_CZ = [
  ['7a', ['AHA', 'BNE', 'ESH', 'EAK', 'EAS', 'FEL', 'HIS', 'KCA', 'KJA', 'MLA', 'NLE', 'ORO', 'PBR', 'QBR', 'RAN', 'RLU', 'VFI', 'ZYA', 'CSO', 'OEL']],
  ['7b', ['BED', 'BAL', 'BAD', 'FEL', 'JJE', 'KAN', 'KHE', 'LAS', 'MNI', 'MTH', 'NSE', 'PAL', 'SNO', 'SSI', 'VSE', 'YHE']]
];
const DEMO_KLASSEN = [
  ['7a', ['BLE', 'BJM', 'CMA', 'HMI', 'JAM', 'KSY', 'KJA', 'LRI', 'LNO', 'MDA', 'NDI', 'RLU', 'SFL', 'SSA', 'TSA']],
  ['7b', ['AOM', 'ASK', 'AAR', 'BLI', 'BVA', 'CET', 'CSO', 'DAM', 'EAN', 'HMJ', 'HLO', 'HAN', 'KIB', 'MBE', 'MRU', 'MAM', 'PBR', 'RKI']]
];
function demoApi() {
  const K = 'zopamp-demo-v3';
  let db = store.get(K, null);
  if (!db) {
    const now = Date.now(), h = 3600e3;
    db = {
      users: [
        {id:'lehrer1', username:'lehrer', display_name:'Lehrperson', class_name:'', role:'teacher', pw:'lehrer123', team:'az'},
        ...DEMO_KLASSEN.flatMap(([kl, liste]) => [...liste, 'res1', 'res2', 'res3'].map(k => ({ id: `s-${kl}-${k.toLowerCase()}`, username: `az-${kl}-${k.toLowerCase()}`, display_name: /^res/.test(k) ? `Reserve ${k.slice(3)}` : k, class_name: kl, role: 'student', pw: '12345', team: 'az' })))
      ],
      progress: [
        {id:'p1', user_id:'s-7b-aom', subject:'deutsch', activity_id:'de-hoeren-1-floorball', activity_title:'Floorball: Hockey in der Turnhalle', score:9, max_score:10, completed_at:new Date(now - 2*h).toISOString()},
        {id:'p2', user_id:'s-7b-aom', subject:'mathe', activity_id:'ma1-k1-1-1', activity_title:'Symmetrieachsen zählen', score:6, max_score:10, completed_at:new Date(now - 26*h).toISOString()},
        {id:'p3', user_id:'s-7a-ble', subject:'english', activity_id:'en-u3-read-1', activity_title:'Four bridges over the Thames', score:4, max_score:10, completed_at:new Date(now - 50*h).toISOString()}
      ],
      session: null
    };
  }
  const fehlend = () => { db.assignments ||= []; db.reflexRunden ||= []; db.reflexionen ||= []; db.klassenEinst ||= {}; db.eigene ||= []; db.combat ||= { sessions: [], duels: [], events: [], presence: {} }; db.taktik ||= { sessions: [], spiele: [], geheim: {}, presence: {}, saison: {} };
    /* Teams: ältere Demo-Daten gehören zu AZ, Team CZ wird ergänzt */
    db.users.forEach(u => { u.team ||= 'az'; }); [db.assignments, db.reflexRunden, db.eigene].forEach(l => l.forEach(x => { x.team ||= 'az'; }));
    db.users.forEach(u => { if (u.team === 'az' && u.role === 'student' && !u.username.startsWith('az-')) u.username = 'az-' + u.username; });
    if (!db.czListe2) { const alt = new Set(db.users.filter(u => u.team === 'cz' && u.role === 'student').map(u => u.id)); db.users = db.users.filter(u => !alt.has(u.id)); db.progress = (db.progress || []).filter(r => !alt.has(r.user_id)); db.czListe2 = true; }
    for (const [t, liste] of [['az', DEMO_KLASSEN], ['cz', DEMO_KLASSEN_CZ]]) for (const [kl] of liste) { const un = `${t}-${kl}-res3`; if (db.users.some(u => u.team === t && u.class_name === kl) && !db.users.some(u => u.username === un)) db.users.push({ id: `s-${t === 'az' ? '' : 'cz-'}${kl}-res3`, username: un, display_name: 'Reserve 3', class_name: kl, role: 'student', pw: '12345', team: t }); }
    if (!db.users.some(u => u.team === 'cz' && u.role === 'teacher')) db.users.push({ id: 'lehrer-cz', username: 'lehrer-cz', display_name: 'Lehrperson', class_name: '', role: 'teacher', pw: 'lehrer123', team: 'cz' });
    if (!db.users.some(u => u.team === 'cz' && u.role === 'student')) db.users.push(...DEMO_KLASSEN_CZ.flatMap(([kl, liste]) => [...liste, 'res1', 'res2', 'res3'].map(k => ({ id: `s-cz-${kl}-${k.toLowerCase()}`, username: `cz-${kl}-${k.toLowerCase()}`, display_name: /^res/.test(k) ? `Reserve ${k.slice(3)}` : k, class_name: kl, role: 'student', pw: '12345', team: 'cz' }))));
    for (const k of Object.keys(db.klassenEinst)) if (!k.includes(':')) { db.klassenEinst['az:' + k] = db.klassenEinst[k]; delete db.klassenEinst[k]; } };
  fehlend();
  const save = () => store.set(K, db);
  /* Anmeldung pro Browser-Tab: so kann man in der Vorschau Lehrperson und Kind in zwei Tabs testen */
  const SK = 'zopamp-demo-session';
  const sess = () => { try { const v = sessionStorage.getItem(SK); if (v) return v; } catch (e) {} return db.session; };
  const setSess = id => { db.session = id; try { if (id) sessionStorage.setItem(SK, id); else sessionStorage.removeItem(SK); } catch (e) {} };
  /* Daten neu einlesen (Änderungen aus anderen Tabs) */
  const frisch = () => { db = store.get(K, db); fehlend(); };
  const me = () => db.users.find(u => u.id === sess()) || null;
  const pub = u => u && ({id:u.id, username:u.username, display_name:u.display_name, class_name:u.class_name, role:u.role, team:u.team || 'az', created_at:u.created_at, logout_at:u.logout_at || null, gesperrt_bis:u.gesperrt_bis || null});
  /* Wie die Sicherheitsregeln in Supabase: nur Daten des eigenen Teams */
  const team = () => me()?.team || 'az', imTeam = x => (x.team || 'az') === team();
  const teamIds = () => new Set(db.users.filter(imTeam).map(u => u.id)), vonTeam = l => { const ids = teamIds(); return l.filter(r => ids.has(r.user_id)); };
  const nurLehrer = () => { if (me()?.role !== 'teacher') throw new Error('Keine Berechtigung.'); };
  /* ---- Taktikraum im Demo-Betrieb (gleiche Regeln wie supabase/9-update-taktikraum.sql) ---- */
  function trDemo() {
    const T = () => db.taktik, iso = t => new Date(t).toISOString(), jetzt = () => Date.now(), kopie = x => JSON.parse(JSON.stringify(x));
    const sitzung = sid => { const s = T().sessions.find(x => x.id === sid), u = me(); if (!s || !u || s.team !== team() || (u.role !== 'teacher' && s.class_name !== u.class_name)) throw new Error('Kein Zugriff auf diesen Taktikraum.'); return s; };
    const saisonVon = (t, kl) => T().saison[t + ':' + kl] || 1;
    const sperreBis = uid => { const l = T().spiele.filter(g => g.verlierer === uid && ['aufgabe', 'inaktiv'].includes(g.ergebnis) && jetzt() - new Date(g.ended_at) < 180e3); return l.length ? iso(Math.max(...l.map(g => new Date(g.ended_at).getTime())) + 180e3) : null; };
    const partie = pid => { const g = T().spiele.find(x => x.id === pid); if (!g) throw new Error('Diese Partie gibt es nicht.'); sitzung(g.session_id); if (!g.players.includes(sess())) throw new Error('Du spielst in dieser Partie nicht mit.'); return g; };
    const anderer = g => g.players.find(p => p !== sess());
    const beenden = (g, x) => Object.assign(g, { status: 'fertig', ended_at: iso(jetzt()), ...x });
    const aktivSetzen = g => { g.aktiv = { ...g.aktiv, [sess()]: iso(jetzt()) }; };
    const kurz = g => { const { zuege, aktiv, bereit, remis, ...r } = g; return { ...r, n: zuege.length }; };
    /* Size It Up zu zweit: Runden weiterschalten (gleich wie tr_size_weiter in supabase/11) */
    const sizeWeiter = g => {
      if (g.spiel !== 'size' || g.status !== 'laeuft') return g;
      const pz = f => f > 0 ? Math.round(100 * Math.min(f, 1 / f)) : 0;
      while (g.am_zug < 7) {
        const r = g.am_zug, frist = new Date(g.letzte_aktion).getTime() + 21500, tip = g.players.map(p => (T().geheim[g.id + '|' + p] || {})[r] ?? null);
        if (!(tip[0] != null && tip[1] != null) && jetzt() <= frist) break;
        const zu = Math.min(jetzt(), frist);
        g.zuege.push({ r, f: tip }); g.am_zug = r + 1; g.letzte_aktion = iso(zu + 6000);
        if (r >= 1) {
          const m = [0, 1].map(i => tip[i] == null && g.zuege[r - 1].f[i] == null);
          if (m[0] && m[1]) { beenden(g, { ergebnis: 'abgebrochen' }); return g; }
          if (m[0] || m[1]) { const v = m[0] ? 0 : 1; beenden(g, { ergebnis: 'inaktiv', winner: g.players[1 - v], verlierer: g.players[v] }); return g; }
        }
      }
      if (g.am_zug >= 7) {
        const s = [0, 0], sum = [0, 0];
        g.zuege.forEach(z => { const p = z.f.map(pz); if (p[0] > p[1]) s[0]++; else if (p[1] > p[0]) s[1]++; sum[0] += p[0]; sum[1] += p[1]; });
        const info = { siege: s, prozent: sum.map(x => Math.round(x / 7)) }, w = s[0] !== s[1] ? (s[0] > s[1] ? 0 : 1) : sum[0] !== sum[1] ? (sum[0] > sum[1] ? 0 : 1) : -1;
        beenden(g, w < 0 ? { ergebnis: 'remis', info } : { ergebnis: 'sieg', winner: g.players[w], verlierer: g.players[1 - w], info });
      }
      return g;
    };
    return {
      async trStarten(kl, min, spiel = 'alle') { frisch(); nurLehrer(); const t = jetzt();
        T().sessions.forEach(s => { if (s.team === team() && s.class_name === kl && new Date(s.ends_at) > t) s.ends_at = iso(t); });
        const s = { id: 'ts' + t, team: team(), class_name: kl, started_at: iso(t), ends_at: iso(t + Math.min(30, Math.max(5, min)) * 60e3), created_by: sess(), spiel: spiel || 'alle' };
        T().sessions.push(s); save(); return kopie(s); },
      async trBeenden(sid) { frisch(); nurLehrer(); const s = sitzung(sid); if (new Date(s.ends_at) > jetzt()) s.ends_at = iso(jetzt()); save(); },
      async trSessions() { frisch(); nurLehrer(); return kopie(T().sessions.filter(imTeam).sort((a, b) => b.started_at.localeCompare(a.started_at))); },
      async trAktiv() { frisch(); const u = me(); if (!u || u.role !== 'student') return null;
        const s = T().sessions.filter(x => x.team === u.team && x.class_name === u.class_name && new Date(x.ends_at) > jetzt() - 10 * 60e3).sort((a, b) => b.started_at.localeCompare(a.started_at))[0];
        return s ? kopie(s) : null; },
      async trLage(sid) { frisch(); const s = sitzung(sid), t = jetzt(), u = me();
        if (u.role === 'student' && t < new Date(s.ends_at).getTime() + 10 * 60e3) T().presence[sid + '|' + u.id] = iso(t);
        T().spiele.filter(g => g.session_id === sid && g.status === 'offen' && (t - new Date(g.created_at) > 45e3 || t > new Date(s.ends_at))).forEach(g => Object.assign(g, { status: 'zurueck', decided_at: iso(t) }));
        T().spiele.filter(g => g.session_id === sid && g.status === 'laeuft' && t > new Date(s.ends_at).getTime() + 180e3).forEach(g => beenden(g, { ergebnis: 'abgebrochen' }));
        T().spiele.filter(g => g.session_id === sid && g.spiel === 'size' && g.status === 'laeuft').forEach(sizeWeiter);
        save();
        const pres = {}; for (const [k, v] of Object.entries(T().presence)) { const [a, b] = k.split('|'); if (a === sid) pres[b] = v; }
        return kopie({ now: iso(t), session: s, sperre: sperreBis(u.id), spiele: T().spiele.filter(g => g.session_id === sid).sort((a, b) => a.created_at.localeCompare(b.created_at)).map(kurz), presence: pres }); },
      async trRangliste(kl, nr) { frisch(); const u = me(), k = u.role === 'teacher' ? kl : u.class_name, aktuell = saisonVon(u.team, k), sa = nr || aktuell;
        return kopie({ saison: sa, aktuell, partien: T().spiele.filter(g => g.team === u.team && g.class_name === k && (g.saison || 1) === sa && g.status === 'fertig' && g.ergebnis !== 'abgebrochen').sort((a, b) => a.ended_at.localeCompare(b.ended_at)).map(g => ({ id: g.id, spiel: g.spiel, players: g.players, winner: g.winner, ergebnis: g.ergebnis, ended_at: g.ended_at, info: g.info })) }); },
      async trSaisonNeu(kl) { frisch(); nurLehrer(); const k = team() + ':' + kl; T().saison[k] = saisonVon(team(), kl) + 1; save(); return T().saison[k]; },
      async trEinladen(sid, gegner, sp) { frisch(); const s = sitzung(sid), u = me(), t = jetzt();
        if (u.role !== 'student') throw new Error('Nur Schülerinnen und Schüler können herausfordern.');
        if (t >= new Date(s.ends_at)) throw new Error('Der Taktikraum ist geschlossen.');
        if (!['vier', 'muehle', 'schach', 'schiffe', 'size'].includes(sp)) throw new Error('Unbekanntes Spiel.');
        if (!['alle', sp].includes(s.spiel || 'alle')) throw new Error('Dieses Spiel ist im Moment nicht freigegeben.');
        if (gegner === u.id || !db.users.some(x => x.id === gegner && x.role === 'student' && x.team === u.team && x.class_name === u.class_name)) throw new Error('Nur Personen aus deiner Klasse.');
        if (sperreBis(u.id)) throw new Error('Du bist noch gesperrt, weil du ein Spiel verlassen hast.');
        const G = T().spiele.filter(g => g.session_id === sid);
        if (G.some(g => g.created_by === u.id && g.status === 'abgelehnt' && t - new Date(g.decided_at) < 5000)) throw new Error('Kurz warten: Nach einer Absage kannst du erst nach 5 Sekunden wieder herausfordern.');
        if (G.some(g => g.status === 'laeuft' && g.players.some(p => p === u.id || p === gegner))) throw new Error('Diese Person spielt gerade.');
        G.filter(g => g.created_by === u.id && g.status === 'offen').forEach(g => Object.assign(g, { status: 'zurueck', decided_at: iso(t) }));
        const g = { id: 'tg' + t + Math.random().toString(36).slice(2, 6), session_id: sid, team: s.team, class_name: s.class_name, saison: saisonVon(s.team, s.class_name), spiel: sp, created_by: u.id, players: [u.id, gegner], accepted: [u.id], status: 'offen', declined_by: null, created_at: iso(t), decided_at: null, started_at: null, ended_at: null, zuege: [], am_zug: 0, letzte_aktion: null, aktiv: {}, bereit: [false, false], remis: null, winner: null, verlierer: null, ergebnis: null, info: null };
        T().spiele.push(g); save(); return kopie(g); },
      async trAntwort(pid, ja) { frisch(); const g = T().spiele.find(x => x.id === pid); if (!g) throw new Error('Diese Herausforderung gibt es nicht mehr.');
        const s = sitzung(g.session_id), u = me(), t = jetzt();
        if (!g.players.includes(u.id) || g.created_by === u.id) throw new Error('Diese Herausforderung gilt nicht dir.');
        if (g.status !== 'offen') throw new Error('Diese Herausforderung ist nicht mehr offen.');
        if (!ja) { Object.assign(g, { status: 'abgelehnt', declined_by: u.id, decided_at: iso(t) }); save(); return kopie(g); }
        if (t >= new Date(s.ends_at)) throw new Error('Der Taktikraum ist geschlossen.');
        if (sperreBis(u.id)) throw new Error('Du bist noch gesperrt, weil du ein Spiel verlassen hast.');
        const G = T().spiele.filter(x => x.session_id === g.session_id);
        if (G.some(x => x.status === 'laeuft' && x.players.includes(u.id))) throw new Error('Du spielst schon.');
        G.filter(x => x.created_by === u.id && x.status === 'offen').forEach(x => Object.assign(x, { status: 'zurueck', decided_at: iso(t) }));
        Object.assign(g, { status: 'laeuft', accepted: [...g.players], started_at: iso(t), decided_at: iso(t), letzte_aktion: iso(t + (g.spiel === 'size' ? 4000 : 0)), am_zug: 0, players: Math.random() < 0.5 ? g.players : [g.players[1], g.players[0]] });
        G.filter(x => x !== g && x.status === 'offen' && x.players.some(p => g.players.includes(p))).forEach(x => Object.assign(x, { status: 'zurueck', decided_at: iso(t) }));
        save(); return kopie(g); },
      async trZurueck(pid) { frisch(); const g = T().spiele.find(x => x.id === pid); if (g && g.created_by === sess() && g.status === 'offen') Object.assign(g, { status: 'zurueck', decided_at: iso(jetzt()) }); save(); },
      async trSpiel(pid, aktiv) { frisch(); const g = T().spiele.find(x => x.id === pid); if (!g) throw new Error('Diese Partie gibt es nicht.');
        const s = sitzung(g.session_id), u = me(); if (u.role !== 'teacher' && !g.players.includes(u.id)) throw new Error('Kein Zugriff auf diese Partie.');
        if (g.spiel === 'size' && g.status === 'laeuft') sizeWeiter(g);
        if (aktiv && g.status === 'laeuft' && g.players.includes(u.id)) aktivSetzen(g);
        if (u.role === 'student') T().presence[g.session_id + '|' + u.id] = iso(jetzt());
        save(); return kopie({ now: iso(jetzt()), session: s, spiel: g, flotte: T().geheim[pid + '|' + u.id] || null }); },
      async trZug(pid, nr, zug, ende) { frisch(); const g = partie(pid), ich = sess();
        if (g.status !== 'laeuft') throw new Error('Die Partie ist schon vorbei.');
        if (!['vier', 'muehle', 'schach'].includes(g.spiel)) throw new Error('Falsches Spiel.');
        if (g.players[g.am_zug] !== ich) throw new Error('Du bist nicht am Zug.');
        if (g.zuege.length !== nr) throw new Error('Der Zug kam doppelt an.');
        g.zuege.push(zug); g.am_zug = 1 - g.am_zug; g.letzte_aktion = iso(jetzt()); g.remis = null; aktivSetzen(g);
        if (ende === 'sieg') beenden(g, { ergebnis: 'sieg', winner: ich, verlierer: anderer(g) });
        if (ende === 'remis') beenden(g, { ergebnis: 'remis' });
        save(); return kopie(g); },
      async trFlotte(pid, flotte) { frisch(); const g = partie(pid), ich = sess(), idx = g.players.indexOf(ich);
        if (g.status !== 'laeuft' || g.spiel !== 'schiffe') throw new Error('Hier kann man keine Schiffe aufstellen.');
        if (g.bereit[idx]) throw new Error('Deine Flotte steht schon.');
        const L = [5, 4, 3, 3, 2], alle = new Set();
        if (!Array.isArray(flotte) || flotte.length !== 5) throw new Error('Die Flotte braucht 5 Schiffe.');
        flotte.forEach(([x, y, len, h], i) => { if (len !== L[i]) throw new Error('Falsche Schiffslänge.'); for (let k = 0; k < len; k++) { const zx = h ? x + k : x, zy = h ? y : y + k; if (zx < 0 || zy < 0 || zx > 9 || zy > 9) throw new Error('Ein Schiff liegt ausserhalb des Meers.'); if (alle.has(zx + ',' + zy)) throw new Error('Schiffe dürfen sich nicht überlappen.'); alle.add(zx + ',' + zy); } });
        T().geheim[pid + '|' + ich] = flotte; g.bereit[idx] = true; g.letzte_aktion = iso(jetzt()); aktivSetzen(g); save(); return kopie(g); },
      async trSchuss(pid, x, y) { frisch(); const g = partie(pid), ich = sess();
        if (g.status !== 'laeuft' || g.spiel !== 'schiffe') throw new Error('Die Partie läuft nicht.');
        if (!g.bereit[0] || !g.bereit[1]) throw new Error('Es stehen noch nicht alle Schiffe.');
        if (g.players[g.am_zug] !== ich) throw new Error('Du bist nicht am Zug.');
        const idx = g.am_zug, geg = g.players[1 - idx];
        if (g.zuege.some(z => z.p === idx && z.x === x && z.y === y)) throw new Error('Dorthin hast du schon geschossen.');
        const meine = new Set(g.zuege.filter(z => z.p === idx && z.t).map(z => z.x + ',' + z.y)); meine.add(x + ',' + y);
        let t = false, v = null;
        for (const [sx, sy, len, h] of T().geheim[pid + '|' + geg] || []) { const z = Array.from({ length: len }, (_, k) => h ? [sx + k, sy] : [sx, sy + k]); if (z.some(([a, b]) => a === x && b === y)) { t = true; if (z.every(([a, b]) => meine.has(a + ',' + b))) v = z; } }
        g.zuege.push(v ? { p: idx, x, y, t, v } : { p: idx, x, y, t }); if (!t) g.am_zug = 1 - g.am_zug; g.letzte_aktion = iso(jetzt()); aktivSetzen(g);
        if (g.zuege.filter(z => z.p === idx && z.v).length >= 5) beenden(g, { ergebnis: 'sieg', winner: ich, verlierer: geg });
        save(); return kopie(g); },
      async trAufgeben(pid, grund) { frisch(); const g = partie(pid); if (g.status === 'laeuft') beenden(g, { ergebnis: grund === 'inaktiv' ? 'inaktiv' : 'aufgabe', winner: anderer(g), verlierer: sess() }); save(); return kopie(g); },
      async trInaktiv(pid) { frisch(); const g = partie(pid); if (g.status !== 'laeuft') return kopie(g);
        const andere = anderer(g), oi = g.players.indexOf(andere);
        const muss = g.spiel === 'schiffe' && !g.bereit[oi] ? true : g.spiel === 'schiffe' && !g.bereit[1 - oi] ? false : g.am_zug === oi;
        const zuletzt = Math.max(...[g.letzte_aktion, g.started_at, g.aktiv[andere]].filter(Boolean).map(x => new Date(x).getTime()));
        if (!muss || jetzt() - zuletzt < 45e3) throw new Error('Der Gegner ist noch nicht lange genug untätig.');
        beenden(g, { ergebnis: 'inaktiv', winner: sess(), verlierer: andere }); save(); return kopie(g); },
      async trRemis(pid, aktion) { frisch(); const g = partie(pid);
        if (g.status !== 'laeuft' || !['schach', 'muehle'].includes(g.spiel)) throw new Error('Hier gibt es kein Unentschieden.');
        if (aktion === 'anbieten') g.remis = sess(); else if (aktion === 'annehmen' && g.remis && g.remis !== sess()) beenden(g, { ergebnis: 'remis', remis: null }); else if (aktion === 'ablehnen') g.remis = null;
        save(); return kopie(g); },
      async trHangman(sid, sprache, unit, woerter, grund) { frisch(); const s = sitzung(sid), u = me(), t = iso(jetzt());
        if (u.role !== 'student') throw new Error('Nur Schülerinnen und Schüler.');
        if (!['alle', 'hangman'].includes(s.spiel || 'alle')) throw new Error('Hangman ist im Moment nicht freigegeben.');
        const g = { id: 'th' + jetzt() + Math.random().toString(36).slice(2, 6), session_id: sid, team: s.team, class_name: s.class_name, saison: saisonVon(s.team, s.class_name), spiel: 'hangman', created_by: u.id, players: [u.id], accepted: [u.id], status: 'fertig', created_at: t, started_at: t, decided_at: t, ended_at: t, zuege: [], am_zug: 0, aktiv: {}, bereit: [false, false], ergebnis: grund, winner: null, verlierer: ['aufgabe', 'inaktiv'].includes(grund) ? u.id : null, info: { sprache, unit, woerter: Math.max(0, Math.min(500, woerter | 0)) } };
        T().spiele.push(g); save(); return kopie(g); },
      async trSizeTipp(pid, runde, faktor) { frisch(); const g = partie(pid), ich = sess(); sizeWeiter(g);
        if (g.spiel !== 'size' || g.status !== 'laeuft') { save(); throw new Error('Die Partie ist schon vorbei.'); }
        if (runde !== g.am_zug) throw new Error('Diese Runde ist schon vorbei.');
        if (jetzt() < new Date(g.letzte_aktion).getTime() - 1000) throw new Error('Die Runde hat noch nicht begonnen.');
        if (!(faktor >= 0.1 && faktor <= 10)) throw new Error('Ungültige Schätzung.');
        const k = pid + '|' + ich, m = (T().geheim[k] ||= {}); if (m[runde] == null) m[runde] = Math.round(faktor * 1e4) / 1e4;
        aktivSetzen(g); sizeWeiter(g); save(); return kopie(g); },
      async trSizeSolo(sid, prozent, grund) { frisch(); const s = sitzung(sid), u = me(), t = iso(jetzt());
        if (u.role !== 'student') throw new Error('Nur Schülerinnen und Schüler.');
        if (!['alle', 'size'].includes(s.spiel || 'alle')) throw new Error('Size It Up ist im Moment nicht freigegeben.');
        const g = { id: 'tz' + jetzt() + Math.random().toString(36).slice(2, 6), session_id: sid, team: s.team, class_name: s.class_name, saison: saisonVon(s.team, s.class_name), spiel: 'size', created_by: u.id, players: [u.id], accepted: [u.id], status: 'fertig', created_at: t, started_at: t, decided_at: t, ended_at: t, zuege: [], am_zug: 0, aktiv: {}, bereit: [false, false], ergebnis: grund, winner: null, verlierer: ['aufgabe', 'inaktiv'].includes(grund) ? u.id : null, info: { solo: true, prozent: Math.max(0, Math.min(100, prozent | 0)) } };
        T().spiele.push(g); save(); return kopie(g); }
    };
  }
  /* ---- Combat im Demo-Betrieb ---- */
  function cbDemo() {
    const C = () => db.combat, iso = t => new Date(t).toISOString(), jetzt = () => Date.now();
    const sitzung = sid => { const s = C().sessions.find(x => x.id === sid), u = me(); if (!s || !u || s.team !== team() || (u.role !== 'teacher' && s.class_name !== u.class_name)) throw new Error('Kein Zugriff auf diesen Combat.'); return s; };
    const hier = sid => { const u = me(); if (u?.role === 'student') C().presence[sid + '|' + u.id] = iso(jetzt()); };
    const abschluss = d => {
      if (d.status !== 'laeuft') return;
      const ev = C().events.filter(e => e.duel_id === d.id && e.art === 'antwort'), punkte = {}, richtig = {};
      d.players.forEach(p => { punkte[p] = ev.filter(e => e.user_id === p).reduce((a, e) => a + e.punkte, 0); richtig[p] = ev.filter(e => e.user_id === p && e.richtig).length; });
      const raus = d.players.filter(p => C().events.some(e => e.duel_id === d.id && e.user_id === p && e.art === 'raus')), drin = d.players.filter(p => !raus.includes(p));
      const top = drin.length ? Math.max(...drin.map(p => punkte[p])) : 0, beste = drin.filter(p => punkte[p] === top);
      Object.assign(d, { status: 'fertig', ended_at: iso(jetzt()), winner: beste.length === 1 && (top > 0 || raus.length) ? beste[0] : null, result: { punkte, richtig, raus, fragen: ev.length ? Math.max(...ev.map(e => e.frage)) + 1 : 0 } });
    };
    const stand = d => { const o = {}; C().events.filter(e => e.duel_id === d.id && e.art === 'antwort').forEach(e => { const x = (o[e.user_id] ||= { p: 0, n: 0, r: 0 }); x.p += e.punkte; x.n++; if (e.richtig) x.r++; }); return o; };
    const kopie = x => JSON.parse(JSON.stringify(x));
    return {
      async combatStarten(kl, kompetenz, min = 15) { frisch(); nurLehrer(); const t = jetzt();
        C().sessions.forEach(s => { if (s.team === team() && s.class_name === kl && new Date(s.ends_at) > t) s.ends_at = iso(t); });
        const s = { id: 'cs' + t, team: team(), class_name: kl, kompetenz, started_at: iso(t), ends_at: iso(t + Math.min(15, Math.max(1, min)) * 60e3), created_by: sess() };
        C().sessions.push(s); save(); return kopie(s); },
      async combatBeenden(sid) { frisch(); nurLehrer(); const s = sitzung(sid); if (new Date(s.ends_at) > jetzt()) s.ends_at = iso(jetzt()); save(); },
      async combatSessions() { frisch(); nurLehrer(); return kopie(C().sessions.filter(imTeam).sort((a, b) => b.started_at.localeCompare(a.started_at))); },
      async combatLoeschen(sid) { frisch(); nurLehrer(); sitzung(sid); const ids = new Set(C().duels.filter(d => d.session_id === sid).map(d => d.id));
        C().sessions = C().sessions.filter(s => s.id !== sid); C().duels = C().duels.filter(d => !ids.has(d.id)); C().events = C().events.filter(e => !ids.has(e.duel_id)); save(); },
      async combatAktiv() { frisch(); const u = me(); if (!u || u.role !== 'student') return null;
        const s = C().sessions.filter(x => x.team === u.team && x.class_name === u.class_name && new Date(x.ends_at) > jetzt() - 10 * 60e3).sort((a, b) => b.started_at.localeCompare(a.started_at))[0];
        return s ? kopie(s) : null; },
      async combatKlasse() { frisch(); const u = me(); return db.users.filter(x => x.role === 'student' && x.team === u.team && x.class_name === u.class_name && u.class_name).map(x => ({ id: x.id, username: x.username, display_name: x.display_name })); },
      async combatLage(sid) { frisch(); const s = sitzung(sid); const t = jetzt();
        if (t < new Date(s.ends_at).getTime() + 10 * 60e3) hier(sid);
        C().duels.filter(d => d.session_id === sid && d.status === 'offen' && (t - new Date(d.created_at) > 45e3 || t > new Date(s.ends_at))).forEach(d => Object.assign(d, { status: 'zurueck', decided_at: iso(t) }));
        C().duels.filter(d => d.session_id === sid && d.status === 'laeuft' && (t > new Date(s.ends_at).getTime() + 120e3 || t - new Date(d.started_at) > 20 * 60e3)).forEach(abschluss);
        save();
        const pres = {}; for (const [k, v] of Object.entries(C().presence)) { const [a, b] = k.split('|'); if (a === sid) pres[b] = v; }
        return kopie({ now: iso(t), session: s, duels: C().duels.filter(d => d.session_id === sid).sort((a, b) => a.created_at.localeCompare(b.created_at)).map(d => ({ ...d, stand: stand(d) })), presence: pres }); },
      async combatEinladen(sid, gegner, lvl) { frisch(); const s = sitzung(sid), u = me(), t = jetzt();
        if (u.role !== 'student') throw new Error('Nur Schülerinnen und Schüler können herausfordern.');
        if (t >= new Date(s.ends_at)) throw new Error('Der Combat ist vorbei.');
        if (!['easy', 'medium', 'hard'].includes(lvl)) throw new Error('Unbekannte Stufe.');
        gegner = [...new Set(gegner)].filter(g => g !== u.id);
        if (gegner.length < 1 || gegner.length > 2) throw new Error('Fordere 1 oder 2 Personen heraus.');
        if (gegner.some(g => !db.users.some(x => x.id === g && x.role === 'student' && x.team === u.team && x.class_name === u.class_name))) throw new Error('Nur Personen aus deiner Klasse.');
        const D = C().duels.filter(d => d.session_id === sid);
        if (D.some(d => d.created_by === u.id && d.status === 'abgelehnt' && t - new Date(d.decided_at) < 5000)) throw new Error('Kurz warten: Nach einer Absage kannst du erst nach 5 Sekunden wieder herausfordern.');
        if (D.some(d => d.status === 'laeuft' && d.players.some(p => p === u.id || gegner.includes(p)))) throw new Error('Diese Person ist gerade in einem Duell.');
        D.filter(d => d.created_by === u.id && d.status === 'offen').forEach(d => Object.assign(d, { status: 'zurueck', decided_at: iso(t) }));
        const d = { id: 'cd' + t + Math.random().toString(36).slice(2, 6), session_id: sid, team: s.team, class_name: s.class_name, level: lvl, nr: 1 + Math.floor(Math.random() * 10), created_by: u.id, players: [u.id, ...gegner], accepted: [u.id], status: 'offen', declined_by: null, created_at: iso(t), decided_at: null, started_at: null, ended_at: null, result: null, winner: null };
        C().duels.push(d); save(); return kopie(d); },
      async combatAntwort(did, ja) { frisch(); const d = C().duels.find(x => x.id === did); if (!d) throw new Error('Diese Herausforderung gibt es nicht mehr.');
        const s = sitzung(d.session_id), u = me(), t = jetzt();
        if (!d.players.includes(u.id) || d.created_by === u.id) throw new Error('Diese Herausforderung gilt nicht dir.');
        if (d.status !== 'offen') throw new Error('Diese Herausforderung ist nicht mehr offen.');
        if (!ja) { Object.assign(d, { status: 'abgelehnt', declined_by: u.id, decided_at: iso(t) }); save(); return kopie(d); }
        if (t >= new Date(s.ends_at)) throw new Error('Der Combat ist vorbei.');
        const D = C().duels.filter(x => x.session_id === d.session_id);
        if (D.some(x => x.status === 'laeuft' && x.players.includes(u.id))) throw new Error('Du bist schon in einem Duell.');
        D.filter(x => x.created_by === u.id && x.status === 'offen').forEach(x => Object.assign(x, { status: 'zurueck', decided_at: iso(t) }));
        if (!d.accepted.includes(u.id)) d.accepted.push(u.id);
        if (d.players.every(p => d.accepted.includes(p))) {
          Object.assign(d, { status: 'laeuft', started_at: iso(t), decided_at: iso(t) });
          D.filter(x => x !== d && x.status === 'offen' && x.players.some(p => d.players.includes(p))).forEach(x => Object.assign(x, { status: 'zurueck', decided_at: iso(t) }));
        }
        save(); return kopie(d); },
      async combatZurueck(did) { frisch(); const d = C().duels.find(x => x.id === did); if (d && d.created_by === sess() && d.status === 'offen') Object.assign(d, { status: 'zurueck', decided_at: iso(jetzt()) }); save(); },
      async combatDuell(did) { frisch(); const d = C().duels.find(x => x.id === did); if (!d) throw new Error('Dieses Duell gibt es nicht.');
        const s = sitzung(d.session_id), u = me(); if (u.role !== 'teacher' && !d.players.includes(u.id)) throw new Error('Kein Zugriff auf dieses Duell.');
        hier(d.session_id); save();
        return kopie({ now: iso(jetzt()), session: s, duel: d, events: C().events.filter(e => e.duel_id === did) }); },
      async combatZug(did, e) { frisch(); const d = C().duels.find(x => x.id === did), u = me(); if (!d || !d.players.includes(u.id)) throw new Error('Kein Zugriff auf dieses Duell.');
        if (d.status !== 'laeuft') return;
        if (C().events.some(x => x.duel_id === did && x.user_id === u.id && x.frage === e.frage && x.art === e.art)) return;
        C().events.push({ id: C().events.length + 1, duel_id: did, user_id: u.id, frage: e.frage, art: e.art, richtig: !!e.richtig, punkte: e.richtig ? Math.min(150, Math.max(0, e.punkte | 0)) : 0, ms: e.ms, antwort: String(e.antwort ?? '').slice(0, 200), created_at: iso(jetzt()) }); save(); },
      async combatFertig(did) { frisch(); const d = C().duels.find(x => x.id === did); if (!d) throw new Error('Dieses Duell gibt es nicht.'); sitzung(d.session_id); abschluss(d); save(); return kopie(d); }
    };
  }
  return {
    async session() { return pub(me()); },
    async signIn(name, pw) {
      frisch();
      const u = db.users.find(x => x.username === name.trim().toLowerCase() && x.pw === pw);
      if (!u) throw new Error('Benutzername oder Passwort ist falsch.');
      setSess(u.id); save(); return pub(u);
    },
    async signOut() { frisch(); setSess(null); save(); },
    async myProgress() { frisch(); return db.progress.filter(p => p.user_id === sess()).sort((a, b) => b.completed_at.localeCompare(a.completed_at)); },
    async saveResult(r) { frisch(); if (!me()) throw new Error('Nicht angemeldet.'); db.progress.push({...r, id:'p' + Date.now() + Math.random().toString(36).slice(2, 5), user_id:sess(), completed_at:new Date().toISOString()}); save(); },
    async students() { frisch(); nurLehrer(); return db.users.filter(u => u.role === 'student' && imTeam(u)).map(pub); },
    async allProgress() { frisch(); nurLehrer(); return vonTeam(db.progress).sort((a, b) => b.completed_at.localeCompare(a.completed_at)); },
    async resultsOf(id) { frisch(); nurLehrer(); return vonTeam(db.progress).filter(p => p.user_id === id).sort((a, b) => b.completed_at.localeCompare(a.completed_at)); },
    async resultsForActivity(aid) { frisch(); nurLehrer(); return vonTeam(db.progress).filter(p => p.activity_id === aid).sort((a, b) => b.completed_at.localeCompare(a.completed_at)); },
    async setScore(id, score, details) { frisch(); nurLehrer(); const r = db.progress.find(x => x.id === id); if (!r) throw new Error('Ergebnis nicht gefunden.'); r.score = score; r.details = details; save(); },
    /* Reflexion */
    async reflexionAktiv() { frisch(); const u = me(); if (!u || u.role !== 'student') return null;
      const r = db.reflexRunden.filter(x => x.class_name === u.class_name && imTeam(x) && !x.ended_at && Date.now() - new Date(x.started_at) < REFLEX_DAUER).sort((a, b) => b.started_at.localeCompare(a.started_at))[0];
      return r && !db.reflexionen.some(x => x.runde_id === r.id && x.user_id === u.id) ? r : null; },
    async reflexionSenden(runde_id, d) { frisch(); db.reflexionen.push({ ...d, id: 'r' + Date.now(), runde_id, user_id: sess(), created_at: new Date().toISOString() }); save(); },
    async reflexionStarten(kl) { frisch(); nurLehrer(); const jetzt = new Date().toISOString(); db.reflexRunden.forEach(r => { if (r.class_name === kl && imTeam(r) && !r.ended_at) r.ended_at = jetzt; }); db.reflexRunden.push({ id: 'rr' + Date.now(), class_name: kl, team: team(), started_at: jetzt, ended_at: null }); save(); },
    async reflexionBeenden(id) { frisch(); nurLehrer(); const r = db.reflexRunden.find(x => x.id === id); if (r) r.ended_at = new Date().toISOString(); save(); },
    async reflexionRunden() { frisch(); nurLehrer(); return db.reflexRunden.filter(imTeam).sort((a, b) => b.started_at.localeCompare(a.started_at)); },
    async reflexionAntworten() { frisch(); nurLehrer(); return vonTeam(db.reflexionen).sort((a, b) => b.created_at.localeCompare(a.created_at)); },
    async deleteReflexionenOf(kl, nurUser) { frisch(); nurLehrer(); const ids = new Set(db.reflexRunden.filter(r => r.class_name === kl && imTeam(r)).map(r => r.id)); db.reflexionen = db.reflexionen.filter(x => !(ids.has(x.runde_id) && (!nurUser || nurUser.includes(x.user_id)))); if (!nurUser) db.reflexRunden = db.reflexRunden.filter(r => !ids.has(r.id)); save(); },
    /* Sichtbarkeit pro Klasse */
    async meinStatus() { frisch(); const u = me(); return u ? { logout_at: u.logout_at || null, gesperrt_bis: u.gesperrt_bis || null } : null; },
    async logoutStudents(ids, bis) { frisch(); nurLehrer(); const t = new Date().toISOString(); db.users.filter(u => ids.includes(u.id) && imTeam(u)).forEach(u => { u.logout_at = t; u.gesperrt_bis = bis || null; }); save(); },
    async sperreAufheben(ids) { frisch(); nurLehrer(); db.users.filter(u => ids.includes(u.id)).forEach(u => { u.gesperrt_bis = null; }); save(); },
    async klassenEinstellungen(kl) { frisch(); return { hidden: [], ...(db.klassenEinst[team() + ':' + kl] || {}) }; },
    async setKlassenEinstellungen(kl, d) { frisch(); nurLehrer(); const k = team() + ':' + kl; db.klassenEinst[k] = { ...(db.klassenEinst[k] || {}), ...d }; save(); },
    async createStudent(s) {
      nurLehrer();
      if (db.users.some(u => u.username === s.username)) throw new Error(`Benutzername «${s.username}» existiert bereits.`);
      db.users.push({id:'s' + Date.now() + Math.random().toString(36).slice(2, 6), role:'student', pw:s.password, username:s.username, display_name:s.display_name || '', class_name:s.class_name || '', team: team(), created_at:new Date().toISOString()});
      save();
    },
    async updateStudent(id, d) { frisch(); nurLehrer(); const u = db.users.find(x => x.id === id && imTeam(x)); if (!u) throw new Error('Keine Berechtigung.'); Object.assign(u, d); save(); },
    async resetPassword(id, pw) { frisch(); nurLehrer(); const u = db.users.find(x => x.id === id && imTeam(x)); if (!u) throw new Error('Keine Berechtigung.'); u.pw = pw; save(); },
    async deleteStudent(id) { frisch(); nurLehrer(); if (!db.users.some(x => x.id === id && imTeam(x))) throw new Error('Keine Berechtigung.'); db.users = db.users.filter(u => u.id !== id); db.progress = db.progress.filter(p => p.user_id !== id); save(); },
    async deleteResultsOf(id) { frisch(); nurLehrer(); db.progress = db.progress.filter(p => p.user_id !== id); save(); },
    async deleteAssignmentsOf(kl) { frisch(); nurLehrer(); db.assignments = db.assignments.filter(a => !(a.class_name === kl && imTeam(a))); save(); },
    async changeOwnPassword(pw) { frisch(); me().pw = pw; save(); },
    async assignments() { frisch(); const u = me(); if (!u) return []; return db.assignments.filter(imTeam).filter(a => u.role === 'teacher' || (a.class_name === u.class_name && (!a.user_ids?.length || a.user_ids.includes(u.id)))).sort((a, b) => b.created_at.localeCompare(a.created_at)); },
    async createAssignment(a) { frisch(); nurLehrer(); db.assignments.push({ ...a, team: team(), id: 'a' + Date.now(), created_at: new Date().toISOString() }); save(); },
    async deleteAssignment(id) { frisch(); nurLehrer(); db.assignments = db.assignments.filter(a => a.id !== id); save(); },
    /* Aufgabeneditor */
    async eigeneAufgaben() { frisch(); const u = me(); return db.eigene.filter(imTeam).filter(x => u?.role === 'teacher' || x.status === 'frei').map(x => JSON.parse(JSON.stringify(x))); },
    async eigeneSpeichern(r) { frisch(); nurLehrer(); const jetzt = new Date().toISOString(), alt = db.eigene.find(x => x.id === r.id && imTeam(x));
      if (alt) Object.assign(alt, { status: r.status, data: r.data, updated_at: jetzt }); else db.eigene.push({ id: r.id, team: team(), status: r.status, data: r.data, created_at: jetzt, updated_at: jetzt }); save(); },
    async eigeneLoeschen(id) { frisch(); nurLehrer(); db.eigene = db.eigene.filter(x => !(x.id === id && imTeam(x))); save(); },
    /* Combat-Mode (gleiche Regeln wie supabase/8-update-combat.sql) */
    ...cbDemo(),
    ...trDemo(),
    async setFeedback(id, text) { frisch(); nurLehrer(); const r = db.progress.find(x => x.id === id); if (!r) throw new Error('Ergebnis nicht gefunden.'); r.feedback = text || null; r.feedback_at = text ? new Date().toISOString() : null; save(); }
  };
}

/* ---------- Daten: Supabase (Klassenbetrieb) ---------- */
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res;
    s.onerror = () => rej(new Error('Die Verbindung zur Datenbank konnte nicht aufgebaut werden. Bitte Internetverbindung prüfen.'));
    document.head.appendChild(s);
  });
}
const REFLEX_DAUER = 3 * 3600e3;   /* eine Reflexion bleibt höchstens 3 Stunden offen */
const UPD4 = t => `${t} Ist das Datenbank-Update (supabase/4-update-training-reflexion.sql) ausgeführt?`;
const UPD9 = t => `${t} Ist das Datenbank-Update (supabase/9-update-taktikraum.sql) ausgeführt?`;
const UPD11 = t => `${t} Ist das Datenbank-Update (supabase/11-update-size-it-up.sql) ausgeführt?`;
const UPD8 = t => `${t} Ist das Datenbank-Update (supabase/8-update-combat.sql) ausgeführt?`;
const FEHLT = e => /does not exist|relation|schema cache|Could not find/i.test(e?.message || '');
async function supabaseApi() {
  await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js');
  const sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY);
  const toEmail = name => {
    name = name.trim().toLowerCase();
    if (name.includes('@')) return name;
    const [local, domain] = String(CFG.EMAIL_BASIS || '').trim().toLowerCase().split('@');
    if (!local || !domain) throw new Error('EMAIL_BASIS fehlt in config.js.');
    return `${local}+${name}@${domain}`;
  };
  let me = null;
  const fail = (error, text) => { if (error) { console.error(error); throw new Error(text || error.message); } };
  async function loadProfile() {
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return (me = null);
    const { data, error } = await sb.from('profiles').select('*').eq('id', user.id).single();
    fail(error, 'Das Profil konnte nicht geladen werden. Ist die Datenbank eingerichtet (Schritt 3 der Anleitung)?');
    return (me = data);
  }
  async function alleSeiten(q) {
    const out = [];
    for (let von = 0; ; von += 1000) {
      const { data, error } = await q().range(von, von + 999);
      fail(error);
      out.push(...data);
      if (data.length < 1000) return out;
    }
  }
  return {
    async session() { const { data } = await sb.auth.getSession(); return data.session ? loadProfile() : null; },
    async signIn(name, pw) {
      const { error } = await sb.auth.signInWithPassword({ email: toEmail(name), password: pwIntern(pw) });
      if (error) throw new Error(/rate|many/i.test(error.message) ? 'Zu viele Anmeldeversuche. Bitte kurz warten.' : 'Benutzername oder Passwort ist falsch.');
      return loadProfile();
    },
    async signOut() { await sb.auth.signOut(); me = null; },
    async myProgress() {
      return alleSeiten(() => sb.from('progress').select('*').eq('user_id', me.id).order('completed_at', { ascending: false }));
    },
    async saveResult(r) {
      const { error } = await sb.from('progress').insert({ user_id: me.id, subject: r.subject, activity_id: r.activity_id, activity_title: r.activity_title, score: r.score, max_score: r.max_score, details: r.details || null });
      fail(error, 'Das Ergebnis konnte nicht gespeichert werden.');
    },
    async students() {
      return alleSeiten(() => sb.from('profiles').select('*').eq('role', 'student').order('class_name').order('username'));
    },
    async allProgress() {
      return alleSeiten(() => sb.from('progress').select('id,user_id,subject,activity_id,activity_title,score,max_score,feedback,completed_at,dauer:details->dauer,tipps:details->tipps,gesehen:details->gesehen').order('completed_at', { ascending: false }));
    },
    async resultsOf(id) {
      return alleSeiten(() => sb.from('progress').select('*').eq('user_id', id).order('completed_at', { ascending: false }));
    },
    async createStudent(s) {
      // Eigener, kurzlebiger Client: so bleibt die Lehrperson angemeldet.
      const tmp = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'zopamp-neu' } });
      const { data, error } = await tmp.auth.signUp({ email: toEmail(s.username), password: pwIntern(s.password), options: { data: { username: s.username, display_name: s.display_name || '', class_name: s.class_name || '', team: me?.team || 'az' } } });
      if (error) throw new Error(/registered|exists/i.test(error.message) ? `Benutzername «${s.username}» existiert bereits.` : /rate/i.test(error.message) ? 'Zu viele neue Konten in kurzer Zeit. Bitte einige Minuten warten (oder Rate Limit erhöhen, siehe Anleitung).' : error.message);
      if (data.user && data.user.identities && data.user.identities.length === 0) throw new Error(`Benutzername «${s.username}» existiert bereits.`);
      if (!data.session) throw new Error('Konto erstellt, aber noch nicht aktiv: In Supabase muss «Confirm email» ausgeschaltet sein (Anleitung, Schritt 2).');
      await tmp.auth.signOut();
    },
    async updateStudent(id, d) { const { error } = await sb.from('profiles').update(d).eq('id', id); fail(error); },
    async resetPassword(id, pw) { const { error } = await sb.rpc('reset_student_password', { student_id: id, new_password: pwIntern(pw) }); fail(error); },
    async deleteStudent(id) { const { error } = await sb.rpc('delete_student', { student_id: id }); fail(error); },
    async deleteResultsOf(id) { const { error } = await sb.from('progress').delete().eq('user_id', id); fail(error); },
    async deleteAssignmentsOf(kl) { const { error } = await sb.from('assignments').delete().eq('class_name', kl); if (error && !/does not exist|relation/i.test(error.message)) fail(error); },
    async changeOwnPassword(pw) { const { error } = await sb.auth.updateUser({ password: pwIntern(pw) }); fail(error); },
    async assignments() { const { data, error } = await sb.from('assignments').select('*').order('created_at', { ascending: false }); if (error && /does not exist|relation/i.test(error.message)) return []; fail(error); return data; },
    async createAssignment(a) { const { error } = await sb.from('assignments').insert(a); fail(error, 'Der Auftrag konnte nicht gespeichert werden. Ist das Datenbank-Update (supabase/3-update-rueckmeldungen-auftraege.sql) ausgeführt?'); },
    async deleteAssignment(id) { const { error } = await sb.from('assignments').delete().eq('id', id); fail(error); },
    async setFeedback(id, text) { const { error } = await sb.from('progress').update({ feedback: text || null, feedback_at: text ? new Date().toISOString() : null }).eq('id', id); fail(error, 'Die Rückmeldung konnte nicht gespeichert werden. Ist das Datenbank-Update (supabase/3-update-rueckmeldungen-auftraege.sql) ausgeführt?'); },
    async resultsForActivity(aid) { return alleSeiten(() => sb.from('progress').select('*').eq('activity_id', aid).order('completed_at', { ascending: false })); },
    async setScore(id, score, details) { const { error } = await sb.from('progress').update({ score, details }).eq('id', id); fail(error, UPD4('Die Punkte konnten nicht gespeichert werden.')); },
    /* Reflexion */
    async reflexionAktiv() {
      if (!me || me.role !== 'student') return null;
      const { data, error } = await sb.from('reflexion_runden').select('*').eq('class_name', me.class_name).is('ended_at', null).gte('started_at', new Date(Date.now() - REFLEX_DAUER).toISOString()).order('started_at', { ascending: false }).limit(1);
      if (error || !data.length) return null;
      const { data: d2, error: e2 } = await sb.from('reflexionen').select('id').eq('runde_id', data[0].id).eq('user_id', me.id).limit(1);
      return e2 || d2.length ? null : data[0];
    },
    async reflexionSenden(runde_id, d) {
      let { error } = await sb.from('reflexionen').insert({ ...d, runde_id, user_id: me.id });
      /* Datenbank ohne Update 6: ohne die Spalte «naechste_woche» speichern, damit niemand blockiert ist */
      if (error && /naechste_woche/i.test(error.message)) { console.warn('Update supabase/6-update-reflexion-ziele.sql fehlt'); const { naechste_woche, ...rest } = d; ({ error } = await sb.from('reflexionen').insert({ ...rest, runde_id, user_id: me.id })); }
      fail(error, 'Deine Reflexion konnte nicht gespeichert werden. Bitte nochmals versuchen.'); },
    async reflexionStarten(kl) {
      await sb.from('reflexion_runden').update({ ended_at: new Date().toISOString() }).eq('class_name', kl).is('ended_at', null);
      const { error } = await sb.from('reflexion_runden').insert({ class_name: kl }); fail(error, UPD4('Die Reflexion konnte nicht gestartet werden.'));
    },
    async reflexionBeenden(id) { const { error } = await sb.from('reflexion_runden').update({ ended_at: new Date().toISOString() }).eq('id', id); fail(error); },
    async reflexionRunden() { const { data, error } = await sb.from('reflexion_runden').select('*').order('started_at', { ascending: false }).limit(300); if (error && /does not exist|relation|schema cache/i.test(error.message)) return []; fail(error); return data; },
    async reflexionAntworten() { try { return await alleSeiten(() => sb.from('reflexionen').select('*').order('created_at', { ascending: false })); } catch (e) { if (/does not exist|relation|schema cache/i.test(e.message)) return []; throw e; } },
    async deleteReflexionenOf(kl, nurUser) {
      const { data, error } = await sb.from('reflexion_runden').select('id').eq('class_name', kl); if (error) return;
      const ids = data.map(r => r.id); if (!ids.length) return;
      if (nurUser) { const { error: e } = await sb.from('reflexionen').delete().in('runde_id', ids).in('user_id', nurUser); fail(e); }
      else { const { error: e } = await sb.from('reflexion_runden').delete().eq('class_name', kl); fail(e); }
    },
    /* Sichtbarkeit pro Klasse */
    async meinStatus() { if (!me) return null; const { data, error } = await sb.from('profiles').select('logout_at,gesperrt_bis').eq('id', me.id).maybeSingle(); return error ? null : data; },
    async logoutStudents(ids, bis) { const { error } = await sb.from('profiles').update({ logout_at: new Date().toISOString(), gesperrt_bis: bis || null }).in('id', ids); fail(error, UPD4('Das Abmelden hat nicht funktioniert.')); },
    async sperreAufheben(ids) { const { error } = await sb.from('profiles').update({ gesperrt_bis: null }).in('id', ids); fail(error, UPD4('Die Sperre konnte nicht aufgehoben werden.')); },
    async klassenEinstellungen(kl) { let q = sb.from('class_settings').select('*').eq('class_name', kl); if (me?.team) q = q.eq('team', me.team); const { data, error } = await q.maybeSingle(); if (error) return { hidden: [] }; return { hidden: [], ...(data || {}) }; },
    async setKlassenEinstellungen(kl, d) { const { error } = await sb.from('class_settings').upsert({ team: me?.team || 'az', class_name: kl, ...d, updated_at: new Date().toISOString() }, { onConflict: 'team,class_name' }); fail(error, 'Die Einstellung konnte nicht gespeichert werden. Ist das Datenbank-Update (supabase/7-update-teams.sql) ausgeführt?'); },
    /* Taktikraum (supabase/9-update-taktikraum.sql) */
    async trStarten(kl, min, spiel = 'alle') {
      const t = new Date().toISOString();
      await sb.from('tr_sessions').update({ ends_at: t }).eq('class_name', kl).gt('ends_at', t);
      const { data, error } = await sb.from('tr_sessions').insert(spiel && spiel !== 'alle' ? { class_name: kl, spiel } : { class_name: kl }).select().single();
      fail(error, spiel && spiel !== 'alle' ? UPD11('Der Taktikraum konnte nicht geöffnet werden.') : UPD9('Der Taktikraum konnte nicht geöffnet werden.'));
      const ende = new Date(new Date(data.started_at).getTime() + Math.min(30, Math.max(5, min)) * 60e3).toISOString();
      const r = await sb.from('tr_sessions').update({ ends_at: ende }).eq('id', data.id); fail(r.error); data.ends_at = ende;
      return data;
    },
    async trBeenden(sid) { const { data } = await sb.rpc('tr_lage', { sid }); const jetzt = data?.now || new Date().toISOString(); const { error } = await sb.from('tr_sessions').update({ ends_at: jetzt }).eq('id', sid).gt('ends_at', jetzt); fail(error); },
    async trSessions() { const { data, error } = await sb.from('tr_sessions').select('*').order('started_at', { ascending: false }).limit(50); if (error && FEHLT(error)) return null; fail(error); return data; },
    async trAktiv() {
      if (!me?.class_name) return null;
      const { data, error } = await sb.from('tr_sessions').select('*').eq('class_name', me.class_name).gt('ends_at', new Date(Date.now() - 10 * 60e3).toISOString()).order('started_at', { ascending: false }).limit(1);
      if (error) { if (!FEHLT(error)) console.warn(error); return null; }
      return data[0] || null;
    },
    async trLage(sid) { const { data, error } = await sb.rpc('tr_lage', { sid }); fail(error); return data; },
    async trRangliste(kl, nr) { const { data, error } = await sb.rpc('tr_rangliste', { kl: kl || null, nr: nr || null }); fail(error); return data; },
    async trSaisonNeu(kl) { const { data, error } = await sb.rpc('tr_saison_neu', { kl }); fail(error); return data; },
    async trEinladen(sid, gegner, sp) { const { data, error } = await sb.rpc('tr_einladen', { sid, gegner, sp }); fail(error); return data; },
    async trAntwort(pid, ja) { const { data, error } = await sb.rpc('tr_antwort', { pid, ja }); fail(error); return data; },
    async trZurueck(pid) { const { error } = await sb.rpc('tr_zurueckziehen', { pid }); fail(error); },
    async trSpiel(pid, aktiv) { const { data, error } = await sb.rpc('tr_spiel', { pid, aktiv_jetzt: !!aktiv }); fail(error); return data; },
    async trZug(pid, nr, zug, ende) { const { data, error } = await sb.rpc('tr_zug', { pid, nr, zug, ende: ende || null }); fail(error); return data; },
    async trFlotte(pid, flotte) { const { data, error } = await sb.rpc('tr_flotte', { pid, flotte }); fail(error); return data; },
    async trSchuss(pid, x, y) { const { data, error } = await sb.rpc('tr_schuss', { pid, sx: x, sy: y }); fail(error); return data; },
    async trAufgeben(pid, grund) { const { data, error } = await sb.rpc('tr_aufgeben', { pid, grund: grund || 'aufgabe' }); fail(error); return data; },
    async trInaktiv(pid) { const { data, error } = await sb.rpc('tr_inaktiv', { pid }); fail(error); return data; },
    async trRemis(pid, aktion) { const { data, error } = await sb.rpc('tr_remis', { pid, aktion }); fail(error); return data; },
    async trHangman(sid, sprache, unit, woerter, grund) { const { data, error } = await sb.rpc('tr_hangman', { sid, sprache, unit, woerter, grund }); fail(error); return data; },
    async trSizeTipp(pid, runde, faktor) { const { data, error } = await sb.rpc('tr_size_tipp', { pid, runde, faktor }); fail(error, FEHLT(error) ? UPD11('Size It Up ist noch nicht eingerichtet.') : undefined); return data; },
    async trSizeSolo(sid, prozent, grund) { const { data, error } = await sb.rpc('tr_size_solo', { sid, prozent, grund }); fail(error, FEHLT(error) ? UPD11('Size It Up ist noch nicht eingerichtet.') : undefined); return data; },
    /* Combat-Mode (supabase/8-update-combat.sql) */
    async combatStarten(kl, kompetenz, min = 15) {
      const t = new Date().toISOString();
      await sb.from('combat_sessions').update({ ends_at: t }).eq('class_name', kl).gt('ends_at', t);
      const { data, error } = await sb.from('combat_sessions').insert({ class_name: kl, kompetenz }).select().single();
      fail(error, UPD8('Der Combat konnte nicht gestartet werden.'));
      if (min < 15) { const ende = new Date(new Date(data.started_at).getTime() + min * 60e3).toISOString(); await sb.from('combat_sessions').update({ ends_at: ende }).eq('id', data.id); data.ends_at = ende; }
      return data;
    },
    async combatBeenden(sid) { const { data } = await sb.rpc('combat_lage', { sid }); const jetzt = data?.now || new Date().toISOString(); const { error } = await sb.from('combat_sessions').update({ ends_at: jetzt }).eq('id', sid).gt('ends_at', jetzt); fail(error); },
    async combatSessions() { const { data, error } = await sb.from('combat_sessions').select('*').order('started_at', { ascending: false }).limit(100); if (error && FEHLT(error)) return []; fail(error); return data; },
    async combatLoeschen(sid) { const { error } = await sb.from('combat_sessions').delete().eq('id', sid); fail(error); },
    async combatAktiv() {
      if (!me?.class_name) return null;
      const { data, error } = await sb.from('combat_sessions').select('*').eq('class_name', me.class_name).gt('ends_at', new Date(Date.now() - 10 * 60e3).toISOString()).order('started_at', { ascending: false }).limit(1);
      if (error) { if (!FEHLT(error)) console.warn(error); return null; }
      return data[0] || null;
    },
    async combatKlasse() { const { data, error } = await sb.rpc('combat_klasse'); fail(error); return data; },
    async combatLage(sid) { const { data, error } = await sb.rpc('combat_lage', { sid }); fail(error); return data; },
    async combatEinladen(sid, gegner, lvl) { const { data, error } = await sb.rpc('combat_einladen', { sid, gegner, lvl }); fail(error); return data; },
    async combatAntwort(did, ja) { const { data, error } = await sb.rpc('combat_antwort', { did, ja }); fail(error); return data; },
    async combatZurueck(did) { const { error } = await sb.rpc('combat_zurueckziehen', { did }); fail(error); },
    async combatDuell(did) { const { data, error } = await sb.rpc('combat_duell', { did }); fail(error); return data; },
    async combatZug(did, e) { const { error } = await sb.rpc('combat_zug', { did, f: e.frage, a: e.art, ok: !!e.richtig, pkt: e.punkte | 0, dauer: e.ms | 0, eingabe: String(e.antwort ?? '') }); fail(error); },
    async combatFertig(did) { const { data, error } = await sb.rpc('combat_fertig', { did }); fail(error); return data; },
    /* Aufgabeneditor */
    async eigeneAufgaben() { const { data, error } = await sb.from('eigene_aufgaben').select('*').order('updated_at', { ascending: false }); if (error) { if (/does not exist|relation|schema cache/i.test(error.message)) { const e = []; e.fehltTabelle = true; return e; } fail(error); } return data; },
    async eigeneSpeichern(r) { const { error } = await sb.from('eigene_aufgaben').upsert({ id: r.id, status: r.status, data: r.data, updated_at: new Date().toISOString() }); fail(error, 'Die Aufgabe konnte nicht gespeichert werden. Ist das Datenbank-Update (supabase/5-update-editor.sql) ausgeführt?'); },
    async eigeneLoeschen(id) { const { error } = await sb.from('eigene_aufgaben').delete().eq('id', id); fail(error); }
  };
}

/* ---------- Dialoge (statt alert/confirm) ---------- */
function dialog(html, onOk) {
  dlg.innerHTML = `<div class="dialog" role="dialog" aria-modal="true"><form class="card">${html}<div class="msg hidden" data-err></div><div class="row"><button class="btn" type="submit">OK</button><button class="btn ghost" type="button" data-x>Abbrechen</button></div></form></div>`;
  const form = dlg.querySelector('form'), close = () => (dlg.innerHTML = '');
  form.querySelector('[data-x]').onclick = close;
  form.onsubmit = async e => {
    e.preventDefault();
    try { await onOk(form); close(); }
    catch (err) { const m = form.querySelector('[data-err]'); m.textContent = err.message; m.classList.remove('hidden'); }
  };
  (form.querySelector('input') || form.querySelector('button')).focus();
}

/* ---------- Zustand und Navigation ---------- */
let api, user = null;
let rausText = ''; try { rausText = sessionStorage.getItem('zopamp-raus') || ''; sessionStorage.removeItem('zopamp-raus'); } catch (e) {}
const go = h => { if (location.hash.slice(1) === h) route(); else location.hash = h; };

function marke() {
  const t = user ? teamName(user.team) : Object.values(TEAMS).join(' · '), logo = $('.logo');
  if (logo) logo.classList.toggle('logo-alle', !user);
  if (logo && logo.lastChild?.nodeType === 3) logo.lastChild.textContent = t;
  document.title = `${t} – Lernplattform`;
}
function renderNav() {
  const h = location.hash.slice(1);
  marke();
  if (!user) { nav.innerHTML = ''; return; }
  const links = user.role === 'teacher'
    ? [['lehrer', 'Übersicht'], ['korrektur', 'Korrigieren'], ['combat', '⚔️ Combat'], ['taktik', '♟️ Taktikraum'], ['inhalte', 'Inhalte'], ['verwalten', 'Schüler verwalten'], ['editor', 'Editor']]
    : [['start', 'Meine Fächer']];
  nav.innerHTML = links.map(([k, t]) => `<a href="#${k}" class="${h === k || (k === 'editor' && h.startsWith('editor-')) ? 'on' : ''}${k === 'editor' ? ' nav-editor' : ''}">${k === 'editor' ? '✎ ' : ''}${t}</a>`).join('')
    + `<span class="who">${esc(user.display_name || user.username)}</span><button type="button" id="logout">Abmelden</button>`;
  $('#logout').onclick = async () => { await api.signOut(); user = null; clearInterval(reflexTimer); clearInterval(cbTimer); clearInterval(trTimer); location.hash = 'login'; location.reload(); };
  $('.logo').href = user.role === 'teacher' ? '#lehrer' : '#start';
}

let edZiel = null;
async function route() {
  const h = location.hash.slice(1) || '';
  /* Ungespeicherte Änderungen im Editor nicht stillschweigend verlieren */
  if (edZiel !== null) { if (h === edZiel) { edZiel = null; return; } }
  if (window.ZoPAmPEditor?.geaendert() && edAktiv && h !== edAktiv) {
    const ziel = h, zurueck = edAktiv; edZiel = zurueck; location.hash = zurueck;
    dialog('<h2>Änderungen verwerfen?</h2><p>Die Aufgabe im Editor hat ungespeicherte Änderungen. Wenn du weitergehst, gehen sie verloren.</p>', async () => { window.ZoPAmPEditor.verwerfen(); edAktiv = null; edZiel = null; go(ziel); });
    return;
  }
  edAktiv = h.startsWith('editor-') ? h : null;
  if (!user && h !== 'login') return go('login');
  if (user && (h === 'login' || h === '')) return go(user.role === 'teacher' ? 'lehrer' : 'start');
  renderNav();
  window.ZoPAmPAufgaben?.stopp();
  clearInterval(lehrerTimer);
  try {
    if (h === 'login') return viewLogin();
    if (user.role === 'teacher') {
      if (h === 'lehrer') return await viewLehrer();
      if (h === 'verwalten') return await viewVerwalten();
      if (h.startsWith('schueler-')) return await viewSchueler(h.slice(9));
      if (h === 'inhalte') return viewInhalte();
      if (h.startsWith('fach-')) return await viewFach(h.slice(5));
      if (h.startsWith('kapitel-')) return await viewKapitel(h.slice(8));
      if (h.startsWith('aufgabe-')) return await viewAufgabe(h.slice(8));
      if (h.startsWith('raum-')) return await viewRaum(h.slice(5));
      if (h === 'korrektur') return await viewKorrektur();
      if (h === 'combat') return await viewCombat();
      if (h === 'taktik') return await viewTaktik();
      if (h === 'editor') return await window.ZoPAmPEditor.liste(edCtx());
      if (h.startsWith('editor-')) return await window.ZoPAmPEditor.bearbeiten(edCtx(), h.slice(7));
      if (h === 'orden') return await viewOrden();
      if (h === 'sichtbar') return await viewSichtbar();
      if (h.startsWith('bericht-')) return await viewBericht(h.slice(8));
      if (h.startsWith('druck-')) return viewDruck(h.slice(6));
      return go('lehrer');
    }
    if (h === 'start') return await viewStart();
    if (h.startsWith('fach-')) return await viewFach(h.slice(5));
    if (h.startsWith('kapitel-')) return await viewKapitel(h.slice(8));
    if (h.startsWith('aufgabe-')) return await viewAufgabe(h.slice(8));
    if (h.startsWith('raum-')) return await viewRaum(h.slice(5));
    if (h === 'training') return await viewTraining();
    if (h === 'orden') return await viewOrden();
    if (h.startsWith('druck-')) return viewDruck(h.slice(6));
    return go('start');
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="msg">${esc(err.message)}</div>`;
  } finally { window.scrollTo(0, 0); }
}
// Auf dem Handy werden Tabellenzeilen untereinander gezeigt: jede Zelle bekommt ihren Spaltennamen.
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent.trim() || '';
  }
}).observe(document.body, { childList: true, subtree: true });

/* ====================================================================
   Trainingsheft
   Falsch gelöste Fragen kommen ins Trainingsheft und sind nach 1 Tag bereit zum Üben.
   Richtig gelöst → nach 3 Tagen nochmals. Zweimal richtig → gemeistert. Ein Fehler setzt zurück.
   ==================================================================== */
const ZA = () => window.ZoPAmPAufgaben;
const TR_TAGE = [1, 3], TR_RUNDE = 6;
const trainierbar = q => !!q && !['schreiben', 'klimadiagramm', 'rechnen', 'erzaehlung', 'portrait', 'term', 'mauer', 'spiegeln', 'diagramm'].includes(q.typ);
const zeit = d => new Date(d).toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' });
function trainingsheft(prog) {
  const E = {};
  for (const r of [...prog].sort((a, b) => a.completed_at.localeCompare(b.completed_at))) {
    const d = r.details || {}, t = r.completed_at, ant = Array.isArray(d.antworten) ? d.antworten : null;
    if (!ant) continue;
    if (r.activity_id === 'training') {
      (d.training || []).forEach((x, i) => { const e = E[x.aid + '|' + x.qi], an = ant[i]; if (!e || !an || !(an.max > 0)) return;
        if (an.punkte >= an.max) e.box++; else { e.box = 0; e.fehler++; } e.t = t; e.geuebt++; });
      continue;
    }
    const x = findeAufgabe(r.activity_id); if (!x) continue;
    if (x.a.diktat) { const sp = x.a.diktat.sprache;
      ant.forEach(an => { if (!an.satz || !(an.max > 0)) return; const aid = `dk:${sp}:${an.satz}`, key = aid + '|0', e = E[key];
        if (an.punkte < an.max) E[key] = { aid, qi: 0, box: 0, t, fehler: (e?.fehler || 0) + 1, geuebt: e?.geuebt || 0, x }; else if (e && e.box < 2) { e.box++; e.t = t; } });
      continue; }
    ant.forEach((an, qi) => {
      if (!(an.max > 0) || !trainierbar(x.a.fragen[qi])) return;
      const key = r.activity_id + '|' + qi, e = E[key];
      if (an.punkte < an.max) E[key] = { aid: r.activity_id, qi, box: 0, t, fehler: (e?.fehler || 0) + 1, geuebt: e?.geuebt || 0, x };
      else if (e && e.box < 2 && d.zaehlt !== false) { e.box++; e.t = t; }
    });
  }
  const jetzt = Date.now();
  const alle = Object.values(E).map(e => ({ ...e, faellig: new Date(e.t).getTime() + TR_TAGE[Math.min(e.box, 1)] * 864e5 }));
  const offen = alle.filter(e => e.box < 2);
  return { alle, offen, bereit: offen.filter(e => e.faellig <= jetzt).sort((a, b) => a.faellig - b.faellig), wartet: offen.filter(e => e.faellig > jetzt).sort((a, b) => a.faellig - b.faellig), gemeistert: alle.filter(e => e.box >= 2) };
}
const wannText = ms => { const d = new Date(ms), h = new Date(); const morgen = new Date(h.getFullYear(), h.getMonth(), h.getDate() + 1); return d < morgen ? `heute um ${zeit(d)}` : d < new Date(morgen.getTime() + 864e5) ? 'morgen' : d.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'numeric' }); };
function trainingPanel(th, prog) {
  const n = th.bereit.length, w = th.wartet.length, g = th.gemeistert.length;
  const proA = {}; th.offen.forEach(e => { const o = proA[e.x.a.id] ||= { x: e.x, n: 0, bereit: 0 }; o.n++; if (e.faellig <= Date.now()) o.bereit++; });
  const liste = Object.values(proA).sort((a, b) => b.bereit - a.bereit || b.n - a.n).slice(0, 6);
  return `<section class="panel tr-panel" id="trainingsheft"><div class="tr-kopf"><div><h2>Mein Trainingsheft${n ? ` <span class="reiter-n">${n} bereit</span>` : ''}</h2>
      <p class="small">${th.alle.length ? 'Fragen, die noch nicht geklappt haben, sammeln sich hier. Löse sie nach einer Pause nochmals: Zweimal richtig – und die Frage ist gemeistert.' : prog.length ? 'Super – bisher hast du alle Fragen richtig gelöst. Fragen, die nicht klappen, kommen automatisch hierher.' : 'Hier sammeln sich später die Fragen, die du noch üben solltest.'}</p></div>
      ${th.offen.length ? `<a class="btn" href="#training">${n ? `Training starten · ${Math.min(TR_RUNDE, n)} ${Math.min(TR_RUNDE, n) === 1 ? 'Frage' : 'Fragen'}` : 'Zum Trainingsheft'}</a>` : ''}</div>
    ${th.alle.length ? `<div class="tr-stand"><span class="tr-b"><b>${n}</b> bereit</span><span class="tr-w"><b>${w}</b> ${w === 1 ? 'ruht' : 'ruhen'} noch${w ? ` · nächste ${esc(wannText(th.wartet[0].faellig))}` : ''}</span><span class="tr-g"><b>${g}</b> gemeistert</span></div>` : ''}
    ${liste.length ? `<ul class="list tr-liste">${liste.map(({ x, n, bereit }) => `<li><span>${esc(x.a.titel)} <span class="small">· ${esc([x.f.name, x.t.titel].join(' · '))}</span></span><span class="small">${n} ${n === 1 ? 'Frage' : 'Fragen'}${bereit ? ` · <b>${bereit} bereit</b>` : ''}</span></li>`).join('')}</ul>` : ''}
  </section>`;
}
function kontextHtml({ a, f, t }) {
  const th = a.theorie, lt = a.lesetext;
  return `<p class="small tr-herkunft">Aus «${esc(a.titel)}» · ${esc(f.name)} · ${esc(t.titel)}${a.niveau ? ' · ' + '★'.repeat(a.niveau) : ''}</p>
    ${lt ? `<details class="tr-quelle"><summary>Text «${esc(lt.titel)}» nochmals lesen</summary>${lt.absaetze.map((p, k) => `<p><b>${k + 1}</b> ${esc(p)}</p>`).join('')}</details>` : ''}
    ${a.text ? `<details class="tr-quelle"><summary>Hörtext nachlesen</summary>${a.text.map(([sp, tx]) => `<p>${a.sprecher && Object.keys(a.sprecher).length > 1 ? `<b>${esc(a.sprecher[sp])}:</b> ` : ''}${esc(tx)}</p>`).join('')}</details>` : ''}
    ${th ? `<details class="tr-quelle"><summary>Erklärung: ${ZA().fmt(th.titel)}</summary>${ZA().bloecke(th.bloecke)}</details>` : ''}`;
}
let trainingJetzt = false;
async function viewTraining() {
  const prog = await api.myProgress(), th = trainingsheft(prog);
  let pool = th.bereit;
  if (!pool.length && trainingJetzt) pool = th.wartet;
  const kopf = `<a class="back" href="#start">← Meine Fächer</a><div class="fachkopf tr-kopfbild"><div><h1>Trainingsheft</h1><p>${th.bereit.length} bereit · ${th.wartet.length} ${th.wartet.length === 1 ? 'ruht' : 'ruhen'} noch · ${th.gemeistert.length} gemeistert</p></div>${ICON_HEFT}</div>`;
  if (!pool.length) {
    app.innerHTML = kopf + (th.wartet.length
      ? `<div class="leer"><b>Gerade ist nichts fällig.</b>${th.wartet.length} ${th.wartet.length === 1 ? 'Frage ruht' : 'Fragen ruhen'} noch. Die nächste ist ${esc(wannText(th.wartet[0].faellig))} bereit – eine Pause hilft deinem Gedächtnis.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" type="button" id="trJetzt">Trotzdem jetzt üben</button></div></div>`
      : `<div class="leer"><b>Dein Trainingsheft ist leer.</b>${th.gemeistert.length ? `Du hast schon ${th.gemeistert.length} ${th.gemeistert.length === 1 ? 'Frage' : 'Fragen'} gemeistert. ` : ''}Sobald eine Frage nicht klappt, kommt sie hierher.</div>`);
    $('#trJetzt')?.addEventListener('click', () => { trainingJetzt = true; viewTraining(); });
    return;
  }
  const wahl = [], aids = new Set();
  for (const e of pool) if (wahl.length < TR_RUNDE && !aids.has(e.aid)) { wahl.push(e); aids.add(e.aid); }
  for (const e of pool) if (wahl.length < TR_RUNDE && !wahl.includes(e)) wahl.push(e);
  const fragen = wahl.map(e => { const x = e.x;
    if (e.aid.startsWith('dk:')) { const [, sp, id] = e.aid.split(':'); return { typ: 'diktat', frage: sp === 'en' ? 'Dictation: write the sentence you hear.' : 'Diktat: Schreibe den Satz, den du hörst.', satz: dkSatz(sp, id), satzId: id, sprache: sp, tempo: 0.85, kontext: `<p class="small tr-herkunft">Aus «${esc(x.a.titel)}» · ${esc(x.f.name)}</p>` }; }
    const q = { ...x.a.fragen[e.qi] };
    q.tipp = ZA().tippStufen(q, x.a); q.kontext = kontextHtml(x);
    if (x.f.id === 'english') q.sprache = 'en'; else if (x.f.id === 'franzoesisch') q.sprache = 'fr';
    return q; });
  app.innerHTML = kopf + `<p class="small tr-info">${trainingJetzt && !th.bereit.length ? 'Vorzeitiges Training: Diese Fragen wären erst später fällig.' : `${wahl.length} ${wahl.length === 1 ? 'Frage' : 'Fragen'} aus deinem Trainingsheft. Lösungen siehst du gleich nach dem Abgeben.`}</p><div id="aufgabe"></div>`;
  ZA().render($('#aufgabe'), { id: 'training', titel: 'Trainingsheft', fragen }, {
    training: wahl.map(e => ({ aid: e.aid, qi: e.qi })), versuch: 1,
    speichern: r => api.saveResult({ subject: 'training', activity_id: 'training', activity_title: 'Trainingsheft', ...r }),
    weiter: () => { trainingJetzt = false; viewTraining(); window.scrollTo(0, 0); }
  });
}
const ICON_HEFT = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h32a4 4 0 0 1 4 4v44H18a4 4 0 0 1-4-4z"/><path d="M14 52a4 4 0 0 1 4-4h32M22 18h20M22 26h14"/><path d="M40 34l4 4 8-9"/></svg>';

/* ====================================================================
   Dein nächster Schritt (nach jeder Aufgabe)
   ==================================================================== */
function naechsterSchritt(x, prog) {
  const { a, f, t, pfad } = x;
  const alle = (t.aufgaben || []).filter(b => b.id !== a.id);
  const geloest = new Set(prog.map(r => r.activity_id));
  const thema = b => a.raum ? b.raum === a.raum : (b.thema || '') === (a.thema || '');
  const nv = a.niveau || 0, max = nivListe(t).length;
  const offen = b => !geloest.has(b.id);
  const finde = (...bed) => { for (const b of bed) { const z = alle.find(b); if (z) return z; } return null; };
  return (pc, nurFrei) => {
    let z = null, text;
    if (nurFrei || pc >= 85) {
      if (nv && nv < max) z = finde(b => offen(b) && thema(b) && b.niveau === nv + 1, b => offen(b) && b.niveau === nv + 1);
      if (z) text = nurFrei ? 'Dein Text ist abgegeben. Bereit für mehr? Probier das nächste Niveau.' : 'Stark gelöst! Du bist bereit für das nächste Niveau.';
      else { z = finde(b => offen(b) && thema(b) && b.niveau === nv, b => offen(b) && b.niveau === nv, b => offen(b) && thema(b), b => offen(b));
        text = z ? (nv && nv >= max && !nurFrei ? 'Stark! Du arbeitest schon auf dem höchsten Niveau – hier ist die nächste Herausforderung.' : 'Weiter so! Hier ist deine nächste Aufgabe.') : 'Du hast alle Aufgaben in diesem Kapitel bearbeitet. Super gemacht!'; }
    } else if (pc >= 50) {
      z = finde(b => offen(b) && thema(b) && b.niveau === nv, b => offen(b) && b.niveau === nv);
      text = z ? 'Gut unterwegs. Festige dein Niveau mit einer weiteren Aufgabe – danach steigst du auf.' : 'Gut unterwegs. Versuche diese Aufgabe nochmals, dann klappt es noch besser.';
    } else {
      if (nv > 1) z = finde(b => offen(b) && thema(b) && b.niveau === nv - 1, b => thema(b) && b.niveau === nv - 1, b => offen(b) && b.niveau === nv - 1);
      text = z ? 'Mach einen Schritt zurück: Mit einer etwas leichteren Aufgabe wirst du sicherer. Danach versuchst du diese hier nochmals.'
        : (a.theorie || a.lesetext || t.einleitung ? 'Lies die Erklärung oder den Text nochmals in Ruhe und versuche es dann erneut – die Tipps helfen dir.' : 'Versuche es gleich nochmals – die Tipps helfen dir dabei.');
    }
    return `<div class="naechster"><span class="small">Dein nächster Schritt</span><p>${text}</p>
      ${z ? `<div class="row"><a class="btn sm" href="#aufgabe-${esc(z.id)}">${z.niveau ? '★'.repeat(z.niveau) + ' ' : ''}${esc(z.titel)} →</a></div>` : ''}
      ${!nurFrei && pc < 100 ? '<p class="small">Fragen, die noch nicht geklappt haben, kommen in dein <a href="#start">Trainingsheft</a>.</p>' : ''}</div>`;
  };
}

/* ====================================================================
   Reflexion: Die Lehrperson startet sie für eine ganze Klasse.
   Die Kinder sehen die Fragen sofort (Abfrage alle 20 Sekunden), auch mitten in einer Aufgabe.
   ==================================================================== */
let reflexTimer = null, reflexOffen = false;
function reflexionBeobachten() {
  clearInterval(reflexTimer);
  if (user?.role !== 'student') return;
  if (!store.get('zopamp-login:' + user.id, null)) store.set('zopamp-login:' + user.id, new Date().toISOString());
  reflexTimer = setInterval(pruefeReflexion, 17000);
  pruefeReflexion();
}
async function pruefeReflexion() {
  if (!user || user.role !== 'student' || document.hidden) return;
  try { const st = await api.meinStatus(); const seit = store.get('zopamp-login:' + user.id, null);
    const gesperrt = st?.gesperrt_bis && new Date(st.gesperrt_bis) > new Date();
    if (st && (gesperrt || (st.logout_at && (!seit || new Date(st.logout_at) > new Date(seit))))) return rauswerfen(gesperrt ? `Deine Lehrperson hat dich abgemeldet. Anmelden ist wieder ab ${zeit(st.gesperrt_bis)} Uhr möglich.` : 'Deine Lehrperson hat dich abgemeldet.');
  } catch (e) { console.warn(e); }
  if (reflexOffen) return;
  try { const r = await api.reflexionAktiv(); if (r && !reflexOffen) zeigeReflexion(r); } catch (e) { console.warn(e); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) pruefeReflexion(); });
async function rauswerfen(text) {
  clearInterval(reflexTimer); ZA()?.stopp();
  try { await api.signOut(); } catch (e) {}
  try { sessionStorage.setItem('zopamp-raus', text); } catch (e) {}
  user = null; location.hash = 'login'; location.reload();
}
/* Lehrperson: einzelne Kinder oder eine ganze Klasse abmelden (Black Out) */
function rauswerfenDialog(ks, titel, danach) {
  dialog(`<h2>${esc(titel)}</h2><p>${ks.length === 1 ? `${esc(ks[0].display_name || ks[0].username)} wird` : `Alle ${ks.length} Kinder werden`} innert etwa 15 Sekunden abgemeldet – auch mitten in einer Aufgabe. Geschriebene Texte bleiben als Entwurf auf dem Gerät erhalten.</p>
    <label>Wieder anmelden möglich<select name="bis"><option value="0">sofort</option><option value="10">nach 10 Minuten</option><option value="30">nach 30 Minuten</option><option value="60">nach 1 Stunde</option><option value="tag">erst morgen</option></select></label>`,
    async f => { const v = f.bis.value, bis = v === '0' ? null : v === 'tag' ? (() => { const d = new Date(); d.setHours(24, 0, 0, 0); return d.toISOString(); })() : new Date(Date.now() + +v * 60e3).toISOString();
      await api.logoutStudents(ks.map(s => s.id), bis); toast(ks.length === 1 ? `${ks[0].display_name || ks[0].username} wird abgemeldet` : `Black Out: ${ks.length} Kinder werden abgemeldet`); danach?.(); });
}
const RF_MIN_WOERTER = 14, RF_ZIELE_MAX = 3;
const rfWoerter = t => (String(t || '').match(/\p{L}[\p{L}\p{N}'’-]*/gu) || []).length;
/* Kompetenzen = Kapitel bzw. Unterkapitel mit Aufgaben (ohne Ghost Race) */
function rfKompetenzen() {
  return FAECHER.map(f => ({ id: f.id, name: f.name, komp: kapitelBaum(f.themen).filter(p => { const k = p[p.length - 1]; return !k.sprint && !unter(k).length && ((k.aufgaben || []).length || k.diktat || k.ausstellung); })
    .map(p => ({ key: kapitelKey(f, p), titel: (f.themen.filter(k => !k.sprint).length === 1 && p.length > 1 ? p.slice(1) : p).map(k => k.titel).join(' › ') })) })).filter(f => f.komp.length);
}
const rfZiele = x => (Array.isArray(x.naechste_woche) ? x.naechste_woche : []).map(z => `${z.fach} · ${z.titel}`).join('; ');
async function zeigeReflexion(r) {
  reflexOffen = true; ZA()?.stopp();
  let heute = [];
  try { const h = new Date().toDateString(); heute = [...new Set((await api.myProgress()).filter(p => new Date(p.completed_at).toDateString() === h).map(p => p.activity_title).filter(Boolean))].slice(0, 8); } catch (e) {}
  const box = document.createElement('div');
  box.className = 'reflex-overlay';
  box.innerHTML = `<form class="reflex card" role="dialog" aria-modal="true" aria-labelledby="rfT" novalidate>
    <span class="reflex-tag">Reflexion</span><h2 id="rfT">Kurz innehalten</h2>
    <p class="small">Deine Lehrperson bittet dich um eine kurze Reflexion. Deine Arbeit ist sicher – danach geht es genau dort weiter, wo du warst.</p>
    <label>An was habe ich gearbeitet?<textarea name="gearbeitet" rows="2" maxlength="500"></textarea></label>
    ${heute.length ? `<div class="reflex-chips"><span class="small">Heute bearbeitet – antippen zum Einfügen:</span>${heute.map(h => `<button type="button" class="sch-chip">${esc(h)}</button>`).join('')}</div>` : ''}
    <label>Was habe ich heute gelernt?<textarea name="gelernt" rows="3" maxlength="800"></textarea><span class="small rf-wz" data-wz="gelernt"></span></label>
    <fieldset class="reflex-sterne"><legend>Wie gut sind mir die Übungen gelungen?</legend>
      <div class="rs-reihe">${[1, 2, 3, 4, 5, 6].map(n => `<label title="${n} von 6"><input type="radio" name="sterne" value="${n}"><span>${STERN}<b>${n}</b></span></label>`).join('')}</div>
      <p class="small">1 = gar nicht gut · 6 = sehr gut</p></fieldset>
    <label>Was ist mir nicht gut gelungen?<textarea name="nicht" rows="3" maxlength="800"></textarea><span class="small rf-wz" data-wz="nicht"></span></label>
    <fieldset class="reflex-ziel"><legend>An was möchtest du nächste Woche arbeiten?</legend>
      <p class="small">Wähle ein Fach und dann 1 bis ${RF_ZIELE_MAX} Kompetenzen.</p>
      <select name="zfach" aria-label="Fach"><option value="">Fach wählen …</option>${rfKompetenzen().map(f => `<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('')}</select>
      <div class="rz-liste" role="group" aria-label="Kompetenzen"></div>
      <div class="rz-wahl" aria-live="polite"></div></fieldset>
    <div class="msg hidden" data-err></div><button class="btn" type="submit">Reflexion abschicken</button></form>`;
  document.body.appendChild(box);
  const fm = box.querySelector('form'), err = fm.querySelector('[data-err]');
  fm.querySelectorAll('.reflex-chips .sch-chip').forEach(b => b.onclick = () => { const t = fm.gearbeitet; t.value = (t.value.trim() ? t.value.trim() + ', ' : '') + b.textContent; t.focus(); });
  fm.querySelectorAll('input[name=sterne]').forEach(i => i.onchange = () => fm.querySelectorAll('.rs-reihe label').forEach((l, k) => l.classList.toggle('voll', k < +i.value)));
  setTimeout(() => fm.gearbeitet.focus(), 50);
  /* Mindestwortzahl live anzeigen */
  const wzZeigen = n => { const el = fm.querySelector(`[data-wz="${n}"]`), k = rfWoerter(fm[n].value); el.textContent = `${k} von mindestens ${RF_MIN_WOERTER} Wörtern`; el.classList.toggle('ok', k >= RF_MIN_WOERTER); };
  ['gelernt', 'nicht'].forEach(n => { fm[n].addEventListener('input', () => wzZeigen(n)); wzZeigen(n); });
  /* Ziele für nächste Woche: Fach wählen, dann Kompetenzen antippen */
  const ziele = [], KOMP = rfKompetenzen();
  const zielZeigen = () => {
    const f = KOMP.find(x => x.id === fm.zfach.value);
    fm.querySelector('.rz-liste').innerHTML = f ? f.komp.map(k => `<button type="button" class="rz-chip" data-key="${esc(k.key)}" aria-pressed="${ziele.some(z => z.key === k.key)}">${esc(k.titel)}</button>`).join('') : '';
    fm.querySelector('.rz-wahl').innerHTML = ziele.length ? `<span class="small">Deine Auswahl:</span>${ziele.map(z => `<span class="rz-gewaehlt">${esc(z.fach)} · ${esc(z.titel)}<button type="button" data-weg="${esc(z.key)}" aria-label="${esc(z.titel)} entfernen">✕</button></span>`).join('')}` : '';
  };
  fm.zfach.onchange = zielZeigen;
  fm.querySelector('.rz-liste').addEventListener('click', e => { const b = e.target.closest('.rz-chip'); if (!b) return;
    const f = KOMP.find(x => x.id === fm.zfach.value), k = f.komp.find(x => x.key === b.dataset.key), i = ziele.findIndex(z => z.key === k.key);
    if (i >= 0) ziele.splice(i, 1); else if (ziele.length >= RF_ZIELE_MAX) { err.textContent = `Du kannst höchstens ${RF_ZIELE_MAX} Kompetenzen wählen. Entferne zuerst eine.`; err.classList.remove('hidden'); return; } else ziele.push({ key: k.key, fach: f.name, titel: k.titel });
    err.classList.add('hidden'); zielZeigen(); });
  fm.querySelector('.rz-wahl').addEventListener('click', e => { const b = e.target.closest('[data-weg]'); if (!b) return; ziele.splice(ziele.findIndex(z => z.key === b.dataset.weg), 1); zielZeigen(); });
  fm.onsubmit = async e => {
    e.preventDefault();
    const st = fm.querySelector('input[name=sterne]:checked'), w = { gearbeitet: fm.gearbeitet.value.trim(), gelernt: fm.gelernt.value.trim(), nicht_gelungen: fm.nicht.value.trim() };
    const fehlt = [!w.gearbeitet && 'woran du gearbeitet hast', rfWoerter(w.gelernt) < RF_MIN_WOERTER && `was du gelernt hast (mindestens ${RF_MIN_WOERTER} Wörter)`, !st && 'wie gut es dir gelungen ist (Sterne)', rfWoerter(w.nicht_gelungen) < RF_MIN_WOERTER && `was nicht gut gelungen ist (mindestens ${RF_MIN_WOERTER} Wörter)`, !ziele.length && 'woran du nächste Woche arbeiten möchtest'].filter(Boolean);
    if (fehlt.length) { err.textContent = `Bitte noch ausfüllen: ${fehlt.join(', ')}.`; err.classList.remove('hidden'); return; }
    fm.querySelector('button[type=submit]').disabled = true;
    try { await api.reflexionSenden(r.id, { ...w, sterne: +st.value, naechste_woche: ziele.map(z => ({ fach: z.fach, titel: z.titel, key: z.key })) }); box.remove(); reflexOffen = false; toast('Danke! Deine Reflexion ist gespeichert.'); }
    catch (ex) { err.textContent = ex.message; err.classList.remove('hidden'); fm.querySelector('button[type=submit]').disabled = false; }
  };
}
/* Lehrperson: Reflexions-Panel einer Klasse */
function reflexPanel(kl, runden, antworten, ks) {
  const meine = runden.filter(r => r.class_name === kl);
  const aktiv = meine.find(r => !r.ended_at && Date.now() - new Date(r.started_at) < REFLEX_DAUER);
  const ant = rid => antworten.filter(a => a.runde_id === rid);
  const nm = id => { const s = ks.find(x => x.id === id); return s ? (s.display_name || s.username) : 'Gelöschtes Konto'; };
  const schnitt = rid => { const l = ant(rid); return l.length ? (l.reduce((s, a) => s + (+a.sterne || 0), 0) / l.length).toFixed(1).replace('.', ',') : '–'; };
  const tabelle = rid => { const l = ant(rid); return l.length ? `<div class="scroll"><table class="stack rf-tab"><thead><tr><th>Name</th><th>Gearbeitet an</th><th>Gelernt</th><th>Gelungen</th><th>Nicht gelungen</th><th>Nächste Woche</th></tr></thead><tbody>${l.map(a => `<tr><td><b>${esc(nm(a.user_id))}</b></td><td>${esc(a.gearbeitet)}</td><td>${esc(a.gelernt)}</td><td><span class="rf-st" title="${a.sterne} von 6">${'★'.repeat(a.sterne)}<span class="leer">${'★'.repeat(6 - a.sterne)}</span></span></td><td>${esc(a.nicht_gelungen)}</td><td>${esc(rfZiele(a)) || '–'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="small">Noch keine Antworten.</p>'; };
  const fehlt = aktiv ? ks.filter(s => !ant(aktiv.id).some(a => a.user_id === s.id)) : [];
  return `<section class="panel reflex-panel" id="reflexPanel"><div class="klasse-kopf"><h2>Reflexion</h2>${aktiv ? `<div class="row"><button class="btn ghost" type="button" id="rfAkt">Aktualisieren</button><button class="btn" type="button" id="rfStopp" data-id="${esc(aktiv.id)}">Reflexion beenden</button></div>` : `<button class="btn" type="button" id="rfStart">Reflexion jetzt starten</button>`}</div>
    ${aktiv ? `<p class="reflex-live"><span class="punkt" aria-hidden="true"></span>Läuft seit ${esc(zeit(aktiv.started_at))} Uhr · <b>${ant(aktiv.id).length} von ${ks.length}</b> haben geantwortet</p>
      <div class="rf-runde offen"><p class="small">Ø ${schnitt(aktiv.id)} von 6 Sternen</p>${tabelle(aktiv.id)}${fehlt.length ? `<p class="small"><b>Noch offen:</b> ${fehlt.map(s => esc(s.display_name || s.username)).join(', ')}</p>` : ''}</div>`
      : `<p class="small">Ein Klick genügt: Bei allen Kindern der Klasse erscheinen sofort fünf Reflexionsfragen – auch wenn sie gerade an einer Aufgabe arbeiten. Ihre Arbeit bleibt erhalten.</p>`}
    ${meine.filter(r => r !== aktiv).slice(0, 6).map(r => `<details class="rf-runde"><summary>${esc(datum(r.started_at))} · ${ant(r.id).length} ${ant(r.id).length === 1 ? 'Antwort' : 'Antworten'} · Ø ${schnitt(r.id)} Sterne</summary>${tabelle(r.id)}</details>`).join('')}
  </section>`;
}
let lehrerTimer = null;
function reflexPanelBinden(kl, ks) {
  const neu = async () => { const [runden, antworten] = await Promise.all([api.reflexionRunden().catch(() => []), api.reflexionAntworten().catch(() => [])]); const p = $('#reflexPanel'); if (!p) return; p.outerHTML = reflexPanel(kl, runden, antworten, ks); reflexPanelBinden(kl, ks); };
  $('#rfStart')?.addEventListener('click', () => dialog(`<h2>Reflexion für Klasse ${esc(kl)} starten?</h2><p>Alle Kinder der Klasse, die gerade angemeldet sind, sehen innert etwa 20 Sekunden die fünf Reflexionsfragen. Wer später einloggt, sieht sie ebenfalls (höchstens 3 Stunden lang).</p>`, async () => { await api.reflexionStarten(kl); toast('Reflexion gestartet'); await neu(); }));
  $('#rfStopp')?.addEventListener('click', async e => { await api.reflexionBeenden(e.currentTarget.dataset.id); toast('Reflexion beendet'); await neu(); });
  $('#rfAkt')?.addEventListener('click', neu);
  clearInterval(lehrerTimer);
  if ($('#rfStopp')) lehrerTimer = setInterval(() => { if (location.hash !== '#lehrer' || !$('#reflexPanel')) { clearInterval(lehrerTimer); return; } neu(); }, 15000);
}

/* ====================================================================
   Auffälligkeiten (für die Lehrperson)
   ==================================================================== */
function auffaelligkeiten(r, vonUser) {
  const f = [], d = r.details || {};
  if (nebenbei(r)) return f;
  const dauer = r.dauer ?? d.dauer, x = findeAufgabe(r.activity_id), nq = x?.a.fragen.length || d.antworten?.length || 5, p = pct(r);
  if (dauer != null && p != null && dauer < Math.max(20, nq * 5)) f.push({ k: 'schnell', t: `Sehr schnell abgegeben: ${dauer} s für ${nq} ${nq === 1 ? 'Frage' : 'Fragen'}` });
  if (vonUser && p != null && p < 60) { const n = vonUser.filter(y => y.activity_id === r.activity_id && y.id !== r.id && Math.abs(new Date(y.completed_at) - new Date(r.completed_at)) < 15 * 60e3).length; if (n >= 2) f.push({ k: 'raten', t: `${n + 1} Versuche innert 15 Minuten mit wenig Punkten – geraten?` }); }
  if (Array.isArray(d.antworten) && d.antworten.length >= 3) { const leer = d.antworten.filter(a => !a.antwort || a.antwort === '–').length; if (leer / d.antworten.length >= 0.5) f.push({ k: 'leer', t: `${leer} von ${d.antworten.length} Antworten leer` }); }
  if (d.gehoert === 0 && x?.a.text) f.push({ k: 'nichtgehoert', t: 'Hörtext nie ganz angehört' });
  return f;
}
const flagTags = l => l.map(x => `<span class="flag ${x.k}" title="${esc(x.t)}">⚑ ${esc(x.t)}</span>`).join('');

/* ====================================================================
   Heatmap: Kinder × Kapitel
   ==================================================================== */
let hmFach = store.get('zopamp-hm', '');
function heatmapSpalten(fid) {
  if (!fid || !fach(fid)) return FAECHER.filter(f => aufgabenVon(f).length).map(f => ({ label: KURZ[f.id] || f.name, titel: f.name, ids: new Set(aufgabenVon(f).map(a => a.id)), g: 0, gTitel: '' }));
  const f = fach(fid), out = [];
  /* Spalten nach Kapitel gruppiert: Unterkapitel bilden eine Gruppe unter ihrem Kapitel */
  f.themen.forEach((t, g) => { const uk = unter(t);
    if (uk.length) {
      const eigene = (t.aufgaben || []).map(a => a.id);
      if (eigene.length) out.push({ label: 'Allgemein', titel: `${t.titel} › Allgemein`, ids: new Set(eigene), g, gTitel: t.titel });
      /* auch Unterkapitel ohne Aufgaben (z. B. Erzählung, Portrait), damit die Struktur vollständig ist */
      uk.filter(u => !u.sprint).forEach(u => { const ids = aufgabenIn(u).map(a => a.id); out.push({ label: u.titel, titel: `${t.titel} › ${u.titel}`, ids: new Set(ids), g, gTitel: t.titel }); });
    } else { const ids = aufgabenIn(t).map(a => a.id); if (ids.length) out.push({ label: t.titel, titel: t.titel, ids: new Set(ids), g, gTitel: t.titel }); } });
  return out;
}
function heatmapHtml(ks, prog) {
  const sp = heatmapSpalten(hmFach);
  const best = {}, letzte = {};
  for (const r of prog) { if (!letzte[r.user_id] || r.completed_at > letzte[r.user_id]) letzte[r.user_id] = r.completed_at; const p = pct(r); if (p == null || r.subject === 'training') continue; const k = r.user_id + '|' + r.activity_id; best[k] = Math.max(best[k] ?? 0, p); }
  const stufe = m => m >= 85 ? 5 : m >= 70 ? 4 : m >= 55 ? 3 : m >= 40 ? 2 : 1;
  const zelle = (s, c) => { if (!c.ids.size) return `<td class="hm-z keine" title="${esc(c.titel)}: noch keine Aufgaben">–</td>`;
    const w = [...c.ids].map(id => best[s.id + '|' + id]).filter(v => v != null);
    if (!w.length) return `<td class="hm-z leer" title="${esc(s.display_name || s.username)} · ${esc(c.titel)}: noch nichts gelöst">·</td>`;
    const m = Math.round(w.reduce((a, b) => a + b, 0) / w.length);
    return `<td class="hm-z h${stufe(m)}" title="${esc(s.display_name || s.username)} · ${esc(c.titel)}: Ø ${m} % · ${w.length} von ${c.ids.size} Aufgaben"><b>${m}</b><small>${w.length}/${c.ids.size}</small></td>`; };
  const tage = id => letzte[id] ? Math.floor((Date.now() - new Date(letzte[id])) / 864e5) : null;
  const gruppen = []; sp.forEach(c => { const l = gruppen[gruppen.length - 1]; if (l && l.g === c.g) l.cols.push(c); else gruppen.push({ g: c.g, titel: c.gTitel, cols: [c] }); });
  gruppen.forEach(gr => { gr.einzeln = gr.cols.length === 1 && gr.cols[0].label === gr.titel; });
  const gruppiert = !!hmFach && gruppen.length > 1;
  return `<section class="panel hm-panel"><div class="klasse-kopf"><h2>Heatmap</h2><span class="small">Ø bestes Ergebnis pro ${hmFach ? 'Kapitel' : 'Fach'} · klein: gelöste von allen Aufgaben</span></div>
    <div class="chips" role="group" aria-label="Fach wählen"><button type="button" class="chip ${!hmFach ? 'on' : ''}" data-hm="">Alle Fächer</button>${FAECHER.filter(f => aufgabenVon(f).length).map(f => `<button type="button" class="chip ${hmFach === f.id ? 'on' : ''}" data-hm="${f.id}">${esc(f.name)}</button>`).join('')}</div>
    ${sp.length ? `<div class="scroll hm-scroll"><table class="hm${gruppiert ? ' hm-gruppen' : ''}"><thead>${gruppiert ? `<tr><th class="hm-name" rowspan="2">Name</th>${gruppen.map((gr, i) => `${i ? '<th class="hm-trenn" rowspan="2" aria-hidden="true"></th>' : ''}${gr.einzeln ? `<th class="hm-k" rowspan="2" title="${esc(gr.cols[0].titel)}"><span>${esc(gr.cols[0].label)}</span></th>` : `<th class="hm-gk" colspan="${gr.cols.length}" title="${esc(gr.titel)}">${esc(gr.titel)}</th>`}`).join('')}<th class="hm-akt" rowspan="2">Zuletzt aktiv</th></tr>
      <tr class="hm-r2">${gruppen.filter(gr => !gr.einzeln).map(gr => gr.cols.map(c => `<th class="hm-k" title="${esc(c.titel)}"><span>${esc(c.label)}</span></th>`).join('')).join('')}</tr>`
      : `<tr><th class="hm-name">Name</th>${sp.map(c => `<th class="hm-k" title="${esc(c.titel)}"><span>${esc(c.label)}</span></th>`).join('')}<th class="hm-akt">Zuletzt aktiv</th></tr>`}</thead><tbody>
      ${ks.map(s => { const t = tage(s.id); return `<tr><th class="hm-name"><a href="#schueler-${esc(s.id)}">${esc(s.display_name || s.username)}</a></th>${gruppen.map((gr, i) => `${i ? '<td class="hm-trenn" aria-hidden="true"></td>' : ''}${gr.cols.map(c => zelle(s, c)).join('')}`).join('')}<td class="hm-akt ${t == null || t > 7 ? 'inaktiv' : ''}">${t == null ? 'noch nie' : t === 0 ? 'heute' : t === 1 ? 'gestern' : `vor ${t} Tagen`}</td></tr>`; }).join('')}
    </tbody></table></div>
    <div class="hm-legende"><span class="hm-z h1">&lt; 40</span><span class="hm-z h2">40–54</span><span class="hm-z h3">55–69</span><span class="hm-z h4">70–84</span><span class="hm-z h5">≥ 85 %</span><span class="hm-z leer">· noch nichts</span><span class="hm-akt inaktiv">länger als 7 Tage inaktiv</span></div>`
      : '<p class="small">In diesem Fach gibt es noch keine Aufgaben.</p>'}
  </section>`;
}

/* ====================================================================
   Korrekturstapel: freie Texte nacheinander lesen, Rückmeldung geben, Punkte anpassen
   ==================================================================== */
const BAUSTEINE_STD = ['Sehr gut gelöst – weiter so!', 'Antworte in ganzen Sätzen.', 'Begründe deine Antwort mit einem Beispiel aus dem Text.', 'Achte auf die Gross- und Kleinschreibung.', 'Achte auf die Zeitform.', 'Lies die Aufgabenstellung nochmals genau.', 'Schreibe etwas ausführlicher.', 'Dein Text ist klar gegliedert.'];
const bausteine = () => store.get('zopamp-bausteine', BAUSTEINE_STD);
const hatText = a => a.fragen.some(q => q.typ === 'schreiben' || q.typ === 'offen' || q.typ === 'erzaehlung' || q.typ === 'portrait');
/* Ein Text gilt als korrigiert, wenn die Lehrperson eine Rückmeldung geschrieben ODER ihn mit «Speichern» als angeschaut markiert hat (z. B. nur Punkte vergeben) */
const kzErledigt = r => !!(r.feedback || r.gesehen || r.details?.gesehen);
let kzStand = store.get('zopamp-korrektur', { kl: '', aid: '', alle: false, versuche: false });
async function viewKorrektur() {
  app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  const [students, prog] = await Promise.all([api.students(), api.allProgress()]);
  const klassen = [...new Set(students.map(s => s.class_name || ''))].sort();
  if (!klassen.includes(kzStand.kl)) kzStand.kl = klassen[0] ?? '';
  const ks = students.filter(s => (s.class_name || '') === kzStand.kl), ids = new Set(ks.map(s => s.id));
  const tasks = alleAufgaben().filter(x => hatText(x.a));
  const latest = l => { const m = {}; l.forEach(r => { if (!m[r.user_id] || r.completed_at > m[r.user_id].completed_at) m[r.user_id] = r; }); return Object.values(m); };
  const zaehlen = aid => { const l = prog.filter(r => r.activity_id === aid && ids.has(r.user_id)); const ll = kzStand.versuche ? l : latest(l); return { total: ll.length, offen: ll.filter(r => !kzErledigt(r)).length }; };
  const mit = tasks.map(x => ({ x, ...zaehlen(x.a.id) })).filter(o => o.total);
  if (kzStand.aid && !mit.some(o => o.x.a.id === kzStand.aid)) kzStand.aid = '';
  store.set('zopamp-korrektur', kzStand);
  app.innerHTML = `<div class="hello"><div><h1>Korrigieren</h1><p>Texte und offene Antworten nacheinander lesen, Rückmeldungen schreiben und Punkte anpassen.</p></div></div>
    <div class="klassen" role="tablist">${klassen.map(k => `<button type="button" class="klasse-k kz-kl ${k === kzStand.kl ? 'on' : ''}" data-kl="${esc(k)}"><span class="klasse-n">${k ? 'Klasse ' + esc(k) : 'Ohne Klasse'}</span></button>`).join('')}</div>
    <section class="panel"><h2>Aufgaben mit Texten</h2>
      <label class="opt"><input type="checkbox" id="kzVers" ${kzStand.versuche ? 'checked' : ''}><span>Alle Versuche zeigen (sonst nur den neusten pro Kind)</span></label>
      ${mit.length ? `<ul class="list kz-liste">${mit.sort((a, b) => b.offen - a.offen).map(o => `<li class="${o.x.a.id === kzStand.aid ? 'on' : ''}"><span><b>${esc(o.x.a.titel)}</b> <span class="small">· ${esc([o.x.f.name, o.x.t.titel].join(' · '))}</span></span><span class="row"><span class="small">${o.offen ? `<b class="low">${o.offen} nicht korrigiert</b> · ` : ''}${o.total} abgegeben</span><button class="btn sm ${o.offen ? '' : 'ghost'}" type="button" data-aid="${esc(o.x.a.id)}">${o.offen ? 'Korrigieren' : 'Ansehen'}</button></span></li>`).join('')}</ul>`
        : '<p class="small">In dieser Klasse wurden noch keine Texte oder offenen Antworten abgegeben.</p>'}
    </section><div id="kzStapel"></div>`;
  app.querySelectorAll('.kz-kl').forEach(b => b.onclick = () => { kzStand.kl = b.dataset.kl; kzStand.aid = ''; viewKorrektur(); });
  $('#kzVers').onchange = e => { kzStand.versuche = e.target.checked; viewKorrektur(); };
  app.querySelectorAll('[data-aid]').forEach(b => b.onclick = () => { kzStand.aid = b.dataset.aid; store.set('zopamp-korrektur', kzStand); app.querySelectorAll('.kz-liste li').forEach(li => li.classList.toggle('on', li.contains(b))); stapel(); });
  async function stapel() {
    const box = $('#kzStapel'); box.innerHTML = '<p class="small">Texte werden geladen …</p>';
    const x = findeAufgabe(kzStand.aid);
    let rs = (await api.resultsForActivity(kzStand.aid)).filter(r => ids.has(r.user_id));
    if (!kzStand.versuche) rs = latest(rs);
    rs.sort((a, b) => (kzErledigt(a) - kzErledigt(b)) || a.completed_at.localeCompare(b.completed_at));
    const nur = rs.filter(r => !kzErledigt(r));
    let liste = kzStand.alle || !nur.length ? rs : nur, i = 0;
    const name = id => { const s = ks.find(z => z.id === id); return s ? (s.display_name || s.username) : '?'; };
    const zeige = () => {
      if (!liste.length) { box.innerHTML = '<div class="leer"><b>Keine Texte vorhanden.</b></div>'; return; }
      if (i >= liste.length) { box.innerHTML = `<div class="leer kz-fertig"><b>Fertig – alle ${liste.length} Texte durchgesehen ✓</b><div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" type="button" id="kzNeu">Nochmals von vorne</button></div></div>`; $('#kzNeu').onclick = () => { i = 0; zeige(); }; return; }
      const r = liste[i], d = r.details || {}, ant = Array.isArray(d.antworten) ? d.antworten : [];
      const typ = (a, k) => a.typ || x?.a.fragen[k]?.typ;
      box.innerHTML = `<section class="panel kz-karte"><div class="kz-nav"><span class="small">${i + 1} von ${liste.length}${nur.length && !kzStand.alle ? ' noch nicht korrigiert' : ''}</span>
        <label class="opt kz-alle"><input type="checkbox" id="kzAlle" ${kzStand.alle ? 'checked' : ''}><span>auch bereits korrigierte Texte</span></label></div>
        <h2>${esc(name(r.user_id))} <span class="small">· ${esc(x?.a.titel || r.activity_title)} · ${esc(datum(r.completed_at))}${d.versuch ? ` · ${d.versuch}. Versuch` : ''}${d.dauer != null ? ` · ${Math.round(d.dauer / 60)} Min.` : ''}</span></h2>
        ${flagTags(auffaelligkeiten(r))}
        ${d.vorwissen ? `<div class="antw-vw"><span class="small">Vorwissen</span><p>${esc(d.vorwissen)}</p></div>` : ''}
        <ol class="antw kz-antw">${ant.map((a, k) => { const t = typ(a, k), text = t === 'schreiben' || t === 'offen' || t === 'erzaehlung' || t === 'portrait'; return `<li class="${text ? 'kz-text' : 'kz-auto'}"><p class="small">${esc(a.frage)}</p><p class="kz-a">${esc(a.antwort)}</p>
          ${a.max > 0 ? `<label class="kz-pkt">Punkte <input type="number" min="0" max="${a.max}" step="0.5" value="${a.punkte}" data-k="${k}" ${text ? '' : 'data-auto'}> / ${a.max}${a.tipp ? ` <span class="small">· ${a.tipp} Tipp${a.tipp > 1 ? 's' : ''}</span>` : ''}</label>` : ''}</li>`; }).join('')}</ol>
        ${d.korrigiert ? `<p class="small">Punkte von Hand angepasst am ${esc(datum(d.korrigiert.am))} (vorher ${esc(d.korrigiert.vorher)}).</p>` : ''}
        <label>Rückmeldung an ${esc(name(r.user_id))}<textarea id="kzFb" rows="4">${esc(r.feedback || '')}</textarea></label>
        <div class="kz-bausteine"><span class="small">Textbausteine – klicken zum Einfügen:</span>${bausteine().map((b, n) => `<span class="kz-b"><button type="button" class="sch-chip" data-b="${n}">${esc(b)}</button><button type="button" class="kz-bx" data-bx="${n}" aria-label="Baustein löschen" title="Baustein löschen">×</button></span>`).join('')}<button type="button" class="btn ghost sm" id="kzBNeu">+ Baustein</button></div>
        <div class="row kz-knoepfe"><button class="btn ghost" type="button" id="kzZur" ${i ? '' : 'disabled'}>← Zurück</button><button class="btn ghost" type="button" id="kzSkip">Überspringen</button><button class="btn" type="button" id="kzOk">Speichern und weiter →</button><span class="small kz-st"></span></div>
        <p class="small">Tipp: <kbd>Strg</kbd> + <kbd>Enter</kbd> speichert und öffnet den nächsten Text.</p></section>`;
      const fb = $('#kzFb');
      $('#kzAlle').onchange = e => { kzStand.alle = e.target.checked; store.set('zopamp-korrektur', kzStand); stapel(); };
      box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const t = bausteine()[+b.dataset.b], p0 = fb.selectionStart ?? fb.value.length, vor = fb.value.slice(0, p0); fb.value = vor + (vor && !/\s$/.test(vor) ? ' ' : '') + t + fb.value.slice(fb.selectionEnd ?? p0); fb.focus(); });
      box.querySelectorAll('[data-bx]').forEach(b => b.onclick = () => { const l = bausteine(); l.splice(+b.dataset.bx, 1); store.set('zopamp-bausteine', l); zeige(); });
      $('#kzBNeu').onclick = () => dialog('<h2>Neuer Textbaustein</h2><label>Text<input name="t" maxlength="200" required></label>', async f => { const t = f.t.value.trim(); if (!t) throw new Error('Bitte einen Text eingeben.'); store.set('zopamp-bausteine', [...bausteine(), t]); zeige(); });
      $('#kzZur').onclick = () => { i--; zeige(); };
      $('#kzSkip').onclick = () => { i++; zeige(); };
      const speichern = async () => {
        const st = box.querySelector('.kz-st'), btn = $('#kzOk'); btn.disabled = true; st.textContent = 'Wird gespeichert …';
        try {
          const neu = ant.map(a => ({ ...a })); let geaendert = false;
          box.querySelectorAll('.kz-pkt input').forEach(inp => { const k = +inp.dataset.k, v = Math.max(0, Math.min(neu[k].max, Math.round((parseFloat(String(inp.value).replace(',', '.')) || 0) * 2) / 2)); if (v !== neu[k].punkte) { neu[k].punkte = v; geaendert = true; } });
          const jetzt = new Date().toISOString();
          if (geaendert) { const score = neu.reduce((s, a) => s + (+a.punkte || 0), 0); const det = { ...d, antworten: neu, gesehen: jetzt, korrigiert: { am: jetzt, vorher: `${r.score} / ${r.max_score}` } }; await api.setScore(r.id, score, det); r.score = score; r.details = det; }
          else if (!d.gesehen) { const det = { ...d, gesehen: jetzt }; await api.setScore(r.id, r.score, det); r.details = det; }
          const t = fb.value.trim(); if (t !== (r.feedback || '')) { await api.setFeedback(r.id, t); r.feedback = t || null; }
          /* Zähler oben in der Liste sofort nachführen */
          const pr = prog.find(z => z.id === r.id); if (pr) { pr.feedback = r.feedback; pr.gesehen = r.details?.gesehen || true; }
          const li = [...app.querySelectorAll('.kz-liste [data-aid]')].find(b => b.dataset.aid === kzStand.aid)?.closest('li'); if (li) { const z = zaehlen(kzStand.aid), sm = li.querySelector('.row .small'), kn = li.querySelector('[data-aid]'); if (sm) sm.innerHTML = `${z.offen ? `<b class="low">${z.offen} nicht korrigiert</b> · ` : '✓ alle korrigiert · '}${z.total} abgegeben`; if (kn) { kn.textContent = z.offen ? 'Korrigieren' : 'Ansehen'; kn.classList.toggle('ghost', !z.offen); } }
          toast(geaendert ? 'Punkte gespeichert – als korrigiert markiert' : 'Gespeichert – als korrigiert markiert'); i++; zeige();
        } catch (e) { st.textContent = e.message; btn.disabled = false; }
      };
      $('#kzOk').onclick = speichern;
      fb.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); speichern(); } };
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    zeige();
  }
  if (kzStand.aid) stapel();
}

/* ====================================================================
   Sichtbarkeit: Fächer und Kapitel pro Klasse ein- oder ausblenden
   ==================================================================== */
async function sichtbarkeitAnwenden() {
  if (user?.role !== 'student') return;
  let hidden = [];
  try { hidden = (await api.klassenEinstellungen(user.class_name || '')).hidden || []; } catch (e) {}
  if (!hidden.length) return;
  const H = new Set(hidden);
  for (let i = FAECHER.length - 1; i >= 0; i--) if (H.has('fach:' + FAECHER[i].id)) FAECHER.splice(i, 1);
  const filtern = (f, liste, pfad) => liste.filter(k => !H.has(kapitelKey(f, [...pfad, k]))).map(k => { if (k.unterkapitel) k.unterkapitel = filtern(f, k.unterkapitel, [...pfad, k]); return k; });
  FAECHER.forEach(f => { f.themen = filtern(f, f.themen, []); });
}
let sbKlasse = store.get('zopamp-filter', '');
async function viewSichtbar() {
  app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  const students = await api.students();
  const klassen = [...new Set(students.map(s => s.class_name || ''))].filter(Boolean).sort();
  if (!klassen.includes(sbKlasse)) sbKlasse = klassen[0] ?? '';
  const H = new Set(sbKlasse ? (await api.klassenEinstellungen(sbKlasse)).hidden || [] : []);
  let ghost = ([...H].find(x => String(x).startsWith('ghost:')) || 'ghost:regel').slice(6);
  const baum = (f, liste, pfad) => `<ul class="sb-baum">${liste.map(k => { const pp = [...pfad, k], key = kapitelKey(f, pp), n = aufgabenIn(k).length; return `<li><label class="sb-z"><input type="checkbox" data-key="${esc(key)}" ${H.has(key) ? '' : 'checked'}><span>${esc(k.titel)}</span><span class="small">${n ? `${n} Aufgaben` : k.einleitung || k.ausstellung ? 'Theorie' : 'leer'}</span></label>${unter(k).length ? baum(f, unter(k), pp) : ''}</li>`; }).join('')}</ul>`;
  app.innerHTML = `<a class="back" href="#lehrer">← Zur Übersicht</a><div class="hello"><div><h1>Inhalte ein- und ausblenden</h1><p>Wähle, welche Fächer und Kapitel eine Klasse sieht – zum Beispiel, um Kapitel erst freizuschalten, wenn ihr sie im Unterricht behandelt habt. Ausgeblendete Inhalte zählen auch nicht für die Titel.</p></div></div>
    ${klassen.length ? `<div class="klassen" role="tablist">${klassen.map(k => `<button type="button" class="klasse-k sb-kl ${k === sbKlasse ? 'on' : ''}" data-kl="${esc(k)}"><span class="klasse-n">Klasse ${esc(k)}</span><span class="klasse-z"><span>${k === sbKlasse ? `<b>${[...H].filter(x => !String(x).startsWith("ghost:")).length}</b> ausgeblendet` : ''}</span></span></button>`).join('')}</div>
    <section class="panel gr-lp"><h2>${GEIST_SVG(26)} Ghost Race für Klasse ${esc(sbKlasse)}</h2>
      <div class="chips" role="radiogroup">${[['regel', 'Nach 2 Aufgaben, je 15 Minuten'], ['frei', 'Immer frei'], ['gesperrt', 'Gesperrt']].map(([v, l]) => `<button type="button" class="chip ${ghost === v ? 'on' : ''}" data-ghost="${v}">${l}</button>`).join('')}</div>
      <p class="small">«Nach 2 Aufgaben»: Die Kinder müssen heute zuerst zwei Aufgaben abgeben. Danach dürfen sie 15 Minuten lang Rennen fahren, dann wird wieder gesperrt, bis zwei weitere Aufgaben abgegeben sind. Die Änderung gilt sofort.</p></section>
    <section class="panel"><div class="klasse-kopf"><h2>Sichtbar für Klasse ${esc(sbKlasse)}</h2><div class="row"><button class="btn ghost sm" type="button" id="sbAlle">Alles einblenden</button><button class="btn" type="button" id="sbSpeichern">Speichern</button></div></div>
      <p class="small">Häkchen = sichtbar. Ein ausgeblendetes Fach oder Kapitel blendet auch alles darunter aus. Die Kinder sehen die Änderung bei der nächsten Anmeldung.</p>
      <div class="sb-faecher">${FAECHER.map(f => `<details class="sb-fach" ${H.has('fach:' + f.id) ? '' : 'open'}><summary><label class="sb-z sb-f"><input type="checkbox" data-key="fach:${f.id}" ${H.has('fach:' + f.id) ? '' : 'checked'}><b>${esc(f.name)}</b><span class="small">${aufgabenVon(f).length} Aufgaben</span></label></summary>${f.themen.length ? baum(f, f.themen, []) : '<p class="small">Noch keine Kapitel.</p>'}</details>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="btn" type="button" id="sbSpeichern2">Speichern</button><span class="small sb-st"></span></div></section>`
    : '<div class="leer"><b>Noch keine Klassen.</b><a href="#verwalten">Jetzt Konten anlegen</a></div>'}`;
  const aktual = () => {
    const alle = [...app.querySelectorAll('input[data-key]')];
    alle.forEach(inp => { inp.disabled = false; inp.closest('label').classList.remove('gesperrt'); });
    alle.forEach(inp => { if (inp.checked && !inp.disabled) return; (inp.closest('li') || inp.closest('.sb-fach')).querySelectorAll('input[data-key]').forEach(x => { if (x !== inp) { x.disabled = true; x.closest('label').classList.add('gesperrt'); } }); });
  };

  app.querySelectorAll('input[data-key]').forEach(i => i.onchange = aktual); aktual();
  app.querySelectorAll('.sb-kl').forEach(b => b.onclick = () => { sbKlasse = b.dataset.kl; viewSichtbar(); });
  $('#sbAlle')?.addEventListener('click', () => { app.querySelectorAll('input[data-key]').forEach(i => { i.checked = true; }); aktual(); });
  app.querySelectorAll('[data-ghost]').forEach(b => b.onclick = async () => {
    const vorher = ghost; ghost = b.dataset.ghost;
    const hidden = [...(await api.klassenEinstellungen(sbKlasse)).hidden || []].filter(x => !String(x).startsWith('ghost:'));
    if (ghost !== 'regel') hidden.push('ghost:' + ghost);
    try { await api.setKlassenEinstellungen(sbKlasse, { hidden }); app.querySelectorAll('[data-ghost]').forEach(x => x.classList.toggle('on', x === b)); toast(`Ghost Race für Klasse ${sbKlasse}: ${b.textContent}`); }
    catch (e) { ghost = vorher; toast(e.message); }
  });
  const speichern = async () => { const hidden = [...app.querySelectorAll('input[data-key]')].filter(i => !i.checked).map(i => i.dataset.key).concat(ghost !== 'regel' ? ['ghost:' + ghost] : []); try { await api.setKlassenEinstellungen(sbKlasse, { hidden }); toast(`Gespeichert: ${hidden.length} ${hidden.length === 1 ? 'Eintrag' : 'Einträge'} ausgeblendet für Klasse ${sbKlasse}`); viewSichtbar(); } catch (e) { app.querySelector('.sb-st').textContent = e.message; } };
  $('#sbSpeichern')?.addEventListener('click', speichern); $('#sbSpeichern2')?.addEventListener('click', speichern);
  app.querySelectorAll('.sb-fach summary label').forEach(l => l.addEventListener('click', e => e.stopPropagation()));
}

/* ====================================================================
   Lernstandsbericht (Druckansicht, als PDF speicherbar)
   ==================================================================== */
let brZeit = store.get('zopamp-bericht-zeit', 'schuljahr');
const ZEITRAEUME = { '30': ['letzte 30 Tage', () => Date.now() - 30 * 864e5], '90': ['letzte 90 Tage', () => Date.now() - 90 * 864e5], schuljahr: ['dieses Schuljahr', () => { const h = new Date(); return new Date(h.getMonth() >= 7 ? h.getFullYear() : h.getFullYear() - 1, 7, 1).getTime(); }], alles: ['gesamte Zeit', () => 0] };
const kurz = (t, n) => { t = String(t ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
const TYP_NAMEN = { single: 'Auswahl (eine Antwort)', multi: 'Auswahl (mehrere Antworten)', rf: 'Richtig oder falsch', luecke: 'Lückentext', zuordnen: 'Zuordnen', kategorie: 'Gruppen einordnen', reihenfolge: 'Reihenfolge', zahl: 'Rechnen mit Zahlenantwort', offen: 'Kurze Antwort in eigenen Worten', tabelle: 'Tabellen ausfüllen', markieren: 'Wörter markieren', fehlersuche: 'Fehler finden', komma: 'Kommas setzen', beschriften: 'Beschriften', platzieren: 'Begriffe platzieren', rechnen: 'Kopfrechnen', term: 'Terme vereinfachen', mauer: 'Rechenmauern', spiegeln: 'Spiegeln auf Karopapier', diagramm: 'Diagramme zeichnen', diktat: 'Diktat', klimadiagramm: 'Klimadiagramm', netz: 'Netze' };
/* Entwicklungsfeld: Kompetenzen (Kapitel bzw. Unterkapitel) mit der höchsten Fehlerquote */
function entwicklungsfeld(rows) {
  /* feinste Ebene: das Kapitel bzw. Unterkapitel, in dem die Aufgabe liegt (z. B. Grammatik › Wortarten › Verben) */
  const spalte = {}; alleAufgaben().forEach(({ a, f, pfad }) => { const p = f.themen.filter(k => !k.sprint).length === 1 && pfad.length > 1 ? pfad.slice(1) : pfad; spalte[a.id] = { key: kapitelKey(f, pfad), label: `${f.name} › ${p.map(k => k.titel).join(' › ')}` }; });
  const K = {}, T = {}, dk = {}; let anzahl = 0;
  for (const r of rows) {
    const sp = spalte[r.activity_id], ant = Array.isArray(r.details?.antworten) ? r.details.antworten : [];
    for (const a of ant) {
      if (!(a.max > 0)) continue; anzahl++;
      const falsch = a.punkte < a.max;
      (a.fehler || []).forEach(k => { dk[k] = (dk[k] || 0) + 1; });
      if (a.typ) { const t = T[a.typ] ||= { n: 0, f: 0 }; t.n++; if (falsch) t.f++; }
      if (!sp) continue;
      const k = K[sp.key] ||= { label: sp.label, n: 0, f: 0, bsp: null }; k.n++;
      if (falsch) { k.f++; if (!k.bsp || a.punkte === 0) k.bsp = a; }
    }
  }
  const top = Object.values(K).filter(k => k.n >= 4 && k.f >= 2).map(k => ({ ...k, quote: Math.round(100 * k.f / k.n) })).filter(k => k.quote >= 25).sort((a, b) => b.quote - a.quote || b.f - a.f).slice(0, 3);
  const typ = Object.entries(T).filter(([, t]) => t.n >= 5 && t.f / t.n >= 0.3).map(([k, t]) => ({ name: TYP_NAMEN[k] || k, quote: Math.round(100 * t.f / t.n) })).sort((a, b) => b.quote - a.quote)[0] || null;
  return { top, typ, anzahl, diktat: Object.entries(dk).sort((a, b) => b[1] - a[1]).slice(0, 3) };
}
function berichtHtml(s, alleRs, reflexe, auftraege) {
  const von = ZEITRAEUME[brZeit][1](), rs = alleRs.filter(r => new Date(r.completed_at).getTime() >= von);
  const normal = rs.filter(r => !nebenbei(r)), tr = rs.filter(r => r.subject === 'training'), rst = rStand(alleRs);
  const TT = window.ZoPAmPTitel, tit = TT.auswerten(alleRs, pct, Object.fromEntries(FAECHER.map(f => [f.id, aufgabenVon(f).filter(a => !a.diktat).length])));
  const best = {}; normal.forEach(r => { const p = pct(r); if (p == null) return; best[r.activity_id] = Math.max(best[r.activity_id] ?? 0, p); });
  const tage = new Set(rs.map(r => new Date(r.completed_at).toDateString())).size;
  const vals = Object.values(best), schnitt = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  const texte = normal.filter(r => !(r.max_score > 0)).length, tipps = normal.reduce((n, r) => n + (r.details?.tipps || 0), 0);
  const th = trainingsheft(alleRs);
  /* Arbeitszeit: gemessen ab Anzeige der Fragen, pro Versuch höchstens 45 Minuten */
  const minuten = Math.round(rs.reduce((n, r) => n + Math.min(+(r.details?.dauer) || 0, 2700), 0) / 60);
  const ef = entwicklungsfeld(normal);
  const proFach = FAECHER.map(f => {
    const ids = new Set(aufgabenVon(f).map(a => a.id)), w = Object.entries(best).filter(([id]) => ids.has(id));
    const abg = new Set(normal.filter(r => r.subject === f.id).map(r => r.activity_id)).size;
    if (!abg) return null;
    const kap = heatmapSpalten(f.id).map(c => { const v = [...c.ids].map(id => best[id]).filter(x => x != null); return v.length ? { c, m: Math.round(v.reduce((a, b) => a + b, 0) / v.length), n: v.length } : null; }).filter(Boolean);
    const stark = [...kap].sort((a, b) => b.m - a.m)[0], schwach = kap.length > 1 ? [...kap].sort((a, b) => a.m - b.m)[0] : null;
    return { f, abg, m: w.length ? Math.round(w.reduce((a, [, v]) => a + v, 0) / w.length) : null, x: tit[f.id], kap, stark, schwach: schwach && schwach !== stark && schwach.m < 80 ? schwach : null };
  }).filter(Boolean);
  const meineAuftr = auftraege.filter(a => a.class_name === (s.class_name || '') && (!a.user_ids?.length || a.user_ids.includes(s.id)) && new Date(a.created_at).getTime() >= von).map(a => ({ a, ...auftragStand(a, alleRs) })).filter(o => o.k);
  const rf = reflexe.filter(x => x.user_id === s.id && new Date(x.created_at).getTime() >= von);
  const rfSchnitt = rf.length ? (rf.reduce((a, b) => a + (+b.sterne || 0), 0) / rf.length).toFixed(1).replace('.', ',') : null;
  return `<article class="bericht">
    <header class="br-kopf"><div><span class="br-marke">${esc(teamName(user.team))} · Lernstandsbericht</span><h1>${esc(s.display_name || s.username)}</h1><p>${s.class_name ? 'Klasse ' + esc(s.class_name) + ' · ' : ''}Zeitraum: ${esc(ZEITRAEUME[brZeit][0])}${von ? ` (ab ${esc(tag(new Date(von)))})` : ''} · erstellt am ${esc(tag(new Date()))}</p></div></header>
    <div class="br-kpis"><div><b>${vals.length}</b><span>Aufgaben gelöst</span></div><div><b>${normal.length}</b><span>Versuche</span></div><div><b class="${tone(schnitt)}">${schnitt == null ? '–' : schnitt + ' %'}</b><span>Ø bestes Ergebnis</span></div><div><b>${tage}</b><span>aktive Tage</span></div><div><b>${texte}</b><span>Texte abgegeben</span></div><div><b>${th.gemeistert.length}</b><span>Trainingsfragen gemeistert</span></div><div><b>${minuten}</b><span>Minuten gearbeitet</span></div></div>
    <h2>Entwicklungsfeld</h2>
    ${ef.top.length ? `<p>Am meisten Fehler macht ${esc(s.display_name || s.username)} bei <b>${ef.top.map(k => esc(k.label)).join('</b>, <b>')}</b>.</p>
      <table class="br-tab br-ef"><thead><tr><th>Kompetenz</th><th>Fragen</th><th>mit Fehlern</th><th>Fehlerquote</th><th>Beispiel einer falschen Antwort</th></tr></thead><tbody>${ef.top.map(k => `<tr><td><b>${esc(k.label)}</b></td><td>${k.n}</td><td>${k.f}</td><td class="${k.quote >= 50 ? 'low' : 'mid'}">${k.quote} %</td><td class="small">${k.bsp ? `«${esc(kurz(k.bsp.frage, 70))}» – Antwort: ${esc(kurz(k.bsp.antwort, 40))}` : '–'}</td></tr>`).join('')}</tbody></table>`
      : `<p class="small">${ef.anzahl < 8 ? 'Noch zu wenige gelöste Fragen für eine Auswertung.' : 'Keine auffälligen Fehlerschwerpunkte – die Fehler verteilen sich gleichmässig.'}</p>`}
    ${ef.typ || ef.diktat.length ? `<ul class="br-liste">${ef.typ ? `<li>Fragetyp mit den meisten Fehlern: <b>${esc(ef.typ.name)}</b> (${ef.typ.quote} % der Fragen falsch oder teilweise falsch)</li>` : ''}${ef.diktat.length ? `<li>Häufigste Fehler im Diktat: ${ef.diktat.map(([k, n]) => `${esc(k)} (${n}×)`).join(', ')}</li>` : ''}</ul>` : ''}
    <h2>Fächer</h2>
    ${proFach.length ? `<table class="br-tab"><thead><tr><th>Fach</th><th>Titel</th><th>Aufgaben</th><th>Ø Ergebnis</th><th>Stärke</th><th>Übungsfeld</th></tr></thead><tbody>${proFach.map(o => `<tr><td><b>${esc(o.f.name)}</b></td><td>${o.x?.titel ? `${'★'.repeat(o.x.stufe)} ${esc(o.x.titel)}` : '–'}</td><td>${o.abg}</td><td class="${tone(o.m)}">${o.m == null ? 'Texte' : o.m + ' %'}</td><td>${o.stark ? `${esc(o.stark.c.label)} (${o.stark.m} %)` : '–'}</td><td>${o.schwach ? `${esc(o.schwach.c.label)} (${o.schwach.m} %)` : '–'}</td></tr>`).join('')}</tbody></table>
      ${proFach.map(o => o.kap.length ? `<div class="br-fach"><h3>${esc(o.f.name)}</h3><div class="br-balken">${o.kap.map(k => `<div class="br-b"><span>${esc(k.c.label)}</span><span class="bar"><i style="width:${k.m}%" class="${tone(k.m)}"></i></span><b>${k.m} %</b><small>${k.n}/${k.c.ids.size}</small></div>`).join('')}</div></div>` : '').join('')}`
      : '<p class="small">In diesem Zeitraum wurden keine Aufgaben gelöst.</p>'}
    <div class="br-zwei">
      <div><h2>Aufträge</h2>${meineAuftr.length ? `<ul class="br-liste">${meineAuftr.map(o => `<li><span class="${o.n >= o.a.anzahl ? 'good' : 'low'}">${o.n >= o.a.anzahl ? '✓' : '✗'}</span> ${esc(o.k.pfad.map(p => p.titel).join(' › '))} <span class="small">(${Math.min(o.n, o.a.anzahl)}/${o.a.anzahl}${o.a.faellig ? ', fällig ' + esc(tag(o.a.faellig)) : ''})</span></li>`).join('')}</ul>` : '<p class="small">Keine Aufträge in diesem Zeitraum.</p>'}</div>
      <div><h2>Arbeitsweise</h2><ul class="br-liste"><li>Trainingsheft: ${th.gemeistert.length} gemeistert, ${th.offen.length} noch offen, ${tr.length} ${tr.length === 1 ? 'Trainingsrunde' : 'Trainingsrunden'}</li><li>Tipps genutzt: ${tipps}</li><li>Wochenrätsel gelöst: ${rst.n}${rst.rang ? ` (${esc(rst.rang)})` : ''}</li><li>Rückmeldungen der Lehrperson erhalten: ${normal.filter(r => r.feedback).length}</li></ul></div>
    </div>
    <h2>Selbsteinschätzung (Reflexionen)</h2>
    ${rf.length ? `<p>${rf.length} ${rf.length === 1 ? 'Reflexion' : 'Reflexionen'} · Ø <b>${rfSchnitt}</b> von 6 Sternen</p><table class="br-tab"><thead><tr><th>Datum</th><th>Gelernt</th><th>Nicht gut gelungen</th><th>Sterne</th><th>Vorsatz nächste Woche</th></tr></thead><tbody>${rf.slice(0, 5).map(x => `<tr><td>${esc(tag(x.created_at))}</td><td>${esc(x.gelernt)}</td><td>${esc(x.nicht_gelungen)}</td><td>${x.sterne}/6</td><td>${esc(rfZiele(x)) || '–'}</td></tr>`).join('')}</tbody></table>` : '<p class="small">Keine Reflexionen in diesem Zeitraum.</p>'}
    <h2>Bemerkungen der Lehrperson</h2><div class="br-bem" contenteditable="true" data-id="${esc(s.id)}" aria-label="Bemerkungen der Lehrperson">${esc(store.get('zopamp-bem:' + s.id, ''))}</div>
  </article>`;
}
async function viewBericht(arg) {
  app.innerHTML = '<p class="small">Bericht wird erstellt …</p>';
  const students = await api.students();
  const klasse = arg.startsWith('k-') ? arg.slice(2) : null;
  const liste = klasse != null ? students.filter(s => (s.class_name || '') === klasse) : students.filter(s => s.id === arg.slice(2));
  if (!liste.length) return go('lehrer');
  const [reflexe, auftraege] = await Promise.all([api.reflexionAntworten().catch(() => []), api.assignments().catch(() => [])]);
  const teile = [];
  for (const s of liste) teile.push(berichtHtml(s, await api.resultsOf(s.id), reflexe, auftraege));
  app.innerHTML = `<div class="druck-leiste no-print"><a class="back" href="${klasse != null ? '#lehrer' : '#schueler-' + esc(liste[0].id)}">← Zurück</a>
      <div class="chips" role="group" aria-label="Zeitraum">${Object.entries(ZEITRAEUME).map(([k, [t]]) => `<button type="button" class="chip ${brZeit === k ? 'on' : ''}" data-z="${k}">${esc(t)}</button>`).join('')}</div>
      <button class="btn" type="button" id="drucken">Drucken / als PDF speichern</button></div>
    <p class="small no-print">Das Feld «Bemerkungen» kannst du direkt hier ausfüllen – es wird auf diesem Gerät gespeichert und mitgedruckt. ${liste.length > 1 ? `Jeder Bericht beginnt auf einer neuen Seite (${liste.length} Berichte).` : ''}</p>
    <div class="berichte">${teile.join('')}</div>`;
  app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { brZeit = b.dataset.z; store.set('zopamp-bericht-zeit', brZeit); viewBericht(arg); });
  app.querySelectorAll('.br-bem').forEach(el => el.oninput = () => store.set('zopamp-bem:' + el.dataset.id, el.textContent));
  $('#drucken').onclick = () => window.print();
}

/* ====================================================================
   Aufgabe drucken (Arbeitsblatt)
   ==================================================================== */
let drLsg = false, drText = false;
function viewDruck(id) {
  const x = findeAufgabe(id);
  if (!x) return go(user.role === 'teacher' ? 'inhalte' : 'start');
  const lehrer = user.role === 'teacher', a = x.a.diktat ? { ...x.a, fragen: diktatFragen(x.a, [], 15, 0.9) } : x.a;
  app.innerHTML = `<div class="druck-leiste no-print"><a class="back" href="#aufgabe-${esc(id)}">← Zur Aufgabe</a>
      ${lehrer ? `<label class="opt"><input type="checkbox" id="drLsg" ${drLsg ? 'checked' : ''}><span>mit Lösungsblatt</span></label>${a.text ? `<label class="opt"><input type="checkbox" id="drText" ${drText ? 'checked' : ''}><span>Hörtext als Transkript</span></label>` : ''}` : ''}
      <button class="btn" type="button" id="drucken">Drucken / als PDF speichern</button></div>
    ${ZA().druckHtml(a, { loesungen: lehrer && drLsg, mitText: lehrer && drText })}`;
  $('#drucken').onclick = () => window.print();
  $('#drLsg')?.addEventListener('change', e => { drLsg = e.target.checked; viewDruck(id); });
  $('#drText')?.addEventListener('change', e => { drText = e.target.checked; viewDruck(id); });
}

/* ====================================================================
   Diktat: Werkzeug mit vier Niveaus, zufällige Sätze aus grossen Sammlungen
   ==================================================================== */
let dkWahl = store.get('zopamp-dk', { n: 10, tempo: 0.9 });
const DK_POOL = (sp, n) => (window.ZOPAMP_DIKTAT?.[sp] || {})[n] || [];
function diktatFragen(a, prog, anzahl, tempo) {
  const { sprache: sp, niveau: niv } = a.diktat, pool = DK_POOL(sp, niv);
  const gesehen = new Set(), falsch = new Set();
  prog.filter(r => r.activity_id === a.id).forEach(r => (r.details?.antworten || []).forEach(x => { if (!x.satz) return; gesehen.add(x.satz); if (x.punkte < x.max) falsch.add(x.satz); }));
  const ids = pool.map((_, k) => `${niv}-${k}`), mische = l => l.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const wahl = [...mische(ids.filter(id => !gesehen.has(id))), ...mische(ids.filter(id => gesehen.has(id) && !falsch.has(id))), ...mische(ids.filter(id => falsch.has(id)))].slice(0, Math.min(anzahl, ids.length));
  return wahl.map((id, k) => ({ typ: 'diktat', frage: `${sp === 'en' ? 'Sentence' : 'Satz'} ${k + 1}`, satz: pool[+id.split('-')[1]], satzId: id, sprache: sp, tempo,
    ...(sp === 'en' ? { hinweis: 'Listen to the sentence and write it down exactly. Capital letters and the full stop count.' } : {}) }));
}
const dkSatz = (sp, id) => { const [n, k] = String(id).split('-'); return DK_POOL(sp, +n)[+k]; };
function viewDiktat(f, pfad, t, prog) {
  const sp = t.diktat, en = sp === 'en', auf = (t.aufgaben || []).filter(a => a.diktat).sort((x, y) => x.niveau - y.niveau);
  let sel = store.get('zopamp-dk-niv-' + sp, 1);
  const kat = {}; prog.filter(r => auf.some(a => a.id === r.activity_id)).forEach(r => (r.details?.antworten || []).forEach(x => (x.fehler || []).forEach(k => { kat[k] = (kat[k] || 0) + 1; })));
  const top = Object.entries(kat).sort((x, y) => y[1] - x[1]).slice(0, 5);
  const T = en ? { listen: 'Listen', slow: 'Slowly in parts', tipp: 'Tip', abgeben: 'Hand in', weiter: 'Next sentence', ok: 'Correct!', falsch: 'Not quite.', dein: 'Your sentence', richtig: 'Correct sentence', ph: 'Write what you hear …', heute: 'Today', satz: 'Sentence', gehoert: 'heard', leer: 'Please write the sentence first.', start: 'Start dictation', mitTipp: 'with tip' }
    : { listen: 'Satz anhören', slow: 'Langsam in Teilen', tipp: 'Tipp', abgeben: 'Satz abgeben', weiter: 'Nächstes Diktat', ok: 'Richtig!', falsch: 'Leider falsch.', dein: 'Dein Satz', richtig: 'So ist es richtig', ph: 'Schreibe hier, was du hörst …', heute: 'Heute', satz: 'Satz', gehoert: 'gehört', leer: 'Bitte schreibe zuerst den Satz.', start: 'Diktat starten', mitTipp: 'mit Tipp' };
  const sitzung = { n: 0, ok: 0 };
  app.innerHTML = `<nav class="pfad" aria-label="Pfad"><a href="#fach-${f.id}">${esc(f.name)}</a> <span>›</span> <b>${esc(t.titel)}</b></nav>
    <a class="back" href="#fach-${f.id}">← ${esc(f.name)}</a>
    <div class="fachkopf dk-kopf"><div><h1>${en ? 'Dictation' : 'Diktat'}</h1><p>${en ? 'Choose your level, listen and write. You see right away whether your sentence is correct.' : 'Wähle dein Niveau, hör zu und schreib. Du siehst sofort, ob dein Satz richtig ist.'}</p></div>${ICON_DIKTAT}</div>
    <section class="dk-tool panel">
      <h2>${en ? 'Choose your level' : 'Wähle dein Niveau'}</h2>
      <div class="dk-niveaus" role="radiogroup" aria-label="Niveau">${auf.map(a => { const n = prog.filter(r => r.activity_id === a.id).reduce((s, r) => s + (r.details?.antworten?.length || 0), 0); return `
        <button type="button" role="radio" class="dk-niv ${a.niveau === sel ? 'on' : ''}" aria-checked="${a.niveau === sel}" data-n="${a.niveau}">
          <span class="dk-sterne">${'★'.repeat(a.niveau)}<span class="dk-leer">${'★'.repeat(4 - a.niveau)}</span></span>
          <b>${esc(nivListe(t)[a.niveau - 1])}</b><span class="dk-niv-t">${esc(a.titel.split(' · ')[1])}</span>
          <span class="small">${esc(a.beschreibung)}</span>
          <span class="dk-niv-s">${DK_POOL(sp, a.niveau).length} ${en ? 'sentences' : 'Sätze'}${n ? ` · ${n} ${en ? 'written' : 'geschrieben'}` : ''}</span></button>`; }).join('')}</div>
      <div class="dk-optionen"><div><h2>${en ? 'Speed' : 'Tempo'}</h2><div class="chips">${[[0.9, 'normal'], [0.8, en ? 'calm' : 'ruhig'], [0.7, en ? 'slow' : 'langsam']].map(([v, l]) => `<button type="button" class="chip ${dkWahl.tempo === v ? 'on' : ''}" data-tempo="${v}">${l}</button>`).join('')}</div></div></div>
      <div id="dkLive"></div>
    </section>
    ${top.length ? `<section class="panel"><h2>${en ? 'Your most frequent mistakes' : 'Deine häufigsten Fehler'}</h2><div class="dk-kats gross">${top.map(([k, n]) => `<span class="dk-kat">${esc(k)} <b>${n}×</b></span>`).join('')}</div><p class="small">${en ? 'Counted over all your dictations at all levels.' : 'Gezählt über alle deine Diktate auf allen Niveaus.'}</p></section>` : ''}`;
  const live = $('#dkLive');
  let stopp = () => {};
  const halt = () => { stopp(); stopp = () => {}; ZA().stopp?.(); };
  function satzZeigen() {
    halt();
    const a = auf.find(x => x.niveau === sel) || auf[0], q = diktatFragen(a, prog, 1, dkWahl.tempo)[0];
    if (!q) { live.innerHTML = '<p class="small">Keine Sätze vorhanden.</p>'; return; }
    let gehoert = 0, tipps = 0, versuch = 0, fertig = false; const t0 = Date.now(), MAX = 3;
    const woerter = ZA().satzText(q.satz).split(/\s+/);
    live.innerHTML = `<div class="dk-live">
      <div class="dk-live-kopf"><b>${esc(nivListe(t)[a.niveau - 1])} · ${T.satz} ${sitzung.n + 1}</b>${sitzung.n ? `<span class="small">${T.heute}: ${sitzung.ok} ${en ? 'of' : 'von'} ${sitzung.n} ${en ? 'correct' : 'richtig'}</span>` : ''}</div>
      <div class="dk-steuer"><button type="button" class="btn sm" id="dkPlay">▶ ${T.listen}</button><button type="button" class="btn ghost sm" id="dkSlow">${T.slow}</button><span class="small" id="dkGeh">${en ? `You can listen ${MAX} times.` : `Du kannst den Satz ${MAX}× anhören.`}</span></div>
      <textarea class="dk-ein" id="dkEin" rows="2" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="${T.satz}" placeholder="${T.ph}"></textarea>
      <div class="row dk-aktion"><button type="button" class="btn ghost sm" id="dkTipp">💡 ${T.tipp}</button><span class="small" id="dkVers">${en ? `${MAX} attempts` : `${MAX} Versuche`}</span><button type="button" class="btn" id="dkAbgeben">${T.abgeben}</button></div>
      <div id="dkFb" aria-live="polite"></div></div>`;
    const ein = $('#dkEin'), geh = $('#dkGeh');
    const hoerenAus = () => { $('#dkPlay').disabled = $('#dkSlow').disabled = true; };
    const spiel = (btn, teile, rate, pause) => { const an = btn.classList.contains('an'); halt(); live.querySelectorAll('.an').forEach(x => x.classList.remove('an')); if (an || gehoert >= MAX) return;
      btn.classList.add('an'); gehoert++; const rest = MAX - gehoert;
      geh.textContent = rest ? (en ? `${gehoert}× heard · ${rest} left` : `${gehoert}× gehört · noch ${rest}×`) : (en ? 'Last time – listen carefully!' : 'Zum letzten Mal – hör gut zu!');
      stopp = ZA().vorlesen(teile, sp, { rate, pause, fertig: okay => { btn.classList.remove('an'); if (okay === false) { gehoert--; geh.textContent = en ? 'Reading aloud is not possible on this device.' : 'Vorlesen ist auf diesem Gerät nicht möglich.'; } else if (gehoert >= MAX) hoerenAus(); } }) || (() => {}); };
    $('#dkPlay').onclick = () => spiel($('#dkPlay'), [ZA().satzText(q.satz)], dkWahl.tempo, 0);
    $('#dkSlow').onclick = () => spiel($('#dkSlow'), ZA().dkTeile(q.satz), Math.min(0.8, dkWahl.tempo - 0.1), 1400);
    $('#dkTipp').onclick = () => {
      const n = Math.min(woerter.length - 1, Math.max(2, Math.ceil(woerter.length / 3)) * (tipps + 1));
      if (n <= 0 || tipps >= 2) return; tipps++;
      ein.value = woerter.slice(0, n).join(' ') + ' '; ein.focus(); ein.setSelectionRange(ein.value.length, ein.value.length);
      if (tipps >= 2 || n >= woerter.length - 1) $('#dkTipp').disabled = true;
    };
    ein.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); (fertig ? $('#dkWeiter') : $('#dkAbgeben'))?.click(); } });
    $('#dkAbgeben').onclick = async () => {
      if (fertig) return; const ist = ein.value.trim();
      if (!ist) { $('#dkFb').innerHTML = `<div class="msg">${T.leer}</div>`; ein.focus(); return; }
      versuch++;
      const v = ZA().dkVergleich(q.satz, ist, sp), ok = !v.fehler.length, rest = MAX - versuch;
      const markiert = `<div class="dk-diff dk-rot"><span class="small">${T.dein}${en ? ' – mistakes in red' : ' – Fehler rot markiert'}</span><p>${v.html}</p></div>
        <div class="dk-kats">${[...new Set(v.fehler.map(x => x.kat))].map(k => `<span class="dk-kat">${esc(k)}</span>`).join('')}</div>`;
      if (!ok && rest > 0) {
        $('#dkVers').textContent = en ? `${rest} ${rest === 1 ? 'attempt' : 'attempts'} left` : `noch ${rest} ${rest === 1 ? 'Versuch' : 'Versuche'}`;
        $('#dkFb').innerHTML = `<div class="dk-urteil schlecht"><b>✗ ${T.falsch}</b> <span class="small">${en ? `Correct your sentence and hand it in again (${rest} ${rest === 1 ? 'attempt' : 'attempts'} left).` : `Verbessere deinen Satz und gib ihn nochmals ab (noch ${rest} ${rest === 1 ? 'Versuch' : 'Versuche'}).`}</span></div>${markiert}`;
        ein.focus(); return;
      }
      fertig = true; halt(); hoerenAus();
      sitzung.n++; if (ok) sitzung.ok++;
      ein.readOnly = true; $('#dkAbgeben').disabled = true; $('#dkTipp').disabled = true; $('#dkVers').textContent = '';
      $('#dkFb').innerHTML = ok
        ? `<div class="dk-urteil gut"><b>✓ ${T.ok}</b>${versuch > 1 ? ` <span class="small">(${en ? `attempt ${versuch}` : `im ${versuch}. Versuch`})</span>` : ''}${tipps ? ` <span class="small">(${T.mitTipp})</span>` : ''}</div>`
        : `<div class="dk-urteil schlecht"><b>✗ ${en ? 'Three attempts used.' : 'Drei Versuche aufgebraucht.'}</b> <span class="small">${en ? 'The sentence goes into your training book.' : 'Der Satz kommt in dein Trainingsheft.'}</span></div>${markiert}<div class="dk-loes"><span class="small">${T.richtig}</span><p>${esc(ZA().satzText(q.satz))}</p></div>`;
      $('#dkFb').insertAdjacentHTML('beforeend', `<div class="row"><button type="button" class="btn" id="dkWeiter">${T.weiter} →</button></div>`);
      $('#dkWeiter').onclick = satzZeigen; $('#dkWeiter').focus();
      const row = { subject: f.id, activity_id: a.id, activity_title: a.titel, score: v.punkte, max_score: v.max,
        details: { antworten: [{ frage: T.satz, antwort: ist, punkte: v.punkte, max: v.max, typ: 'diktat', satz: q.satzId, fehler: v.fehler.map(x => x.kat), ...(tipps ? { tipp: tipps } : {}) }], tipps, gehoert, versuche: versuch, dauer: Math.round((Date.now() - t0) / 1000) } };
      prog.unshift({ ...row, completed_at: new Date().toISOString() });
      try { await api.saveResult(row); } catch (e) { toast(e.message); }
    };
  }
  app.querySelectorAll('.dk-niv').forEach(b => b.onclick = () => { sel = +b.dataset.n; store.set('zopamp-dk-niv-' + sp, sel); app.querySelectorAll('.dk-niv').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); satzZeigen(); });
  app.querySelectorAll('[data-tempo]').forEach(b => b.onclick = () => { dkWahl.tempo = +b.dataset.tempo; store.set('zopamp-dk', dkWahl); app.querySelectorAll('[data-tempo]').forEach(x => x.classList.toggle('on', x === b)); });
  satzZeigen();
}
const ICON_DIKTAT = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 26h8l12-10v32L16 38H8z"/><path d="M36 24a10 10 0 0 1 0 16M42 18a18 18 0 0 1 0 28"/><path d="M34 54l18-18 4 4-18 18h-4z"/></svg>';

/* ====================================================================
   Wochenrätsel und Ordenshalle
   Jede Woche ein neues Rätsel (abwechselnd Deutsch, NT, Geographie, Geschichte, Mathe), höchstens zwei Versuche.
   Jedes gelöste Rätsel bringt einen Orden. Ab 3, 10, 17 und 25 Orden steigt man in eine höhere Ordensstufe auf.
   ==================================================================== */
const R_VERSUCHE = 2, R_WOCHE = 7 * 864e5;
const R_LISTE = () => window.ZOPAMP_RAETSEL || [];
const R_START = () => new Date((CFG.RAETSEL_START || '2026-11-23') + 'T00:00:00');
const rWoche = (d = new Date()) => Math.floor((d - R_START()) / R_WOCHE);
const rBeginn = k => new Date(R_START().getTime() + k * R_WOCHE);
const rVon = k => k < 0 || !R_LISTE().length ? null : R_LISTE()[k % R_LISTE().length];
const R_RAENGE = [[3, 'Orden der Schattenläufer'], [10, 'Orden der Illuminati'], [17, 'Orden des Schwarzen Phönix'], [25, 'Hoher Orden der Sphinx']];
const HALLE = 'Ordenshalle', ordenN = n => `${n} ${n === 1 ? 'Orden' : 'Orden'}`;
const rNorm = x => String(x).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const rHash = s => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode('T1AZ:' + s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const rText = b64 => { try { return Array.from(new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0)))).reverse().join(''); } catch (e) { return ''; } };
const rRichtig = (r, eingabe) => { const n = rNorm(eingabe), z = n.replace(/[^0-9]/g, ''), o = rNorm(String(eingabe).replace(/^\s*(der|die|das|the)\s+/i, '')); return [n, z, o].filter(Boolean).some(x => r.h.includes(rHash(x))); };
function rStand(prog) {
  const geloest = new Set(prog.filter(r => r.subject === 'raetsel' && r.score > 0).map(r => +String(r.activity_id).split('-')[1]));
  const n = geloest.size, rang = [...R_RAENGE].reverse().find(([m]) => n >= m), naechster = R_RAENGE.find(([m]) => n < m);
  return { geloest, n, rang: rang ? rang[1] : null, stufe: rang ? R_RAENGE.indexOf(rang) + 1 : 0, naechster };
}
function rVersuche(prog, k) { const r = rVon(k), von = rBeginn(k), bis = rBeginn(k + 1); return r ? prog.filter(x => x.activity_id === `raetsel-${r.nr}` && new Date(x.completed_at) >= von && new Date(x.completed_at) < bis) : []; }
function siegel(nr, voll, gross = 56) {
  if (!voll) return `<svg viewBox="0 0 64 64" width="${gross}" height="${gross}" class="siegel s-leer" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 5"/><text x="32" y="38" text-anchor="middle">${nr}</text></svg>`;
  return `<svg viewBox="0 0 64 64" width="${gross}" height="${gross}" class="siegel" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#f2c200" stroke="#8a6d00" stroke-width="2"/>
    ${Array.from({ length: 16 }, (_, k) => `<circle cx="${32 + 27 * Math.cos(k * Math.PI / 8)}" cy="${32 + 27 * Math.sin(k * Math.PI / 8)}" r="2" fill="#8a6d00"/>`).join('')}
    <circle cx="32" cy="32" r="21" fill="#111"/><rect x="26" y="12" width="12" height="40" fill="#f2c200"/><circle cx="32" cy="22" r="2.6" fill="#d42a1f"/><circle cx="32" cy="30" r="2.6" fill="#d42a1f"/><circle cx="32" cy="38" r="2.6" fill="#d42a1f"/>
    <path d="M14 46h36l-4 6 4 6H14l4-6z" fill="#d42a1f" stroke="#7a0f0a" stroke-width="1"/><text x="32" y="55.5" text-anchor="middle" class="siegel-nr">${nr}</text></svg>`;
}
const tageBis = d => Math.max(0, Math.ceil((d - new Date()) / 864e5));
function raetselPanel(prog) {
  const k = rWoche(), r = rVon(k); if (!r) return '';
  const st = rStand(prog), vs = rVersuche(prog, k), geloest = vs.some(x => x.score > 0), rest = R_VERSUCHE - vs.length, bis = rBeginn(k + 1);
  return `<section class="panel rt-panel" id="raetsel"><div class="rt-kopf"><div><span class="rt-tag">Wochenrätsel ${r.nr} · ${esc(r.kategorie)} · ${'★'.repeat(r.sterne)}</span><h2>${esc(r.titel)}</h2></div>
      <a class="rt-orden" href="#orden" title="${HALLE}">${siegel(st.n || '?', st.n > 0, 46)}<span><b>${st.rang ? esc(st.rang) : HALLE}</b><span class="small">${st.n} von ${R_LISTE().length} Orden</span></span></a></div>
    <p class="rt-text">${esc(r.text)}</p>
    ${geloest ? `<div class="rt-ok">${siegel(r.nr, true, 64)}<div><b>Gelöst! Du erhältst einen Orden.</b><p class="small">Nur wenige schaffen das. Die Auflösung erscheint für alle am nächsten Montag.</p></div></div>`
      : rest > 0 ? `<form class="rt-form" id="rtForm"><label class="vh" for="rtAnt">Deine Antwort</label><input id="rtAnt" autocomplete="off" placeholder="Deine Antwort …" maxlength="60"><button class="btn" type="submit">Lösung prüfen</button></form>
        <p class="small">${rest === 1 ? '<b>Letzter Versuch!</b> Überlege gut.' : `Du hast ${rest} Versuche.`} Noch ${tageBis(bis)} ${tageBis(bis) === 1 ? 'Tag' : 'Tage'} Zeit.${vs.length ? ` Deine erste Antwort «${esc(vs[0].details?.antwort || '')}» war falsch.` : ''}</p><div class="msg hidden" id="rtMsg"></div>`
      : `<p class="rt-nein">Leider nicht gelöst – beide Versuche sind aufgebraucht. Die Auflösung erscheint am nächsten Montag in der <a href="#orden">${HALLE}</a>.</p>`}
  </section>`;
}
function raetselBinden(prog, neu) {
  const fm = $('#rtForm'); if (!fm) return;
  fm.onsubmit = async e => {
    e.preventDefault(); const k = rWoche(), r = rVon(k), v = $('#rtAnt').value.trim(), msg = $('#rtMsg');
    if (!v) { msg.textContent = 'Bitte eine Antwort eingeben.'; msg.classList.remove('hidden'); return; }
    if (rVersuche(prog, k).length >= R_VERSUCHE) return;
    const ok = rRichtig(r, v); fm.querySelector('button').disabled = true;
    try { await api.saveResult({ subject: 'raetsel', activity_id: `raetsel-${r.nr}`, activity_title: `Wochenrätsel ${r.nr}: ${r.titel}`, score: ok ? 1 : 0, max_score: 1, details: { antwort: v, woche: rBeginn(k).toISOString().slice(0, 10) } });
      toast(ok ? 'Richtig! Du erhältst einen Orden.' : 'Leider falsch.'); neu(); }
    catch (ex) { msg.textContent = ex.message; msg.classList.remove('hidden'); fm.querySelector('button').disabled = false; }
  };
}
async function viewOrden() {
  const lehrer = user.role === 'teacher', k = rWoche(), L = R_LISTE();
  if (lehrer) {
    app.innerHTML = '<p class="small">Daten werden geladen …</p>';
    const [students, prog] = await Promise.all([api.students(), api.allProgress()]);
    const nm = id => { const s = students.find(x => x.id === id); return s ? `${s.display_name || s.username}${s.class_name ? ' (' + s.class_name + ')' : ''}` : '?'; };
    const proKind = {}; prog.filter(r => r.subject === 'raetsel' && r.score > 0).forEach(r => { (proKind[r.user_id] ||= new Set()).add(r.activity_id); });
    const traeger = Object.entries(proKind).map(([id, s]) => ({ id, n: s.size })).sort((a, b) => b.n - a.n);
    app.innerHTML = `<a class="back" href="#lehrer">← Zur Übersicht</a><div class="fachkopf orden-kopf"><div><h1>${HALLE}</h1><p>30 Wochenrätsel · jede Woche ab Montag ein neues · abwechselnd Deutsch, NT, Geographie, Geschichte, Mathe · pro Kind 2 Versuche. Stufen: ${R_RAENGE.map(([m, t]) => `ab ${m} ${t}`).join(', ')}. Aktuell: Rätsel ${rVon(k)?.nr ?? '–'} (Woche ab ${esc(tag(rBeginn(Math.max(0, k))))}).</p></div>${siegel('★', true, 96)}</div>
      <section class="panel"><h2>Rangliste</h2>${traeger.length ? `<ul class="list">${traeger.map(t => { const rg = [...R_RAENGE].reverse().find(([m]) => t.n >= m); return `<li><span><b>${esc(nm(t.id))}</b></span><span>${rg ? esc(rg[1]) + ' · ' : ''}${ordenN(t.n)}</span></li>`; }).join('')}</ul>` : '<p class="small">Noch hat niemand ein Rätsel gelöst.</p>'}</section>
      <section class="panel"><h2>Alle Rätsel mit Lösungen</h2><p class="small">Nur für dich sichtbar. Die Kinder sehen Lösung und Erklärung erst, wenn die Woche vorbei ist.</p>
      ${L.map((r, i) => { const wk = k >= 0 ? k - (k % L.length) + i : i, von = rBeginn(wk), loes = prog.filter(x => x.activity_id === `raetsel-${r.nr}`), ok = loes.filter(x => x.score > 0);
        return `<details class="rt-archiv ${i === (k % L.length) ? 'aktiv' : ''}"><summary><b>${r.nr}. ${esc(r.titel)}</b> <span class="small">· ${esc(r.kategorie)} · ${'★'.repeat(r.sterne)} · Woche ab ${esc(tag(von))}${i === (k % L.length) ? ' · <b>diese Woche</b>' : ''} · ${ok.length} gelöst, ${loes.length} ${loes.length === 1 ? "Versuch" : "Versuche"}</span></summary>
          <p class="rt-text">${esc(r.text)}</p><p><b>Lösung:</b> ${esc(rText(r.l))}</p><p class="small">${esc(rText(r.e))}</p>${ok.length ? `<p class="small"><b>Gelöst von:</b> ${[...new Set(ok.map(x => nm(x.user_id)))].map(esc).join(', ')}</p>` : ''}</details>`; }).join('')}</section>`;
    return;
  }
  const prog = await api.myProgress(), st = rStand(prog), akt = k % L.length;
  const vergangen = L.map((r, i) => ({ r, wk: k - akt + i - (i > akt ? L.length : 0) })).filter(o => o.wk >= 0 && o.wk < k).sort((a, b) => b.wk - a.wk);
  app.innerHTML = `<a class="back" href="#start">← Meine Fächer</a>
    <div class="fachkopf orden-kopf"><div><h1>${HALLE}</h1><p>${st.rang ? `Du trägst den <b>${esc(st.rang)}</b>. ` : `Du hast ${ordenN(st.n)}. `}${st.naechster ? `Ab ${st.naechster[0]} Orden erhältst du den «${esc(st.naechster[1])}»${st.naechster[0] - st.n === 1 ? ' – nur noch einer!' : ` – noch ${st.naechster[0] - st.n}.`}` : 'Du hast die höchste Stufe erreicht!'}</p></div>${siegel(st.n || '?', st.n > 0, 96)}</div>
    <section class="panel"><h2>Deine Orden <span class="reiter-n">${st.n} / ${L.length}</span></h2><p class="small">Jedes Wochenrätsel, das du löst, bringt dir einen Orden – egal aus welchem Fach. Du hast pro Rätsel nur zwei Versuche und eine Woche Zeit.</p>
      <div class="siegel-reihe">${L.map(r => `<span title="Rätsel ${r.nr}: ${esc(r.titel)}">${siegel(r.nr, st.geloest.has(r.nr), 52)}</span>`).join('')}</div>
      <div class="rt-raenge">${R_RAENGE.map(([m, t]) => `<span class="${st.n >= m ? 'on' : ''}">ab <b>${m}</b> Orden · ${esc(t)}</span>`).join('')}</div></section>
    ${raetselPanel(prog)}
    <section class="panel"><h2>Auflösungen vergangener Wochen</h2>${vergangen.length ? vergangen.map(({ r, wk }) => { const vs = rVersuche(prog, wk), ok = vs.some(x => x.score > 0); return `<details class="rt-archiv"><summary><b>${r.nr}. ${esc(r.titel)}</b> <span class="small">· Woche ab ${esc(tag(rBeginn(wk)))} · ${ok ? '✓ gelöst' : vs.length ? 'nicht gelöst' : 'nicht versucht'}</span></summary><p class="rt-text">${esc(r.text)}</p><p><b>Lösung:</b> ${esc(rText(r.l))}</p><p class="small">${esc(rText(r.e))}</p></details>`; }).join('') : '<p class="small">Die Auflösungen erscheinen jeweils am Montag nach Ablauf der Woche.</p>'}</section>`;
  raetselBinden(prog, viewOrden);
}

/* ====================================================================
   Sprint (Ghost Race): 20 schnelle Fragen gegen den eigenen Geist (Bestzeit).
   ==================================================================== */
const SP_N = 20, SP_STRAFE = 5000;
const spZeit = ms => { const s = ms / 1000; return s < 60 ? `${s.toFixed(1).replace('.', ',')} s` : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')},${Math.floor((s * 10) % 10)} min`; };
const spNorm = x => String(x).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!]$/, '');
const spZahl = x => { const t = String(x).trim().replace(/\s|'/g, '').replace(/^[−–]/, '-').replace(',', '.'); return t !== '' && /^-?\d*\.?\d+$/.test(t) ? +t : NaN; };
function spRichtig(m, q, ein) {
  if (m.art === 'zahl') { const v = spZahl(ein); return q.a.some(a => Math.abs(v - a) < 1e-9); }
  return q.a.some(a => spNorm(a) === spNorm(ein));
}
const spLaeufe = (prog, id) => prog.filter(r => r.activity_id === id && r.details?.zeiten?.length === SP_N);
const spBest = (prog, id) => spLaeufe(prog, id).sort((a, b) => a.details.zeit - b.details.zeit)[0] || null;
/* Ghost Race freischalten: zuerst 2 echte Aufgaben abgeben (heute), dann 15 Minuten Rennen ab dem ersten Start.
   Danach wieder gesperrt, bis 2 weitere Aufgaben abgegeben sind. Lehrperson: pro Klasse «Regel», «immer frei» oder «gesperrt». */
const GR_NOETIG = 2, GR_FENSTER = 15 * 60000, GR_DIKTAT = 5;
const istHeute = t => new Date(t).toDateString() === new Date().toDateString();
const grKey = () => `zopamp-gr:${user?.id}`;
const grStarts = () => { try { return JSON.parse(localStorage.getItem(grKey()) || '[]').filter(istHeute); } catch (e) { return []; } };
const grStartMerken = () => { try { localStorage.setItem(grKey(), JSON.stringify([...grStarts(), Date.now()])); } catch (e) {} };
async function grModus() { if (user.role === 'teacher') return 'frei'; try { const h = (await api.klassenEinstellungen(user.class_name || '')).hidden || []; return (h.find(x => String(x).startsWith('ghost:')) || 'ghost:regel').slice(6); } catch (e) { return 'regel'; } }
function grStatus(prog, modus) {
  if (modus === 'frei') return { offen: true, frei: true };
  if (modus === 'gesperrt') return { offen: false, gesperrt: true };
  const ev = [], gesehen = new Set(); let dk = 0;
  for (const r of prog.filter(r => istHeute(r.completed_at)).sort((a, b) => a.completed_at.localeCompare(b.completed_at))) {
    const t = +new Date(r.completed_at);
    if (/^sprint-/.test(r.activity_id || '')) { ev.push({ t: t - (r.details?.zeit || 0), rennen: true }); continue; }
    if (nebenbei(r)) continue;
    if (window.ZoPAmPTitel.DIKTAT.test(r.activity_id)) { if (++dk % GR_DIKTAT === 0) ev.push({ t, aufgabe: true }); continue; }
    if (gesehen.has(r.activity_id)) continue; gesehen.add(r.activity_id); ev.push({ t, aufgabe: true });
  }
  grStarts().forEach(t => ev.push({ t, rennen: true }));
  ev.sort((a, b) => a.t - b.t);
  let guthaben = 0, ende = 0;
  for (const e of ev) { if (e.aufgabe) guthaben++; else if (e.t >= ende && guthaben >= GR_NOETIG) { guthaben -= GR_NOETIG; ende = e.t + GR_FENSTER; } }
  const jetzt = Date.now();
  if (jetzt < ende) return { offen: true, rest: ende - jetzt };
  if (guthaben >= GR_NOETIG) return { offen: true, bereit: true };
  return { offen: false, fehlt: GR_NOETIG - guthaben, abgelaufen: ende > 0 };
}
const minText = ms => { const m = Math.max(1, Math.ceil(ms / 60000)); return `${m} ${m === 1 ? 'Minute' : 'Minuten'}`; };
async function viewSprint(f, pfad, t, prog) {
  const modi = window.ZOPAMP_SPRINT?.[t.sprint] || [], en = t.sprint === 'english';
  const eltern = pfad.slice(0, -1), zurueck = eltern.length ? `#kapitel-${kapitelKey(f, eltern)}` : `#fach-${f.id}`;
  const L = en ? { geist: 'Ghost', du: 'You', los: 'Go!', start: 'Start race', rekord: 'Best time', laeufe: 'races', erst: 'First race – after that your ghost runs with you.', weiter: 'Next', nochmal: 'Race again', alle: 'All disciplines', fehler: 'mistakes', richtig: 'correct', strafe: '+5 s penalty' }
    : { geist: 'Geist', du: 'Du', los: 'Los!', start: 'Rennen starten', rekord: 'Bestzeit', laeufe: 'Läufe', erst: 'Erster Lauf – danach läuft dein Geist mit.', weiter: 'Weiter', nochmal: 'Nochmals gegen den Geist', alle: 'Alle Disziplinen', fehler: 'Fehler', richtig: 'richtig', strafe: '+5 s Strafe' };
  const id = m => `sprint-${t.sprint}-${m.id}`;
  const lehrer = user.role === 'teacher';
  let modus = await grModus();
  const sperreHtml = st => {
    if (st.frei) return '';
    if (st.gesperrt) return `<div class="gr-sperre">🔒 <div><b>${en ? 'Ghost Race is closed right now.' : 'Ghost Race ist im Moment geschlossen.'}</b><p class="small">${en ? 'Your teacher has locked it for your class.' : 'Deine Lehrperson hat sie für deine Klasse gesperrt.'}</p></div></div>`;
    if (!st.offen) return `<div class="gr-sperre">🔒 <div><b>${st.abgelaufen ? (en ? 'Your 15 minutes are over.' : 'Deine 15 Minuten sind vorbei.') : ''} ${en ? `Hand in ${st.fehlt === 1 ? 'one more task' : 'two tasks'} first – then your ghost is ready.` : `Gib zuerst ${st.fehlt === 1 ? 'noch eine Aufgabe' : 'zwei Aufgaben'} ab – dann ist dein Geist bereit.`}</b>
      <p class="small">${en ? 'Ghost Race, training book and weekly puzzle do not count. In dictation, 5 sentences count as one task.' : 'Ghost Race, Trainingsheft und Wochenrätsel zählen nicht. Beim Diktat zählen 5 Sätze als eine Aufgabe.'}</p>
      <div class="gr-punkte">${Array.from({ length: GR_NOETIG }, (_, k) => `<span class="${k < GR_NOETIG - st.fehlt ? 'on' : ''}">${k < GR_NOETIG - st.fehlt ? '✓' : k + 1}</span>`).join('')}</div></div></div>`;
    if (st.rest) return `<div class="gr-offen">⏱ ${en ? `Ghost Race is open for <b>${minText(st.rest).replace('Minuten', 'minutes').replace('Minute', 'minute')}</b>.` : `Ghost Race ist noch <b>${minText(st.rest)}</b> offen.`}</div>`;
    return `<div class="gr-offen">✓ ${en ? 'Unlocked! Your 15 minutes start with your first race.' : 'Freigeschaltet! Deine 15 Minuten beginnen mit dem ersten Rennen.'}</div>`;
  };
  function liste() {
    stoppe();
    const st = grStatus(prog, modus);
    app.innerHTML = `<nav class="pfad" aria-label="Pfad"><a href="#fach-${f.id}">${esc(f.name)}</a>${eltern.map((k, i) => ` <span>›</span> <a href="#kapitel-${kapitelKey(f, pfad.slice(0, i + 1))}">${esc(k.titel)}</a>`).join('')} <span>›</span> <b>${esc(t.titel)}</b></nav>
      <a class="back" href="${zurueck}">← ${esc(eltern.length ? eltern[eltern.length - 1].titel : f.name)}</a>
      <div class="fachkopf sp-kopf"><div><h1>${esc(t.titel)}</h1><p>${en ? `${SP_N} quick questions against your ghost – your own best time. Every mistake costs 5 seconds.` : `${SP_N} schnelle Fragen gegen deinen Geist – deine eigene Bestzeit. Jeder Fehler kostet 5 Sekunden.`}</p></div>${GEIST_SVG(72)}</div>
      ${sperreHtml(st)}
      <div class="sp-modi ${st.offen ? '' : 'zu'}">${modi.map(m => { const b = spBest(prog, id(m)), n = prog.filter(r => r.activity_id === id(m)).length; return `
        <button type="button" class="sp-modus" data-m="${m.id}"><b>${esc(m.titel)}</b><span class="small">${esc(m.text)}</span>
          <span class="sp-rek">${b ? `${GEIST_SVG(18)} ${L.rekord}: <b>${spZeit(b.details.zeit)}</b> · ${n} ${L.laeufe}` : `<span class="small">${en ? 'not raced yet' : 'noch kein Lauf'}</span>`}</span></button>`; }).join('')}</div>`;
    app.querySelectorAll('.sp-modus').forEach(b => { b.disabled = !st.offen; b.onclick = () => rennen(modi.find(m => m.id === b.dataset.m)); });
  }
  let raf = 0, timer = 0; const stoppe = () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  function rennen(m) {
    stoppe();
    const best = spBest(prog, id(m)), gz = best?.details.zeiten || null;
    const fragen = []; const seen = new Set();
    for (let k = 0; fragen.length < SP_N && k < 400; k++) { const q = m.frage(); if (seen.has(q.f) && k < 300) continue; seen.add(q.f); fragen.push(q); }
    let i = 0, t0 = 0, strafe = 0, fehler = 0, sperre = false; const zeiten = [], antworten = [];
    app.innerHTML = `<a class="back" href="#" id="spZur">← ${esc(t.titel)}</a>
      <div class="sp-rennen"><div class="sp-kopfzeile"><h1>${esc(m.titel)}</h1><div class="sp-uhr" id="spUhr">0,0 s</div></div>
        <div class="sp-bahn"><div class="sp-lane"><span>${L.du}</span><div class="sp-track"><i class="sp-ich" id="spIch"></i><span class="sp-ziel"></span></div></div>
          <div class="sp-lane geist"><span>${L.geist}</span><div class="sp-track">${gz ? `<i class="sp-geist" id="spGeist">${GEIST_SVG(26)}</i>` : ''}<span class="sp-ziel"></span></div></div>
          <p class="small" id="spStand">${gz ? `${L.rekord}: ${spZeit(best.details.zeit)}` : L.erst}</p></div>
        <div class="sp-feld" id="spFeld"><div class="sp-count" id="spCount">${m.text}<br><button class="btn" type="button" id="spLos">${L.start} →</button></div></div></div>`;
    $('#spZur').onclick = e => { e.preventDefault(); liste(); };
    const pos = n => `${Math.min(100, (n / SP_N) * 100)}%`;
    const tick = () => {
      const jetzt = performance.now() - t0 + strafe;
      $('#spUhr') && ($('#spUhr').textContent = spZeit(jetzt));
      if (gz && $('#spGeist')) { let k = gz.findIndex(z => z > jetzt); if (k < 0) k = SP_N; const vor = k ? gz[k - 1] : 0, nach = gz[k] ?? vor, anteil = k >= SP_N ? 0 : (jetzt - vor) / Math.max(1, nach - vor);
        $('#spGeist').style.left = pos(k + Math.min(1, anteil)); }
      raf = requestAnimationFrame(tick);
    };
    const zeige = () => {
      const q = fragen[i];
      $('#spFeld').innerHTML = `<div class="sp-nr">${i + 1} / ${SP_N}</div><div class="sp-frage">${q.f}</div>
        ${m.art === 'wahl' ? `<div class="sp-wahl">${q.w.map((w, k) => `<button type="button" class="btn ghost" data-w="${esc(w)}"><kbd>${k + 1}</kbd> ${esc(w)}</button>`).join('')}</div>`
          : `<form id="spForm" class="sp-form" autocomplete="off"><input id="spEin" ${m.art === 'zahl' ? 'inputmode="decimal"' : 'autocapitalize="off" spellcheck="false"'} aria-label="Antwort"><button class="btn" type="submit">↵</button></form>`}
        <div class="sp-fb" id="spFb"></div>`;
      if (m.art === 'wahl') app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => pruefe(b.dataset.w));
      else { const ein = $('#spEin'); ein.focus(); $('#spForm').onsubmit = e => { e.preventDefault(); if (ein.value.trim()) pruefe(ein.value); }; }
    };
    const taste = e => { if (m.art !== 'wahl' || sperre || !t0) return; const b = app.querySelectorAll('[data-w]')[+e.key - 1]; if (b) { e.preventDefault(); b.click(); } };
    document.addEventListener('keydown', taste);
    const pruefe = ein => {
      if (sperre) return; const q = fragen[i], ok = spRichtig(m, q, ein);
      antworten.push({ frage: q.f.replace(/<[^>]+>/g, ''), antwort: ein, ok });
      if (!ok) { fehler++; strafe += SP_STRAFE; }
      zeiten.push(Math.round(performance.now() - t0 + strafe));
      $('#spIch').style.left = pos(i + 1);
      const fb = $('#spFb');
      if (ok) { fb.className = 'sp-fb gut'; fb.textContent = '✓'; }
      else { fb.className = 'sp-fb schlecht'; fb.innerHTML = `✗ ${L.strafe} · ${en ? 'correct' : 'richtig'}: <b>${esc(q.a[0])}</b>`; }
      sperre = true; timer = setTimeout(() => { sperre = false; i++; if (i < SP_N) zeige(); else ziel(); }, ok ? 180 : 1300);
    };
    const ziel = async () => {
      stoppe(); document.removeEventListener('keydown', taste);
      const zeit = zeiten[SP_N - 1], diff = best ? zeit - best.details.zeit : null, rekord = !best || diff < 0;
      $('#spUhr').textContent = spZeit(zeit); if ($('#spGeist')) $('#spGeist').style.left = pos(gz.filter(z => z <= zeit).length);
      $('#spFeld').innerHTML = `<div class="sp-ende ${rekord ? 'rekord' : ''}">${rekord ? `<div class="sp-pokal">🏆</div>` : GEIST_SVG(64)}
        <h2>${!best ? (en ? 'Your first ghost is ready!' : 'Dein erster Geist ist bereit!') : rekord ? (en ? `New record! ${spZeit(-diff)} faster than your ghost.` : `Neuer Rekord! ${spZeit(-diff)} schneller als dein Geist.`) : (en ? `Your ghost was ${spZeit(diff)} faster.` : `Dein Geist war ${spZeit(diff)} schneller.`)}</h2>
        <p>${spZeit(zeit)} · ${SP_N - fehler} / ${SP_N} ${L.richtig}${fehler ? ` · ${fehler} ${L.fehler} (+${fehler * 5} s)` : ''}</p>
        ${fehler ? `<details class="sp-fehlerliste"><summary>${en ? 'Show mistakes' : 'Fehler anzeigen'}</summary><ul>${antworten.map((a, k) => a.ok ? '' : `<li>${esc(a.frage)} – ${en ? 'you' : 'du'}: <s>${esc(a.antwort)}</s> · ${en ? 'correct' : 'richtig'}: <b>${esc(fragen[k].a.join(' / '))}</b></li>`).join('')}</ul></details>` : ''}
        <div class="row" style="justify-content:center"><button class="btn" type="button" id="spNochmal">${L.nochmal} →</button><button class="btn ghost" type="button" id="spAlle">${L.alle}</button></div></div>`;
      $('#spNochmal').onclick = () => rennen(m); $('#spAlle').onclick = liste; $('#spNochmal').focus();
      if (lehrer) return;
      const row = { subject: f.id, activity_id: id(m), activity_title: `Sprint: ${m.titel}`, score: SP_N - fehler, max_score: SP_N, details: { zeit, zeiten, fehler, rekord, antworten: antworten.filter(a => !a.ok).map(a => ({ frage: a.frage, antwort: a.antwort })) } };
      prog.unshift({ ...row, completed_at: new Date().toISOString() });
      try { await api.saveResult(row); } catch (e) { toast(e.message); }
    };
    $('#spLos').onclick = async () => {
      if (!lehrer) { modus = await grModus(); if (!grStatus(prog, modus).offen) { toast(en ? 'Ghost Race is locked.' : 'Ghost Race ist gesperrt.'); return liste(); } grStartMerken(); }
      let n = 3; const c = $('#spCount');
      const zaehl = () => { if (n > 0) { c.innerHTML = `<span class="sp-zahl">${n}</span>`; n--; timer = setTimeout(zaehl, 650); } else { c.innerHTML = `<span class="sp-zahl">${L.los}</span>`; timer = setTimeout(() => { t0 = performance.now(); zeige(); tick(); }, 350); } };
      zaehl();
    };
    $('#spLos').focus();
  }
  liste();
}
const GEIST_SVG = (g = 24) => `<svg class="geist-svg" viewBox="0 0 40 44" width="${g}" height="${g * 1.1}" aria-hidden="true"><path d="M20 2C10 2 4 10 4 20v22l6-5 5 5 5-5 5 5 5-5 6 5V20C36 10 30 2 20 2z" fill="currentColor" opacity=".9"/><circle cx="14" cy="19" r="3.4" fill="#111"/><circle cx="26" cy="19" r="3.4" fill="#111"/><circle cx="15" cy="18" r="1.1" fill="#fff"/><circle cx="27" cy="18" r="1.1" fill="#fff"/></svg>`;


/* ---------- Kein Einfügen von fremdem Text (nur für Schülerinnen und Schüler) ----------
   Text, den man innerhalb der Plattform selbst kopiert hat, darf eingefügt werden. */
let eigeneKopie = '';
document.addEventListener('copy', () => { eigeneKopie = String(window.getSelection() || '').trim(); });
document.addEventListener('cut', () => { eigeneKopie = String(window.getSelection() || '').trim(); });
const schreibFeld = el => el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !['password', 'checkbox', 'radio', 'file'].includes(el.type)) || el.isContentEditable) && !el.closest('#loginForm');
const einfuegenSperren = (e, text) => {
  if (user?.role !== 'student' || !schreibFeld(e.target)) return;
  if (text != null && eigeneKopie && text.trim() === eigeneKopie) return;
  e.preventDefault(); toast('Einfügen ist hier nicht erlaubt – schreibe selbst.');
};
document.addEventListener('paste', e => einfuegenSperren(e, e.clipboardData?.getData('text') ?? null), true);
document.addEventListener('drop', e => einfuegenSperren(e, e.dataTransfer?.getData('text') ?? null), true);

/* ---------- Ansicht: Login ---------- */
function schulBild() {
  return `<figure class="schulbild">
    <div class="sb-rahmen"><img src="assets/schule.jpg" alt="Unser Schulhaus" onerror="this.closest('.schulbild').classList.add('ohne')"><span class="sb-ersatz" aria-hidden="true"><i></i></span></div>
    <span class="sb-pfahl" aria-hidden="true"><i></i><i></i><i></i></span>
    <figcaption>Oberstufe Wetzikon · Lernen in deinem Tempo</figcaption>
  </figure>`;
}
function viewLogin() {
  app.innerHTML = `<section class="login">
    <div class="intro">
      <h1>Anmelden</h1>
      <p>Die Lernplattform für individuelles Lernen. Arbeite in deinem Tempo an deinen Aufgaben – deine Lehrperson sieht deinen Fortschritt.</p>
      <form class="form" id="loginForm" autocomplete="on">
        <label>Benutzername<input id="u" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
        <label>Passwort<span class="pw-feld"><input id="p" name="password" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" required><button type="button" class="pw-zeigen" aria-label="Passwort anzeigen" aria-pressed="false" title="Passwort anzeigen">👁 <span>Anzeigen</span></button></span></label>
        <div class="msg ${rausText ? '' : 'hidden'}" id="err" role="alert">${esc(rausText)}</div>
        <button class="btn" type="submit">Anmelden</button>
        <p class="small">Passwort vergessen? Frag deine Lehrperson.</p>
        <details class="ds-hinweis"><summary>Datenschutz: Was wird über mich gespeichert?</summary>
          <ul>
            <li>Gespeichert werden nur dein <b>Benutzername</b> (ein Kürzel), deine <b>Klasse</b>, deine <b>Ergebnisse und Antworten</b>, deine <b>Texte</b> und die <b>Rückmeldungen</b> deiner Lehrperson.</li>
            <li><b>Nicht</b> gespeichert werden dein echter Name, deine E-Mail-Adresse oder dein Geburtsdatum.</li>
            <li>Deine Ergebnisse sieht nur <b>deine Lehrperson</b>. Andere Schülerinnen und Schüler sehen sie nicht.</li>
            <li>Angefangene Texte (Entwürfe) bleiben nur auf diesem Gerät.</li>
            <li>Am Ende des Schuljahres werden deine Daten gelöscht.</li>
            <li><b>Bitte</b> schreibe in deinen Antworten keine echten Namen, Adressen oder Telefonnummern – weder von dir noch von anderen.</li>
          </ul>
          <p class="small">${DEMO ? 'Diese Seite läuft im Demo-Modus: Alles bleibt nur in diesem Browser.' : 'Die Daten liegen geschützt beim Datenbank-Anbieter Supabase. Zugriff hat nur deine Schule.'}</p>
        </details>
        ${DEMO ? '<p class="small">Demo: Schüler <b>az-7a-ble</b> oder <b>cz-7a-aha</b> / <b>12345</b> · Lehrperson <b>lehrer</b> / <b>lehrer123</b></p>' : ''}
      </form>
    </div>

  </section>`;
  $('.pw-zeigen').onclick = ev => { const b = ev.currentTarget, f = $('#p'), an = f.type === 'password'; f.type = an ? 'text' : 'password'; b.setAttribute('aria-pressed', an); b.setAttribute('aria-label', an ? 'Passwort verbergen' : 'Passwort anzeigen'); b.title = b.getAttribute('aria-label'); b.querySelector('span').textContent = an ? 'Verbergen' : 'Anzeigen'; f.focus(); };
  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button'), err = $('#err');
    btn.disabled = true; btn.textContent = 'Anmelden …'; err.classList.add('hidden');
    try { user = await api.signIn($('#u').value, pwSchueler($('#u').value, $('#p').value)); rausText = '';
      if (user.role === 'student') { const st = await api.meinStatus().catch(() => null); if (st?.gesperrt_bis && new Date(st.gesperrt_bis) > new Date()) { await api.signOut(); user = null; throw new Error(`Deine Lehrperson hat die Anmeldung bis ${zeit(st.gesperrt_bis)} Uhr gesperrt.`); }
        store.set('zopamp-login:' + user.id, new Date().toISOString()); }
      await nachAnmeldung(); go(user.role === 'teacher' ? 'lehrer' : 'start'); }
    catch (x) { err.textContent = x.message; err.classList.remove('hidden'); btn.disabled = false; btn.textContent = 'Anmelden'; }
  };
}

/* ---------- Ansicht: Schüler-Start ---------- */
function fachStand(f, prog) {
  const DK = window.ZoPAmPTitel.DIKTAT;
  const erledigt = new Set(prog.filter(p => p.subject === f.id && !DK.test(p.activity_id) && !nebenbei(p)).map(p => p.activity_id)).size + Math.floor(prog.filter(p => p.subject === f.id && DK.test(p.activity_id) && window.ZoPAmPTitel.dkRichtig(p)).length / window.ZoPAmPTitel.DK_PRO(f.id));
  const total = aufgabenVon(f).filter(a => !a.diktat).length;
  const kap = f.themen.length;
  const text = total ? `${Math.min(erledigt, total)} von ${total} Aufgaben erledigt`
    : erledigt ? `${erledigt} ${erledigt === 1 ? 'Aufgabe' : 'Aufgaben'} erledigt`
    : kap ? `${kap} Kapitel · Aufgaben folgen` : 'Inhalte folgen bald';
  return { erledigt, total, text, anteil: total ? Math.min(1, erledigt / total) : 0 };
}
/* Rang-Banner auf den Fach- und Kapitelseiten (nur für Schülerinnen und Schüler) */
function rangKopf(f, prog) {
  const TT = window.ZoPAmPTitel;
  if (user.role === 'teacher' || !TT || !TT.TITEL[f.id]) return null;
  const x = TT.auswerten(prog, pct, Object.fromEntries(FAECHER.map(g => [g.id, aufgabenVon(g).filter(a => !a.diktat).length])))[f.id];
  return { cls: `rang s${x.stufe}`, bild: `<span class="kopf-abz">${TT.bild(f.id, x.stufe, 96)}</span>`, text: `<span class="kopf-rang">${'★'.repeat(x.stufe)} ${esc(x.titel)}</span>` };
}
async function viewStart() {
  const [prog, auftraege] = await Promise.all([api.myProgress(), api.assignments().catch(() => [])]);
  const zuletzt = prog.filter(r => !nebenbei(r) || r.subject === 'training').slice(0, 8);
  const th = trainingsheft(prog);
  const TT = window.ZoPAmPTitel, tit = TT.auswerten(prog, pct, Object.fromEntries(FAECHER.map(f => [f.id, aufgabenVon(f).filter(a => !a.diktat).length])));
  /* Erreichte Titel sichern: einmal erreicht, bleibt der Titel – auch wenn später neue Aufgaben dazukommen */
  for (const f of FAECHER) { const x = tit[f.id]; if (!x || x.erreicht < 2 || x.erreicht <= x.gesichert) continue;
    const row = { subject: 'titel', activity_id: `titel-${f.id}`, activity_title: `Titel in ${f.name}: ${x.titel}`, score: x.erreicht, max_score: 4, details: {} };
    prog.push({ ...row, completed_at: new Date().toISOString() }); x.gesichert = x.erreicht;
    api.saveResult(row).then(() => toast(`Neuer Titel in ${f.name}: «${x.titel}»!`)).catch(() => {}); }
  const bester = FAECHER.map(f => ({ f, x: tit[f.id] })).filter(o => o.x?.stufe && o.x.n).sort((a, b) => b.x.stufe - a.x.stufe || b.x.schnitt - a.x.schnitt)[0];
  const gr = begruessung(prog, auftraege, tit, bester, th);
  app.innerHTML = `<div class="hello titel-hello"><div class="hallo"><h1>${esc(gr.gruss)} ${esc(user.display_name || user.username)}</h1><p class="hallo-text">${gr.text}</p>
      ${gr.chips.length ? `<div class="hallo-chips">${gr.chips.map(c => `<span class="hallo-chip">${c}</span>`).join('')}</div>` : ''}
      ${gr.auftrag ? `<button type="button" class="btn sm hallo-weiter ${gr.auftrag.offen ? '' : 'ghost'}" id="zuAuftraegen">${gr.auftrag.text}</button>` : ''}</div>
    ${bester ? `<div class="titel-gross">${TT.bild(bester.f.id, bester.x.stufe, 120)}</div>` : ''}</div>
    ${(() => { const liste = auftraege.map(au => ({ au, ...auftragStand(au, prog) })).filter(x => x.k && (x.n < x.au.anzahl || Date.now() - new Date(x.au.created_at) < 14 * 864e5)); if (!liste.length) return '';
      return `<section class="panel auftr-panel" id="auftraege"><h2>Deine Aufträge</h2><ul class="auftr-liste">${liste.map(({ au, n, k }) => { const fertig = n >= au.anzahl, ueber = !fertig && au.faellig && new Date(au.faellig + 'T23:59:59') < new Date();
        return `<li class="auftr ${fertig ? 'fertig' : ''} ${ueber ? 'ueber' : ''}"><div><b>${esc(k.pfad.map(x => x.titel).join(' › '))}</b><span class="small">${esc(k.f.name)}${au.faellig ? ' · ' + esc(faelligText(au.faellig)) : ''}</span>
          <span class="auftr-ziel">${fertig ? '✓ Erledigt' : `Löse ${au.anzahl === 1 ? 'eine Aufgabe' : au.anzahl + ' Aufgaben'} aus diesem Kapitel – das Niveau wählst du selbst.`}</span>${au.hinweis ? `<span class="auftr-hinweis">«${esc(au.hinweis)}»</span>` : ''}
          <span class="bar"><i style="width:${Math.min(100, Math.round(100 * n / au.anzahl))}%"></i></span><span class="small">${Math.min(n, au.anzahl)} von ${au.anzahl} erledigt</span></div>
          <a class="btn sm ${fertig ? 'ghost' : ''}" href="#kapitel-${esc(au.kapitel)}">${fertig ? 'Ansehen' : 'Los geht’s'}</a></li>`; }).join('')}</ul></section>`; })()}
    <div class="faecher">${FAECHER.map(f => { const s = fachStand(f, prog), x = tit[f.id]; return `
      <a class="fk fk-titel ${x?.stufe ? 's' + x.stufe : ''}" href="#fach-${f.id}">
        <span class="fk-bild">${TT.TITEL[f.id] ? TT.bild(f.id, x.stufe, 76) : `<span class="ic">${icon(f.icon)}</span>`}</span>
        <span class="fk-t"><b>${esc(f.name)}</b><span class="fk-rang ${x?.titel ? '' : 'leer'}">${x?.titel ? `${'★'.repeat(x.stufe)} ${esc(x.titel)}` : 'Noch kein Titel'}</span>
        <span class="stat">${esc(s.text)}</span>
        <span class="bar"><i style="width:${Math.round(s.anteil * 100)}%"></i></span>
        ${x && (aufgabenVon(f).length || x.n) ? `<span class="fk-ziel">${x.stufe === 4 ? 'Höchster Titel erreicht!' : esc(x.ziel)}</span>` : ''}</span>
      </a>`; }).join('')}</div>
    ${raetselPanel(prog)}
    ${trainingPanel(th, prog)}
    ${(() => { const rm = prog.filter(r => r.feedback).sort((x, y) => (y.feedback_at || '').localeCompare(x.feedback_at || '')).slice(0, 6); if (!rm.length) return ''; const neu = rm.filter(r => !gelesen().includes(r.id + '|' + r.feedback_at)).length;
      return `<section class="panel rm-panel"><h2>Rückmeldungen deiner Lehrperson${neu ? ` <span class="reiter-n">${neu} neu</span>` : ''}</h2><ul class="list">${rm.map(r => { const f = fach(r.subject), ist = !gelesen().includes(r.id + '|' + r.feedback_at); return `<li class="rm-li ${ist ? 'neu' : ''}"><span><b>${esc(r.activity_title || r.activity_id)}</b> <span class="small">· ${esc(fachName(r.subject))} · ${esc(tag(r.feedback_at || r.completed_at))}</span><span class="rm-text">${esc(r.feedback)}</span></span>${findeAufgabe(r.activity_id) ? `<a class="btn sm ghost" href="#aufgabe-${esc(r.activity_id)}">Öffnen</a>` : ''}</li>`; }).join('')}</ul></section>`; })()}
    <section class="panel" style="margin-top:20px"><h2>Zuletzt bearbeitet</h2>
      <div class="reiter-p">${zuletzt.length ? `<ul class="list">${zuletzt.map(r => { const f = fach(r.subject), p = pct(r); return `<li><span>${esc(r.activity_title || r.activity_id)} <span class="small">· ${esc(fachName(r.subject))}</span></span><span><span class="small">${esc(tag(r.completed_at))}</span> &nbsp;<span class="pct ${tone(p)}">${p == null ? '' : p + ' %'}</span></span></li>`; }).join('')}</ul>`
        : '<p class="small">Du hast noch keine Aufgaben gelöst. Sobald du eine Aufgabe abschliesst, erscheint sie hier.</p>'}</div>
    </section>
`;
  $('#zuAuftraegen')?.addEventListener('click', () => $('#auftraege')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  raetselBinden(prog, viewStart);
}

/* ---------- Ansicht: Fach ---------- */
/* bestes Ergebnis in %; 'abgegeben' bei Texten ohne automatische Punkte (max_score 0) */
/* ---------- Begrüssung auf der Startseite ----------
   Wählt je nach Lernstand eine passende Nachricht: Rückmeldung > Auftrag > Fortschritt > Titel > Serie > Ermutigung.
   Zufällige Sätze wechseln täglich, bleiben aber während eines Tages gleich. */
function begruessung(prog, auftraege, tit, bester, th) {
  const jetzt = new Date(), h = jetzt.getHours(), tagNr = Math.floor((jetzt - new Date(jetzt.getFullYear(), 0, 1)) / 864e5);
  const waehle = (liste, salz = 0) => liste[(tagNr + salz) % liste.length];
  const gruss = h < 5 ? 'Noch wach,' : h < 11 ? waehle(['Guten Morgen', 'Hoi', 'Guten Morgen']) : h < 14 ? waehle(['Hallo', 'Hoi', 'Ciao']) : h < 18 ? waehle(['Hallo', 'Hoi', 'Willkommen zurück,']) : h < 22 ? waehle(['Guten Abend', 'Hallo', 'Hoi']) : 'Noch so spät,';
  const lok = d => { const x = new Date(d); return `${x.getFullYear()}-${x.getMonth()}-${x.getDate()}`; };
  const tage = new Set(prog.map(r => lok(r.completed_at)));
  let serie = 0; for (let k = tage.has(lok(jetzt)) ? 0 : 1; k < 60 && tage.has(lok(jetzt - k * 864e5)); k++) serie++;
  const woche = prog.filter(r => jetzt - new Date(r.completed_at) < 7 * 864e5).length, vorwoche = prog.filter(r => { const t = jetzt - new Date(r.completed_at); return t >= 7 * 864e5 && t < 14 * 864e5; }).length;
  const chips = [];
  if (serie >= 2) chips.push(`<b>${serie}</b> Tage in Folge aktiv`);
  { const rs = rStand(prog); if (rs.rang) chips.push(`<a href="#orden" class="chip-link">${siegel(rs.n, true, 18)} <b>${esc(rs.rang)}</b></a>`); }
  if (bester && bester.x.stufe >= 2) chips.push(`${'★'.repeat(bester.x.stufe)} <b>${esc(bester.x.titel)}</b> in ${esc(bester.f.name)}`);
  const s = [];   /* Sätze in Reihenfolge der Wichtigkeit */
  /* 1. Neue Rückmeldung */
  const neuRm = prog.filter(r => r.feedback && !gelesen().includes(r.id + '|' + r.feedback_at));
  if (neuRm.length) s.push(neuRm.length === 1 ? `Deine Lehrperson hat dir eine <b>Rückmeldung</b> zu «${esc(neuRm[0].activity_title || '')}» geschrieben.` : `Du hast <b>${neuRm.length} neue Rückmeldungen</b> von deiner Lehrperson.`);
  /* 2. Offener Auftrag mit dem nächsten Termin */
  const offen = auftraege.map(au => ({ au, ...auftragStand(au, prog) })).filter(x => x.k && x.n < x.au.anzahl).sort((a, b) => (a.au.faellig || '9').localeCompare(b.au.faellig || '9'));
  if (offen.length) { const o = offen[0], rest = o.au.anzahl - o.n, kap = o.k.pfad[o.k.pfad.length - 1].titel;
    s.push(`${o.au.faellig ? (new Date(o.au.faellig + 'T23:59:59') < jetzt ? 'Achtung, überfällig: ' : `Bis ${new Date(o.au.faellig).toLocaleDateString('de-CH', { weekday: 'long' })}: `) : 'Dein Auftrag: '}Noch <b>${rest} ${rest === 1 ? 'Aufgabe' : 'Aufgaben'}</b> in «${esc(kap)}».`);
  }
  /* 3. Verbesserung in den letzten 7 Tagen */
  const proA = {}; for (const r of [...prog].reverse()) { if (nebenbei(r)) continue; const p = pct(r); if (p == null) continue; (proA[r.activity_id] ||= []).push({ p, t: r.completed_at, titel: r.activity_title }); }
  const besser = Object.values(proA).map(l => { const neu = l[l.length - 1], alt = Math.min(...l.slice(0, -1).map(x => x.p)); return l.length > 1 && jetzt - new Date(neu.t) < 7 * 864e5 && neu.p >= 60 && neu.p - alt >= 20 ? { ...neu, alt } : null; }).filter(Boolean).sort((a, b) => (b.p - b.alt) - (a.p - a.alt))[0];
  if (besser) s.push(`${waehle(['Stark', 'Super', 'Toll gemacht'], 1)}: Bei «${esc(besser.titel || '')}» hast du dich von ${besser.alt} % auf <b>${besser.p} %</b> gesteigert!`);
  /* 4. Nächster Titel in Reichweite */
  const nah = FAECHER.map(f => { const x = tit[f.id]; if (!x || x.stufe >= 4 || !x.n || !x.naechste) return null; const z = x.naechste, fehlt = Math.max(0, z.n - x.n); return x.schnitt >= z.p && fehlt <= 3 && fehlt > 0 ? { f, fehlt, titel: window.ZoPAmPTitel.TITEL[f.id][x.stufe] } : null; }).filter(Boolean).sort((a, b) => a.fehlt - b.fehlt)[0];
  if (nah) s.push(`Nur noch <b>${nah.fehlt} ${nah.fehlt === 1 ? 'Aufgabe' : 'Aufgaben'}</b> bis zum Titel «${esc(nah.titel)}» in ${esc(nah.f.name)}!`);
  /* 5. Serie und Wochenvergleich */
  if (serie >= 3) s.push(waehle([`Schon ${serie} Tage in Folge – du bleibst richtig dran.`, `${serie} Tage am Stück! Genau so wird man besser.`]));
  else if (woche > vorwoche && vorwoche > 0) s.push(`Diese Woche hast du schon mehr gelöst als letzte Woche.`);
  /* 6. Titel oder Einstieg */
  if (!prog.length) s.push(waehle(['Schön, dass du da bist! Wähle unten ein Fach und löse deine erste Aufgabe.', `Willkommen bei ${esc(teamName(user.team))}! Starte mit einem Fach, das dich interessiert – das Niveau wählst du selbst.`]));
  else if (bester && s.length < 2) s.push(`Du bist zurzeit <b>${esc(bester.x.titel)}</b> in ${esc(bester.f.name)}.`);
  /* 7. Trainingsheft oder Ermutigung */
  if (s.length < 2 && th.bereit.length) s.push(`In deinem <b>Trainingsheft</b> ${th.bereit.length === 1 ? 'wartet eine Frage' : `warten ${th.bereit.length} Fragen`} darauf, nochmals geübt zu werden.`);
  if (s.length < 2 && prog.length) s.push(waehle(['Jede Aufgabe bringt dich ein Stück weiter.', 'Fehler sind zum Lernen da – probier es einfach.', 'Kleine Schritte, grosse Wirkung.', 'Heute ist ein guter Tag, um etwas Neues zu lernen.', 'Dranbleiben lohnt sich – Schritt für Schritt.', 'Konzentriert arbeiten, dann gönn dir eine Pause.'], 2));
  /* Knopf zu den Aufträgen der Lehrperson (diese Woche) */
  const wocheAuftr = auftraege.map(au => ({ au, ...auftragStand(au, prog) })).filter(x => x.k && (x.n < x.au.anzahl || jetzt - new Date(x.au.created_at) < 7 * 864e5));
  const nOffen = wocheAuftr.filter(x => x.n < x.au.anzahl).length;
  const auftrag = wocheAuftr.length ? { offen: nOffen, text: nOffen ? `Diese Woche: ${nOffen} ${nOffen === 1 ? 'Auftrag' : 'Aufträge'} deiner Lehrperson →` : 'Diese Woche: alle Aufträge erledigt ✓' } : null;
  return { gruss, text: s.slice(0, 2).join(' '), chips, auftrag };
}

/* ---------- Aufträge ---------- */
/* Alle Kapitel mit Aufgaben, für die Auswahl beim Erstellen eines Auftrags */
function kapitelListe() {
  const out = [];
  const walk = (f, k, pfad) => { const pp = [...pfad, k], n = aufgabenIn(k).length; if (n) out.push({ f, pfad: pp, key: kapitelKey(f, pp), n, label: pp.map(x => x.titel).join(' › ') }); unter(k).forEach(u => walk(f, u, pp)); };
  FAECHER.forEach(f => f.themen.forEach(t => walk(f, t, [])));
  return out;
}
/* Wie viele verschiedene Aufgaben des Kapitels hat ein Kind seit dem Auftrag gelöst? */
function auftragStand(au, progVonKind) {
  const k = kapitelAusKey(au.kapitel); if (!k) return { n: 0, k: null };
  const ids = new Set(aufgabenIn(k.pfad[k.pfad.length - 1]).map(a => a.id));
  return { n: new Set(progVonKind.filter(r => ids.has(r.activity_id) && r.completed_at >= au.created_at).map(r => r.activity_id)).size, k };
}
const faelligText = d => { if (!d) return ''; const t = new Date(d + 'T23:59:59'), heute = new Date(); const tage = Math.ceil((t - heute) / 864e5); return t < heute ? `überfällig (${tag(d)})` : tage <= 1 ? 'fällig heute oder morgen' : `fällig bis ${new Date(d).toLocaleDateString('de-CH', { weekday: 'short', day: 'numeric', month: 'numeric' })}`; };

/* Rückmeldungen, die das Kind schon gesehen hat (pro Gerät) */
const gelesen = () => store.get(`zopamp-rm-gelesen:${user?.id}`, []);
const gelesenMarkieren = prog => { const g = new Set(gelesen()); prog.filter(r => r.feedback).forEach(r => g.add(r.id + '|' + r.feedback_at)); store.set(`zopamp-rm-gelesen:${user?.id}`, [...g].slice(-500)); };
/* ---------- Niveau-Sperre: Das schwierigste Niveau einer Gruppe (Kapitel bzw. Museumsraum) ist gesperrt,
   bis eine Aufgabe des Niveaus darunter mit mindestens 70 % gelöst ist. Einmal Gelöstes bleibt offen. ---------- */
const NIV_SCHWELLE = 70;
const SCHLOSS = '<svg class="schloss" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none"/><circle cx="12" cy="15.5" r="1.6"/></svg>';
function niveauSperre(a, t, best, struktur = false) {
  if (!a.niveau || a.diktat || !t) return null;
  if (!struktur && (!user || user.role === 'teacher' || best(a.id) != null)) return null;
  const gruppe = (t.aufgaben || []).filter(b => b.niveau && (b.raum || '') === (a.raum || ''));
  const stufen = [...new Set(gruppe.map(b => b.niveau))].sort((p, q) => p - q);
  if (stufen.length < 2 || a.niveau !== stufen[stufen.length - 1]) return null;
  const vor = stufen[stufen.length - 2];
  if (!struktur && gruppe.some(b => b.niveau === vor && (v => v === 'abgegeben' || (v != null && v >= NIV_SCHWELLE))(best(b.id)))) return null;
  return { vor, name: nivListe(t)[vor - 1] || '', text: `Löse zuerst eine Aufgabe auf Niveau ${vor}${nivListe(t)[vor - 1] ? ' (' + nivListe(t)[vor - 1] + ')' : ''} mit mindestens ${NIV_SCHWELLE} %.` };
}
const bestVon = prog => aid => { const alle = prog.filter(p => p.activity_id === aid), rs = alle.map(pct).filter(x => x != null); return rs.length ? Math.max(...rs) : alle.length ? 'abgegeben' : null; };
function kapitelKarte(f, pfad, best) {
  const k = pfad[pfad.length - 1], auf = aufgabenIn(k), uk = unter(k);
  const fertig = auf.filter(a => best(a.id) != null).length;
  const link = `#kapitel-${kapitelKey(f, pfad)}`;
  const offen = auf.length || uk.length || k.einleitung || k.sprint;
  if (k.sprint) { const modi = window.ZOPAMP_SPRINT?.[k.sprint] || [];
    return `<section class="kap klick kap-sprint" id="kap-${esc(k.id)}"><div class="kap-sprint-inhalt"><h2><a href="${link}">${esc(k.titel)}</a></h2>
      <p>${k.sprint === 'english' ? 'Race against your ghost – your own best time.' : 'Renne gegen deinen Geist – deine eigene Bestzeit.'}</p><span class="small">${modi.length} ${k.sprint === 'english' ? 'disciplines' : 'Disziplinen'}: ${modi.map(m => esc(m.titel)).join(' · ')}</span></div>${GEIST_SVG(64)}</section>`; }
  return `<section class="kap${offen ? ' klick' : ''}" id="kap-${esc(k.id)}"><div class="kap-kopf"><h2>${offen ? `<a href="${link}">${esc(k.titel)}</a>` : esc(k.titel)}</h2><span class="small">${k.sprint ? 'Sprint gegen deinen Geist' : auf.length ? `${fertig} von ${auf.length} erledigt` : k.einleitung ? 'Theorie' : 'Aufgaben folgen'}</span></div>
    <div class="bar"><i style="width:${auf.length ? Math.round(100 * fertig / auf.length) : 0}%"></i></div>
    ${uk.length ? `<ul class="uk">${uk.map(u => { const n = aufgabenIn(u).length; return `<li><a href="#kapitel-${kapitelKey(f, [...pfad, u])}">${esc(u.titel)}</a><span class="small">${u.sprint ? 'Sprint' : unter(u).length ? `${unter(u).length} Unterordner` : n ? `${n} Aufgaben` : u.einleitung ? 'Theorie' : 'folgt'}</span></li>`; }).join('')}</ul>` : ''}
    ${auf.length && !uk.length ? `<p class="small">${auf.length} Aufgaben</p>` : ''}
    ${k.sprint ? `<p class="small">${(window.ZOPAMP_SPRINT?.[k.sprint] || []).map(m => esc(m.titel)).join(' · ')}</p>` : !auf.length && !uk.length ? (k.einleitung ? '<p class="small">Erklärungen, Bilder und Ausprobier-Stationen</p>' : '<p class="small">In diesem Kapitel sind noch keine Aufgaben freigeschaltet.</p>') : ''}
  </section>`;
}

async function viewFach(id) {
  const f = fach(id);
  if (!f) return go(user.role === 'teacher' ? 'lehrer' : 'start');
  const prog = user.role === 'teacher' ? [] : await api.myProgress();
  const s = fachStand(f, prog), best = bestVon(prog);
  app.innerHTML = `<a class="back" href="#${user.role === 'teacher' ? 'inhalte' : 'start'}">← Zurück</a>
    ${(() => { const rk = rangKopf(f, prog); return `<div class="fachkopf ${rk ? rk.cls : ''}"><div><h1>${esc(f.name)}</h1>${rk ? rk.text : ''}<p>${esc(s.text)}</p></div>${rk ? rk.bild : icon(f.icon)}</div>`; })()}
    ${f.themen.length ? `<div class="kapitel">${f.themen.map(t => kapitelKarte(f, [t], best)).join('')}</div>`
      : `<div class="leer"><b>Hier entstehen bald die Lernpfade für ${esc(f.name)}.</b>Sobald deine Lehrperson Aufgaben freischaltet, findest du sie hier.</div>`}`;
}

/* ---------- Museum (Kapitel mit "ausstellung") ---------- */
function museumKontext(f, pfad, best) {
  const t = pfad[pfad.length - 1], M = t.ausstellung;
  for (const r of M.raeume) { r._aufgaben = (t.aufgaben || []).filter(a => a.raum === r.id).sort((x, y) => x.niveau - y.niveau); r._n = r.stufen || (t.niveaus || []).length || 3; }
  return { app, f, t, museum: M, best, niveauBadge, tone, kapitelKey: kapitelKey(f, pfad), sperre: a => niveauSperre(a, t, best), lehrerSperre: a => user.role === 'teacher' && niveauSperre(a, t, best, true), SCHLOSS };
}
function findeRaum(id) {
  for (const f of FAECHER) for (const pfad of kapitelBaum(f.themen)) { const t = pfad[pfad.length - 1]; if (t.ausstellung?.raeume.some(r => r.id === id)) return { f, pfad }; }
  return null;
}
async function viewRaum(id) {
  const r = findeRaum(id);
  if (!r) return go(user.role === 'teacher' ? 'inhalte' : 'start');
  const prog = user.role === 'teacher' ? [] : await api.myProgress();
  window.ZoPAmPMuseum.raum(museumKontext(r.f, r.pfad, bestVon(prog)), id);
}

/* ---------- Ansicht: Kapitel (Ordner) mit Unterordnern und Aufgaben ---------- */
let filterNiveau = store.get('zopamp-niveau', 0);
async function viewKapitel(key) {
  const r = kapitelAusKey(key);
  if (!r) return go(user.role === 'teacher' ? 'inhalte' : 'start');
  const { f, pfad } = r, t = pfad[pfad.length - 1];
  const prog = user.role === 'teacher' ? [] : await api.myProgress();
  const best = bestVon(prog);
  if (t.ausstellung && window.ZoPAmPMuseum) return window.ZoPAmPMuseum.halle(museumKontext(f, pfad, best));
  if (t.diktat) return viewDiktat(f, pfad, t, prog);
  if (t.sprint) return viewSprint(f, pfad, t, prog);
  const auf = t.aufgaben || [], alle = aufgabenIn(t), uk = unter(t);
  if (filterNiveau > nivListe(t).length) filterNiveau = 0;
  const sicht = auf.filter(a => !filterNiveau || a.niveau === filterNiveau);
  const themen = [...new Set(sicht.map(a => a.thema || 'Weitere'))];
  const hatNiveau = auf.some(a => a.niveau);
  const eltern = pfad.slice(0, -1);
  const zurueck = eltern.length ? `#kapitel-${kapitelKey(f, eltern)}` : `#fach-${f.id}`;
  const rk = rangKopf(f, prog);
  app.innerHTML = `<nav class="pfad" aria-label="Pfad"><a href="#fach-${f.id}">${esc(f.name)}</a>${eltern.map((k, i) => ` <span>›</span> <a href="#kapitel-${kapitelKey(f, pfad.slice(0, i + 1))}">${esc(k.titel)}</a>`).join('')} <span>›</span> <b>${esc(t.titel)}</b></nav>
    <a class="back" href="${zurueck}">← ${esc(eltern.length ? eltern[eltern.length - 1].titel : f.name)}</a>
    <div class="fachkopf ${rk ? rk.cls : ''}"><div><h1>${esc(t.titel)}</h1>${rk ? rk.text : ''}<p>${esc([f.name, ...eltern.map(k => k.titel)].join(' › '))} · ${alle.length ? `${alle.length} Aufgaben · ${alle.filter(a => best(a.id) != null).length} erledigt` : t.einleitung ? 'Theorie und Stationen zum Ausprobieren' : 'Aufgaben folgen'}</p></div>${rk ? rk.bild : icon(f.icon)}</div>
    ${t.einleitung ? '<div id="einleitung"></div>' : ''}
    ${uk.length ? `<div class="kapitel">${uk.map(u => kapitelKarte(f, [...pfad, u], best)).join('')}</div>` : ''}
    ${!uk.length && !auf.length && !t.einleitung ? `<div class="leer"><b>Hier entstehen bald Aufgaben zu «${esc(t.titel)}».</b>Sobald deine Lehrperson Aufgaben freischaltet, findest du sie hier.</div>` : ''}
    ${(() => { const zu = auf.map(a => niveauSperre(a, t, best)).filter(Boolean)[0]; return zu ? `<p class="niv-sperre-info">${SCHLOSS}<span><b>Das schwierigste Niveau ist noch gesperrt.</b> ${esc(zu.text)}</span></p>` : ''; })()}
    ${hatNiveau ? `<div class="chips" role="group" aria-label="Nach Niveau filtern">${[0, ...nivListe(t).map((_, k) => k + 1)].map(n => `<button type="button" class="chip ${filterNiveau === n ? 'on' : ''}" data-n="${n}">${n ? `${'★'.repeat(n)} Niveau ${n} · ${esc(nivListe(t)[n - 1])}` : 'Alle Niveaus'}</button>`).join('')}</div>` : ''}
    ${auf.length ? (themen.map(th => `<section class="tgruppe"><h2>${esc(th)}</h2><div class="akarten">
      ${sicht.filter(a => (a.thema || 'Weitere') === th).sort((x, y) => (x.niveau || 0) - (y.niveau || 0)).map(a => { const b = best(a.id), m = minuten(a), sp = niveauSperre(a, t, best);
        if (sp) return `<div class="ak ak-zu" aria-disabled="true" title="${esc(sp.text)}">${niveauBadge(a.niveau, t)}<b>${esc(a.titel)}</b>
          <span class="small">${esc([...new Set([a.art, a.youtube ? 'Video' : a.lesetext ? 'Lesetext' : a.text ? 'Hörtext' : ''])].filter(Boolean).join(' · '))}</span>
          <span class="ak-st ak-schloss">${SCHLOSS} Gesperrt</span><span class="small">${esc(sp.text)}</span></div>`;
        const lsp = user.role === 'teacher' && niveauSperre(a, t, best, true);
        return `
        <a class="ak${a.entwurf ? ' ak-entwurf' : ''}" href="#aufgabe-${esc(a.id)}">${lsp ? `<span class="ak-lsp">${SCHLOSS} Für Schüler gesperrt bis Niveau ${lsp.vor} ≥ ${NIV_SCHWELLE} %</span>` : ''}${niveauBadge(a.niveau, t)}${a.eigen && user.role === 'teacher' ? `<span class="ed-badge${a.entwurf ? ' entwurf' : ''}">${a.entwurf ? 'Entwurf · nur für dich sichtbar' : 'Eigene Aufgabe'}</span>` : ''}<b>${esc(a.titel)}</b>
          <span class="small">${esc([...new Set([a.art, a.youtube ? 'Video' : a.lesetext ? 'Lesetext' : a.text ? 'Hörtext' : '', m ? `ca. ${m} Min.${a.lesetext ? ' Lesezeit' : ''}` : ''])].filter(Boolean).join(' · '))}</span>
          <span class="ak-st ${b == null || b === 'abgegeben' ? '' : tone(b)}">${b == null ? 'offen' : b === 'abgegeben' ? '✓ abgegeben' : `✓ bestes Ergebnis ${b} %`}</span></a>`; }).join('')}
    </div></section>`).join('') || '<div class="leer"><b>Keine Aufgaben für diesen Filter.</b></div>') : ''}`;
  if (t.einleitung && window.ZoPAmPMuseum) window.ZoPAmPMuseum.einleitung($('#einleitung'), t.einleitung);
  app.querySelectorAll('.chip').forEach(c => c.onclick = () => { filterNiveau = +c.dataset.n; store.set('zopamp-niveau', filterNiveau); viewKapitel(key); });
}

/* ---------- Ansicht: einzelne Aufgabe ---------- */
async function viewAufgabe(id) {
  const x = findeAufgabe(id);
  if (!x) return go(user.role === 'teacher' ? 'inhalte' : 'start');
  const { f, t, pfad } = x, lehrer = user.role === 'teacher';
  let a = x.a;
  const alleProg = lehrer ? [] : await api.myProgress(), prog = alleProg.filter(p => p.activity_id === id);
  if (a.diktat) a = { ...a, fragen: diktatFragen(a, alleProg, dkWahl.n, dkWahl.tempo) };
  const bisher = prog.map(pct).filter(v => v != null);
  const raum = a.raum && t.ausstellung?.raeume.find(r => r.id === a.raum);
  const zurueck = raum ? `#raum-${raum.id}` : `#kapitel-${kapitelKey(f, pfad)}`;
  const sp = lehrer ? null : niveauSperre(x.a, t, bestVon(alleProg));
  if (sp) {
    const vorher = (t.aufgaben || []).filter(b => b.niveau === sp.vor && (b.raum || '') === (a.raum || '')).sort((p, q) => ((q.thema || '') === (a.thema || '')) - ((p.thema || '') === (a.thema || '')));
    app.innerHTML = `<a class="back" href="${zurueck}">← ${esc(raum ? raum.titel : t.titel)}</a>
      <div class="gesperrt-seite">${SCHLOSS}<div><span class="small">${niveauBadge(a.niveau, t)}</span><h1>${esc(a.titel)}</h1>
      <p><b>Diese Aufgabe ist noch gesperrt.</b> ${esc(sp.text)}</p>
      ${vorher.length ? `<div class="row">${vorher.slice(0, 4).map(b => `<a class="btn sm" href="#aufgabe-${esc(b.id)}">${'★'.repeat(b.niveau)} ${esc(b.titel)} →</a>`).join('')}</div>` : ''}</div></div>`;
    return;
  }
  app.innerHTML = `<a class="back" href="${zurueck}">← ${esc(raum ? `${t.ausstellung.raumWort || 'Raum'} ${raum.nr}: ${raum.titel}` : t.titel)}</a>
    <header class="akopf"><div class="akopf-z">${niveauBadge(a.niveau, t)}${a.diktat ? `<a class="btn ghost sm" href="#kapitel-${kapitelKey(f, pfad)}">${a.diktat.sprache === 'en' ? 'Change settings' : 'Einstellungen ändern'}</a>` : ''}${!a.diktat || lehrer ? `<a class="btn ghost sm druck-btn" href="#druck-${esc(a.id)}" title="Als Arbeitsblatt drucken">⎙ Drucken</a>` : ''}${lehrer && x.a.eigen ? `<a class="btn ghost sm" href="#editor-${esc(a.id)}">✎ Im Editor bearbeiten</a>` : lehrer && window.ZoPAmPEditor?.kopierbar(x.a) ? '<button type="button" class="btn ghost sm" id="inEditor" title="Diese Aufgabe als Vorlage für eine eigene Aufgabe verwenden">✎ In den Editor kopieren</button>' : ''}</div><h1>${esc(a.titel)}</h1>
      <p class="small">${esc([f.name, ...pfad.map(k => k.titel), a.diktat ? `${a.fragen.length} ${a.diktat.sprache === 'en' ? 'sentences' : 'Sätze'} · Tempo ${({ 0.9: 'normal', 0.8: a.diktat.sprache === 'en' ? 'calm' : 'ruhig', 0.7: a.diktat.sprache === 'en' ? 'slow' : 'langsam' })[dkWahl.tempo] || 'normal'}` : a.thema, a.diktat ? '' : a.art].filter(Boolean).join(' · '))}${bisher.length ? ` · ${bisher.length}× bearbeitet, bestes Ergebnis ${Math.max(...bisher)} %` : ''}</p>
      ${lehrer ? `<p class="msg ok">Vorschau für Lehrpersonen: Ergebnisse werden nicht gespeichert.${x.a.entwurf ? ' Diese Aufgabe ist ein <b>Entwurf</b> und für die Klasse noch nicht sichtbar.' : ''}</p>` : ''}
      ${(() => { const r = prog.filter(x => x.feedback).sort((x, y) => (y.feedback_at || '').localeCompare(x.feedback_at || ''))[0]; return r ? `<div class="rm-box"><span class="small">Rückmeldung deiner Lehrperson · ${esc(datum(r.feedback_at || r.completed_at))}</span><p>${esc(r.feedback)}</p></div>` : ''; })()}</header>
    <div id="aufgabe"></div>`;
  if (!lehrer) gelesenMarkieren(prog);
  $('#inEditor')?.addEventListener('click', () => { window.ZoPAmPEditor.vorlageSetzen(x); go('editor-neu'); });
  window.ZoPAmPAufgaben.render($('#aufgabe'), a, {
    vorschau: lehrer, zurueck, versuch: prog.length + 1, neueZahlenStart: prog.length > 0,
    entwurf: lehrer || a.diktat ? null : `zopamp-entwurf:${user.id}:${a.id}`,
    ...(a.diktat ? { immerLoesung: true, zaehltImmer: true, nochmal: () => { viewAufgabe(id); window.scrollTo(0, 0); }, nochmalText: a.diktat.sprache === 'en' ? 'New dictation' : 'Neues Diktat' } : {}),
    naechster: lehrer ? null : naechsterSchritt(x, alleProg),
    speichern: r => api.saveResult({ subject: f.id, activity_id: a.id, activity_title: a.titel, ...r })
  });
}

/* ---------- Lehrer: Inhalte ansehen ---------- */
function viewInhalte() {
  app.innerHTML = `<div class="hello"><div><h1>Inhalte</h1><p>So sehen die Fächer für die Schülerinnen und Schüler aus. Du kannst alle Aufgaben als Vorschau lösen und als Arbeitsblatt drucken.</p></div><div class="row"><a class="btn ghost" href="#sichtbar">Inhalte pro Klasse ein-/ausblenden</a><a class="btn ghost" href="#orden">Wochenrätsel und Orden</a></div></div>
    <div class="faecher">${FAECHER.map(f => { const n = aufgabenVon(f).length; return `
      <a class="fk" href="#fach-${f.id}"><span class="ic">${icon(f.icon)}</span><b>${esc(f.name)}</b>
        <span class="stat">${f.themen.length} Kapitel · ${n} Aufgaben</span></a>`; }).join('')}</div>`;
}

/* ---------- Lehrer: Übersicht ---------- */
function auswertung(students, prog) {
  const by = {};
  for (const s of students) by[s.id] = { letzte: null, n: 0, faecher: {} };
  for (const r of prog) {
    const e = by[r.user_id]; if (!e) continue;
    e.n++;
    if (!e.letzte || r.completed_at > e.letzte) e.letzte = r.completed_at;
    const fx = e.faecher[r.subject] || (e.faecher[r.subject] = { ids: new Set(), sum: 0, cnt: 0 });
    fx.ids.add(r.activity_id);
    const p = pct(r); if (p != null) { fx.sum += p; fx.cnt++; }
  }
  return by;
}
let filterKlasse = store.get('zopamp-filter', '');
const KURZ = { 'nt': 'NT', 'franzoesisch': 'Franz.', 'informatik': 'MI' };
async function viewLehrer() {
  app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  const [students, prog, auftraege, runden, reflexe] = await Promise.all([api.students(), api.allProgress(), api.assignments().catch(() => []), api.reflexionRunden().catch(() => []), api.reflexionAntworten().catch(() => [])]);
  const klassen = [...new Set(students.map(s => s.class_name || ''))].sort((x, y) => (x === '') - (y === '') || x.localeCompare(y));
  if (!klassen.includes(filterKlasse)) filterKlasse = klassen[0] ?? '';
  const woche = Date.now() - 7 * 864e5;
  const kennzahlen = kl => {
    const ks = students.filter(s => (s.class_name || '') === kl), ids = new Set(ks.map(s => s.id)), pr = prog.filter(r => ids.has(r.user_id)), by = auswertung(ks, pr);
    const ps = pr.filter(r => !nebenbei(r)).map(pct).filter(x => x != null);
    const flags = {}; for (const r of pr) { if (Date.now() - new Date(r.completed_at) > 14 * 864e5) continue; const l = auffaelligkeiten(r, pr.filter(y => y.user_id === r.user_id)); if (l.length) (flags[r.user_id] ||= []).push(...l.map(x => ({ ...x, titel: r.activity_title }))); }
    return { ks, pr, by, flags, aktiv: ks.filter(s => by[s.id].letzte && new Date(by[s.id].letzte) > woche).length, schnitt: ps.length ? Math.round(ps.reduce((a, b) => a + b, 0) / ps.length) : null };
  };
  const K = Object.fromEntries(klassen.map(k => [k, kennzahlen(k)]));
  const akt = K[filterKlasse] || { ks: [], pr: [], by: {}, flags: {}, aktiv: 0, schnitt: null };
  const sichtbar = akt.ks, p2 = akt.pr, by = akt.by;
  /* «Aktuell an»: die zuletzt bearbeitete Aufgabe jedes Kindes */
  const zuletzt = {};
  for (const r of p2) if (!zuletzt[r.user_id] || r.completed_at > zuletzt[r.user_id].completed_at) zuletzt[r.user_id] = r;

  app.innerHTML = `<div class="hello"><div><h1>Fortschritt der Klassen</h1><p>Wähle eine Klasse. Klick auf eine Zeile, um alle Ergebnisse einer Schülerin oder eines Schülers zu sehen.</p></div></div>
    ${klassen.length ? `<div class="klassen" role="tablist">${klassen.map(k => { const x = K[k]; return `<button type="button" role="tab" class="klasse-k ${k === filterKlasse ? 'on' : ''}" data-kl="${esc(k)}" aria-selected="${k === filterKlasse}">
      <span class="klasse-n">${k ? 'Klasse ' + esc(k) : 'Ohne Klasse'}</span>
      <span class="klasse-z"><span><b>${x.ks.length}</b> Kinder</span><span><b>${x.aktiv}</b> aktiv (7 Tage)</span><span><b>${x.pr.length}</b> Aufgaben</span><span><b class="${tone(x.schnitt)}">${x.schnitt == null ? '–' : x.schnitt + ' %'}</b> Schnitt</span></span>${(() => { const n = x.pr.filter(r => !(r.max_score > 0) && !r.feedback).length; return n ? `<span class="klasse-rm">✎ ${n} ${n === 1 ? 'Text wartet' : 'Texte warten'} auf Rückmeldung</span>` : ''; })()}${(() => { const n = Object.keys(x.flags).length; return n ? `<span class="klasse-flag">⚑ ${n} ${n === 1 ? 'Kind' : 'Kinder'} mit Auffälligkeiten (14 Tage)</span>` : ''; })()}</button>`; }).join('')}</div>` : ''}
    ${filterKlasse && sichtbar.length ? `<div class="row lehrer-tools"><a class="btn ghost sm" href="#korrektur">✎ Korrigieren</a><a class="btn ghost sm" href="#sichtbar">Inhalte ein-/ausblenden</a><a class="btn ghost sm" href="#bericht-k-${esc(filterKlasse)}">Lernstandsberichte der Klasse</a><button class="btn sm blackout" type="button" id="blackout">⏻ Black Out</button>${(() => { const g = sichtbar.filter(s => s.gesperrt_bis && new Date(s.gesperrt_bis) > new Date()); return g.length ? `<span class="sperre-info">Gesperrt: ${g.length} ${g.length === 1 ? 'Kind' : 'Kinder'} bis ${esc(zeit(g.map(s => s.gesperrt_bis).sort().pop()))} Uhr <button class="btn ghost sm" type="button" id="entsperren">Sperre aufheben</button></span>` : ''; })()}</div>` : ''}
    ${filterKlasse && sichtbar.length ? reflexPanel(filterKlasse, runden, reflexe, sichtbar) : ''}
    ${filterKlasse ? (() => { const au = auftraege.filter(a => a.class_name === filterKlasse);
      return `<section class="panel auftr-lehrer"><div class="klasse-kopf"><h2>Aufträge der Klasse ${esc(filterKlasse)}</h2><button class="btn" type="button" id="neuAuftrag">+ Neuer Auftrag</button></div>
      ${au.length ? `<ul class="auftr-liste">${au.map(a => { const k = kapitelAusKey(a.kapitel); const st = sichtbar.filter(s => !a.user_ids?.length || a.user_ids.includes(s.id)).map(s => ({ s, n: auftragStand(a, p2.filter(r => r.user_id === s.id)).n })), fertig = st.filter(x => x.n >= a.anzahl), offen = st.filter(x => x.n < a.anzahl);
        return `<li class="auftr"><div><b>${esc(k ? k.f.name + ' › ' + k.pfad.map(x => x.titel).join(' › ') : a.titel || a.kapitel)}</b>
          <span class="small">${a.user_ids?.length ? `<b>Nur für ${a.user_ids.length === 1 ? '1 Kind' : a.user_ids.length + ' Kinder'}</b> · ` : ''}${a.anzahl === 1 ? '1 Aufgabe' : a.anzahl + ' Aufgaben'} · Niveau frei · erteilt am ${esc(tag(a.created_at))}${a.faellig ? ' · ' + esc(faelligText(a.faellig)) : ''}</span>${a.hinweis ? `<span class="auftr-hinweis">«${esc(a.hinweis)}»</span>` : ''}
          <span class="bar"><i style="width:${st.length ? Math.round(100 * fertig.length / st.length) : 0}%"></i></span>
          <details class="auftr-wer"><summary><b>${fertig.length} / ${st.length}</b> erledigt</summary><p class="small"><b>Erledigt:</b> ${fertig.map(x => esc(x.s.display_name || x.s.username)).join(', ') || '–'}</p><p class="small"><b>Noch offen:</b> ${offen.map(x => `${esc(x.s.display_name || x.s.username)}${x.n ? ` (${x.n}/${a.anzahl})` : ''}`).join(', ') || '–'}</p></details></div>
          <button class="btn sm ghost" type="button" data-del-auftrag="${esc(a.id)}">Löschen</button></li>`; }).join('')}</ul>`
        : '<p class="small">Noch keine Aufträge. Mit «Neuer Auftrag» gibst du der Klasse ein Kapitel auf. Die Kinder wählen das Niveau selbst.</p>'}</section>`; })() : ''}
    ${sichtbar.length ? heatmapHtml(sichtbar, p2) : ''}
    ${sichtbar.length ? `<section class="klasse-feld"><div class="klasse-kopf"><h2>${filterKlasse ? 'Klasse ' + esc(filterKlasse) : 'Ohne Klasse'}</h2>
      <div class="tools"><label>Suchen<input id="q" type="search" placeholder="Benutzername oder Name"></label><button class="btn ghost" id="csv" type="button">Als CSV herunterladen</button></div></div>
      <div class="scroll tabelle"><table class="stack" id="tab"><thead><tr><th>Benutzer</th><th>Name</th>${FAECHER.map(f => `<th class="num">${esc(KURZ[f.id] || f.name)}</th>`).join('')}<th>Aktuell an:</th><th>Letzte Aktivität</th><th><span class="vh">Abmelden</span></th></tr></thead><tbody>
      ${sichtbar.map(s => { const e = by[s.id]; return `<tr class="click" data-id="${esc(s.id)}" data-q="${esc((s.username + ' ' + (s.display_name || '')).toLowerCase())}" tabindex="0">
        <td><b>${esc(s.username)}</b></td><td>${esc(s.display_name)}${akt.flags[s.id] ? ` <span class="flag-n" title="${esc(akt.flags[s.id].map(f => f.titel + ': ' + f.t).join('\n'))}">⚑ ${akt.flags[s.id].length}</span>` : ''}</td>
        ${FAECHER.map(f => { const x = e.faecher[f.id]; if (!x) return '<td class="num leer"><span class="small">–</span></td>'; const a = x.cnt ? Math.round(x.sum / x.cnt) : null; return `<td class="num"><span class="cell"><b class="${tone(a)}">${a == null ? '' : a + ' %'}</b><small>${x.ids.size} Aufg.</small></span></td>`; }).join('')}
        <td class="aktuell">${(() => { const r = zuletzt[s.id]; if (!r) return '<span class="small">–</span>'; const f = fach(r.subject), x = findeAufgabe(r.activity_id); return `<span class="cell"><b>${esc(r.activity_title || r.activity_id)}</b><small>${esc([f ? (KURZ[f.id] || f.name) : r.subject, x?.t?.titel].filter(Boolean).join(' · '))}</small></span>`; })()}</td>
        <td>${e.letzte ? esc(datum(e.letzte)) : '<span class="small">noch nie</span>'}</td><td><button type="button" class="btn ghost sm raus-btn" data-raus="${esc(s.id)}" title="${esc(s.display_name || s.username)} aus der Lernplattform abmelden">⏏ Abmelden</button></td></tr>`; }).join('')}
      </tbody></table></div></section>`
      : `<div class="leer"><b>Noch keine Schülerkonten.</b><a href="#verwalten">Jetzt Konten anlegen</a></div>`}
    <p class="small" style="margin-top:14px">Prozent = durchschnittliche Punktzahl aller Versuche im Fach · Aufg. = Anzahl verschiedener gelöster Aufgaben</p>`;

  document.querySelectorAll('.klasse-k').forEach(b => b.onclick = () => { filterKlasse = b.dataset.kl; store.set('zopamp-filter', filterKlasse); viewLehrer(); });
  $('#neuAuftrag')?.addEventListener('click', () => auftragDialog(filterKlasse, sichtbar));
  $('#blackout')?.addEventListener('click', () => rauswerfenDialog(sichtbar, `Black Out für Klasse ${filterKlasse}`, viewLehrer));
  $('#entsperren')?.addEventListener('click', async () => { await api.sperreAufheben(sichtbar.map(s => s.id)); toast('Sperre aufgehoben – die Kinder können sich wieder anmelden'); viewLehrer(); });
  app.querySelectorAll('[data-raus]').forEach(b => b.onclick = e => { e.stopPropagation(); const s = sichtbar.find(x => x.id === b.dataset.raus); if (s) rauswerfenDialog([s], `${s.display_name || s.username} abmelden`, viewLehrer); });
  viewLehrerHm();
  if (filterKlasse && sichtbar.length) reflexPanelBinden(filterKlasse, sichtbar);
  function viewLehrerHm() { app.querySelectorAll('[data-hm]').forEach(b => b.onclick = () => { hmFach = b.dataset.hm; store.set('zopamp-hm', hmFach); app.querySelector('.hm-panel').outerHTML = heatmapHtml(sichtbar, p2); viewLehrerHm(); }); }
  document.querySelectorAll('[data-del-auftrag]').forEach(b => b.onclick = () => dialog('<h2>Auftrag löschen?</h2><p>Die Kinder sehen den Auftrag danach nicht mehr. Ihre Ergebnisse bleiben erhalten.</p>', async () => { await api.deleteAssignment(b.dataset.delAuftrag); toast('Auftrag gelöscht'); viewLehrer(); }));
  if (!sichtbar.length) return;
  $('#q').oninput = e => { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('#tab tbody tr').forEach(tr => tr.classList.toggle('hidden', !!q && !tr.dataset.q.includes(q))); };
  document.querySelectorAll('tr.click').forEach(tr => {
    tr.onclick = () => go('schueler-' + tr.dataset.id);
    tr.onkeydown = e => { if (e.key === 'Enter') go('schueler-' + tr.dataset.id); };
  });
  $('#csv').onclick = () => {
    const nameVon = Object.fromEntries(sichtbar.map(s => [s.id, s]));
    const zeilen = [['Benutzer', 'Name', 'Klasse', 'Fach', 'Aufgabe', 'Punkte', 'Maximum', 'Prozent', 'Datum']]
      .concat(p2.map(r => { const s = nameVon[r.user_id] || {}; return [s.username, s.display_name, s.class_name, fach(r.subject)?.name || r.subject, r.activity_title || r.activity_id, r.score, r.max_score, pct(r) ?? '', datum(r.completed_at)]; }));
    const csv = '﻿' + zeilen.map(z => z.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `zopamp-fortschritt-${filterKlasse || 'ohne-klasse'}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  };
}

function auftragDialog(klasse, ks = []) {
  const kap = kapitelListe();
  const morgen = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  dialog(`<h2>Neuer Auftrag für Klasse ${esc(klasse)}</h2>
    <label>Kapitel<select name="kap" required><option value="">Kapitel wählen …</option>${FAECHER.map(f => { const l = kap.filter(k => k.f === f); return l.length ? `<optgroup label="${esc(f.name)}">${l.map(k => `<option value="${esc(k.key)}" data-n="${k.n}">${'\u00a0\u00a0'.repeat(k.pfad.length - 1)}${esc(k.pfad[k.pfad.length - 1].titel)} (${k.n} Aufgaben)</option>`).join('')}</optgroup>` : ''; }).join('')}</select></label>
    <label>Wie viele Aufgaben aus diesem Kapitel?<input name="anzahl" type="number" min="1" max="50" value="1" required></label>
    <p class="small">Die Kinder wählen selbst, welche Aufgaben und welches Niveau sie lösen.</p>
    <fieldset class="auftr-fuer"><legend>Für wen?</legend>
      <label class="opt"><input type="radio" name="fuer" value="alle" checked><span>Ganze Klasse ${esc(klasse)}</span></label>
      <label class="opt"><input type="radio" name="fuer" value="einzeln"><span>Nur einzelne Schülerinnen und Schüler</span></label>
      <div class="auftr-wahl hidden">${ks.map(s => `<label class="sb-z"><input type="checkbox" name="wer" value="${esc(s.id)}"><span>${esc(s.display_name || s.username)}</span><span class="small">${esc(s.username)}</span></label>`).join('')}</div></fieldset>
    <label>Fällig bis (optional)<input name="faellig" type="date" value="${morgen}"></label>
    <label>Hinweis für die Klasse (optional)<input name="hinweis" maxlength="200" placeholder="z. B. Schreibt den Bericht bis Freitag fertig."></label>`,
    async fm => {
      const key = fm.kap.value, k = kap.find(x => x.key === key); if (!k) throw new Error('Bitte ein Kapitel wählen.');
      const anzahl = Math.max(1, Math.min(+fm.anzahl.value || 1, k.n));
      const einzeln = fm.querySelector('input[name=fuer]:checked').value === 'einzeln', wer = [...fm.querySelectorAll('input[name=wer]:checked')].map(i => i.value);
      if (einzeln && !wer.length) throw new Error('Bitte mindestens eine Schülerin oder einen Schüler auswählen.');
      await api.createAssignment({ class_name: klasse, kapitel: key, titel: k.f.name + ' › ' + k.label, hinweis: fm.hinweis.value.trim(), anzahl, faellig: fm.faellig.value || null, ...(einzeln ? { user_ids: wer } : {}) });
      toast('Auftrag erteilt'); viewLehrer();
    });
  const sel = document.querySelector('select[name=kap]'), anz = document.querySelector('input[name=anzahl]');
  sel.onchange = () => { const n = +sel.selectedOptions[0]?.dataset.n || 50; anz.max = n; if (+anz.value > n) anz.value = n; };
  document.querySelectorAll('input[name=fuer]').forEach(r => r.onchange = () => document.querySelector('.auftr-wahl').classList.toggle('hidden', r.value !== 'einzeln' || !r.checked));
}

/* ---------- Lehrer: einzelne Person ---------- */
async function viewSchueler(id) {
  const [students, rs, reflexe] = await Promise.all([api.students(), api.resultsOf(id), api.reflexionAntworten().catch(() => [])]);
  const s = students.find(x => x.id === id);
  if (!s) return go('lehrer');
  const e = auswertung([s], rs)[id];
  app.innerHTML = `<a class="back" href="#lehrer">← Zur Übersicht</a>
    <div class="hello"><div><h1>${esc(s.display_name || s.username)}</h1><p>Benutzer ${esc(s.username)}${s.class_name ? ' · Klasse ' + esc(s.class_name) : ''} · letzte Aktivität: ${e.letzte ? esc(datum(e.letzte)) : 'noch nie'}</p></div>
      <div class="row"><a class="btn" href="#bericht-s-${esc(s.id)}">Lernstandsbericht</a><button class="btn ghost" id="raus" type="button">⏏ Abmelden</button><button class="btn ghost" id="pw" type="button">Passwort zurücksetzen</button></div></div>
    <div class="kpis">${FAECHER.map(f => { const x = e.faecher[f.id]; const a = x && x.cnt ? Math.round(x.sum / x.cnt) : null; return `<div class="kpi"><span>${esc(f.name)}</span><b class="${tone(a)}">${a == null ? '–' : a + ' %'}</b><span>${x ? x.ids.size : 0} ${x && x.ids.size === 1 ? "Aufgabe" : "Aufgaben"}</span></div>`; }).join('')}</div>
    ${(() => { const th = trainingsheft(rs), rf = reflexe.filter(x => x.user_id === id);
      return `<div class="schueler-zwei"><section class="panel"><h2>Trainingsheft</h2><p class="small">${th.alle.length ? `<b>${th.bereit.length}</b> bereit · <b>${th.wartet.length}</b> ruhen · <b>${th.gemeistert.length}</b> gemeistert · ${rs.filter(r => r.subject === 'training').length} Trainingsrunden` : 'Noch keine Fragen im Trainingsheft.'}</p></section>
        <section class="panel"><h2>Reflexionen</h2>${rf.length ? `<ul class="list rf-liste">${rf.slice(0, 5).map(x => `<li><span><span class="small">${esc(tag(x.created_at))} · ${esc(x.gearbeitet)}</span><br><b>Gelernt:</b> ${esc(x.gelernt)}<br><b>Nicht gelungen:</b> ${esc(x.nicht_gelungen)}${rfZiele(x) ? `<br><b>Nächste Woche:</b> ${esc(rfZiele(x))}` : ''}</span><span class="rf-st" title="${x.sterne} von 6">${'★'.repeat(x.sterne)}<span class="leer">${'★'.repeat(6 - x.sterne)}</span></span></li>`).join('')}</ul>` : '<p class="small">Noch keine Reflexionen.</p>'}</section></div>`; })()}
    <section class="panel"><h2>Alle Ergebnisse</h2>
    <p class="small">Klicke auf ein Ergebnis, um die einzelnen Antworten zu sehen – auch die Antworten auf offene Fragen.</p>
    ${rs.length ? `<div class="ergebnisse">${rs.map(r => { const f = fach(r.subject), p = pct(r), d = r.details || {}; const ant = Array.isArray(d.antworten) ? d.antworten : []; return `
      <details class="erg"><summary><span class="erg-t"><b>${esc(r.activity_title || r.activity_id)}</b><span class="small">${esc(fachName(r.subject))} · ${esc(datum(r.completed_at))}${d.versuch ? ` · ${d.versuch}. Versuch` : ''}${d.dauer != null ? ` · ${d.dauer < 90 ? d.dauer + ' s' : Math.round(d.dauer / 60) + ' Min.'}` : ''}${d.gehoert != null ? ` · Text ${esc(d.gehoert)}× ganz gehört` : ''}${d.tipps ? ` · ${d.tipps} ${d.tipps === 1 ? 'Tipp' : 'Tipps'}` : ''}${d.korrigiert ? ' · Punkte angepasst' : ''}</span>${(() => { const fl = auffaelligkeiten(r, rs); return fl.length ? `<span class="flags">${flagTags(fl)}</span>` : ''; })()}</span>
        <span class="erg-p">${r.feedback ? '<span class="rm-tag">✎ Rückmeldung</span> ' : kzErledigt(r) ? '<span class="rm-tag">✓ korrigiert</span> ' : r.max_score > 0 ? '' : '<span class="rm-tag offen">Rückmeldung offen</span> '}${r.max_score > 0 ? `<span class="small">${esc(r.score)} / ${esc(r.max_score)}</span> <b class="${tone(p)}">${p} %</b>` : '<b>Text abgegeben</b>'}</span></summary>
        ${d.vorwissen ? `<div class="antw-vw"><span class="small">Vorwissen</span><p></p></div>`.replace('<p></p>', `<p>${esc(d.vorwissen)}</p>`) : ''}
        <form class="rm-form" data-id="${esc(r.id)}"><label>Rückmeldung an ${esc(s.display_name || s.username)}<textarea rows="3" placeholder="z. B. Dein Lead beantwortet alle W-Fragen. Achte im Textteil auf die Zeitform.">${esc(r.feedback || '')}</textarea></label><div class="row"><button class="btn sm" type="submit">Rückmeldung speichern</button><span class="small rm-st">${r.feedback ? 'Gespeichert am ' + esc(datum(r.feedback_at || r.completed_at)) : r.max_score > 0 ? '' : 'Noch keine Rückmeldung'}</span></div></form>
        ${ant.length ? `<ol class="antw">${ant.map(x => `<li><p class="small">${esc(x.frage)}</p><p>${esc(x.antwort)}</p>${x.max > 0 ? `<span class="pct ${x.punkte >= x.max ? 'good' : x.punkte > 0 ? 'mid' : 'low'}">${esc(x.punkte)} / ${esc(x.max)}</span>` : ''}${x.tipp ? ` <span class="small">· ${x.tipp} ${x.tipp === 1 ? 'Tipp' : 'Tipps'} genutzt</span>` : ''}</li>`).join('')}</ol>` : '<p class="small">Keine Einzelantworten gespeichert.</p>'}
      </details>`; }).join('')}</div>` : '<p class="small">Noch keine Aufgaben abgeschlossen.</p>'}</section>`;
  $('#pw').onclick = () => pwDialog(s);
  $('#raus').onclick = () => rauswerfenDialog([s], `${s.display_name || s.username} abmelden`);
  app.querySelectorAll('.rm-form').forEach(fm => fm.onsubmit = async e => {
    e.preventDefault();
    const st = fm.querySelector('.rm-st'), btn = fm.querySelector('button'), txt = fm.querySelector('textarea').value.trim();
    btn.disabled = true; st.textContent = 'Wird gespeichert …';
    try { await api.setFeedback(fm.dataset.id, txt);
      const tg = fm.closest('details').querySelector('summary .rm-tag'), html = txt ? '<span class="rm-tag">✎ Rückmeldung</span> ' : '';
      if (tg) tg.outerHTML = html; else if (html) fm.closest('details').querySelector('.erg-p').insertAdjacentHTML('afterbegin', html);
      st.textContent = txt ? 'Gespeichert ✓ – das Kind sieht die Rückmeldung auf seiner Startseite.' : 'Rückmeldung gelöscht.'; toast(txt ? 'Rückmeldung gespeichert' : 'Rückmeldung gelöscht'); }
    catch (err) { st.textContent = err.message; }
    btn.disabled = false;
  });
}
function pwDialog(s) {
  const vorschlag = neuesPasswort();
  dialog(`<h2>Neues Passwort für ${esc(s.username)}</h2><label>Neues Passwort<input name="pw" value="${esc(vorschlag)}" minlength="5" required></label><p class="small">Mindestens 5 Zeichen. Notiere das Passwort und gib es der Schülerin oder dem Schüler.</p>`,
    async f => { const pw = f.pw.value.trim().toLowerCase(); if (pw.length < PW_MIN) throw new Error('Mindestens 5 Zeichen.'); await api.resetPassword(s.id, pw); toast(`Passwort für ${s.username} geändert: ${pw}`); });
}
function toast(text) {
  const m = document.createElement('div');
  m.className = 'msg ok'; m.setAttribute('role', 'status'); m.textContent = text;
  m.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:30;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.18)';
  document.body.appendChild(m); setTimeout(() => m.remove(), 6000);
}

/* ---------- Lehrer: Konten verwalten ---------- */
async function viewVerwalten() {
  const students = await api.students();
  app.innerHTML = `<div class="hello"><div><h1>Schülerkonten verwalten</h1><p>Lege Konten für eine ganze Klasse auf einmal an oder einzeln. Tipp: Kürzel statt echter Namen schützen die Daten der Kinder.</p></div></div>
    <div class="grid2">
      <div style="display:grid;gap:20px">
        <form class="card" id="klasseForm"><h2>Ganze Klasse anlegen</h2>
          <div style="display:grid;gap:12px">
            <label>Klasse<input name="klasse" placeholder="z. B. 7b" required></label>
            <label>Anzahl Schülerinnen und Schüler<input name="anzahl" type="number" min="1" max="40" value="20" required></label>
            <p class="small">Erstellt Benutzer wie <b>${teamPrefix()}7b-01</b>, <b>${teamPrefix()}7b-02</b> … mit einfachen Passwörtern. Bereits vorhandene Nummern werden übersprungen.</p>
            <button class="btn" type="submit">Konten erstellen</button>
            <div id="klasseOut"></div>
          </div>
        </form>
        <form class="card" id="importForm"><h2>Klassenliste einfügen</h2>
          <div style="display:grid;gap:12px">
            <label>Eine Zeile pro Konto: Benutzername und Passwort<textarea name="liste" rows="7" placeholder="${teamPrefix()}7a-ble 12345&#10;${teamPrefix()}7a-bjm 67890&#10;…" spellcheck="false" autocapitalize="none"></textarea></label>
            <p class="small">Die Klasse wird aus dem Benutzernamen übernommen (${teamPrefix()}<b>7a</b>-ble → Klasse 7a), das Kürzel wird zum Anzeigenamen. Fehlt das Passwort, wird eines erzeugt. Vorhandene Konten werden übersprungen.${teamPrefix() ? ` Fehlt «${teamPrefix()}» am Anfang, wird es automatisch ergänzt.` : ''}</p>
            <button class="btn" type="submit">Konten aus Liste erstellen</button>
            <div id="importOut"></div>
          </div>
        </form>
        <form class="card" id="einzelForm"><h2>Einzelnes Konto</h2>
          <div style="display:grid;gap:12px">
            <label>Benutzername<input name="username" placeholder="z. B. ${teamPrefix()}7b-21" autocapitalize="none" spellcheck="false" required></label>
            <label>Anzeigename (optional)<input name="display_name" placeholder="z. B. Vorname"></label>
            <label>Klasse<input name="class_name" placeholder="z. B. 7b"></label>
            <label>Passwort<input name="password" value="${esc(neuesPasswort())}" minlength="5" required></label>
            <button class="btn" type="submit">Konto erstellen</button>
            <div id="einzelOut"></div>
          </div>
        </form>
        <form class="card" id="meinPw"><h2>Mein Passwort ändern</h2>
          <div style="display:grid;gap:12px">
            <label>Neues Passwort<input name="pw" type="password" minlength="8" autocomplete="new-password" required></label>
            <button class="btn ghost" type="submit">Passwort ändern</button>
            <div id="pwOut"></div>
          </div>
        </form>
      </div>
      <div style="display:grid;gap:20px;align-content:start">${students.length ? [...new Set(students.map(s => s.class_name || ''))].sort((x, y) => (x === '') - (y === '') || x.localeCompare(y)).map(kl => { const ks = students.filter(s => (s.class_name || '') === kl); return `<div class="card klasse-karte"><div class="klasse-kopf"><h2>${kl ? 'Klasse ' + esc(kl) : 'Ohne Klasse'} <span class="small">· ${ks.length} Konten</span></h2><button class="btn danger sm" type="button" data-archiv="${esc(kl)}">Klasse archivieren und löschen</button></div>
        <div class="scroll"><table class="stack"><thead><tr><th>Benutzer</th><th>Name</th><th>Aktionen</th></tr></thead><tbody>
        ${ks.map(s => `<tr><td><b>${esc(s.username)}</b></td><td>${esc(s.display_name)}</td><td><div class="row">
          <button class="btn ghost sm" data-act="edit" data-id="${esc(s.id)}" type="button">Bearbeiten</button>
          <button class="btn ghost sm" data-act="pw" data-id="${esc(s.id)}" type="button">Passwort</button>
          <button class="btn danger sm" data-act="del" data-id="${esc(s.id)}" type="button">Löschen</button></div></td></tr>`).join('')}
        </tbody></table></div></div>`; }).join('') : '<div class="card"><h2>Vorhandene Konten</h2><p class="small">Noch keine Konten vorhanden.</p></div>'}
      </div>
    </div>`;

  const out = (el, text, ok) => { el.innerHTML = `<div class="msg ${ok ? 'ok' : ''}"></div>`; el.firstChild.textContent = text; };

  $('#klasseForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, kl = f.klasse.value.trim().toLowerCase(), n = +f.anzahl.value, btn = f.querySelector('button');
    if (!/^[a-z0-9]{1,10}$/.test(kl)) return out($('#klasseOut'), 'Klasse bitte nur mit Buchstaben und Zahlen angeben, z. B. 7b.');
    const vorhanden = new Set(students.map(s => s.username));
    const neu = [], fehler = [];
    btn.disabled = true;
    for (let i = 1; i <= n; i++) {
      const username = `${teamPrefix()}${kl}-${String(i).padStart(2, '0')}`;
      if (vorhanden.has(username)) continue;
      btn.textContent = `Erstelle ${username} …`;
      const password = neuesPasswort();
      try { await api.createStudent({ username, password, class_name: kl, display_name: '' }); neu.push([username, password]); }
      catch (x) { fehler.push(`${username}: ${x.message}`); if (/warten|Confirm/.test(x.message)) break; }
    }
    btn.disabled = false; btn.textContent = 'Konten erstellen';
    zugangsliste(neu, fehler);
  };

  $('#importForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, btn = f.querySelector('button'), vorhanden = new Set(students.map(s => s.username));
    const zeilen = f.liste.value.split(/\r?\n/).map(z => z.trim()).filter(Boolean).map(z => z.split(/[\s;,\t]+/));
    if (!zeilen.length) return out($('#importOut'), 'Bitte zuerst die Liste einfügen.');
    const neu = [], fehler = [];
    btn.disabled = true;
    for (const [roh, pwRoh] of zeilen) {
      const fremd = fremdesTeam(roh.toLowerCase()); if (fremd) { fehler.push(`${roh}: gehört zu ${teamName(fremd)} – bitte mit einem Lehrer-Login von ${teamName(fremd)} anlegen, übersprungen`); continue; }
      const username = mitPrefix(roh.toLowerCase()), password = (pwRoh || neuesPasswort()).toLowerCase();
      if (!USERNAME_OK.test(username)) { fehler.push(`${roh}: ungültiger Benutzername`); continue; }
      if (password.length < PW_MIN) { fehler.push(`${username}: Passwort zu kurz (mindestens 5 Zeichen)`); continue; }
      if (vorhanden.has(username)) { fehler.push(`${username}: existiert bereits, übersprungen`); continue; }
      const m = ohnePrefix(username).match(/^([a-z0-9]+)-(.+)$/), kuerzel = m ? m[2] : username;
      btn.textContent = `Erstelle ${username} …`;
      try { await api.createStudent({ username, password, class_name: m ? m[1] : '', display_name: /^res\d*$/.test(kuerzel) ? `Reserve ${kuerzel.slice(3)}`.trim() : kuerzel.toUpperCase() }); neu.push([username, password]); vorhanden.add(username); }
      catch (x) { fehler.push(`${username}: ${x.message}`); if (/warten|Confirm/.test(x.message)) break; }
    }
    btn.disabled = false; btn.textContent = 'Konten aus Liste erstellen';
    zugangsliste(neu, fehler);
  };

  $('#einzelForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, username = mitPrefix(f.username.value.trim().toLowerCase());
    { const fremd = fremdesTeam(f.username.value.trim().toLowerCase()); if (fremd) return out($('#einzelOut'), `Dieser Benutzername gehört zu ${teamName(fremd)}. Bitte mit einem Lehrer-Login von ${teamName(fremd)} anlegen.`); }
    if (!USERNAME_OK.test(username)) return out($('#einzelOut'), 'Benutzername: 2–31 Zeichen, nur Kleinbuchstaben, Zahlen, Punkt, Binde- oder Unterstrich.');
    if (f.password.value.length < PW_MIN) return out($('#einzelOut'), 'Das Passwort braucht mindestens 5 Zeichen.');
    try {
      await api.createStudent({ username, password: f.password.value.trim().toLowerCase(), display_name: f.display_name.value.trim(), class_name: f.class_name.value.trim().toLowerCase() });
      zugangsliste([[username, f.password.value.trim().toLowerCase()]], []);
    } catch (x) { out($('#einzelOut'), x.message); }
  };

  $('#meinPw').onsubmit = async e => {
    e.preventDefault();
    try { await api.changeOwnPassword(e.target.pw.value); e.target.reset(); out($('#pwOut'), 'Dein Passwort wurde geändert.', true); }
    catch (x) { out($('#pwOut'), x.message); }
  };

  document.querySelectorAll('[data-archiv]').forEach(b => b.onclick = () => archivDialog(b.dataset.archiv, students.filter(s => (s.class_name || '') === b.dataset.archiv)));
  document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const s = students.find(x => x.id === b.dataset.id);
    if (b.dataset.act === 'pw') return pwDialog(s);
    if (b.dataset.act === 'edit') return dialog(`<h2>${esc(s.username)} bearbeiten</h2><label>Anzeigename<input name="dn" value="${esc(s.display_name)}"></label><label>Klasse<input name="cl" value="${esc(s.class_name)}"></label>`,
      async f => { await api.updateStudent(s.id, { display_name: f.dn.value.trim(), class_name: f.cl.value.trim().toLowerCase() }); viewVerwalten(); });
    dialog(`<h2>Konto ${esc(s.username)} löschen?</h2><p>Das Konto und alle Ergebnisse werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.</p>`,
      async () => { await api.deleteStudent(s.id); viewVerwalten(); });
  });
}

/* Schuljahresende: Ergebnisse einer Klasse als CSV sichern und danach löschen */
function archivDialog(kl, ks) {
  const name = kl || 'ohne Klasse';
  dialog(`<h2>Klasse ${esc(name)} archivieren und löschen</h2>
    <p class="small">Für das Ende des Schuljahres: Zuerst lädst du alle Ergebnisse als Archiv herunter, danach werden die Daten gelöscht. Das lässt sich nicht rückgängig machen.</p>
    <label class="opt"><input type="checkbox" name="archiv" checked><span>Archiv zuerst herunterladen (CSV mit allen Ergebnissen, Antworten, Texten, Rückmeldungen und Reflexionen)</span></label>
    <fieldset class="archiv-wahl"><legend>Was soll gelöscht werden?</legend>
      <label class="opt"><input type="radio" name="was" value="ergebnisse" checked><span>Nur die <b>Ergebnisse</b> – die ${ks.length} Konten bleiben bestehen</span></label>
      <label class="opt"><input type="radio" name="was" value="alles"><span><b>Alles</b> – Konten, Ergebnisse und Aufträge der Klasse</span></label></fieldset>
    <label>Zur Bestätigung den Klassennamen eintippen: <b>${esc(name)}</b><input name="ok" autocomplete="off" required></label>`,
    async f => {
      if (f.ok.value.trim().toLowerCase() !== name.toLowerCase()) throw new Error(`Bitte genau «${name}» eintippen.`);
      const alles = f.was.value === 'alles';
      if (f.archiv.checked) {
        const zeilen = [['Benutzer', 'Name', 'Klasse', 'Fach', 'Aufgabe', 'Datum', 'Punkte', 'Maximum', 'Prozent', 'Versuch', 'Rückmeldung', 'Antworten']];
        const rfAlle = await api.reflexionAntworten().catch(() => []);
        for (const s of ks) for (const x of rfAlle.filter(y => y.user_id === s.id)) zeilen.push([s.username, s.display_name, s.class_name, 'Reflexion', '', datum(x.created_at), x.sterne, 6, '', '', '', `Gearbeitet an: ${x.gearbeitet} || Gelernt: ${x.gelernt} || Nicht gelungen: ${x.nicht_gelungen}${rfZiele(x) ? ` || Nächste Woche: ${rfZiele(x)}` : ''}`]);
        for (const s of ks) for (const r of await api.resultsOf(s.id)) {
          const d = r.details || {}, ant = Array.isArray(d.antworten) ? d.antworten.map((x, i) => `${i + 1}) ${x.frage}: ${x.antwort}`).join(' || ') : '';
          zeilen.push([s.username, s.display_name, s.class_name, fach(r.subject)?.name || r.subject, r.activity_title || r.activity_id, datum(r.completed_at), r.score, r.max_score, pct(r) ?? '', d.versuch ?? '', r.feedback || '', (d.vorwissen ? `Vorwissen: ${d.vorwissen} || ` : '') + ant]);
        }
        const csv = '\ufeff' + zeilen.map(z => z.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        a.download = `zopamp-archiv-${kl || 'ohne-klasse'}-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(a); a.click(); a.remove();
      }
      try { await api.deleteReflexionenOf(kl, alles ? null : ks.map(s => s.id)); } catch (e) { console.warn(e); }
      for (const s of ks) { if (alles) await api.deleteStudent(s.id); else await api.deleteResultsOf(s.id); }
      if (alles && kl) await api.deleteAssignmentsOf(kl);
      toast(alles ? `Klasse ${name} vollständig gelöscht` : `Ergebnisse der Klasse ${name} gelöscht`);
      viewVerwalten();
    });
}

function zugangsliste(neu, fehler) {
  const text = neu.map(([u, p]) => `${u}\t${p}`).join('\n');
  dlg.innerHTML = `<div class="dialog" role="dialog" aria-modal="true"><div class="card" style="max-width:560px">
    <h2>${neu.length ? `${neu.length} Konto${neu.length > 1 ? 'en' : ''} erstellt` : 'Keine neuen Konten'}</h2>
    ${neu.length ? `<p class="small">Notiere oder drucke diese Liste jetzt – die Passwörter werden nicht mehr angezeigt. Vergessene Passwörter kannst du jederzeit zurücksetzen.</p>
    <div class="scroll" style="max-height:50vh"><table><thead><tr><th>Benutzername</th><th>Passwort</th></tr></thead><tbody>${neu.map(([u, p]) => `<tr><td><b>${esc(u)}</b></td><td>${esc(p)}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${fehler.length ? `<div class="msg">${fehler.map(esc).join('<br>')}</div>` : ''}
    <div class="row">${neu.length ? '<button class="btn" id="kopie" type="button">Liste kopieren</button><button class="btn ghost" id="druck" type="button">Drucken</button>' : ''}<button class="btn ghost" id="zu" type="button">Schliessen</button></div>
  </div></div>`;
  $('#zu').onclick = () => { dlg.innerHTML = ''; viewVerwalten(); };
  if (neu.length) {
    $('#kopie').onclick = async () => { try { await navigator.clipboard.writeText('Benutzername\tPasswort\n' + text); $('#kopie').textContent = 'Kopiert ✓'; } catch (e) { $('#kopie').textContent = 'Kopieren nicht möglich'; } };
    $('#druck').onclick = () => {
      const w = window.open('', '_blank');
      if (!w) return;
      w.document.write(`<!DOCTYPE html><meta charset="utf-8"><title>${esc(teamName(user.team))} – Zugangsdaten</title><style>body{font:14px system-ui;margin:24px}div{display:inline-block;width:46%;border:1px dashed #999;margin:6px;padding:12px;break-inside:avoid}b{font-size:18px}</style>
        ${neu.map(([u, p]) => `<div>${esc(teamName(user.team))} – ${esc(location.href.split('#')[0])}<br>Benutzername: <b>${esc(u)}</b><br>Passwort: <b>${esc(p)}</b></div>`).join('')}`);
      w.document.close(); w.print();
    };
  }
}

async function nachAnmeldung() { await eigeneLaden(); await sichtbarkeitAnwenden(); reflexionBeobachten(); combatBeobachten(); taktikBeobachten(); }

/* ====================================================================
   Combat-Mode
   Die Lehrperson startet für eine Klasse einen Combat (höchstens 15 Minuten).
   Bei allen Kindern der Klasse öffnet sich ein Fenster: Sie fordern sich gegenseitig heraus
   (1 gegen 1 oder zu dritt), 13 Fragen pro Duell, Stufe Easy / Medium / Hardcore.
   Punkte: richtig 100 + Tempobonus bis 50. Rangliste: Siege × Stufe (1/2/3), bei Gleichstand Punkte.
   ==================================================================== */
const CB = () => window.ZOPAMP_COMBAT;
const cbStufe = id => CB()?.stufe(id) || { id, name: id, icon: '', sek: 12, gewicht: 1 };
const cbKomp = id => CB()?.liste.find(k => k.id === id);
const cbKompName = id => { const k = cbKomp(id); return k ? `${fachName(k.fach)} · ${k.titel}` : id; };
/* «___» = Lücke (zuerst ersetzen, sonst würde es als Unterstreichung gelesen), **fett**, __unterstrichen__ */
const cbFmt = t => esc(t).replace(/_{3,}/g, '\u0001').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<u>$1</u>').replace(/\u0001/g, '<span class="cb-luecke" aria-label="Lücke"></span>');
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const CB_ONLINE = 15000, CB_WEITER = 15000, CB_GNADE = 4000, CB_COUNTDOWN = 5000, CB_EINLADUNG = 45000, CB_COOLDOWN = 5000;
const CB_POKAL = `<svg class="cb-pokal-svg" viewBox="0 0 120 130" aria-hidden="true"><defs><linearGradient id="cbG" x1="0" x2="1"><stop offset="0" stop-color="#b8860b"/><stop offset=".45" stop-color="#ffe27a"/><stop offset="1" stop-color="#c99a06"/></linearGradient></defs>
  <path d="M30 12h60v26c0 22-13 38-30 38S30 60 30 38z" fill="url(#cbG)" stroke="#7a5a00" stroke-width="2"/>
  <path d="M30 20H14c0 18 8 28 20 30M90 20h16c0 18-8 28-20 30" fill="none" stroke="url(#cbG)" stroke-width="7" stroke-linecap="round"/>
  <path d="M52 76h16v18H52z" fill="url(#cbG)"/><path d="M36 94h48l6 16H30z" fill="url(#cbG)" stroke="#7a5a00" stroke-width="2"/><rect x="26" y="110" width="68" height="10" rx="2" fill="#2a2a2a" stroke="#c99a06" stroke-width="2"/>
  <path d="M60 26l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5z" fill="#fff6cf" opacity=".9"/></svg>`;

/* Rangliste aus den beendeten Duellen */
function cbRangliste(duels, namen) {
  const t = {};
  const z = id => (t[id] ||= { id, name: namen(id), siege: 0, wert: 0, punkte: 0, duelle: 0, s: { easy: 0, medium: 0, hard: 0 } });
  for (const d of duels.filter(x => x.status === 'fertig')) {
    for (const p of d.players) { const x = z(p); x.duelle++; x.punkte += d.result?.punkte?.[p] || 0; }
    if (d.winner) { const x = z(d.winner); x.siege++; x.wert += cbStufe(d.level).gewicht; x.s[d.level]++; }
  }
  return Object.values(t).sort((a, b) => b.wert - a.wert || b.punkte - a.punkte || a.name.localeCompare(b.name));
}
const cbSiegeText = x => ['easy', 'medium', 'hard'].filter(l => x.s[l]).map(l => `${cbStufe(l).icon}×${x.s[l]}`).join(' ') || '–';
function cbRangTabelle(rl, ich) {
  if (!rl.length) return '<p class="small cb-leer">Noch keine Duelle beendet.</p>';
  return `<table class="cb-rang"><thead><tr><th>#</th><th>Name</th><th title="Siege × Stufe: Easy 1, Medium 2, Hardcore 3">Siegpunkte</th><th>Siege</th><th>Punkte</th></tr></thead><tbody>${rl.map((x, i) => `<tr class="${x.id === ich ? 'ich' : ''}"><td>${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</td><td><b>${esc(x.name)}</b></td><td><b>${x.wert}</b></td><td>${cbSiegeText(x)}</td><td>${x.punkte}</td></tr>`).join('')}</tbody></table>`;
}
function cbPodest(rl) {
  const top = rl.slice(0, 3); if (!top.length) return '';
  const ord = [top[1], top[0], top[2]];
  return `<div class="cb-podest">${ord.map((x, i) => x ? `<div class="cb-stufe p${[2, 1, 3][i]}"><span class="cb-pn">${esc(x.name)}</span><span class="cb-pw">${x.wert} Siegpunkte</span><div class="cb-sockel">${[2, 1, 3][i] === 1 ? '🏆' : ['🥈', '', '🥉'][i]}<b>${[2, 1, 3][i]}</b></div></div>` : '<div class="cb-stufe leer"></div>').join('')}</div>`;
}

/* ---------- Kinder: Fenster, Arena, Duell ---------- */
let cbTimer = null, cb = null;
/* Nie zwei Anfragen gleichzeitig: Ist die letzte noch unterwegs (langsames WLAN), wird diese Runde ausgelassen. */
const cbEinzeln = fn => { let laeuft = false; return async (...a) => { if (laeuft) return; laeuft = true; try { return await fn(...a); } finally { laeuft = false; } }; };
function combatBeobachten() {
  clearInterval(cbTimer);
  if (user?.role !== 'student' || !CB()) return;
  cbTimer = setInterval(cbPruefen, 10000);
  setTimeout(cbPruefen, 600);
}
const cbPruefen = cbEinzeln(async () => {
  if (!user || user.role !== 'student' || cb || reflexOffen || document.hidden) return;
  try {
    const s = await api.combatAktiv();
    if (!s || cb || store.get('zopamp-cb-zu', []).includes(s.id)) return;
    await cbOeffnen(s);
  } catch (e) { console.warn(e); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) cbPruefen(); });
const cbJetzt = () => Date.now() + (cb?.off || 0);
const cbName = id => { if (id === user?.id) return 'Du'; const k = cb?.klasse.find(x => x.id === id); return k ? (k.display_name || ohneKlasse(k.username)) : '?'; };
const cbNameVoll = id => { const k = cb?.klasse.find(x => x.id === id); return k ? (k.display_name || ohneKlasse(k.username)) : (id === user?.id ? (user.display_name || user.username) : '?'); };
const ohneKlasse = un => String(un).split('-').pop().toUpperCase();
async function cbOeffnen(s) {
  ZA()?.stopp();
  const box = document.createElement('div');
  box.className = 'cb-overlay';
  box.innerHTML = '<div class="cb-buehne" role="dialog" aria-modal="true" aria-label="Combat-Mode"></div>';
  document.body.appendChild(box); document.body.classList.add('cb-offen');
  cb = { s, box, el: box.firstChild, off: 0, klasse: [], lage: null, stufe: store.get('zopamp-cb-stufe', 'medium'), wahl: [], cooldownBis: 0, gesehen: new Set(), ansicht: '', duell: null, meldung: '', fertigeDuelle: new Set() };
  try { cb.klasse = await api.combatKlasse(); } catch (e) { console.warn(e); }
  try { await cbLageHolen(); } catch (e) { cbSchliessen(); return; }
  /* Absagen, die schon vorher passiert sind, nicht nochmals melden */
  (cb.lage?.duels || []).forEach(d => cb.gesehen.add(d.id + d.status));
  cbZeige(cbJetzt() >= new Date(cb.s.ends_at) ? 'rangliste' : 'intro');
  cb.poll = setInterval(cbTick, 4000);
  cb.uhr = setInterval(cbUhr, 500);
}
function cbSchliessen(merken) {
  if (!cb) return;
  if (merken) store.set('zopamp-cb-zu', [...store.get('zopamp-cb-zu', []).slice(-20), cb.s.id]);
  clearInterval(cb.poll); clearInterval(cb.uhr); clearInterval(cb.dpoll); clearInterval(cb.dtick);
  cb.box.remove(); document.body.classList.remove('cb-offen'); cb = null;
}
async function cbLageHolen() {
  const l = await api.combatLage(cb.s.id);
  if (!cb) return;
  const off = new Date(l.now).getTime() - Date.now();
  cb.off = cb.lage ? Math.round(cb.off * 0.7 + off * 0.3) : off;
  cb.lage = l; cb.s = l.session;
}
const cbTick = cbEinzeln(async () => {
  if (!cb || cb.ansicht === 'duell' || cb.ansicht === 'ende') return;
  try { await cbLageHolen(); } catch (e) { if (/Kein Zugriff/.test(e.message)) return cbSchliessen(); console.warn(e); return; }
  if (!cb) return;
  const ich = user.id, l = cb.lage;
  /* Absage einer eigenen Herausforderung → 5 Sekunden Pause */
  for (const d of l.duels) {
    const key = d.id + d.status;
    if (cb.gesehen.has(key)) continue; cb.gesehen.add(key);
    if (d.created_by === ich && d.status === 'abgelehnt') { cb.cooldownBis = new Date(d.decided_at).getTime() + CB_COOLDOWN; cb.meldung = `${cbNameVoll(d.declined_by)} hat abgelehnt.`; }
    if (d.created_by === ich && d.status === 'zurueck' && !cb.zurueckSelbst?.has(d.id)) cb.meldung = 'Deine Herausforderung ist verfallen.';
  }
  const mein = l.duels.find(d => d.status === 'laeuft' && d.players.includes(ich) && !cb.fertigeDuelle.has(d.id));
  if (mein) return cbDuellStarten(mein);
  if (cbJetzt() >= new Date(cb.s.ends_at) && cb.ansicht !== 'rangliste') return cbZeige('rangliste');
  /* nur neu zeichnen, wenn sich etwas geändert hat (sonst springen die Knöpfe) */
  const on = Object.entries(l.presence).filter(([, t]) => cbJetzt() - new Date(t) < CB_ONLINE).map(([id]) => id).sort().join();
  const sig = JSON.stringify([l.duels.map(d => [d.id, d.status, d.accepted.length, d.stand]), on, cb.s.ends_at, cb.meldung]);
  if ((cb.ansicht === 'lobby' || cb.ansicht === 'rangliste') && sig !== cb.sig) { cb.sig = sig; cbZeige(cb.ansicht); }
});
function cbUhr() {
  if (!cb) return;
  const rest = new Date(cb.s.ends_at) - cbJetzt();
  cb.el.querySelectorAll('[data-cb-uhr]').forEach(e => { e.textContent = mmss(rest); e.classList.toggle('knapp', rest < 60000); });
  const cd = cb.cooldownBis - cbJetzt(), b = cb.el.querySelector('#cbLos');
  if (b && cb.ansicht === 'lobby') { const sperre = cd > 0; b.dataset.cd = sperre ? '1' : ''; if (sperre) { b.disabled = true; b.textContent = `Kurz warten … ${Math.ceil(cd / 1000)} s`; } else if (b.textContent.startsWith('Kurz')) cbZeige('lobby'); }
  cb.el.querySelectorAll('[data-ablauf]').forEach(e => { e.textContent = Math.max(0, Math.ceil((+e.dataset.ablauf - cbJetzt()) / 1000)) + ' s'; });
}
function cbZeige(ansicht) {
  if (!cb) return;
  cb.sig = null;
  if (cb.ansicht !== ansicht) cb.box.scrollTop = 0;
  cb.ansicht = ansicht;
  if (ansicht === 'intro') return cbIntro();
  if (ansicht === 'lobby') return cbLobby();
  if (ansicht === 'rangliste') return cbRanglisteZeigen();
}
const cbKopf = (titel = '') => `<header class="cb-kopf"><span class="cb-marke">⚔️ Combat</span><span class="cb-komp">${esc(cbKompName(cb.s.kompetenz))}</span>${titel}<span class="cb-uhr" data-cb-uhr title="Verbleibende Zeit">${mmss(new Date(cb.s.ends_at) - cbJetzt())}</span></header>`;
function cbIntro() {
  const k = cbKomp(cb.s.kompetenz);
  cb.el.innerHTML = `<div class="cb-intro">
    <div class="cb-schwerter" aria-hidden="true"><span>⚔️</span></div>
    <span class="cb-tag">Combat-Mode aktiviert</span>
    <h2 class="cb-titel">Bereit für das Duell?</h2>
    <p class="cb-thema"><b>${esc(k ? fachName(k.fach) : '')}</b> · ${esc(k ? k.titel : cb.s.kompetenz)}</p>
    <p class="cb-zeit">Die Arena ist offen: <b data-cb-uhr>${mmss(new Date(cb.s.ends_at) - cbJetzt())}</b> Minuten</p>
    <ul class="cb-regeln">
      <li><b>Fordere heraus:</b> 1 gegen 1 oder zu dritt. Wähle die Stufe:</li>
      <li class="cb-stufen-info">${(CB().STUFEN).map(s => `<span><i>${s.icon}</i><b>${s.name}</b><small>${s.sek} s pro Frage · Sieg zählt ${s.gewicht}×</small></span>`).join('')}</li>
      <li><b>13 Fragen</b> pro Duell. Richtig = 100 Punkte + bis zu 50 Punkte Tempobonus.</li>
      <li>Wer am meisten Siege holt, gewinnt die Klassenrangliste. Hardcore-Siege zählen dreifach!</li>
    </ul>
    <button class="cb-btn gross" type="button" id="cbArena">In die Arena ⚔️</button>
  </div>`;
  cb.el.querySelector('#cbArena').onclick = () => cbZeige('lobby');
  cb.el.querySelector('#cbArena').focus();
}
function cbLobby() {
  const l = cb.lage, ich = user.id, jetzt = cbJetzt(), D = l.duels;
  const laufend = D.filter(d => d.status === 'laeuft'), imDuell = new Set(laufend.flatMap(d => d.players));
  const online = id => l.presence[id] && jetzt - new Date(l.presence[id]) < CB_ONLINE;
  const eingehend = D.filter(d => d.status === 'offen' && d.players.includes(ich) && d.created_by !== ich && !d.accepted.includes(ich));
  const angenommen = D.filter(d => d.status === 'offen' && d.accepted.includes(ich) && d.created_by !== ich);
  const ausgehend = D.find(d => d.status === 'offen' && d.created_by === ich);
  const andere = cb.klasse.filter(k => k.id !== ich).map(k => ({ ...k, on: online(k.id), duell: imDuell.has(k.id) })).sort((a, b) => (b.on - a.on) || cbNameVoll(a.id).localeCompare(cbNameVoll(b.id)));
  cb.wahl = cb.wahl.filter(id => andere.some(k => k.id === id && k.on && !k.duell));
  const fertig = D.filter(d => d.status === 'fertig').slice(-6).reverse();
  const rl = cbRangliste(D, cbNameVoll);
  const st = cbStufe(cb.stufe), sperre = cb.cooldownBis > jetzt;
  const namenListe = ids => ids.map(cbName).join(' und ');
  cb.el.innerHTML = `${cbKopf()}
  <div class="cb-lobby">
    <div class="cb-haupt">
      ${cb.meldung ? `<div class="cb-meldung" role="status">${esc(cb.meldung)}</div>` : ''}
      ${eingehend.map(d => { const st2 = cbStufe(d.level), mit = d.players.filter(p => p !== ich && p !== d.created_by);
        return `<div class="cb-anfrage lvl-${d.level}" role="alert"><div class="cb-anf-icon">${st2.icon}</div><div class="cb-anf-text"><b>${esc(cbNameVoll(d.created_by))}</b> fordert dich heraus!<span>${st2.icon} ${st2.name} · ${mit.length ? `zu dritt mit ${esc(cbNameVoll(mit[0]))}` : '1 gegen 1'} · verfällt in <span data-ablauf="${new Date(d.created_at).getTime() + CB_EINLADUNG}">${Math.ceil((new Date(d.created_at).getTime() + CB_EINLADUNG - jetzt) / 1000)} s</span></span></div>
          <div class="cb-anf-knopf"><button class="cb-btn" type="button" data-ja="${esc(d.id)}">Annehmen ⚔️</button><button class="cb-btn ghost" type="button" data-nein="${esc(d.id)}">Ablehnen</button></div></div>`; }).join('')}
      ${angenommen.map(d => `<div class="cb-warte"><span class="cb-spinner" aria-hidden="true"></span>Du hast angenommen (${cbStufe(d.level).icon} ${cbStufe(d.level).name}). Warte auf ${esc(namenListe(d.players.filter(p => !d.accepted.includes(p))))} …</div>`).join('')}
      ${ausgehend ? `<div class="cb-warte"><span class="cb-spinner" aria-hidden="true"></span><div>Du hast <b>${esc(namenListe(ausgehend.players.filter(p => p !== ich)))}</b> herausgefordert (${cbStufe(ausgehend.level).icon} ${cbStufe(ausgehend.level).name}).<br><span class="small">${ausgehend.accepted.length > 1 ? esc(namenListe(ausgehend.accepted.filter(p => p !== ich))) + ' hat angenommen. ' : ''}Warte auf Antwort … <span data-ablauf="${new Date(ausgehend.created_at).getTime() + CB_EINLADUNG}"></span></span></div><button class="cb-btn ghost sm" type="button" id="cbZurueck" data-id="${esc(ausgehend.id)}">Zurückziehen</button></div>` : ''}
      <section class="cb-box"><h3>1 · Stufe wählen</h3>
        <div class="cb-stufen" role="radiogroup" aria-label="Stufe">${CB().STUFEN.map(s => `<button type="button" role="radio" aria-checked="${s.id === cb.stufe}" class="cb-stufe-k lvl-${s.id} ${s.id === cb.stufe ? 'on' : ''}" data-stufe="${s.id}"><i>${s.icon}</i><b>${s.name}</b><small>${s.sek} s pro Frage</small><small>Sieg = ${s.gewicht} ${s.gewicht === 1 ? 'Punkt' : 'Punkte'}</small></button>`).join('')}</div>
      </section>
      <section class="cb-box"><h3>2 · Gegner wählen <span class="small">(1 oder 2)</span></h3>
        <div class="cb-leute">${andere.map(k => `<button type="button" class="cb-person ${k.on ? 'on' : 'off'} ${k.duell ? 'duell' : ''} ${cb.wahl.includes(k.id) ? 'gewaehlt' : ''}" data-person="${esc(k.id)}" ${!k.on || k.duell ? 'disabled' : ''} aria-pressed="${cb.wahl.includes(k.id)}"><span class="cb-punkt"></span>${esc(cbNameVoll(k.id))}${k.duell ? ' <small>⚔️ im Duell</small>' : !k.on ? ' <small>nicht da</small>' : ''}</button>`).join('') || '<p class="small">Niemand sonst in der Klasse.</p>'}</div>
      </section>
      <button class="cb-btn gross" type="button" id="cbLos" ${!cb.wahl.length || sperre ? 'disabled' : ''}>${sperre ? `Kurz warten … ${Math.ceil((cb.cooldownBis - jetzt) / 1000)} s` : cb.wahl.length ? `${st.icon} ${esc(namenListe(cb.wahl))} herausfordern` : 'Wähle zuerst jemanden aus'}</button>
    </div>
    <aside class="cb-seite">
      <section class="cb-box"><h3>Rangliste</h3>${cbRangTabelle(rl.slice(0, 8), ich)}<p class="small">Siegpunkte: Easy 1 · Medium 2 · Hardcore 3</p></section>
      <section class="cb-box"><h3>Arena</h3><ul class="cb-ticker">
        ${laufend.map(d => { const n = Math.max(0, ...Object.values(d.stand || {}).map(x => x.n)); return `<li>⚔️ ${d.players.map(p => esc(cbNameVoll(p))).join(' vs. ')} <span>${cbStufe(d.level).icon} · Frage ${Math.min(13, n + 1)}/13</span></li>`; }).join('')}
        ${fertig.map(d => `<li>${d.winner ? `🏆 <b>${esc(cbNameVoll(d.winner))}</b> besiegt ${d.players.filter(p => p !== d.winner).map(p => esc(cbNameVoll(p))).join(' und ')}` : `🤝 Unentschieden: ${d.players.map(p => esc(cbNameVoll(p))).join(' – ')}`} <span>${cbStufe(d.level).icon} · ${d.players.map(p => d.result?.punkte?.[p] ?? 0).join(':')}</span></li>`).join('')}
        ${!laufend.length && !fertig.length ? '<li class="small">Noch keine Duelle. Sei die oder der Erste!</li>' : ''}</ul></section>
    </aside>
  </div>`;
  const el = cb.el;
  el.querySelectorAll('[data-stufe]').forEach(b => b.onclick = () => { cb.stufe = b.dataset.stufe; store.set('zopamp-cb-stufe', cb.stufe); cbLobby(); });
  el.querySelectorAll('[data-person]').forEach(b => b.onclick = () => { const id = b.dataset.person, i = cb.wahl.indexOf(id); if (i >= 0) cb.wahl.splice(i, 1); else { cb.wahl.push(id); if (cb.wahl.length > 2) cb.wahl.shift(); } cbLobby(); });
  const los = el.querySelector('#cbLos');
  los.onclick = async () => { los.disabled = true; cb.meldung = '';
    try { await api.combatEinladen(cb.s.id, cb.wahl, cb.stufe); cb.wahl = []; await cbLageHolen(); } catch (e) { cb.meldung = e.message; if (/5 Sekunden/.test(e.message)) cb.cooldownBis = cbJetzt() + 3000; }
    if (cb) cbLobby(); };
  el.querySelector('#cbZurueck')?.addEventListener('click', async e => { (cb.zurueckSelbst ||= new Set()).add(e.target.dataset.id); try { await api.combatZurueck(e.target.dataset.id); await cbLageHolen(); } catch (x) { cb.meldung = x.message; } if (cb) cbLobby(); });
  el.querySelectorAll('[data-ja],[data-nein]').forEach(b => b.onclick = async () => {
    const ja = !!b.dataset.ja, id = b.dataset.ja || b.dataset.nein; b.disabled = true; cb.meldung = '';
    try { const d = await api.combatAntwort(id, ja); if (ja && ausgehend) (cb.zurueckSelbst ||= new Set()).add(ausgehend.id); await cbLageHolen(); if (d.status === 'laeuft') return cbDuellStarten(cb.lage.duels.find(x => x.id === d.id) || d); }
    catch (e) { cb.meldung = e.message; await cbLageHolen().catch(() => {}); }
    if (cb) cbLobby(); });
}
function cbRanglisteZeigen() {
  const D = cb.lage.duels, rl = cbRangliste(D, cbNameVoll), laufend = D.filter(d => d.status === 'laeuft').length, vorbei = cbJetzt() >= new Date(cb.s.ends_at);
  const ichPlatz = rl.findIndex(x => x.id === user.id);
  cb.el.innerHTML = `${cbKopf()}<div class="cb-ende-rang">
    <span class="cb-tag">${vorbei ? 'Der Combat ist vorbei' : 'Rangliste'}</span>
    <h2 class="cb-titel">Rangliste der Klasse</h2>
    ${laufend ? `<p class="cb-warte"><span class="cb-spinner" aria-hidden="true"></span>Es ${laufend === 1 ? 'läuft noch 1 Duell' : `laufen noch ${laufend} Duelle`} – die Rangliste wird laufend aktualisiert.</p>` : ''}
    ${cbPodest(rl)}
    ${ichPlatz >= 0 ? `<p class="cb-ich">Du bist auf <b>Platz ${ichPlatz + 1}</b> mit ${rl[ichPlatz].wert} Siegpunkten.</p>` : ''}
    ${cbRangTabelle(rl, user.id)}
    <div class="cb-knopfreihe">${vorbei ? '' : '<button class="cb-btn ghost" type="button" id="cbArenaZ">Zurück in die Arena</button>'}<button class="cb-btn" type="button" id="cbZu">Schliessen</button></div>
  </div>`;
  cb.el.querySelector('#cbZu').onclick = () => cbSchliessen(true);
  cb.el.querySelector('#cbArenaZ')?.addEventListener('click', () => cbZeige('lobby'));
}

/* ---------- Das Duell ---------- */
function cbDuellStarten(d) {
  if (!cb || cb.duell?.d.id === d.id) return;
  clearInterval(cb.dpoll); clearInterval(cb.dtick);
  cb.ansicht = 'duell';
  const st = cbStufe(d.level);
  cb.duell = { d, st, qs: CB().fragen(cb.s.kompetenz, d.level, d.nr), T: st.sek * 1000, ev: [], k: -1, phase: 'countdown', qStart: 0, revStart: 0, meine: {}, weiter: {}, start: new Date(d.started_at).getTime() + CB_COUNTDOWN };
  /* Wer die Einladung erst später sieht, bekommt trotzdem einen kurzen Countdown */
  cb.duell.start = Math.max(cb.duell.start, cbJetzt() + 1500);
  cbDuellRender();
  cb.duell.erst = true;
  cb.dpoll = setInterval(cbDuellPoll, 2000); cbDuellPoll();
  cb.dtick = setInterval(cbDuellTick, 100);
}
const cbDuellPoll = cbEinzeln(async () => {
  const D = cb?.duell; if (!D || D.phase === 'ende') return;
  try {
    const r = await api.combatDuell(D.d.id);
    if (!cb || cb.duell !== D) return;
    cb.off = Math.round(cb.off * 0.7 + (new Date(r.now) - Date.now()) * 0.3);
    D.d = r.duel; D.ev = r.events; cb.s = r.session;
    if (D.d.status !== 'laeuft') return cbDuellEnde();
    if (D.erst) { D.erst = false; if (cbFortsetzen(D)) return; }
    if (D.phase === 'aufloesung' || D.phase === 'warten') cbSpielerAktualisieren();
  } catch (e) { console.warn(e); }
});
/* Nach Neuladen der Seite: dort weiterfahren, wo man im Duell war */
function cbFortsetzen(D) {
  const meine = D.ev.filter(e => e.user_id === user.id);
  if (!meine.length) return false;
  for (const e of meine) {
    if (e.art === 'antwort') D.meine[e.frage] = { richtig: e.richtig, punkte: e.punkte, eingabe: e.antwort || null, zeit: !e.antwort };
    if (e.art === 'weiter') D.weiter[e.frage] = true;
  }
  const beantwortet = Object.keys(D.meine).map(Number);
  if (!beantwortet.length) return false;
  const k = Math.max(...beantwortet);
  if (D.weiter[k]) { if (k + 1 >= D.qs.length || cbJetzt() >= new Date(cb.s.ends_at)) cbDuellEnde(); else cbFrage(k + 1); }
  else { D.k = k; cbAufloesen(); }
  return true;
}
const cbEv = (D, p, k, art) => D.ev.find(e => e.user_id === p && e.frage === k && e.art === art);
function cbAktiv(D) {
  const ich = user.id;
  return D.d.players.filter(p => p === ich || (!D.ev.some(e => e.user_id === p && e.art === 'raus') && !(D.k >= 2 && !cbEv(D, p, D.k - 1, 'antwort') && !cbEv(D, p, D.k - 2, 'antwort'))));
}
function cbPunkte(D, p) { const ev = D.ev.filter(e => e.user_id === p && e.art === 'antwort'); let s = ev.reduce((a, e) => a + e.punkte, 0); if (p === user.id) for (const [k, m] of Object.entries(D.meine)) if (!ev.some(e => e.frage === +k)) s += m.punkte; return s; }
function cbDuellTick() {
  const D = cb?.duell; if (!D) return;
  const el = cb.el;
  if (D.phase === 'countdown') {
    const rest = D.start - cbJetzt(), z = el.querySelector('.cb-countdown b');
    if (rest <= 0) return cbFrage(0);
    if (z) { const n = Math.ceil(rest / 1000), t = n > 3 ? '…' : String(n); if (z.textContent !== t) { z.textContent = t; z.classList.remove('puls'); void z.offsetWidth; z.classList.add('puls'); } }
  } else if (D.phase === 'frage') {
    const rest = D.T - (Date.now() - D.qStart), bar = el.querySelector('.cb-zeit-bar i'), sz = el.querySelector('.cb-sek');
    if (bar) bar.style.width = Math.max(0, 100 * rest / D.T) + '%';
    if (sz) sz.textContent = Math.max(0, Math.ceil(rest / 1000));
    el.querySelector('.cb-zeit-bar')?.classList.toggle('knapp', rest < Math.min(4000, D.T / 3));
    if (rest <= 0) cbAntworten(null);
  } else if (D.phase === 'warten') {
    if (cbAktiv(D).every(p => p === user.id || cbEv(D, p, D.k, 'antwort')) || Date.now() > D.qStart + D.T + CB_GNADE) cbAufloesen();
  } else if (D.phase === 'aufloesung') {
    const rest = CB_WEITER - (Date.now() - D.revStart), sz = el.querySelector('[data-auto]');
    if (sz) sz.textContent = Math.max(0, Math.ceil(rest / 1000));
    const alle = cbAktiv(D).every(p => p === user.id ? D.weiter[D.k] : cbEv(D, p, D.k, 'weiter'));
    if ((alle && D.weiter[D.k]) || rest <= 0) cbNaechste();
  }
}
function cbSenden(e, n = 0) { const D = cb?.duell; if (!D) return; api.combatZug(D.d.id, e).catch(err => { console.warn(err); if (n < 3) setTimeout(() => cbSenden(e, n + 1), 700); }); }
function cbFrage(k) {
  const D = cb.duell; D.k = k; D.phase = 'frage'; D.qStart = Date.now();
  cbDuellRender();
}
function cbAntworten(eingabe) {
  const D = cb.duell; if (D.phase !== 'frage') return;
  const q = D.qs[D.k], ms = Date.now() - D.qStart, richtig = eingabe != null && CB().pruefe(q, eingabe);
  const punkte = richtig ? 100 + Math.round(50 * Math.max(0, 1 - ms / D.T)) : 0;
  D.meine[D.k] = { richtig, punkte, eingabe, zeit: eingabe == null };
  D.phase = 'warten';
  cbSenden({ frage: D.k, art: 'antwort', richtig, punkte, ms, antwort: eingabe ?? '' });
  cbDuellRender();
}
function cbAufloesen() { const D = cb.duell; D.phase = 'aufloesung'; D.revStart = Date.now(); cbDuellRender(); }
function cbNaechste() {
  const D = cb.duell;
  if (!D.weiter[D.k]) { D.weiter[D.k] = true; cbSenden({ frage: D.k, art: 'weiter' }); }
  if (D.k >= D.qs.length - 1 || cbJetzt() >= new Date(cb.s.ends_at)) return cbDuellEnde();
  cbFrage(D.k + 1);
}
function cbWeiterKlick() {
  const D = cb.duell; if (D.phase !== 'aufloesung' || D.weiter[D.k]) return;
  D.weiter[D.k] = true; cbSenden({ frage: D.k, art: 'weiter' });
  cbSpielerAktualisieren();
}
function cbSpielerHtml(D) {
  const ich = user.id, k = D.k;
  return D.d.players.map(p => {
    const a = p === ich ? D.meine[k] : cbEv(D, p, k, 'antwort'), w = p === ich ? D.weiter[k] : cbEv(D, p, k, 'weiter'), raus = D.ev.some(e => e.user_id === p && e.art === 'raus');
    const zeigen = D.phase === 'aufloesung';
    const status = raus ? '🏳️' : D.phase === 'aufloesung' ? (a ? (a.richtig ? `✓ +${a.punkte}` : '✗') : '–') : (a ? '✔︎ fertig' : D.phase === 'frage' || D.phase === 'warten' ? '…' : '');
    return `<div class="cb-spieler ${p === ich ? 'ich' : ''} ${zeigen && a ? (a.richtig ? 'r' : 'f') : ''} ${D.phase === 'aufloesung' && w ? 'bereit' : ''}"><span class="cb-sn">${esc(cbName(p))}</span><b class="cb-sp">${cbPunkte(D, p)}</b><span class="cb-ss">${status}${D.phase === 'aufloesung' && w ? ' · bereit' : ''}</span></div>`;
  }).join('');
}
function cbSpielerAktualisieren() { const D = cb?.duell, z = cb?.el.querySelector('.cb-spielerreihe'); if (D && z) z.innerHTML = cbSpielerHtml(D); const b = cb?.el.querySelector('#cbWeiter'); if (b && D.weiter[D.k]) { b.disabled = true; const fehlt = cbAktiv(D).filter(p => p !== user.id && !cbEv(D, p, D.k, 'weiter')); b.innerHTML = fehlt.length ? `Warte auf ${esc(fehlt.map(cbName).join(' und '))} … <small>(<span data-auto></span> s)</small>` : 'Los geht\'s …'; } }
function cbDuellRender() {
  cb.box.scrollTop = 0;
  const D = cb.duell, el = cb.el, q = D.qs[D.k], st = D.st, ich = user.id;
  const gegner = D.d.players.filter(p => p !== ich).map(cbNameVoll).join(' & ');
  const kopf = `${cbKopf(`<span class="cb-lvl lvl-${D.d.level}">${st.icon} ${st.name}</span>`)}`;
  if (D.phase === 'countdown') {
    el.innerHTML = `${kopf}<div class="cb-countdown"><p class="cb-vs"><b>Du</b> <i>vs.</i> <b>${esc(gegner)}</b></p><b class="puls">…</b><p>${st.icon} ${st.name} · 13 Fragen · ${st.sek} Sekunden pro Frage</p></div>`;
    return;
  }
  const fort = `<div class="cb-fort" aria-label="Frage ${D.k + 1} von ${D.qs.length}">${D.qs.map((_, i) => `<i class="${i < D.k ? 'ok' : i === D.k ? 'jetzt' : ''}"></i>`).join('')}</div>`;
  const frage = `<div class="cb-frage">${q.svg ? `<div class="cb-svg">${q.svg}</div>` : ''}<p class="cb-f">${cbFmt(q.f)}</p>${q.sub ? `<p class="cb-sub">${cbFmt(q.sub)}</p>` : ''}</div>`;
  const spieler = `<div class="cb-spielerreihe">${cbSpielerHtml(D)}</div>`;
  if (D.phase === 'frage') {
    el.innerHTML = `${kopf}<div class="cb-duell">${spieler}<div class="cb-qkopf"><span>Frage ${D.k + 1} / ${D.qs.length}</span>${fort}<span class="cb-sek">${st.sek}</span></div><div class="cb-zeit-bar"><i></i></div>${frage}
      ${q.typ === 'wahl' ? `<div class="cb-opts n${q.opts.length}">${q.opts.map((o, i) => `<button type="button" class="cb-opt" data-o="${i}"><kbd>${i + 1}</kbd><span>${cbFmt(o)}</span></button>`).join('')}</div>`
        : `<form class="cb-eingabe" autocomplete="off"><input name="a" aria-label="Deine Antwort" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Antwort eintippen …"><button class="cb-btn" type="submit">OK ⏎</button></form>`}
      <button class="cb-aufgeben" type="button">Duell verlassen</button></div>`;
    el.querySelectorAll('.cb-opt').forEach(b => b.onclick = () => { b.classList.add('gewaehlt'); cbAntworten(q.opts[+b.dataset.o]); });
    const f = el.querySelector('.cb-eingabe');
    if (f) { f.onsubmit = e => { e.preventDefault(); const v = f.a.value; if (v.trim()) cbAntworten(v); }; setTimeout(() => f.a.focus(), 30); }
  } else if (D.phase === 'warten') {
    const m = D.meine[D.k];
    el.innerHTML = `${kopf}<div class="cb-duell">${spieler}<div class="cb-qkopf"><span>Frage ${D.k + 1} / ${D.qs.length}</span>${fort}<span></span></div>${frage}
      <div class="cb-warte gross"><span class="cb-spinner" aria-hidden="true"></span>${m.zeit ? '⏱ Die Zeit ist abgelaufen.' : 'Antwort gespeichert.'} Warte auf die anderen …</div></div>`;
  } else if (D.phase === 'aufloesung') {
    const m = D.meine[D.k] || { richtig: false, punkte: 0, zeit: true };
    el.innerHTML = `${kopf}<div class="cb-duell">${spieler}<div class="cb-qkopf"><span>Frage ${D.k + 1} / ${D.qs.length}</span>${fort}<span></span></div>${frage}
      <div class="cb-loesung ${m.richtig ? 'r' : 'f'}">
        <p class="cb-urteil">${m.richtig ? `✓ Richtig! <b>+${m.punkte}</b>` : m.zeit ? '⏱ Zeit abgelaufen' : '✗ Leider falsch'}</p>
        ${q.typ === 'wahl' ? `<div class="cb-opts n${q.opts.length} zu">${q.opts.map((o, i) => `<div class="cb-opt ${o === q.a ? 'richtig' : o === m.eingabe ? 'falsch' : ''}"><kbd>${i + 1}</kbd><span>${cbFmt(o)}</span></div>`).join('')}</div>`
          : `<p class="cb-richtig">Richtig: <b>${cbFmt(q.a)}</b>${!m.richtig && m.eingabe ? `<span>Deine Antwort: ${esc(m.eingabe)}</span>` : ''}</p>`}
        ${q.erkl ? `<p class="cb-erkl">${cbFmt(q.erkl)}</p>` : ''}
      </div>
      <button class="cb-btn gross" type="button" id="cbWeiter">${D.k >= D.qs.length - 1 ? 'Zum Resultat' : 'Weiter'} ➜ <small>(automatisch in <span data-auto>${CB_WEITER / 1000}</span> s)</small></button>
      ${cbJetzt() >= new Date(cb.s.ends_at) ? '<p class="cb-meldung">⏰ Die Combat-Zeit ist um – das war die letzte Frage.</p>' : ''}</div>`;
    el.querySelector('#cbWeiter').onclick = cbWeiterKlick;
    el.querySelector('#cbWeiter').focus();
  }
  el.querySelector('.cb-aufgeben')?.addEventListener('click', e => {
    if (!e.target.dataset.sicher) { e.target.dataset.sicher = '1'; e.target.textContent = 'Wirklich aufgeben? Nochmals klicken'; return; }
    cbDuellEnde(true);
  });
}
/* Tastatur: 1–4 wählt eine Antwort, Enter = Weiter */
document.addEventListener('keydown', e => {
  const D = cb?.duell; if (!D || cb.ansicht !== 'duell') return;
  if (D.phase === 'frage' && /^[1-4]$/.test(e.key) && D.qs[D.k]?.typ === 'wahl') { const b = cb.el.querySelector(`.cb-opt[data-o="${+e.key - 1}"]`); if (b) { e.preventDefault(); b.click(); } }
});
async function cbDuellEnde(aufgegeben) {
  const D = cb?.duell; if (!D || D.phase === 'ende') return;
  D.phase = 'ende'; cb.ansicht = 'ende';
  clearInterval(cb.dtick); clearInterval(cb.dpoll);
  cb.fertigeDuelle.add(D.d.id);
  if (aufgegeben) {
    /* Wer das Duell verlässt, beendet es für alle: Es gewinnt, wer gerade vorne liegt. */
    try { await api.combatZug(D.d.id, { frage: Math.max(0, D.k), art: 'raus' }); await api.combatFertig(D.d.id); } catch (e) { console.warn(e); }
    if (!cb) return;
    cb.duell = null; cb.meldung = 'Du hast das Duell verlassen.'; await cbLageHolen().catch(() => {});
    return cbZeige(cbJetzt() >= new Date(cb.s.ends_at) ? 'rangliste' : 'lobby');
  }
  cb.el.innerHTML = `${cbKopf()}<div class="cb-resultat"><div class="cb-warte gross"><span class="cb-spinner" aria-hidden="true"></span>Die Punkte werden gezählt …</div></div>`;
  let d = D.d;
  for (let i = 0; i < 6 && cb; i++) {
    try { d = await api.combatFertig(D.d.id); if (d.status === 'fertig') break; } catch (e) { console.warn(e); }
    await new Promise(r => setTimeout(r, 1000));
  }
  if (!cb) return;
  const ich = user.id, pk = d.result?.punkte || {}, sieger = d.winner;
  const reihe = [...d.players].sort((a, b) => (b === sieger) - (a === sieger) || (pk[b] || 0) - (pk[a] || 0));
  cb.el.innerHTML = `${cbKopf()}<div class="cb-resultat ${sieger === ich ? 'sieg' : ''}">
    ${sieger ? `<div class="cb-pokal">${CB_POKAL}<span class="cb-funken" aria-hidden="true">${'<i></i>'.repeat(14)}</span></div>
      <span class="cb-tag">${cbStufe(d.level).icon} ${cbStufe(d.level).name} · Sieg zählt ${cbStufe(d.level).gewicht}×</span>
      <h2 class="cb-titel">${sieger === ich ? 'Du hast gewonnen!' : `${esc(cbNameVoll(sieger))} gewinnt!`}</h2>`
      : `<div class="cb-pokal unentschieden">🤝</div><h2 class="cb-titel">Unentschieden!</h2>`}
    ${(d.result?.raus || []).filter(p => p !== ich).length ? `<p class="cb-meldung">🏳️ ${esc(d.result.raus.filter(p => p !== ich).map(cbNameVoll).join(' und '))} ${d.result.raus.length === 1 ? 'hat' : 'haben'} das Duell verlassen.</p>` : ''}
    <ol class="cb-end-liste">${reihe.map((p, i) => `<li class="${p === sieger ? 'sieger' : ''} ${p === ich ? 'ich' : ''}"><span>${i + 1}.</span><b>${esc(p === ich ? 'Du' : cbNameVoll(p))}${(d.result?.raus || []).includes(p) ? ' 🏳️' : ''}</b><span>${d.result?.richtig?.[p] ?? 0} von ${d.result?.fragen || 0} richtig</span><b>${pk[p] || 0} Punkte</b></li>`).join('')}</ol>
    <div class="cb-knopfreihe"><button class="cb-btn gross" type="button" id="cbWeiterArena">${cbJetzt() >= new Date(cb.s.ends_at) ? 'Zur Rangliste 🏆' : 'Zurück in die Arena ⚔️'}</button></div>
  </div>`;
  cb.el.querySelector('#cbWeiterArena').onclick = async () => { cb.duell = null; await cbLageHolen().catch(() => {}); cbZeige(cbJetzt() >= new Date(cb.s.ends_at) ? 'rangliste' : 'lobby'); };
}

/* ---------- Lehrperson: Reiter «Combat» ---------- */
let cbVorschau = store.get('zopamp-cb-vorschau', { k: 'de-verben', s: 'easy', n: 1 });
async function viewCombat() {
  if (!CB()) { app.innerHTML = '<div class="msg">Die Combat-Inhalte (inhalte/combat.js) fehlen.</div>'; return; }
  app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  let sessions = [], fehlt = false;
  const students = await api.students();
  try { sessions = await api.combatSessions(); } catch (e) { fehlt = true; }
  const klassen = [...new Set(students.map(s => s.class_name || ''))].filter(Boolean).sort();
  const namen = id => { const s = students.find(x => x.id === id); return s ? (s.display_name || ohnePrefix(s.username)) : 'Gelöscht'; };
  const jetzt = Date.now(), aktiv = sessions.filter(s => new Date(s.ends_at) > jetzt - 3 * 60e3), alt = sessions.filter(s => !aktiv.includes(s));
  const faecher = [...new Set(CB().liste.map(k => k.fach))];
  const kompOpts = sel => faecher.map(f => `<optgroup label="${esc(fachName(f))}">${CB().liste.filter(k => k.fach === f).map(k => `<option value="${k.id}" ${k.id === sel ? 'selected' : ''}>${esc(k.titel)}</option>`).join('')}</optgroup>`).join('');
  const letzte = store.get('zopamp-cb-start', { kl: klassen[0] || '', k: 'de-verben', min: 15 });
  app.innerHTML = `<div class="hello"><div><h1>⚔️ Combat-Mode</h1><p>Starte für eine Klasse einen Combat zu einer Kompetenz. Die Kinder fordern sich gegenseitig heraus – 1 gegen 1 oder zu dritt, 13 Fragen pro Duell. Am Schluss gibt es eine Rangliste.</p></div></div>
    ${fehlt ? '<div class="msg">Der Combat-Mode braucht ein Datenbank-Update: Führe <b>supabase/8-update-combat.sql</b> im Supabase SQL Editor aus.</div>' : ''}
    <section class="panel cb-start"><h2>Combat starten</h2>
      <form id="cbStart" class="cb-start-form">
        <label>Klasse<select name="kl" required>${klassen.map(k => `<option ${k === letzte.kl ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
        <label>Kompetenz<select name="k" required>${kompOpts(letzte.k)}</select></label>
        <label>Dauer<select name="min">${[15, 10, 5].map(m => `<option value="${m}" ${m === +letzte.min ? 'selected' : ''}>${m} Minuten</option>`).join('')}</select></label>
        <button class="btn cb-start-btn" type="submit" ${fehlt || !klassen.length ? 'disabled' : ''}>⚔️ Combat starten</button>
      </form>
      <p class="small">Bei allen Kindern der Klasse öffnet sich innert weniger Sekunden das Combat-Fenster – auch mitten in einer Aufgabe. Nach Ablauf der Zeit wird nur noch die laufende Frage fertig gespielt, dann erscheint die Rangliste.</p>
    </section>
    <div id="cbLive">${aktiv.map(s => `<section class="panel cb-live" data-sid="${esc(s.id)}"><p class="small">Wird geladen …</p></section>`).join('')}</div>
    ${alt.length ? `<section class="panel"><h2>Vergangene Combats</h2><div class="cb-alt">${alt.slice(0, 30).map(s => `<details class="rf-runde" data-sid="${esc(s.id)}"><summary>${esc(datum(s.started_at))} · Klasse ${esc(s.class_name)} · ${esc(cbKompName(s.kompetenz))}</summary><div class="cb-alt-inhalt"><p class="small">Wird geladen …</p></div></details>`).join('')}</div></section>` : ''}
    <section class="panel cb-inhalte"><h2>Inhalte der Combats</h2>
      <p class="small">Jede Kompetenz hat drei Stufen mit je ${CB().N_COMBATS} Combats zu ${CB().N_FRAGEN} Fragen. Welcher Combat gespielt wird, entscheidet der Zufall.</p>
      <div class="scroll"><table class="stack cb-inh-tab"><thead><tr><th>Fach</th><th>Kompetenz</th><th>Differenzierung</th><th></th></tr></thead><tbody>${CB().liste.map(k => `<tr><td>${esc(fachName(k.fach))}</td><td><b>${esc(k.titel)}</b></td><td class="small">${esc(k.info)}</td><td><button class="btn ghost sm" type="button" data-vorschau="${k.id}">Ansehen</button></td></tr>`).join('')}</tbody></table></div>
      <div class="cb-stufen-leg">${CB().STUFEN.map(s => `<span><b>${s.icon} ${s.name}</b> · ${s.sek} s pro Frage · Sieg = ${s.gewicht} ${s.gewicht === 1 ? 'Siegpunkt' : 'Siegpunkte'} · ${esc(s.text)}</span>`).join('')}</div>
      <div id="cbVorschau" class="cb-vorschau">
        <div class="row"><label>Kompetenz<select id="cbVk">${kompOpts(cbVorschau.k)}</select></label><label>Stufe<select id="cbVs">${CB().STUFEN.map(s => `<option value="${s.id}" ${s.id === cbVorschau.s ? 'selected' : ''}>${s.icon} ${s.name}</option>`).join('')}</select></label><label>Combat<select id="cbVn">${Array.from({ length: CB().N_COMBATS }, (_, i) => `<option ${i + 1 === +cbVorschau.n ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label></div>
        <ol class="cb-vliste"></ol>
      </div>
    </section>`;
  const vorschau = () => {
    cbVorschau = { k: $('#cbVk').value, s: $('#cbVs').value, n: +$('#cbVn').value }; store.set('zopamp-cb-vorschau', cbVorschau);
    $('.cb-vliste').innerHTML = CB().fragen(cbVorschau.k, cbVorschau.s, cbVorschau.n).map(q => `<li>${q.svg ? `<div class="cb-svg klein">${q.svg}</div>` : ''}<p>${cbFmt(q.f)}${q.sub ? ` <span class="small">${cbFmt(q.sub)}</span>` : ''}</p>
      ${q.typ === 'wahl' ? `<p class="cb-v-opts">${q.opts.map(o => `<span class="${o === q.a ? 'ok' : ''}">${cbFmt(o)}</span>`).join('')}</p>` : `<p class="cb-v-opts"><span class="ok">${cbFmt(q.a)}</span>${q.acc.length > 1 ? `<span class="small">auch richtig: ${q.acc.filter(x => x !== q.a).map(esc).join(' · ')}</span>` : ''}${q.gross ? '<span class="small">Gross/klein zählt</span>' : ''}</p>`}</li>`).join('');
  };
  ['#cbVk', '#cbVs', '#cbVn'].forEach(s => $(s).onchange = vorschau); vorschau();
  app.querySelectorAll('[data-vorschau]').forEach(b => b.onclick = () => { $('#cbVk').value = b.dataset.vorschau; vorschau(); $('#cbVorschau').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#cbStart').onsubmit = async e => {
    e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
    store.set('zopamp-cb-start', { kl: f.kl.value, k: f.k.value, min: +f.min.value });
    try { await api.combatStarten(f.kl.value, f.k.value, +f.min.value); toast(`Combat für Klasse ${f.kl.value} gestartet`); viewCombat(); }
    catch (x) { b.disabled = false; toast(x.message); }
  };
  app.querySelectorAll('.cb-alt details').forEach(d => d.addEventListener('toggle', async () => {
    if (!d.open || d.dataset.geladen) return; d.dataset.geladen = '1';
    const box = d.querySelector('.cb-alt-inhalt');
    try { const l = await api.combatLage(d.dataset.sid); const rl = cbRangliste(l.duels, namen), fertig = l.duels.filter(x => x.status === 'fertig');
      box.innerHTML = `${cbRangTabelle(rl)}<p class="small">${fertig.length} ${fertig.length === 1 ? 'Duell' : 'Duelle'} gespielt.</p><button class="btn danger sm" type="button" data-weg>Combat löschen</button>`;
      box.querySelector('[data-weg]').onclick = () => dialog('<h2>Combat löschen?</h2><p>Alle Duelle und Ranglisten dieses Combats werden gelöscht.</p>', async () => { await api.combatLoeschen(d.dataset.sid); viewCombat(); });
    } catch (e) { box.innerHTML = `<div class="msg">${esc(e.message)}</div>`; }
  }));
  const live = cbEinzeln(async () => {
    for (const sec of app.querySelectorAll('.cb-live')) {
      try { const l = await api.combatLage(sec.dataset.sid); if (!sec.isConnected) return; sec.innerHTML = cbLivePanel(l, students, namen); cbLiveBinden(sec, l); }
      catch (e) { sec.innerHTML = `<div class="msg">${esc(e.message)}</div>`; }
    }
  });
  if (aktiv.length) { await live(); clearInterval(lehrerTimer); lehrerTimer = setInterval(live, 6000); }
}
function cbLivePanel(l, students, namen) {
  const s = l.session, jetzt = new Date(l.now).getTime(), rest = new Date(s.ends_at) - jetzt, vorbei = rest <= 0;
  const ks = students.filter(x => x.class_name === s.class_name), D = l.duels;
  const laufend = D.filter(d => d.status === 'laeuft'), offen = D.filter(d => d.status === 'offen'), fertig = D.filter(d => d.status === 'fertig').reverse();
  const imDuell = new Set(laufend.flatMap(d => d.players)), online = id => l.presence[id] && jetzt - new Date(l.presence[id]) < CB_ONLINE;
  const da = ks.filter(k => online(k.id)).length, rl = cbRangliste(D, namen);
  return `<div class="klasse-kopf"><h2>${vorbei ? 'Beendet' : '<span class="punkt-live" aria-hidden="true"></span>Läuft'} · Klasse ${esc(s.class_name)} · ${esc(cbKompName(s.kompetenz))}</h2>
      <div class="row"><span class="cb-lp-uhr ${rest < 60000 ? 'knapp' : ''}">${vorbei ? 'Zeit abgelaufen' : mmss(rest)}</span>${vorbei ? '' : '<button class="btn" type="button" data-ende>Combat beenden</button>'}</div></div>
    <div class="cb-lp-grid">
      <div><h3>In der Arena · ${da} von ${ks.length}</h3><div class="cb-leute klein">${ks.map(k => `<span class="cb-person ${online(k.id) ? 'on' : 'off'} ${imDuell.has(k.id) ? 'duell' : ''}"><span class="cb-punkt"></span>${esc(namen(k.id))}${imDuell.has(k.id) ? ' ⚔️' : ''}</span>`).join('')}</div>
        <h3>Laufende Duelle · ${laufend.length}</h3>${laufend.length ? `<ul class="cb-ticker">${laufend.map(d => { const n = Math.max(0, ...d.players.map(p => d.stand?.[p]?.n || 0)); return `<li>${cbStufe(d.level).icon} ${d.players.map(p => `<b>${esc(namen(p))}</b> ${d.stand?.[p]?.p || 0}`).join(' vs. ')} <span>Frage ${Math.min(13, n + 1)}/13</span></li>`; }).join('')}</ul>` : '<p class="small">Keine.</p>'}
        ${offen.length ? `<h3>Offene Herausforderungen</h3><ul class="cb-ticker">${offen.map(d => `<li>${cbStufe(d.level).icon} ${esc(namen(d.created_by))} → ${d.players.filter(p => p !== d.created_by).map(p => esc(namen(p)) + (d.accepted.includes(p) ? ' ✓' : '')).join(', ')}</li>`).join('')}</ul>` : ''}
        <h3>Beendete Duelle · ${fertig.length}</h3>${fertig.length ? `<ul class="cb-ticker">${fertig.slice(0, 12).map(d => `<li>${d.winner ? `🏆 <b>${esc(namen(d.winner))}</b> besiegt ${d.players.filter(p => p !== d.winner).map(p => esc(namen(p))).join(' und ')}` : `🤝 ${d.players.map(p => esc(namen(p))).join(' – ')}`} <span>${cbStufe(d.level).icon} ${d.players.map(p => d.result?.punkte?.[p] ?? 0).join(':')}</span></li>`).join('')}</ul>` : '<p class="small">Noch keine.</p>'}
      </div>
      <div><h3>Rangliste</h3>${cbRangTabelle(rl)}</div>
    </div>`;
}
function cbLiveBinden(sec, l) {
  sec.querySelector('[data-ende]')?.addEventListener('click', () => dialog('<h2>Combat beenden?</h2><p>Laufende Duelle spielen nur noch die aktuelle Frage fertig. Danach sehen alle die Rangliste.</p>', async () => { await api.combatBeenden(l.session.id); toast('Combat beendet'); }));
}

/* ====================================================================
   Taktikraum
   Die Lehrperson öffnet den Raum für eine Klasse (5–30 Minuten). Die Kinder wählen ein Spiel
   (4 gewinnt, Mühle, Schach, Schiffe versenken) und fordern jemanden heraus – oder spielen Hangman allein.
   Inaktiv: nach 30 s Warnung, nach weiteren 15 s raus. Wer aufgibt oder rausfliegt: 3 Minuten Sperre.
   Dauer-Rangliste pro Klasse und Spiel (Elo); Kinder sehen die Top 5 und den eigenen Platz.
   ==================================================================== */
const TK = () => window.ZOPAMP_TAKTIK;
const TR_INAKTIV = 30000, TR_WARNUNG = 15000, TR_SPERRE = 180000, TR_NACHSPIEL = 180000;
const TR_HM_UNITS = { en: ['u3', 'u4', 'u5', 'u6', 'u7'], fr: ['u2', 'u3', 'u4', 'u5', 'u6'] };
const trSpielName = id => id === 'hangman' ? 'Hangman' : id === 'size' ? 'Size It Up' : TK()?.spiele[id]?.name || id;
const trSpielIcon = id => id === 'hangman' ? TK().hangman.icon : id === 'size' ? (window.ZOPAMP_SIZE?.icon || '📏') : TK()?.spiele[id]?.icon || '🎲';
const TR_SPIELE = ['vier', 'muehle', 'schach', 'schiffe', 'hangman', 'size'];
const TR_TABS = [['vier'], ['muehle'], ['schach'], ['schiffe'], ['size'], ['size', 'solo'], ['hangman', 'en'], ['hangman', 'fr']];
const trTabName = ([sp, l]) => sp === 'hangman' ? `Hangman ${l === 'en' ? 'English' : 'Français'}` : sp === 'size' && l === 'solo' ? 'Size It Up allein' : trSpielName(sp);
const trRangKey = t => t[0] === 'hangman' ? 'hangman-' + t[1] : t[1] === 'solo' ? 'size-solo' : t[0];
const trTabPartien = (t, partien) => partien.filter(p => p.spiel === t[0] && (t[0] === 'hangman' ? p.info?.sprache === t[1] : t[0] !== 'size' || (t[1] === 'solo') === (p.players.length === 1)));
const trRegeln = id => id === 'hangman' ? TK().hangman.regeln : id === 'size' ? window.ZOPAMP_SIZE.regeln : TK().spiele[id].regeln;
/* Ranglisten aus den Partien der Saison */
function trRanglisten(partien) {
  const out = {};
  for (const sp of ['vier', 'muehle', 'schach', 'schiffe', 'size']) out[sp] = TK().elo(partien.filter(p => p.spiel === sp && p.players.length === 2 && ['sieg', 'remis', 'aufgabe', 'inaktiv'].includes(p.ergebnis)));
  for (const l of ['en', 'fr']) {
    const best = {};
    for (const p of partien.filter(p => p.spiel === 'hangman' && p.info?.sprache === l)) { const id = p.players[0], x = (best[id] ||= { id, rekord: 0, runden: 0, woerter: 0 }); x.rekord = Math.max(x.rekord, p.info.woerter || 0); x.runden++; x.woerter += p.info.woerter || 0; }
    out['hangman-' + l] = Object.values(best).sort((a, b) => b.rekord - a.rekord || b.woerter - a.woerter);
  }
  const solo = {};
  for (const p of partien.filter(p => p.spiel === 'size' && p.players.length === 1)) { const id = p.players[0], x = (solo[id] ||= { id, rekord: 0, runden: 0, summe: 0 }), v = p.info?.prozent || 0; x.rekord = Math.max(x.rekord, v); x.runden++; x.summe += v; }
  out['size-solo'] = Object.values(solo).map(x => ({ ...x, schnitt: Math.round(x.summe / x.runden) })).sort((a, b) => b.rekord - a.rekord || b.schnitt - a.schnitt);
  return out;
}
function trRangTabelle(tab, liste, namen, ich, alle) {
  const hm = tab[0] === 'hangman', so = tab[1] === 'solo';
  if (!liste.length) return '<p class="small tk-leer">Noch keine Partien in dieser Saison.</p>';
  if (so) { let z = liste.map((x, i) => ({ ...x, platz: i + 1 })); if (!alle) { const m = z.find(x => x.id === ich); z = z.slice(0, 5); if (m && m.platz > 5) z.push({ trenner: true }, m); }
    return `<table class="tk-rang"><thead><tr><th>#</th><th>Name</th><th>Rekord</th><th>Runden</th><th>Schnitt</th></tr></thead><tbody>${z.map(x => x.trenner ? '<tr class="trenner"><td colspan="5">…</td></tr>' : `<tr class="${x.id === ich ? 'ich' : ''}"><td>${x.platz <= 3 ? ['🥇', '🥈', '🥉'][x.platz - 1] : x.platz}</td><td><b>${esc(namen(x.id))}</b></td><td><b>${x.rekord} %</b></td><td>${x.runden}</td><td>${x.schnitt} %</td></tr>`).join('')}</tbody></table>`; }
  let zeilen = liste.map((x, i) => ({ ...x, platz: i + 1 }));
  if (!alle) { const meine = zeilen.find(x => x.id === ich); zeilen = zeilen.slice(0, 5); if (meine && meine.platz > 5) zeilen.push({ trenner: true }, meine); }
  return `<table class="tk-rang"><thead><tr><th>#</th><th>Name</th>${hm ? '<th>Rekord</th><th>Runden</th><th>Wörter total</th>' : '<th>Elo</th><th>Partien</th><th title="Siege – Unentschieden – Niederlagen">S–U–N</th>'}</tr></thead><tbody>${zeilen.map(x => x.trenner ? '<tr class="trenner"><td colspan="5">…</td></tr>' :
    `<tr class="${x.id === ich ? 'ich' : ''}"><td>${x.platz <= 3 ? ['🥇', '🥈', '🥉'][x.platz - 1] : x.platz}</td><td><b>${esc(namen(x.id))}</b></td>${hm ? `<td><b>${x.rekord}</b></td><td>${x.runden}</td><td>${x.woerter}</td>` : `<td><b>${x.elo}</b></td><td>${x.partien}</td><td>${x.s}–${x.u}–${x.n}</td>`}</tr>`).join('')}</tbody></table>`;
}

/* ---------- Kinder ---------- */
let trTimer = null, tr = null;
function taktikBeobachten() {
  clearInterval(trTimer);
  if (user?.role !== 'student' || !TK()) return;
  trTimer = setInterval(trPruefen, 10000);
  setTimeout(trPruefen, 900);
}
const trPruefen = cbEinzeln(async () => {
  if (!user || user.role !== 'student' || document.hidden) return;
  if (tr) return;
  try {
    const s = await api.trAktiv();
    if (!s || tr || cb || reflexOffen) return;
    if (Date.now() > new Date(s.ends_at).getTime() + TR_NACHSPIEL + 60000) return;
    await trOeffnen(s, store.get('zopamp-tr-min', []).includes(s.id));
  } catch (e) { console.warn(e); }
});
const trJetzt = () => Date.now() + (tr?.off || 0);
const trName = id => { if (id === user?.id) return 'Du'; const k = tr?.klasse.find(x => x.id === id); return k ? (k.display_name || ohneKlasse(k.username)) : '?'; };
const trNameVoll = id => { const k = tr?.klasse.find(x => x.id === id); return k ? (k.display_name || ohneKlasse(k.username)) : (id === user?.id ? (user.display_name || user.username) : '?'); };
async function trOeffnen(s, minimiert) {
  const box = document.createElement('div');
  box.className = 'cb-overlay tk-overlay';
  box.innerHTML = '<div class="cb-buehne tk-buehne" role="dialog" aria-modal="true" aria-label="Taktikraum"></div>';
  const pille = document.createElement('button');
  pille.type = 'button'; pille.className = 'tk-pille hidden';
  document.body.append(box, pille);
  tr = { s, box, el: box.firstChild, pille, off: 0, klasse: [], lage: null, spiel: store.get('zopamp-tr-spiel', 'vier'), gegner: null, hm: { sprache: store.get('zopamp-tr-hm-sprache', 'en'), unit: store.get('zopamp-tr-hm-unit', '') },
    cooldownBis: 0, gesehen: new Set(), ansicht: '', meldung: '', partie: null, fertige: new Set(), rang: null, rangTab: store.get('zopamp-tr-rangtab', 0), zuletztAktiv: Date.now() };
  pille.onclick = () => trMaximieren();
  ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel'].forEach(ev => box.addEventListener(ev, () => { tr && (tr.zuletztAktiv = Date.now()); }, { passive: true }));
  try { tr.klasse = await api.combatKlasse(); } catch (e) { console.warn(e); }
  try { await trLageHolen(); } catch (e) { trSchliessen(); return; }
  (tr.lage.spiele || []).forEach(g => tr.gesehen.add(g.id + g.status));
  trRangHolen();
  if (minimiert) trMinimieren(true); else { document.body.classList.add('cb-offen'); trZeige('intro'); }
  tr.poll = setInterval(trTick, 4000);
  tr.uhr = setInterval(trUhr, 500);
}
function trSchliessen() {
  if (!tr) return;
  clearInterval(tr.poll); clearInterval(tr.uhr); clearInterval(tr.ppoll); clearInterval(tr.ptick); clearInterval(tr.hmTick); clearInterval(tr.szTick);
  tr.box.remove(); tr.pille.remove(); document.body.classList.remove('cb-offen'); tr = null;
}
function trMinimieren(still) {
  if (!tr) return;
  if (!still) store.set('zopamp-tr-min', [...store.get('zopamp-tr-min', []).slice(-20), tr.s.id]);
  tr.box.classList.add('hidden'); document.body.classList.remove('cb-offen'); tr.min = true; trPille();
}
function trMaximieren() { if (!tr) return; tr.min = false; tr.box.classList.remove('hidden'); tr.pille.classList.add('hidden'); document.body.classList.add('cb-offen'); store.set('zopamp-tr-min', store.get('zopamp-tr-min', []).filter(x => x !== tr.s.id)); trZeige(tr.ansicht && tr.ansicht !== 'intro' ? tr.ansicht : 'lobby'); }
function trPille() {
  if (!tr || !tr.min) return;
  const rest = new Date(tr.s.ends_at) - trJetzt(), anfrage = (tr.lage?.spiele || []).some(g => g.status === 'offen' && g.players.includes(user.id) && g.created_by !== user.id);
  tr.pille.classList.remove('hidden'); tr.pille.classList.toggle('ruf', anfrage);
  tr.pille.innerHTML = anfrage ? '♟️ <b>Herausforderung!</b> Zum Taktikraum' : rest > 0 ? `♟️ Taktikraum offen · <b>${mmss(rest)}</b>` : '♟️ Taktikraum: Rangliste ansehen';
}
async function trLageHolen() {
  const l = await api.trLage(tr.s.id);
  if (!tr) return;
  const off = new Date(l.now).getTime() - Date.now();
  tr.off = tr.lage ? Math.round(tr.off * 0.7 + off * 0.3) : off;
  tr.lage = l; tr.s = l.session;
}
const trRangHolen = cbEinzeln(async () => { try { const r = await api.trRangliste(); if (tr) { tr.rang = trRanglisten(r.partien); if (tr.ansicht === 'lobby') trRangZeigen(); } } catch (e) { console.warn(e); } });
const trTick = cbEinzeln(async () => {
  if (!tr || ['partie', 'hangman', 'size', 'ende'].includes(tr.ansicht) && !tr.min) return;
  try { await trLageHolen(); } catch (e) { if (/Kein Zugriff/.test(e.message)) return trSchliessen(); console.warn(e); return; }
  if (!tr) return;
  const ich = user.id, l = tr.lage;
  for (const g of l.spiele) {
    const key = g.id + g.status; if (tr.gesehen.has(key)) continue; tr.gesehen.add(key);
    if (g.created_by === ich && g.status === 'abgelehnt') { tr.cooldownBis = new Date(g.decided_at).getTime() + CB_COOLDOWN; tr.meldung = `${trNameVoll(g.declined_by)} hat abgelehnt.`; }
    if (g.created_by === ich && g.status === 'zurueck' && !tr.zurueckSelbst?.has(g.id)) tr.meldung = 'Deine Herausforderung ist verfallen.';
    if (g.status === 'fertig' && g.spiel !== 'hangman') trRangHolen();
  }
  if (trJetzt() > new Date(tr.s.ends_at).getTime() + TR_NACHSPIEL + 10 * 60e3 && !tr.partie && !tr.hmSpiel && !tr.szSolo) return trSchliessen();
  const mein = l.spiele.find(g => g.status === 'laeuft' && g.players.includes(ich) && !tr.fertige.has(g.id));
  if (mein) { if (tr.min) trMaximieren(); return trPartieStarten(mein.id); }
  if (tr.min) return trPille();
  const on = Object.entries(l.presence).filter(([, t]) => trJetzt() - new Date(t) < CB_ONLINE).map(([id]) => id).sort().join();
  const sig = JSON.stringify([l.spiele.map(g => [g.id, g.status, g.n]), on, tr.s.ends_at, tr.meldung, l.sperre]);
  if (tr.ansicht === 'lobby' && sig !== tr.sig) { tr.sig = sig; trLobby(); }
});
function trUhr() {
  if (!tr) return;
  const rest = new Date(tr.s.ends_at) - trJetzt();
  if (tr.min) return trPille();
  tr.el.querySelectorAll('[data-cb-uhr]').forEach(e => { e.textContent = rest > 0 ? mmss(rest) : 'geschlossen'; e.classList.toggle('knapp', rest < 60000); });
  tr.el.querySelectorAll('[data-ablauf]').forEach(e => { e.textContent = Math.max(0, Math.ceil((+e.dataset.ablauf - trJetzt()) / 1000)) + ' s'; });
  const sp = tr.el.querySelector('[data-sperre]'); if (sp) { const r = new Date(tr.lage?.sperre || 0) - trJetzt(); if (r <= 0 && tr.ansicht === 'lobby') { tr.lage.sperre = null; trLobby(); } else sp.textContent = mmss(r); }
  const b = tr.el.querySelector('#tkLos'), cd = tr.cooldownBis - trJetzt();
  if (b && tr.ansicht === 'lobby') { if (cd > 0) { b.disabled = true; b.textContent = `Kurz warten … ${Math.ceil(cd / 1000)} s`; } else if (b.textContent.startsWith('Kurz')) trLobby(); }
}
function trZeige(a) {
  if (!tr) return;
  if (tr.ansicht !== a) tr.box.scrollTop = 0;
  tr.ansicht = a; tr.sig = null;
  if (a === 'intro') return trIntro();
  if (a === 'lobby') return trLobby();
}
const trKopf = (extra = '') => `<header class="cb-kopf tk-kopf"><span class="cb-marke">♟️ Taktikraum</span>${extra}<span class="cb-uhr" data-cb-uhr title="Der Raum ist noch so lange offen">${mmss(new Date(tr.s.ends_at) - trJetzt())}</span></header>`;
function trIntro() {
  tr.el.innerHTML = `<div class="cb-intro tk-intro">
    <div class="tk-intro-bild" aria-hidden="true"><span>♞</span><span>🔴</span><span>⚪</span><span>${TK().spiele.schiffe.icon}</span><span>${TK().hangman.icon}</span></div>
    <span class="cb-tag">Der Taktikraum ist offen</span>
    <h2 class="cb-titel">Zeit für Strategie!</h2>
    <p class="cb-zeit">Der Raum ist offen: <b data-cb-uhr>${mmss(new Date(tr.s.ends_at) - trJetzt())}</b> Minuten</p>
    <div class="tk-spiele-info">${[...TK().liste.map(G => [G.id, G.icon, G.name, G.kurz]), ['size', SIU().icon, 'Size It Up', SIU().kurz], ['hangman', TK().hangman.icon, 'Hangman', 'Allein: Errate die Voci.']].filter(x => (tr.s.spiel || 'alle') === 'alle' || x[0] === tr.s.spiel).map(([, ic, nm, k]) => `<span><i>${ic}</i><b>${nm}</b><small>${esc(k)}</small></span>`).join('')}</div>
    <ul class="cb-regeln">
      <li><b>Fair spielen:</b> Wer eine Partie verlässt oder 45 Sekunden nichts tut, verliert und ist <b>3 Minuten gesperrt</b>.</li>
      <li><b>Rangliste:</b> Jede Partie zählt für die Elo-Wertung deiner Klasse – über viele Wochen.</li>
    </ul>
    <div class="cb-knopfreihe"><button class="cb-btn gross" type="button" id="tkRein">Rein in den Taktikraum ♟️</button><button class="cb-btn ghost" type="button" id="tkSpaeter">Später</button></div>
  </div>`;
  tr.el.querySelector('#tkRein').onclick = () => trZeige('lobby');
  tr.el.querySelector('#tkSpaeter').onclick = () => trMinimieren();
  tr.el.querySelector('#tkRein').focus();
}
function trLobby() {
  const l = tr.lage, ich = user.id, jetzt = trJetzt(), S = l.spiele, offen = jetzt < new Date(tr.s.ends_at);
  const laufend = S.filter(g => g.status === 'laeuft'), spielt = new Set(laufend.flatMap(g => g.players));
  const online = id => l.presence[id] && jetzt - new Date(l.presence[id]) < CB_ONLINE;
  const eingehend = S.filter(g => g.status === 'offen' && g.players.includes(ich) && g.created_by !== ich);
  const ausgehend = S.find(g => g.status === 'offen' && g.created_by === ich);
  const andere = tr.klasse.filter(k => k.id !== ich).map(k => ({ ...k, on: online(k.id), spielt: spielt.has(k.id) })).sort((a, b) => (b.on - a.on) || trNameVoll(a.id).localeCompare(trNameVoll(b.id)));
  if (tr.gegner && !andere.some(k => k.id === tr.gegner && k.on && !k.spielt)) tr.gegner = null;
  const sperre = l.sperre && new Date(l.sperre) > jetzt, cool = tr.cooldownBis > jetzt;
  const fertig = S.filter(g => g.status === 'fertig' && g.players.length === 2 && g.ergebnis !== 'abgebrochen').slice(-6).reverse();
  const frei = tr.s.spiel || 'alle'; if (frei !== 'alle') tr.spiel = frei; else if (!TR_SPIELE.includes(tr.spiel)) tr.spiel = 'vier';
  if (frei !== 'alle' && tr.rangFrei !== frei) { tr.rangFrei = frei; const i = TR_TABS.findIndex(t => t[0] === frei); if (i >= 0) tr.rangTab = i; }
  const sz = tr.spiel === 'size';
  const hm = tr.spiel === 'hangman', units = TR_HM_UNITS[tr.hm.sprache]; if (!units.includes(tr.hm.unit)) tr.hm.unit = units[units.length - 1];
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-knopf"><button class="cb-btn ghost sm" type="button" id="tkMin" title="Der Raum bleibt offen. Unten rechts kommst du zurück.">Raum verlassen</button></span>`)}
  <div class="cb-lobby">
    <div class="cb-haupt">
      ${sperre ? `<div class="tk-sperre" role="status">⛔ Du bist noch <b data-sperre>${mmss(new Date(l.sperre) - jetzt)}</b> gesperrt, weil du eine Partie verlassen hast.</div>` : ''}
      ${!offen ? '<div class="cb-meldung">Der Taktikraum ist geschlossen. Laufende Partien dürfen noch kurz fertig gespielt werden.</div>' : ''}
      ${tr.meldung ? `<div class="cb-meldung" role="status">${esc(tr.meldung)}</div>` : ''}
      ${eingehend.map(g => `<div class="cb-anfrage tk-anfrage" role="alert"><div class="cb-anf-icon">${trSpielIcon(g.spiel)}</div><div class="cb-anf-text"><b>${esc(trNameVoll(g.created_by))}</b> fordert dich heraus!<span>${esc(trSpielName(g.spiel))} · verfällt in <span data-ablauf="${new Date(g.created_at).getTime() + CB_EINLADUNG}">${Math.ceil((new Date(g.created_at).getTime() + CB_EINLADUNG - jetzt) / 1000)} s</span></span></div>
        <div class="cb-anf-knopf"><button class="cb-btn" type="button" data-ja="${esc(g.id)}" ${sperre ? 'disabled' : ''}>Annehmen</button><button class="cb-btn ghost" type="button" data-nein="${esc(g.id)}">Ablehnen</button></div></div>`).join('')}
      ${ausgehend ? `<div class="cb-warte"><span class="cb-spinner" aria-hidden="true"></span><div>Du hast <b>${esc(trNameVoll(ausgehend.players.find(p => p !== ich)))}</b> zu <b>${trSpielIcon(ausgehend.spiel)} ${esc(trSpielName(ausgehend.spiel))}</b> herausgefordert.<br><span class="small">Warte auf Antwort … <span data-ablauf="${new Date(ausgehend.created_at).getTime() + CB_EINLADUNG}"></span></span></div><button class="cb-btn ghost sm" type="button" id="tkZurueck" data-id="${esc(ausgehend.id)}">Zurückziehen</button></div>` : ''}
      <section class="cb-box"><h3>1 · Spiel wählen</h3>
        <div class="tk-wahl ${frei !== 'alle' ? 'eins' : ''}" role="radiogroup" aria-label="Spiel">${[...TK().liste.map(G => [G.id, G.icon, G.name, 'zu zweit']), ['size', SIU().icon, 'Size It Up', 'zu zweit · allein'], ['hangman', TK().hangman.icon, 'Hangman', 'allein']].filter(x => frei === 'alle' || x[0] === frei).map(([id, ic, nm, art]) => `<button type="button" role="radio" aria-checked="${tr.spiel === id}" class="tk-wahl-k sp-${id} ${tr.spiel === id ? 'on' : ''}" data-spiel="${id}"><span class="tk-wahl-bild" aria-hidden="true">${ic}</span><b>${nm}</b><small>${art}</small></button>`).join('')}</div>
        ${frei !== 'alle' ? `<p class="small">Die Lehrperson hat heute nur <b>${esc(trSpielName(frei))}</b> freigegeben.</p>` : ''}
        ${hm ? '' : `<details class="tk-regeln"><summary>Regeln: ${esc(trSpielName(tr.spiel))}</summary><ul>${trRegeln(tr.spiel).map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>`}
      </section>
      ${hm ? `<section class="cb-box"><h3>2 · Sprache und Unit</h3>
        <div class="tk-hm-wahl"><div class="tk-seg" role="radiogroup">${[['en', '🇬🇧 English'], ['fr', '🇫🇷 Français']].map(([k, t]) => `<button type="button" class="${tr.hm.sprache === k ? 'on' : ''}" data-hm-sprache="${k}">${t}</button>`).join('')}</div>
        <div class="tk-seg" role="radiogroup">${units.map(u => `<button type="button" class="${tr.hm.unit === u ? 'on' : ''}" data-hm-unit="${u}">${tr.hm.sprache === 'en' ? 'Unit' : 'Unité'} ${u.slice(1)}</button>`).join('')}</div></div>
        <details class="tk-regeln"><summary>Regeln: Hangman</summary><ul>${TK().hangman.regeln.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
      </section>
      <button class="cb-btn gross" type="button" id="tkHm" ${sperre || !offen ? 'disabled' : ''}>${TK().hangman.icon} Hangman starten</button>`
      : `<section class="cb-box"><h3>2 · Gegner wählen</h3>
        <div class="cb-leute">${andere.map(k => `<button type="button" class="cb-person ${k.on ? 'on' : 'off'} ${k.spielt ? 'duell' : ''} ${tr.gegner === k.id ? 'gewaehlt' : ''}" data-person="${esc(k.id)}" ${!k.on || k.spielt ? 'disabled' : ''} aria-pressed="${tr.gegner === k.id}"><span class="cb-punkt"></span>${esc(trNameVoll(k.id))}${k.spielt ? ' <small>spielt gerade</small>' : !k.on ? ' <small>nicht da</small>' : ''}</button>`).join('') || '<p class="small">Niemand sonst in der Klasse.</p>'}</div>
      </section>
      <button class="cb-btn gross" type="button" id="tkLos" ${!tr.gegner || sperre || cool || !offen ? 'disabled' : ''}>${cool ? `Kurz warten … ${Math.ceil((tr.cooldownBis - jetzt) / 1000)} s` : tr.gegner ? `${trSpielIcon(tr.spiel)} ${esc(trNameVoll(tr.gegner))} zu ${esc(trSpielName(tr.spiel))} herausfordern` : 'Wähle zuerst jemanden aus'}</button>
      ${sz ? `<div class="tk-oder"><span>oder</span></div><button class="cb-btn ghost gross" type="button" id="tkSizeSolo" ${sperre || !offen ? 'disabled' : ''}>${SIU().icon} Allein spielen</button>` : ''}`}
    </div>
    <aside class="cb-seite">
      <section class="cb-box tk-rangbox"><h3>Rangliste der Klasse</h3><div class="tk-tabs" role="tablist">${TR_TABS.map((t, i) => `<button type="button" role="tab" aria-selected="${i === tr.rangTab}" class="${i === tr.rangTab ? 'on' : ''}" data-rtab="${i}" title="${esc(trTabName(t))}">${trSpielIcon(t[0])}${t[0] === 'hangman' ? `<small>${t[1].toUpperCase()}</small>` : t[1] === 'solo' ? '<small>1</small>' : ''}</button>`).join('')}</div><div id="tkRang"></div></section>
      <section class="cb-box"><h3>Gerade im Taktikraum</h3><ul class="cb-ticker">
        ${laufend.map(g => `<li>${trSpielIcon(g.spiel)} ${g.players.map(p => esc(trNameVoll(p))).join(' vs. ')} <span>${esc(trSpielName(g.spiel))}</span></li>`).join('')}
        ${fertig.map(g => `<li>${g.winner ? `🏆 <b>${esc(trNameVoll(g.winner))}</b> besiegt ${esc(trNameVoll(g.players.find(p => p !== g.winner)))}` : `🤝 ${g.players.map(p => esc(trNameVoll(p))).join(' – ')}`} <span>${trSpielIcon(g.spiel)}${g.ergebnis === 'inaktiv' ? ' · inaktiv' : g.ergebnis === 'aufgabe' ? ' · aufgegeben' : ''}</span></li>`).join('')}
        ${!laufend.length && !fertig.length ? '<li class="small">Noch keine Partien. Fordere jemanden heraus!</li>' : ''}</ul></section>
    </aside>
  </div>`;
  trRangZeigen();
  const el = tr.el;
  el.querySelector('#tkMin').onclick = () => trMinimieren();
  el.querySelectorAll('[data-spiel]').forEach(b => b.onclick = () => { tr.spiel = b.dataset.spiel; store.set('zopamp-tr-spiel', tr.spiel); trLobby(); });
  el.querySelectorAll('[data-person]').forEach(b => b.onclick = () => { tr.gegner = tr.gegner === b.dataset.person ? null : b.dataset.person; trLobby(); });
  el.querySelectorAll('[data-rtab]').forEach(b => b.onclick = () => { tr.rangTab = +b.dataset.rtab; store.set('zopamp-tr-rangtab', tr.rangTab); el.querySelectorAll('[data-rtab]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); trRangZeigen(); });
  el.querySelectorAll('[data-hm-sprache]').forEach(b => b.onclick = () => { tr.hm.sprache = b.dataset.hmSprache; store.set('zopamp-tr-hm-sprache', tr.hm.sprache); trLobby(); });
  el.querySelectorAll('[data-hm-unit]').forEach(b => b.onclick = () => { tr.hm.unit = b.dataset.hmUnit; store.set('zopamp-tr-hm-unit', tr.hm.unit); trLobby(); });
  el.querySelector('#tkHm')?.addEventListener('click', () => trHangmanStarten());
  el.querySelector('#tkSizeSolo')?.addEventListener('click', () => trSizeSoloStarten());
  const los = el.querySelector('#tkLos');
  if (los) los.onclick = async () => { los.disabled = true; tr.meldung = '';
    try { await api.trEinladen(tr.s.id, tr.gegner, tr.spiel); tr.gegner = null; await trLageHolen(); } catch (e) { tr.meldung = e.message; if (/5 Sekunden/.test(e.message)) tr.cooldownBis = trJetzt() + 3000; }
    if (tr) trLobby(); };
  el.querySelector('#tkZurueck')?.addEventListener('click', async e => { (tr.zurueckSelbst ||= new Set()).add(e.target.dataset.id); try { await api.trZurueck(e.target.dataset.id); await trLageHolen(); } catch (x) { tr.meldung = x.message; } if (tr) trLobby(); });
  el.querySelectorAll('[data-ja],[data-nein]').forEach(b => b.onclick = async () => {
    const ja = !!b.dataset.ja, id = b.dataset.ja || b.dataset.nein; b.disabled = true; tr.meldung = '';
    try { const g = await api.trAntwort(id, ja); if (ja && ausgehend) (tr.zurueckSelbst ||= new Set()).add(ausgehend.id); await trLageHolen(); if (g.status === 'laeuft') return trPartieStarten(g.id); }
    catch (e) { tr.meldung = e.message; await trLageHolen().catch(() => {}); }
    if (tr) trLobby(); });
}
function trRangZeigen() {
  const box = tr?.el.querySelector('#tkRang'); if (!box) return;
  if (!tr.rang) { box.innerHTML = '<p class="small">Wird geladen …</p>'; return; }
  const t = TR_TABS[tr.rangTab] || TR_TABS[0], liste = tr.rang[trRangKey(t)] || [];
  box.innerHTML = `<p class="tk-rang-titel">${trSpielIcon(t[0])} ${esc(trTabName(t))}</p>${trRangTabelle(t, liste, trNameVoll, user.id, false)}`;
}

/* ---------- Partie (zu zweit) ---------- */
async function trPartieStarten(pid) {
  if (!tr || tr.partie?.id === pid) return;
  clearInterval(tr.ppoll); clearInterval(tr.ptick);
  tr.ansicht = 'partie'; tr.box.scrollTop = 0;
  tr.partie = { id: pid, g: null, ui: {}, sig: '', meinZugSeit: Date.now(), warn: false, inaktivVersuch: 0, sendet: false };
  tr.el.innerHTML = `${trKopf()}<div class="tk-partie"><div class="cb-warte gross"><span class="cb-spinner"></span>Die Partie wird geladen …</div></div>`;
  await trPartiePoll();
  if (!tr?.partie) return;
  tr.ppoll = setInterval(trPartiePoll, 2000);
  tr.ptick = setInterval(trPartieTick, 250);
}
const trPartiePoll = cbEinzeln(async () => {
  const P = tr?.partie; if (!P || P.ende) return;
  try {
    const r = await api.trSpiel(P.id, Date.now() - tr.zuletztAktiv < 6000);
    if (!tr || tr.partie !== P) return;
    tr.off = Math.round(tr.off * 0.7 + (new Date(r.now) - Date.now()) * 0.3); tr.s = r.session;
    if (r.flotte) P.flotte = r.flotte;
    trPartieSetzen(r.spiel);
  } catch (e) { console.warn(e); }
});
/* Neue Server-Daten übernehmen und nur bei Änderungen neu zeichnen */
function trPartieSetzen(g) {
  if (g.spiel === 'size') return trSizeSetzen(g);
  const P = tr.partie, alt = P.g; P.g = g; P.ich = g.players.indexOf(user.id);
  if (g.spiel === 'schiffe') P.s = { bereit: g.bereit, schuesse: g.zuege, am: g.am_zug };
  else { try { P.s = TK().stellung(g.spiel, g.zuege); } catch (e) { console.error(e); } }
  const meinZug = trMussIch(P);
  if (meinZug && (!alt || !trMussIch({ ...P, g: alt, s: P.altS }))) P.meinZugSeit = Date.now();
  P.altS = P.s;
  if (g.status !== 'laeuft') return trPartieEnde();
  const sig = JSON.stringify([g.zuege.length, g.am_zug, g.bereit, g.remis, g.status]);
  if (sig !== P.sig) { P.sig = sig; if (alt && alt.zuege.length !== g.zuege.length) P.ui = g.spiel === 'schiffe' ? P.ui : {}; trPartieRender(); }
  else trPartieStatus();
}
/* Muss ich gerade etwas tun? (am Zug oder Schiffe noch nicht aufgestellt) */
function trMussIch(P) {
  const g = P.g; if (!g || g.status !== 'laeuft') return false;
  if (g.spiel === 'schiffe') { if (!g.bereit[P.ich]) return true; if (!g.bereit[1 - P.ich]) return false; }
  return g.am_zug === P.ich;
}
function trMussGegner(P) {
  const g = P.g; if (!g || g.status !== 'laeuft') return false;
  if (g.spiel === 'schiffe') { if (!g.bereit[1 - P.ich]) return true; if (!g.bereit[P.ich]) return false; }
  return g.am_zug !== P.ich;
}
function trPartieRender() {
  const P = tr.partie, g = P.g, G = TK().spiele[g.spiel], ich = P.ich, geg = g.players[1 - ich];
  const farbe = i => G.farben[i];
  const spieler = i => `<div class="tk-sp ${i === ich ? 'ich' : ''} ${g.spiel !== 'schiffe' || (g.bereit[0] && g.bereit[1]) ? (g.am_zug === i ? 'dran' : '') : ''}"><span class="tk-sp-stein f${i} sp-${g.spiel}" aria-hidden="true"></span><span><b>${esc(i === ich ? 'Du' : trNameVoll(g.players[i]))}</b><small>${esc(farbe(i))}</small></span></div>`;
  const remisKnopf = ['schach', 'muehle'].includes(g.spiel);
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${G.icon} ${esc(G.name)}</span>`)}
    <div class="tk-partie sp-${g.spiel}">
      <div class="tk-spielerleiste">${spieler(ich)}<span class="tk-vs">vs.</span>${spieler(1 - ich)}</div>
      <div class="tk-status" aria-live="polite"></div>
      <div class="tk-brett-box">${g.spiel === 'schiffe' ? G.zeichne(P.s, ich, P.ui, P.flotte) : G.zeichne(P.s, ich, P.ui)}</div>
      <div class="tk-aktionen">${remisKnopf ? `<button class="cb-btn ghost sm" type="button" id="tkRemis" ${g.remis ? 'disabled' : ''}>½ Unentschieden anbieten</button>` : ''}<details class="tk-regeln"><summary>Regeln</summary><ul>${G.regeln.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details><button class="cb-aufgeben" type="button" id="tkAuf">🏳️ Aufgeben</button></div>
    </div>
    <div class="tk-warnung hidden" role="alertdialog" aria-label="Inaktivität"><div><b class="tk-warn-zahl">15</b><p>Bist du noch da?<br><small>Sonst verlierst du die Partie und bist 3 Minuten gesperrt.</small></p><button class="cb-btn gross" type="button" id="tkDa">Ich bin da!</button></div></div>`;
  trPartieStatus();
  const el = tr.el;
  el.querySelectorAll('.tk-brett-box [data-f]').forEach(b => { b.onclick = () => trBrettKlick(b.dataset.f); b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trBrettKlick(b.dataset.f); } }; });
  if (g.spiel === 'schiffe' && !g.bereit[ich]) el.querySelectorAll('.tk-setzen .tk-zelle').forEach(z => z.onmouseenter = () => { P.ui = { ...P.ui, hover: z.dataset.f }; const vor = el.querySelectorAll('.tk-zelle.vorschau'); vor.forEach(x => x.classList.remove('vorschau', 'falsch')); trVorschau(); });
  el.querySelector('#tkRemis')?.addEventListener('click', async e => { e.target.disabled = true; try { trPartieSetzen(await api.trRemis(P.id, 'anbieten')); } catch (x) { toast(x.message); } });
  el.querySelector('#tkAuf').onclick = e => {
    if (!e.target.dataset.sicher) { e.target.dataset.sicher = '1'; e.target.textContent = 'Wirklich aufgeben? Du verlierst und bist 3 Minuten gesperrt. Nochmals klicken.'; return; }
    trAufgeben('aufgabe');
  };
  el.querySelector('#tkDa').onclick = () => { tr.zuletztAktiv = Date.now(); trPartieTick(); };
}
/* Vorschau beim Aufstellen der Schiffe ohne ganzes Neuzeichnen */
function trVorschau() {
  const P = tr.partie, ui = P.ui; if (!ui.hover || ui.wahl == null) return;
  const S = TK().spiele.schiffe, f = ui.f || S.FLOTTE.map(() => null), [x, y] = ui.hover.split(',').map(Number), neu = [x, y, S.FLOTTE[ui.wahl][1], ui.h !== false], ok = S.passt(f, neu, ui.wahl);
  for (const [a, b] of S.zellen(neu)) { const z = tr.el.querySelector(`.tk-setzen [data-f="${a},${b}"]`); if (z) z.classList.add('vorschau'), ok || z.classList.add('falsch'); }
}
function trPartieStatus() {
  const P = tr.partie, g = P.g, box = tr.el.querySelector('.tk-status'); if (!box || !g) return;
  const ich = P.ich, geg = g.players[1 - ich];
  let t = '';
  if (g.remis && g.remis !== user.id) t = `<div class="tk-remis">🤝 ${esc(trNameVoll(geg))} bietet ein Unentschieden an. <button class="cb-btn sm" type="button" data-remis="annehmen">Annehmen</button><button class="cb-btn ghost sm" type="button" data-remis="ablehnen">Ablehnen</button></div>`;
  else if (g.remis === user.id) t = '<p>Du hast ein Unentschieden angeboten. Warte auf die Antwort …</p>';
  else if (g.spiel === 'schiffe' && !g.bereit[ich]) t = '<p>⚓ Stelle deine Flotte auf.</p>';
  else if (trMussIch(P)) t = `<p class="dran">${g.spiel === 'schiffe' ? '🎯 Du bist dran: Schiess aufs Meer des Gegners!' : 'Du bist am Zug.'}</p>`;
  else t = `<p>${esc(trNameVoll(geg))} ${g.spiel === 'schiffe' && !g.bereit[1 - ich] ? 'stellt die Flotte auf' : 'ist am Zug'} …</p>`;
  if (P.gegnerWarn) t += `<p class="tk-geg-warn">⏳ ${esc(trNameVoll(geg))} reagiert nicht. Noch <b>${P.gegnerWarn}</b> s, dann gewinnst du.</p>`;
  if (trJetzt() > new Date(tr.s.ends_at)) t += `<p class="tk-geg-warn">⏰ Der Taktikraum ist geschlossen. Die Partie wird in <b>${mmss(new Date(tr.s.ends_at).getTime() + TR_NACHSPIEL - trJetzt())}</b> ohne Wertung abgebrochen.</p>`;
  if (box.dataset.t !== t) { box.dataset.t = t; box.innerHTML = t; box.querySelectorAll('[data-remis]').forEach(b => b.onclick = async () => { b.disabled = true; try { trPartieSetzen(await api.trRemis(P.id, b.dataset.remis)); } catch (x) { toast(x.message); } }); }
}
async function trBrettKlick(f) {
  const P = tr.partie, g = P.g; if (!g || g.status !== 'laeuft' || P.sendet) return;
  tr.zuletztAktiv = Date.now();
  const G = TK().spiele[g.spiel];
  if (g.spiel === 'schiffe' && !g.bereit[P.ich]) {
    const r = G.klickSetzen(P.ui, f); P.ui = r.ui;
    if (r.fehler) toast(r.fehler);
    if (r.flotte) { P.sendet = true; try { const neu = await api.trFlotte(P.id, r.flotte); P.flotte = r.flotte; P.ui = {}; P.sendet = false; P.sig = ''; trPartieSetzen(neu); } catch (e) { P.sendet = false; toast(e.message); } return; }
    return trPartieRender();
  }
  if (!trMussIch(P)) return;
  const r = G.klick(P.s, P.ich, P.ui, f); P.ui = r.ui || {};
  if (!r.zug) return trPartieRender();
  P.sendet = true;
  try {
    let neu;
    if (g.spiel === 'schiffe') neu = await api.trSchuss(P.id, r.zug.x, r.zug.y);
    else {
      const st = G.anwenden(P.s, r.zug), e = G.ende(st);
      neu = await api.trZug(P.id, g.zuege.length, r.zug, e ? (e.sieger === P.ich ? 'sieg' : e.sieger == null ? 'remis' : null) : null);
    }
    P.sendet = false; P.ui = {}; trPartieSetzen(neu);
  } catch (e) { P.sendet = false; P.ui = {}; toast(e.message); P.sig = ''; trPartiePoll(); }
}
async function trAufgeben(grund) {
  const P = tr?.partie; if (!P || P.ende) return;
  try { const g = await api.trAufgeben(P.id, grund); trPartieSetzen(g); } catch (e) { toast(e.message); }
}
function trPartieTick() {
  const P = tr?.partie; if (!P || !P.g || P.ende) return;
  if (P.g.spiel === 'size') return trSizeTick();
  const warn = tr.el.querySelector('.tk-warnung');
  /* eigene Inaktivität: 30 s nichts tun, während man dran ist → 15 s Warnung → raus */
  if (trMussIch(P)) {
    const idle = Date.now() - Math.max(tr.zuletztAktiv, P.meinZugSeit);
    if (idle > TR_INAKTIV) {
      const rest = Math.ceil((TR_INAKTIV + TR_WARNUNG - idle) / 1000);
      if (warn) { warn.classList.remove('hidden'); warn.querySelector('.tk-warn-zahl').textContent = Math.max(0, rest); }
      if (rest <= 0 && !P.raus) { P.raus = true; trAufgeben('inaktiv'); }
    } else warn?.classList.add('hidden');
  } else warn?.classList.add('hidden');
  /* Gegner untätig? (Serverzeit) */
  const g = P.g, geg = g.players[1 - P.ich];
  if (trMussGegner(P)) {
    const zuletzt = Math.max(...[g.letzte_aktion, g.started_at, g.aktiv?.[geg]].filter(Boolean).map(x => new Date(x).getTime()));
    const idle = trJetzt() - zuletzt;
    P.gegnerWarn = idle > TR_INAKTIV ? Math.max(0, Math.ceil((TR_INAKTIV + TR_WARNUNG - idle) / 1000)) : 0;
    if (idle > TR_INAKTIV + TR_WARNUNG + 1500 && Date.now() - P.inaktivVersuch > 4000) {
      P.inaktivVersuch = Date.now();
      api.trInaktiv(P.id).then(x => tr?.partie === P && trPartieSetzen(x)).catch(() => {});
    }
  } else P.gegnerWarn = 0;
  trPartieStatus();
}
async function trPartieEnde() {
  const P = tr.partie; if (P.ende) return; P.ende = true;
  clearInterval(tr.ppoll); clearInterval(tr.ptick);
  tr.fertige.add(P.id); tr.ansicht = 'ende';
  const g = P.g, ich = user.id, G = TK().spiele[g.spiel] || SIU(), geg = g.players.find(p => p !== ich);
  const e = g.spiel !== 'schiffe' && P.s ? G.ende(P.s) : g.spiel === 'schiffe' ? G.ende(P.s) : null;
  const ii = g.players.indexOf(ich), siuText = g.spiel === 'size' && g.info?.siege ? `${g.info.siege[ii]} : ${g.info.siege[1 - ii]} Runden · Durchschnitt ${g.info.prozent[ii]} % zu ${g.info.prozent[1 - ii]} %` : '';
  const grund = { inaktiv: g.verlierer === ich ? (g.spiel === 'size' ? 'Du hast zwei Runden nichts geschätzt.' : 'Du warst zu lange untätig.') : `${trNameVoll(geg)} ${g.spiel === 'size' ? 'hat zwei Runden nichts geschätzt' : 'war zu lange untätig'}.`, aufgabe: g.verlierer === ich ? 'Du hast aufgegeben.' : `${trNameVoll(geg)} hat aufgegeben.`, abgebrochen: 'Die Zeit ist um – die Partie zählt nicht.' }[g.ergebnis] || siuText || (g.ergebnis === 'remis' && !e ? 'Unentschieden vereinbart.' : e?.grund || '');
  const sieg = g.winner === ich, remis = !g.winner;
  let delta = '';
  try { const r = await api.trRangliste(); if (tr) { tr.rang = trRanglisten(r.partien); const d = r.partien.find(x => x.id === g.id)?._delta?.[ich]; { if (d != null) delta = `<p class="tk-elo-delta ${d >= 0 ? 'plus' : 'minus'}">Elo ${d >= 0 ? '+' : '−'}${Math.abs(d)} · jetzt <b>${tr.rang[g.spiel].find(x => x.id === ich)?.elo ?? 1000}</b></p>`; } } } catch (x) { console.warn(x); }
  if (!tr) return;
  const brett = g.spiel === 'size' ? trSizeTabelle(P.sz?.paare || SIU().paare(g.id), g.zuege.map(z => [SIU().prozent(z.f[ii]), SIU().prozent(z.f[1 - ii])]), trNameVoll(geg)) : g.spiel === 'schiffe' ? G.zeichne(P.s, P.ich, {}, P.flotte) : G.zeichne(P.s, P.ich, {});
  const gesperrt = g.verlierer === ich && ['aufgabe', 'inaktiv'].includes(g.ergebnis);
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${G.icon} ${esc(G.name)}</span>`)}
    <div class="tk-ende ${sieg ? 'sieg' : remis ? 'remis' : 'niederlage'}">
      <div class="tk-ende-kopf">${sieg ? `<div class="cb-pokal">${CB_POKAL}<span class="cb-funken" aria-hidden="true">${'<i></i>'.repeat(14)}</span></div>` : `<div class="cb-pokal unentschieden">${remis ? '🤝' : '🎯'}</div>`}
        <div><h2 class="cb-titel">${g.ergebnis === 'abgebrochen' ? 'Abgebrochen' : sieg ? 'Du hast gewonnen!' : remis ? 'Unentschieden!' : `${esc(trNameVoll(geg))} gewinnt`}</h2><p class="tk-grund">${esc(grund)}</p>${delta}
        ${gesperrt ? '<p class="tk-sperre">⛔ Du bist jetzt 3 Minuten gesperrt.</p>' : ''}</div></div>
      <div class="cb-knopfreihe">${!gesperrt && trJetzt() < new Date(tr.s.ends_at) && g.ergebnis !== 'abgebrochen' ? `<button class="cb-btn" type="button" id="tkRevanche">🔁 Revanche fordern</button>` : ''}<button class="cb-btn ghost" type="button" id="tkZurLobby">Zurück in den Taktikraum</button></div>
      <div class="tk-brett-box fertig">${brett}</div>
    </div>`;
  tr.el.querySelector('#tkZurLobby').onclick = async () => { tr.partie = null; await trLageHolen().catch(() => {}); trZeige('lobby'); };
  tr.el.querySelector('#tkRevanche')?.addEventListener('click', async ev => { ev.target.disabled = true; try { await api.trEinladen(tr.s.id, geg, g.spiel); tr.partie = null; await trLageHolen(); trZeige('lobby'); } catch (x) { toast(x.message); ev.target.disabled = false; } });
}

/* ---------- Size It Up (zu zweit und allein) ---------- */
const SIU = () => window.ZOPAMP_SIZE;
const siuF = v => SIU().F_MIN * (SIU().F_MAX / SIU().F_MIN) ** (v / 1000);
const siuV = f => Math.max(0, Math.min(1000, Math.round(1000 * Math.log(f / SIU().F_MIN) / Math.log(SIU().F_MAX / SIU().F_MIN))));
const siuName = id => SIU().fig(id)?.n || id;
/* Phase der aktuellen Runde aus Zeit und Stand */
function siuPhase(X) {
  const S = SIU(), jetzt = trJetzt();
  if (X.r >= S.RUNDEN) return jetzt < X.start ? 'aufloesung' : 'schluss';
  if (jetzt < X.start) return X.r > 0 ? 'aufloesung' : 'start';
  if (X.tipps[X.r] != null) return X.modus === 'solo' ? 'auswerten' : jetzt <= X.start + S.SEK * 1000 + 1500 ? 'warten' : 'auswerten';
  return jetzt <= X.start + S.SEK * 1000 ? 'schaetzen' : 'auswerten';
}
/* Stand zu zweit aus den Server-Daten übernehmen */
function trSizeSetzen(g) {
  const P = tr.partie; P.g = g; P.ich = g.players.indexOf(user.id);
  const X = (P.sz ||= { modus: 'duell', paare: SIU().paare(g.id), tipps: {}, f: null, sig: '', sendet: false });
  X.r = g.am_zug; X.start = new Date(g.letzte_aktion).getTime();
  X.zuege = g.zuege.map(z => ({ f: [z.f[P.ich], z.f[1 - P.ich]] }));
  Object.entries(P.flotte || {}).forEach(([r, f]) => { if (X.tipps[r] == null) X.tipps[r] = +f; });
  if (g.status !== 'laeuft') {
    if (X.endeAb == null) X.endeAb = g.ergebnis === 'sieg' || g.ergebnis === 'remis' ? Math.max(Date.now() + 2500, X.start - trJetzt() + Date.now()) : 0;
    if (Date.now() >= X.endeAb) return trPartieEnde();
  }
  trSizeZeichnen();
}
function trSizeTick() {
  const X = tr?.partie?.sz || tr?.szSolo; if (!X || X.ende) return;
  const S = SIU(), jetzt = trJetzt();
  if (X.modus === 'solo') {
    /* allein: Runde schliessen, sobald geschätzt oder die Zeit um ist */
    if (X.r < S.RUNDEN && jetzt >= X.start && (X.tipps[X.r] != null || jetzt > X.start + S.SEK * 1000)) {
      if (X.tipps[X.r] == null && X.interagiert && X.f) X.tipps[X.r] = X.f;
      X.zuege.push({ f: [X.tipps[X.r] ?? null] }); X.r++; X.start = jetzt + S.PAUSE * 1000; X.f = null; X.interagiert = false;
      const n = X.zuege.length;
      if (n >= 2 && X.zuege[n - 1].f[0] == null && X.zuege[n - 2].f[0] == null) return trSizeSoloFertig('inaktiv');
    }
    if (siuPhase(X) === 'schluss') return trSizeSoloFertig('beendet');
  } else {
    const P = tr.partie;
    if (P.g.status !== 'laeuft') { if (Date.now() >= (X.endeAb || 0)) return trPartieEnde(); }
    /* zu zweit: kurz vor Schluss die aktuelle Schätzung automatisch abgeben (nur wenn man etwas gemacht hat) */
    else if (siuPhase(X) === 'schaetzen' && X.interagiert && jetzt > X.start + S.SEK * 1000 - 500) trSizeSenden();
  }
  trSizeZeichnen();
}
async function trSizeSenden() {
  const X = tr?.partie?.sz || tr?.szSolo; if (!X || X.sendet || X.tipps[X.r] != null || siuPhase(X) !== 'schaetzen') return;
  const f = Math.round((X.f || 1) * 1e4) / 1e4, r = X.r;
  X.tipps[r] = f;
  if (X.modus === 'solo') return trSizeTick();
  const P = tr.partie; X.sendet = true; trSizeZeichnen();
  try { const g = await api.trSizeTipp(P.id, r, f); if (tr?.partie === P) trSizeSetzen(g); }
  catch (e) { if (!/vorbei/.test(e.message)) toast(e.message); }
  finally { X.sendet = false; }
}
/* Zeichnen: ganzer Aufbau nur bei Phasenwechsel, sonst nur Uhr und Anzeigen */
function trSizeZeichnen() {
  const X = tr?.partie?.sz || tr?.szSolo; if (!X || !tr) return;
  const S = SIU(), ph = siuPhase(X), duell = X.modus === 'duell', P = tr.partie, jetzt = trJetzt();
  const rAnz = ph === 'aufloesung' || ph === 'schluss' ? X.r - 1 : Math.min(X.r, S.RUNDEN - 1), paar = X.paare[rAnz];
  const sig = ph + '|' + rAnz + '|' + (X.tipps[X.r] != null);
  const uhr = tr.el.querySelector('[data-siu-uhr]');
  if (sig === X.sig && uhr) {
    const rest = ph === 'schaetzen' || ph === 'warten' ? X.start + S.SEK * 1000 - jetzt : X.start - jetzt;
    uhr.textContent = Math.max(0, Math.ceil(rest / 1000)); uhr.classList.toggle('knapp', ph === 'schaetzen' && rest < 5000);
    const bal = tr.el.querySelector('.siu-zeit i'); if (bal && ph === 'schaetzen') bal.style.width = Math.max(0, Math.min(100, rest / (S.SEK * 10))) + '%';
    return;
  }
  X.sig = sig; tr.box.scrollTop = Math.min(tr.box.scrollTop, 0);
  const geg = duell ? P.g.players[1 - P.ich] : null;
  const pz = X.zuege.map(z => z.f.map(S.prozent));
  const siege = [0, 0]; pz.forEach(p => { if (duell) { if (p[0] > p[1]) siege[0]++; else if (p[1] > p[0]) siege[1]++; } });
  const A = S.fig(paar.ref), B = S.fig(paar.ziel);
  if (X.fR !== X.r) { X.fR = X.r; X.f = null; X.interagiert = false; }
  if (X.f == null && ph === 'schaetzen') X.f = paar.start;
  let unten = '', f = X.f || paar.start, opt = {};
  if (ph === 'start') unten = `<div class="siu-info gross">Gleich geht's los … <b data-siu-uhr>${Math.max(0, Math.ceil((X.start - jetzt) / 1000))}</b></div>`;
  else if (ph === 'schaetzen') unten = `<div class="siu-regler"><button type="button" class="cb-btn ghost" data-siu-schritt="-1" aria-label="Kleiner">−</button><input type="range" min="0" max="1000" step="1" value="${siuV(f)}" aria-label="Grösse von ${esc(B.n)}"><button type="button" class="cb-btn ghost" data-siu-schritt="1" aria-label="Grösser">+</button></div>
      <button class="cb-btn gross" type="button" id="siuFertig">✓ Diese Grösse nehmen</button>${X.r > 0 && X.zuege[X.r - 1]?.f[0] == null ? '<p class="tk-geg-warn">⚠️ Letzte Runde hast du nichts geschätzt. Schätzt du wieder nicht, scheidest du aus.</p>' : ''}`;
  else if (ph === 'warten') { f = X.tipps[X.r]; unten = `<div class="siu-info"><span class="cb-spinner" aria-hidden="true"></span> Deine Schätzung ist abgegeben. Warte auf ${esc(trNameVoll(geg))} …</div>`; }
  else if (ph === 'auswerten') { f = X.tipps[X.r] || X.f || paar.start; unten = '<div class="siu-info"><span class="cb-spinner" aria-hidden="true"></span> Auswertung …</div>'; }
  else {
    const z = X.zuege[rAnz], ich = z.f[0], er = duell ? z.f[1] : null, p = pz[rAnz];
    f = ich || 0; opt = { wahr: true, andere: duell && er ? [er] : [] };
    const rundenSieg = duell ? (p[0] > p[1] ? 'Du gewinnst die Runde!' : p[1] > p[0] ? `${esc(trNameVoll(geg))} gewinnt die Runde.` : 'Unentschieden.') : '';
    unten = `<div class="siu-ergebnis"><div class="siu-prozent ${p[0] >= 90 ? 'top' : p[0] >= 70 ? 'gut' : ''}"><small>Übereinstimmung</small><b>${p[0]} %</b></div>
      <div class="siu-werte"><p><b>${esc(B.n)}:</b> ${esc(S.massText(B))}</p><p>Deine Schätzung: ${ich ? esc(S.laenge(B.m[1] * ich)) : '<i>keine</i>'}</p>
      ${duell ? `<p>${esc(trNameVoll(geg))}: ${er ? `${esc(S.laenge(B.m[1] * er))} · <b>${p[1]} %</b>` : '<i>keine Schätzung</i>'}</p><p class="siu-sieger">${rundenSieg}</p>` : ''}</div></div>
      <p class="siu-info klein">${X.r >= S.RUNDEN ? 'Gleich kommt das Ergebnis …' : 'Nächste Runde in'} <b data-siu-uhr>${Math.max(0, Math.ceil((X.start - jetzt) / 1000))}</b> s</p>`;
  }
  const punkte = Array.from({ length: S.RUNDEN }, (_, i) => { const p = pz[i]; return `<span class="${i === (ph === 'aufloesung' ? rAnz : X.r) ? 'jetzt' : ''} ${p ? (duell ? (p[0] > p[1] ? 'sieg' : p[1] > p[0] ? 'nieder' : 'gleich') : p[0] >= 80 ? 'sieg' : 'gleich') : ''}" title="Runde ${i + 1}">${p ? p[0] + '%' : i + 1}</span>`; }).join('');
  const zeitAnz = ph === 'schaetzen' || ph === 'warten';
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${S.icon} Size It Up${duell ? '' : ' · allein'}</span>`)}
    <div class="tk-size">
      <div class="siu-leiste">${duell ? `<div class="tk-sp ich"><span><b>Du</b><small>${siege[0]} ${siege[0] === 1 ? 'Runde' : 'Runden'}</small></span></div><span class="tk-vs">vs.</span><div class="tk-sp"><span><b>${esc(trNameVoll(geg))}</b><small>${siege[1]} ${siege[1] === 1 ? 'Runde' : 'Runden'}</small></span></div>` : `<div class="tk-sp ich"><span><b>Runde ${Math.min(rAnz + 1, S.RUNDEN)} von ${S.RUNDEN}</b><small>Schnitt bisher: ${pz.length ? Math.round(pz.reduce((a, p) => a + p[0], 0) / pz.length) : 0} %</small></span></div>`}
        ${zeitAnz ? `<span class="siu-uhr" data-siu-uhr>${Math.max(0, Math.ceil((X.start + S.SEK * 1000 - jetzt) / 1000))}</span>` : ''}</div>
      <div class="siu-punkte">${punkte}</div>
      ${zeitAnz ? `<div class="siu-zeit"><i style="width:${Math.max(0, Math.min(100, (X.start + S.SEK * 1000 - jetzt) / (S.SEK * 10)))}%"></i></div>` : ''}
      <p class="siu-frage">Wie gross ist <b>${esc(B.n)}</b>? <span>Vorlage links: ${esc(A.n)} · ${esc(S.massText(A))}</span></p>
      <div class="siu-box ${ph === 'schaetzen' ? 'aktiv' : ''}">${S.buehne(paar, f, opt)}</div>
      <div class="siu-unten">${unten}</div>
      <div class="tk-aktionen"><details class="tk-regeln"><summary>Regeln</summary><ul>${S.regeln.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details><button class="cb-aufgeben" type="button" id="siuAuf">🏳️ ${duell ? 'Aufgeben' : 'Aufhören'}</button></div>
    </div>`;
  const el = tr.el;
  el.querySelector('#siuAuf').onclick = e => {
    if (!duell && !X.zuege.length && X.tipps[0] == null) return trSizeSoloFertig('abbruch');
    if (!e.target.dataset.sicher) { e.target.dataset.sicher = '1'; e.target.textContent = `Wirklich ${duell ? 'aufgeben' : 'aufhören'}? Das zählt als Aufgeben: 3 Minuten Sperre. Nochmals klicken.`; return; }
    if (duell) trAufgeben('aufgabe'); else trSizeSoloFertig('aufgabe');
  };
  if (ph !== 'schaetzen') return;
  const tipp = el.querySelector('.siu-tipp'), rng = el.querySelector('.siu-regler input');
  const setzen = (nf, vonRegler) => { X.f = Math.max(S.F_MIN, Math.min(S.F_MAX, nf)); X.interagiert = true; tr.zuletztAktiv = Date.now(); tipp.setAttribute('transform', S.tippTransform(paar, X.f)); if (!vonRegler) rng.value = siuV(X.f); };
  rng.oninput = () => setzen(siuF(+rng.value), true);
  el.querySelectorAll('[data-siu-schritt]').forEach(b => b.onclick = () => setzen(X.f * (b.dataset.siuSchritt > 0 ? 1.04 : 1 / 1.04)));
  el.querySelector('#siuFertig').onclick = () => { X.interagiert = true; trSizeSenden(); };
  /* mit dem Finger oder der Maus: nach oben ziehen = grösser */
  const svg = el.querySelector('.siu-buehne'); let y0 = null, f0 = 1;
  svg.addEventListener('pointerdown', e => { y0 = e.clientY; f0 = X.f; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', e => { if (y0 == null) return; setzen(f0 * Math.exp((y0 - e.clientY) / 160)); });
  ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { y0 = null; }));
}
/* Allein spielen */
function trSizeSoloStarten() {
  const S = SIU(), rek = (tr.rang?.['size-solo'] || []).find(x => x.id === user.id)?.rekord || 0;
  clearInterval(tr.szTick);
  tr.szSolo = { modus: 'solo', paare: S.paare('solo' + Date.now() + Math.random()), tipps: {}, zuege: [], r: 0, start: trJetzt() + 3000, f: null, sig: '', rekord: rek };
  tr.ansicht = 'size'; tr.box.scrollTop = 0;
  trSizeZeichnen();
  tr.szTick = setInterval(trSizeTick, 200);
}
async function trSizeSoloFertig(grund) {
  const X = tr?.szSolo; if (!X || X.ende) return; X.ende = true;
  clearInterval(tr.szTick); tr.ansicht = 'ende';
  const S = SIU(), pz = X.zuege.map(z => S.prozent(z.f[0])), schnitt = Math.round(pz.reduce((a, b) => a + b, 0) / S.RUNDEN);
  if (grund === 'abbruch') { tr.szSolo = null; return trZeige('lobby'); }
  try { await api.trSizeSolo(tr.s.id, schnitt, grund); } catch (e) { toast(e.message); }
  await trLageHolen().catch(() => {}); await trRangHolen();
  if (!tr) return;
  const neu = grund === 'beendet' && schnitt > X.rekord, gesperrt = ['aufgabe', 'inaktiv'].includes(grund);
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${S.icon} Size It Up · allein</span>`)}<div class="tk-ende ${neu ? 'sieg' : 'remis'}"><div class="tk-ende-kopf">
      ${neu ? `<div class="cb-pokal">${CB_POKAL}<span class="cb-funken" aria-hidden="true">${'<i></i>'.repeat(14)}</span></div>` : `<div class="cb-pokal unentschieden tk-ico-gross">${S.icon}</div>`}
      <div><h2 class="cb-titel">${neu ? 'Neuer Rekord!' : grund === 'beendet' ? 'Geschafft!' : 'Runde vorbei'}</h2><p class="tk-grund">Dein Durchschnitt: <b>${schnitt} %</b>${grund === 'inaktiv' ? ' – du hast zwei Runden nichts geschätzt.' : ''}</p>
      ${gesperrt ? '<p class="tk-sperre">⛔ Du bist jetzt 3 Minuten gesperrt.</p>' : ''}</div></div>
    ${trSizeTabelle(X.paare, X.zuege.map(z => [S.prozent(z.f[0])]), null)}
    <div class="cb-knopfreihe">${!gesperrt && trJetzt() < new Date(tr.s.ends_at) ? `<button class="cb-btn" type="button" id="siuNochmal">${S.icon} Nochmals spielen</button>` : ''}<button class="cb-btn ghost" type="button" id="tkZurLobby">Zurück in den Taktikraum</button></div></div>`;
  tr.szSolo = null;
  tr.el.querySelector('#siuNochmal')?.addEventListener('click', () => trSizeSoloStarten());
  tr.el.querySelector('#tkZurLobby').onclick = () => trZeige('lobby');
}
/* Übersicht aller Runden */
function trSizeTabelle(paare, pz, gegName) {
  return `<table class="tk-rang siu-tab"><thead><tr><th>#</th><th>Figur</th><th>Du</th>${gegName ? `<th>${esc(gegName)}</th>` : ''}</tr></thead><tbody>${pz.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(siuName(paare[i].ziel))} <small>neben ${esc(siuName(paare[i].ref))}</small></td><td class="${gegName && p[0] > p[1] ? 'ich' : ''}"><b>${p[0]} %</b></td>${gegName ? `<td class="${p[1] > p[0] ? 'ich' : ''}">${p[1]} %</td>` : ''}</tr>`).join('')}</tbody></table>`;
}

/* ---------- Hangman (allein) ---------- */
function trHangmanStarten() {
  const H = TK().hangman, l = H.woerter(tr.hm.sprache, tr.hm.unit);
  if (!l.length) return toast('Für diese Unit gibt es keine passenden Wörter.');
  const rek = (tr.rang?.['hangman-' + tr.hm.sprache] || []).find(x => x.id === user.id)?.rekord || 0;
  const liste = l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  tr.hmSpiel = { liste, i: 0, s: H.neu(liste[0]), woerter: 0, rekord: rek, letzteAktiv: Date.now(), raus: false, gestartet: false };
  tr.ansicht = 'hangman'; tr.box.scrollTop = 0; tr.zuletztAktiv = Date.now();
  trHangmanRender();
  clearInterval(tr.hmTick); tr.hmTick = setInterval(trHangmanTick, 250);
}
function trHangmanRender(meldung = '') {
  const H = TK().hangman, X = tr.hmSpiel, s = X.s, zeigen = H.zeigen(s), fertig = H.geloest(s) || H.verloren(s);
  const falsch = s.geraten.filter(b => ![...s.wort.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()].includes(b));
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${TK().hangman.icon} Hangman · ${tr.hm.sprache === 'en' ? 'English' : 'Français'} ${tr.hm.unit.toUpperCase()}</span>`)}
    <div class="tk-hm">
      <div class="tk-hm-zahlen"><span>Diese Runde: <b>${X.woerter}</b> ${X.woerter === 1 ? 'Wort' : 'Wörter'}</span><span>Dein Rekord: <b>${Math.max(X.rekord, X.woerter)}</b></span><span class="tk-leben" aria-label="${H.LEBEN - s.fehler} Versuche übrig">${'♥'.repeat(H.LEBEN - s.fehler)}<i>${'♥'.repeat(s.fehler)}</i></span></div>
      <div class="tk-hm-mitte">${H.galgen(s.fehler, H.verloren(s))}
        <div class="tk-hm-wort-box"><p class="tk-hm-de">«${esc(s.de)}»</p>
          <div class="tk-hm-wort ${H.geloest(s) ? 'geloest' : ''} ${H.verloren(s) ? 'verloren' : ''}">${s.artikel ? `<span class="tk-hm-art">${esc(s.artikel)}</span>` : ''}${zeigen.map((ch, i) => ch === ' ' ? '<span class="tk-hm-luecke leer"></span>' : /[-'’]/.test(ch || '') ? `<span class="tk-hm-luecke zeichen">${esc(ch)}</span>` : `<span class="tk-hm-luecke ${ch ? 'auf' : ''}">${esc(ch ?? (H.verloren(s) ? s.wort[i] : ''))}</span>`).join('')}</div>
          ${meldung ? `<p class="tk-hm-meldung">${meldung}</p>` : ''}
          ${falsch.length ? `<p class="small">Falsch: ${falsch.join(' ')}</p>` : ''}</div></div>
      <div class="tk-tasten">${H.buchstaben.map(b => `<button type="button" data-b="${b}" ${s.geraten.includes(b) || fertig ? 'disabled' : ''} class="${s.geraten.includes(b) ? (falsch.includes(b) ? 'falsch' : 'richtig') : ''}">${b}</button>`).join('')}</div>
      <div class="cb-knopfreihe">${H.verloren(s) ? '<button class="cb-btn gross" type="button" id="hmEnde">Runde beenden</button>' : `<button class="cb-aufgeben" type="button" id="hmStop">${s.geraten.length ? 'Aufhören (gilt als Aufgeben: 3 Minuten Sperre)' : 'Runde beenden'}</button>`}</div>
    </div>
    <div class="tk-warnung hidden" role="alertdialog"><div><b class="tk-warn-zahl">15</b><p>Bist du noch da?<br><small>Sonst endet die Runde und du bist 3 Minuten gesperrt.</small></p><button class="cb-btn gross" type="button" id="tkDa">Ich bin da!</button></div></div>`;
  const el = tr.el;
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => trHangmanRaten(b.dataset.b));
  el.querySelector('#tkDa').onclick = () => { tr.zuletztAktiv = Date.now(); };
  el.querySelector('#hmEnde')?.addEventListener('click', () => trHangmanFertig('verloren'));
  el.querySelector('#hmStop')?.addEventListener('click', e => {
    if (!s.geraten.length) return trHangmanFertig('beendet');
    if (!e.target.dataset.sicher) { e.target.dataset.sicher = '1'; e.target.textContent = 'Wirklich aufhören? Nochmals klicken.'; return; }
    trHangmanFertig('aufgabe');
  });
}
function trHangmanRaten(b) {
  const H = TK().hangman, X = tr.hmSpiel; if (!X || X.ende || H.geloest(X.s) || H.verloren(X.s)) return;
  tr.zuletztAktiv = Date.now();
  X.s = H.raten(X.s, b);
  if (H.geloest(X.s)) {
    X.woerter++;
    trHangmanRender('✓ Richtig! Nächstes Wort …');
    setTimeout(() => { if (!tr?.hmSpiel || tr.hmSpiel !== X || X.ende) return;
      if (trJetzt() > new Date(tr.s.ends_at)) return trHangmanFertig('beendet');
      X.i = (X.i + 1) % X.liste.length; X.s = H.neu(X.liste[X.i]); tr.zuletztAktiv = Date.now(); trHangmanRender(); }, 1300);
  } else if (H.verloren(X.s)) trHangmanRender(`Schade! Das Wort war «${esc((X.s.artikel ? X.s.artikel + ' ' : '') + X.s.wort)}».`);
  else trHangmanRender();
}
/* Tastatur für Hangman */
document.addEventListener('keydown', e => {
  if (!tr || tr.ansicht !== 'hangman' || tr.min || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = e.key.length === 1 ? e.key.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase() : '';
  if (/^[A-Z]$/.test(b)) { e.preventDefault(); trHangmanRaten(b); }
});
function trHangmanTick() {
  const X = tr?.hmSpiel; if (!X || X.ende || tr.ansicht !== 'hangman') return;
  const H = TK().hangman, warn = tr.el.querySelector('.tk-warnung');
  if (H.geloest(X.s) || H.verloren(X.s)) { warn?.classList.add('hidden'); return; }
  const idle = Date.now() - tr.zuletztAktiv;
  if (idle > TR_INAKTIV) { const rest = Math.ceil((TR_INAKTIV + TR_WARNUNG - idle) / 1000); warn?.classList.remove('hidden'); if (warn) warn.querySelector('.tk-warn-zahl').textContent = Math.max(0, rest); if (rest <= 0) trHangmanFertig('inaktiv'); }
  else warn?.classList.add('hidden');
}
async function trHangmanFertig(grund) {
  const X = tr.hmSpiel; if (!X || X.ende) return; X.ende = true;
  clearInterval(tr.hmTick); tr.ansicht = 'ende';
  try { await api.trHangman(tr.s.id, tr.hm.sprache, tr.hm.unit, X.woerter, grund); } catch (e) { toast(e.message); }
  await trLageHolen().catch(() => {}); await trRangHolen();
  if (!tr) return;
  const neuRekord = X.woerter > X.rekord && X.woerter > 0, gesperrt = ['aufgabe', 'inaktiv'].includes(grund);
  tr.el.innerHTML = `${trKopf(`<span class="tk-kopf-spiel">${TK().hangman.icon} Hangman</span>`)}<div class="tk-ende ${neuRekord ? 'sieg' : 'remis'}"><div class="tk-ende-kopf">
      ${neuRekord ? `<div class="cb-pokal">${CB_POKAL}<span class="cb-funken" aria-hidden="true">${'<i></i>'.repeat(14)}</span></div>` : `<div class="cb-pokal unentschieden tk-ico-gross">${TK().hangman.icon}</div>`}
      <div><h2 class="cb-titel">${neuRekord ? 'Neuer Rekord!' : 'Runde vorbei'}</h2><p class="tk-grund">Du hast <b>${X.woerter}</b> ${X.woerter === 1 ? 'Wort' : 'Wörter'} erraten.${grund === 'inaktiv' ? ' Du warst zu lange untätig.' : ''}</p>
      ${gesperrt ? '<p class="tk-sperre">⛔ Du bist jetzt 3 Minuten gesperrt.</p>' : ''}</div></div>
    <div class="cb-knopfreihe">${!gesperrt && trJetzt() < new Date(tr.s.ends_at) ? `<button class="cb-btn" type="button" id="hmNochmal">${TK().hangman.icon} Nochmals spielen</button>` : ''}<button class="cb-btn ghost" type="button" id="tkZurLobby">Zurück in den Taktikraum</button></div></div>`;
  tr.hmSpiel = null;
  tr.el.querySelector('#hmNochmal')?.addEventListener('click', () => trHangmanStarten());
  tr.el.querySelector('#tkZurLobby').onclick = () => trZeige('lobby');
}

/* ---------- Lehrperson: Reiter «Taktikraum» ---------- */
let trLpRang = store.get('zopamp-tr-lp', { kl: '', tab: 0 });
async function viewTaktik() {
  if (!TK()) { app.innerHTML = '<div class="msg">Die Spiele (inhalte/taktik.js) fehlen.</div>'; return; }
  app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  const students = await api.students();
  let sessions = [], fehlt = false;
  try { sessions = await api.trSessions(); if (sessions === null) { fehlt = true; sessions = []; } } catch (e) { fehlt = true; }
  const klassen = [...new Set(students.map(s => s.class_name || ''))].filter(Boolean).sort();
  if (!klassen.includes(trLpRang.kl)) trLpRang.kl = klassen[0] || '';
  const namen = id => { const s = students.find(x => x.id === id); return s ? (s.display_name || ohnePrefix(s.username)) : 'Gelöscht'; };
  const aktiv = sessions.filter(s => new Date(s.ends_at) > Date.now() - TR_NACHSPIEL);
  const letzte = { spiel: 'alle', ...store.get('zopamp-tr-start', { kl: klassen[0] || '', min: 15 }) };
  app.innerHTML = `<div class="hello"><div><h1>♟️ Taktikraum</h1><p>Öffne den Taktikraum für eine Klasse. Die Kinder spielen gegeneinander 4 gewinnt, Mühle, Schach, Schiffe versenken oder Size It Up – oder allein Hangman mit den Voci und Size It Up. Du kannst alle Spiele oder nur ein einzelnes freigeben. Die Rangliste läuft über viele Wochen (Elo-Wertung).</p></div></div>
    ${fehlt ? '<div class="msg">Der Taktikraum braucht ein Datenbank-Update: Führe <b>supabase/9-update-taktikraum.sql</b> im Supabase SQL Editor aus.</div>' : ''}
    <section class="panel cb-start"><h2>Taktikraum öffnen</h2>
      <form id="trStart" class="cb-start-form tk-start-form">
        <label>Klasse<select name="kl" required>${klassen.map(k => `<option ${k === letzte.kl ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
        <label>Offen für<select name="min">${[5, 10, 15, 20, 25, 30].map(m => `<option value="${m}" ${m === +letzte.min ? 'selected' : ''}>${m} Minuten</option>`).join('')}</select></label>
        <label>Spiele<select name="spiel"><option value="alle">Alle Spiele</option>${TR_SPIELE.map(id => `<option value="${id}" ${id === letzte.spiel ? 'selected' : ''}>${esc(trSpielName(id))}</option>`).join('')}</select></label>
        <button class="btn cb-start-btn" type="submit" ${fehlt || !klassen.length ? 'disabled' : ''}>♟️ Taktikraum öffnen</button>
      </form>
      <p class="small">Bei den Kindern erscheint ein Fenster. Wer nicht spielen will, kann es schliessen und später über den Knopf unten rechts zurückkehren. Ist die Zeit um, dürfen laufende Partien noch 3 Minuten fertig gespielt werden, danach werden sie ohne Wertung abgebrochen.</p>
    </section>
    <div id="trLive">${aktiv.map(s => `<section class="panel cb-live tk-live" data-sid="${esc(s.id)}"><p class="small">Wird geladen …</p></section>`).join('')}</div>
    <section class="panel tk-lp-rang"><div class="klasse-kopf"><h2>Rangliste</h2><div class="row"><label>Klasse <select id="trRk">${klassen.map(k => `<option ${k === trLpRang.kl ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label><label>Saison <select id="trRs"></select></label><button class="btn ghost sm" type="button" id="trReset">Neue Saison starten</button></div></div>
      <div class="tk-tabs gross" role="tablist">${TR_TABS.map((t, i) => `<button type="button" role="tab" class="${i === trLpRang.tab ? 'on' : ''}" data-rtab="${i}">${trSpielIcon(t[0])} ${esc(trTabName(t))}</button>`).join('')}</div>
      <div id="trRang"><p class="small">Wird geladen …</p></div>
      <p class="small">Elo-Wertung: Alle beginnen mit 1000 Punkten. Ein Sieg gegen eine stärkere Person bringt mehr Punkte als gegen eine schwächere. Wer aufgibt oder rausfliegt, verliert. Die Kinder sehen nur die Top 5 und ihren eigenen Platz.</p>
    </section>
    <section class="panel"><h2>Die Spiele</h2><div class="tk-lp-spiele">${[...TK().liste, SIU(), TK().hangman].map(G => `<details class="rf-runde"><summary>${G.icon} <b>${esc(G.name)}</b> – ${esc(G.kurz)}</summary><ul>${G.regeln.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>`).join('')}</div></section>`;
  let rang = null;
  const rangLaden = async (saison) => {
    const box = $('#trRang'); box.innerHTML = '<p class="small">Wird geladen …</p>';
    try { rang = await api.trRangliste(trLpRang.kl, saison); } catch (e) { box.innerHTML = `<div class="msg">${esc(e.message)}</div>`; return; }
    $('#trRs').innerHTML = Array.from({ length: rang.aktuell }, (_, i) => rang.aktuell - i).map(n => `<option value="${n}" ${n === rang.saison ? 'selected' : ''}>${n}${n === rang.aktuell ? ' (aktuell)' : ''}</option>`).join('');
    rangZeigen();
  };
  const rangZeigen = () => { const rl = trRanglisten(rang.partien), t = TR_TABS[trLpRang.tab] || TR_TABS[0]; $('#trRang').innerHTML = trRangTabelle(t, rl[trRangKey(t)] || [], namen, null, true) + (() => { const n = trTabPartien(t, rang.partien).length, solo = t[0] === 'hangman' || t[1] === 'solo'; return n ? `<p class="small">${n} ${solo ? (n === 1 ? 'Runde' : 'Runden') : (n === 1 ? 'Partie' : 'Partien')} in Saison ${rang.saison}.</p>` : ''; })(); };
  $('#trRk').onchange = e => { trLpRang.kl = e.target.value; store.set('zopamp-tr-lp', trLpRang); rangLaden(); };
  $('#trRs').onchange = e => rangLaden(+e.target.value);
  app.querySelectorAll('.tk-lp-rang [data-rtab]').forEach(b => b.onclick = () => { trLpRang.tab = +b.dataset.rtab; store.set('zopamp-tr-lp', trLpRang); app.querySelectorAll('.tk-lp-rang [data-rtab]').forEach(x => x.classList.toggle('on', x === b)); if (rang) rangZeigen(); });
  $('#trReset').onclick = () => dialog(`<h2>Neue Saison starten?</h2><p>Die Rangliste der Klasse ${esc(trLpRang.kl)} beginnt wieder bei null. Die alte Saison bleibt gespeichert und du kannst sie oben bei «Saison» weiterhin ansehen.</p>`, async () => { await api.trSaisonNeu(trLpRang.kl); toast('Neue Saison gestartet'); rangLaden(); });
  if (!fehlt) rangLaden(); else $('#trRang').innerHTML = '';
  $('#trStart').onsubmit = async e => {
    e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
    store.set('zopamp-tr-start', { kl: f.kl.value, min: +f.min.value, spiel: f.spiel.value });
    try { await api.trStarten(f.kl.value, +f.min.value, f.spiel.value); toast(`Taktikraum für Klasse ${f.kl.value} geöffnet${f.spiel.value === 'alle' ? '' : ' (nur ' + trSpielName(f.spiel.value) + ')'}`); viewTaktik(); }
    catch (x) { b.disabled = false; toast(x.message); }
  };
  const live = cbEinzeln(async () => {
    for (const sec of app.querySelectorAll('.tk-live')) {
      try { const l = await api.trLage(sec.dataset.sid); if (!sec.isConnected) return; sec.innerHTML = trLivePanel(l, students, namen);
        sec.querySelector('[data-ende]')?.addEventListener('click', () => dialog('<h2>Taktikraum schliessen?</h2><p>Laufende Partien dürfen noch 3 Minuten fertig gespielt werden.</p>', async () => { await api.trBeenden(l.session.id); toast('Taktikraum geschlossen'); }));
      } catch (e) { sec.innerHTML = `<div class="msg">${esc(e.message)}</div>`; }
    }
  });
  if (aktiv.length) { await live(); clearInterval(lehrerTimer); lehrerTimer = setInterval(live, 6000); }
}
function trLivePanel(l, students, namen) {
  const s = l.session, jetzt = new Date(l.now).getTime(), rest = new Date(s.ends_at) - jetzt, zu = rest <= 0;
  const ks = students.filter(x => x.class_name === s.class_name), S = l.spiele;
  const laufend = S.filter(g => g.status === 'laeuft'), offen = S.filter(g => g.status === 'offen'), fertig = S.filter(g => g.status === 'fertig').reverse();
  const spielt = new Set(laufend.flatMap(g => g.players)), online = id => l.presence[id] && jetzt - new Date(l.presence[id]) < CB_ONLINE;
  return `<div class="klasse-kopf"><h2>${zu ? 'Geschlossen' : '<span class="punkt-live" aria-hidden="true"></span>Offen'} · Klasse ${esc(s.class_name)} <small class="tk-lp-frei">${s.spiel && s.spiel !== 'alle' ? 'nur ' + esc(trSpielName(s.spiel)) : 'alle Spiele'}</small></h2>
      <div class="row"><span class="cb-lp-uhr ${rest < 60000 ? 'knapp' : ''}">${zu ? 'Zeit abgelaufen' : mmss(rest)}</span>${zu ? '' : '<button class="btn" type="button" data-ende>Taktikraum schliessen</button>'}</div></div>
    <div class="cb-lp-grid">
      <div><h3>Im Raum · ${ks.filter(k => online(k.id)).length} von ${ks.length}</h3><div class="cb-leute klein">${ks.map(k => `<span class="cb-person ${online(k.id) ? 'on' : 'off'} ${spielt.has(k.id) ? 'duell' : ''}"><span class="cb-punkt"></span>${esc(namen(k.id))}</span>`).join('')}</div>
        <h3>Laufende Partien · ${laufend.length}</h3>${laufend.length ? `<ul class="cb-ticker">${laufend.map(g => `<li>${trSpielIcon(g.spiel)} ${g.players.map(p => `<b>${esc(namen(p))}</b>`).join(' vs. ')} <span>${esc(trSpielName(g.spiel))} · ${g.n} ${g.spiel === 'schiffe' ? 'Schüsse' : g.spiel === 'size' ? (g.n === 1 ? 'Runde' : 'Runden') : 'Züge'}</span></li>`).join('')}</ul>` : '<p class="small">Keine.</p>'}
        ${offen.length ? `<h3>Offene Herausforderungen</h3><ul class="cb-ticker">${offen.map(g => `<li>${trSpielIcon(g.spiel)} ${esc(namen(g.created_by))} → ${esc(namen(g.players.find(p => p !== g.created_by)))}</li>`).join('')}</ul>` : ''}
      </div>
      <div><h3>Ergebnisse · ${fertig.length}</h3>${fertig.length ? `<ul class="cb-ticker">${fertig.slice(0, 15).map(g => g.spiel === 'size' && g.players.length === 1 ? `<li>${trSpielIcon('size')} <b>${esc(namen(g.players[0]))}</b> ${g.info?.prozent ?? 0} % <span>Size It Up allein${['aufgabe', 'inaktiv'].includes(g.ergebnis) ? ' · abgebrochen' : ''}</span></li>` : g.spiel === 'hangman' ? `<li>${TK().hangman.icon} <b>${esc(namen(g.players[0]))}</b> ${g.info?.woerter ?? 0} Wörter <span>${g.info?.sprache === 'fr' ? 'Français' : 'English'} ${esc((g.info?.unit || '').toUpperCase())}${['aufgabe', 'inaktiv'].includes(g.ergebnis) ? ' · abgebrochen' : ''}</span></li>`
        : `<li>${trSpielIcon(g.spiel)} ${g.ergebnis === 'abgebrochen' ? `${g.players.map(p => esc(namen(p))).join(' – ')} <span>ohne Wertung</span>` : g.winner ? `🏆 <b>${esc(namen(g.winner))}</b> besiegt ${esc(namen(g.players.find(p => p !== g.winner)))} <span>${g.ergebnis === 'inaktiv' ? 'inaktiv' : g.ergebnis === 'aufgabe' ? 'aufgegeben' : ''}</span>` : `🤝 ${g.players.map(p => esc(namen(p))).join(' – ')}`}</li>`).join('')}</ul>` : '<p class="small">Noch keine.</p>'}</div>
    </div>`;
}

/* ====================================================================
   Eigene Aufgaben aus dem Editor (Tabelle eigene_aufgaben)
   ==================================================================== */
let EIGENE = [], edAktiv = null;
function eigeneEinspielen(liste) {
  EIGENE = liste || [];
  const weg = k => { if (k.aufgaben) k.aufgaben = k.aufgaben.filter(a => !a.eigen); unter(k).forEach(weg); };
  FAECHER.forEach(f => f.themen.forEach(weg));
  for (const r of EIGENE) {
    if (user?.role !== 'teacher' && r.status !== 'frei') continue;
    if (!r.data || !Array.isArray(r.data.fragen)) continue;
    window.ZOPAMP_AUFGABE({ ...r.data, id: r.id, eigen: true, entwurf: r.status !== 'frei' });
  }
}
async function eigeneLaden() { try { eigeneEinspielen(await api.eigeneAufgaben()); } catch (e) { console.error(e); } }
const edCtx = () => ({ app, api, FAECHER, esc, toast, dialog, go, store, datum, kapitelBaum, nivListe, eigene: () => EIGENE, neuLaden: eigeneLaden });

/* ---------- Schnittstelle für spätere Aufgaben ---------- */
window.ZoPAmP = {
  /* Aufruf aus einer Aufgabe: ZoPAmP.ergebnisSpeichern({subject:'deutsch', activity_id:'de-wortarten-1', activity_title:'Nomen erkennen', score:8, max_score:10}) */
  ergebnisSpeichern: r => api.saveResult(r),
  benutzer: () => user
};

/* ---------- Start ---------- */
(async () => {
  if (DEMO) $('#demo').classList.remove('hidden');
  try {
    api = DEMO ? demoApi() : await supabaseApi();
    user = await api.session();
    if (user) await nachAnmeldung();
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="msg">${esc(err.message)}</div>`;
    return;
  }
  window.addEventListener('hashchange', route);
  route();
})();
}
