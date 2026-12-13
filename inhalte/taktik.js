/* Team 1 AZ – Taktikraum: Spielregeln und Darstellung
   Duell-Spiele: 4 gewinnt, Mühle, Schach, Schiffe versenken. Einzelspiel: Hangman.
   Jedes Duell-Spiel wird aus der Liste seiner Züge berechnet (beide Geräte rechnen gleich).
   Schnittstelle pro Spiel:
     start()                 → Anfangsstellung
     anwenden(s, zug)        → neue Stellung (wirft einen Fehler bei unerlaubtem Zug)
     ende(s)                 → null oder { sieger: 0 | 1 | null (unentschieden), grund }
     am(s)                   → wer am Zug ist (0 = Spieler 1, 1 = Spieler 2)
     zeichne(s, ich, ui)     → HTML des Spielbretts (anklickbare Felder tragen data-f)
     klick(s, ich, ui, f)    → { ui, zug? } – Auswahl im Brett; zug wird an den Server geschickt */
(() => {
/* Eigene Symbole (es gibt kein Emoji für ein Kriegsschiff oder einen Galgen) */
const ICON_SCHIFF = '<svg class="tk-ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M2 52q6-3 12 0t12 0 12 0 12 0 12 0" fill="none" stroke="#4aa3ff" stroke-width="3" stroke-linecap="round"/><path d="M3 38h58l-7 10H11z" fill="#7d8894" stroke="#2b3138" stroke-width="2" stroke-linejoin="round"/><path d="M8 38h48" stroke="#a9b3bd" stroke-width="2"/><rect x="24" y="27" width="16" height="11" rx="1" fill="#93a0ac" stroke="#2b3138" stroke-width="2"/><rect x="28" y="20" width="9" height="7" rx="1" fill="#a9b3bd" stroke="#2b3138" stroke-width="2"/><path d="M32 20V8M27 12h10" stroke="#2b3138" stroke-width="2" stroke-linecap="round"/><rect x="43" y="31" width="9" height="7" rx="2" fill="#93a0ac" stroke="#2b3138" stroke-width="2"/><path d="M50 33l11-4" stroke="#2b3138" stroke-width="3" stroke-linecap="round"/><rect x="12" y="31" width="9" height="7" rx="2" fill="#93a0ac" stroke="#2b3138" stroke-width="2"/><path d="M14 33L3 29" stroke="#2b3138" stroke-width="3" stroke-linecap="round"/><path d="M38 9l5 2-5 2z" fill="#d42a1f"/></svg>';
const ICON_GALGEN = '<svg class="tk-ico" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="54" width="40" height="6" rx="1.5" fill="#8a5a2b" stroke="#3b2410" stroke-width="2"/><rect x="14" y="6" width="6" height="49" fill="#b07a3a" stroke="#3b2410" stroke-width="2"/><rect x="14" y="5" width="38" height="6" fill="#b07a3a" stroke="#3b2410" stroke-width="2"/><path d="M20 22L32 11" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M46 11v15" stroke="#e9d9b0" stroke-width="3" stroke-linecap="round"/><ellipse cx="46" cy="32" rx="5" ry="6.5" fill="none" stroke="#e9d9b0" stroke-width="3"/></svg>';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kopie = o => JSON.parse(JSON.stringify(o));

/* =====================================================================
   4 GEWINNT – 7 Spalten × 6 Reihen
   ===================================================================== */
const V_S = 7, V_R = 6;
const vier = {
  id: 'vier', name: '4 gewinnt', icon: '🔴', kurz: 'Vier in einer Reihe – waagrecht, senkrecht oder schräg.', farben: ['Rot', 'Gold'],
  regeln: ['Ihr werft abwechselnd einen Stein in eine Spalte. Er fällt ganz nach unten.', 'Wer zuerst vier eigene Steine in einer Reihe hat (waagrecht, senkrecht oder schräg), gewinnt.', 'Ist das Brett voll, endet es unentschieden.'],
  start: () => ({ g: Array(V_S * V_R).fill(-1), am: 0, n: 0, letzt: -1 }),
  am: s => s.am,
  anwenden(s, z) {
    const c = z.s; if (!(c >= 0 && c < V_S)) throw new Error('Unbekannte Spalte');
    let r = V_R - 1; while (r >= 0 && s.g[r * V_S + c] !== -1) r--;
    if (r < 0) throw new Error('Diese Spalte ist voll.');
    const n = kopie(s); n.g[r * V_S + c] = s.am; n.letzt = r * V_S + c; n.am = 1 - s.am; n.n++; return n;
  },
  linie(s) {
    for (let i = 0; i < V_S * V_R; i++) { const p = s.g[i]; if (p < 0) continue; const r = Math.floor(i / V_S), c = i % V_S;
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const l = [i]; for (let k = 1; k < 4; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr >= V_R || cc < 0 || cc >= V_S || s.g[rr * V_S + cc] !== p) break; l.push(rr * V_S + cc); } if (l.length === 4) return { p, l }; } }
    return null;
  },
  ende(s) { const l = vier.linie(s); if (l) return { sieger: l.p, grund: 'Vier in einer Reihe!' }; if (s.n >= V_S * V_R) return { sieger: null, grund: 'Das Brett ist voll.' }; return null; },
  zeichne(s, ich, ui = {}) {
    const lin = vier.linie(s), win = new Set(lin ? lin.l : []), meinZug = s.am === ich && !vier.ende(s);
    let h = `<div class="tk-vier ${meinZug ? 'aktiv' : ''}" style="--spalten:${V_S}">`;
    for (let c = 0; c < V_S; c++) {
      const voll = s.g[c] !== -1;
      h += `<button type="button" class="tk-v-spalte" data-f="${c}" ${!meinZug || voll ? 'disabled' : ''} aria-label="Spalte ${c + 1}">`;
      for (let r = 0; r < V_R; r++) { const i = r * V_S + c, p = s.g[i]; h += `<span class="tk-v-loch">${p >= 0 ? `<i class="tk-v-stein p${p} ${i === s.letzt ? 'neu' : ''} ${win.has(i) ? 'sieg' : ''}" style="--fall:${r + 1}"></i>` : ''}</span>`; }
      h += `<i class="tk-v-geist p${ich}" aria-hidden="true"></i></button>`;
    }
    return h + '</div>';
  },
  klick: (s, ich, ui, f) => ({ ui, zug: { s: +f } })
};

/* =====================================================================
   MÜHLE – 24 Punkte, 9 Steine pro Person
   ===================================================================== */
const M_XY = [[0, 0], [3, 0], [6, 0], [6, 3], [6, 6], [3, 6], [0, 6], [0, 3], [1, 1], [3, 1], [5, 1], [5, 3], [5, 5], [3, 5], [1, 5], [1, 3], [2, 2], [3, 2], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [2, 3]];
const M_NB = Array.from({ length: 24 }, () => []);
for (let ring = 0; ring < 3; ring++) for (let k = 0; k < 8; k++) { const a = ring * 8 + k, b = ring * 8 + (k + 1) % 8; M_NB[a].push(b); M_NB[b].push(a); }
for (const k of [1, 3, 5, 7]) for (const ring of [0, 1]) { const a = ring * 8 + k, b = a + 8; M_NB[a].push(b); M_NB[b].push(a); }
const M_MUEHLEN = [];
for (let ring = 0; ring < 3; ring++) for (const k of [0, 2, 4, 6]) M_MUEHLEN.push([ring * 8 + k, ring * 8 + k + 1, ring * 8 + (k + 2) % 8]);
for (const k of [1, 3, 5, 7]) M_MUEHLEN.push([k, k + 8, k + 16]);
const M_REMIS = 50; /* Züge ohne Mühle in der Zugphase → unentschieden */
const imMuehle = (p, i) => p[i] >= 0 && M_MUEHLEN.some(m => m.includes(i) && m.every(j => p[j] === p[i]));
const muehle = {
  id: 'muehle', name: 'Mühle', icon: '⚪', kurz: 'Drei Steine in einer Linie – und dem Gegner einen Stein wegnehmen.', farben: ['Weiss', 'Schwarz'],
  regeln: ['Zuerst setzt ihr abwechselnd eure 9 Steine auf freie Punkte.', 'Danach schiebt ihr eure Steine entlang der Linien auf einen freien Nachbarpunkt.', 'Drei eigene Steine in einer Linie sind eine Mühle: Nimm dann dem Gegner einen Stein weg (nicht aus einer Mühle, ausser es geht nicht anders).', 'Wer nur noch 3 Steine hat, darf springen.', 'Wer weniger als 3 Steine hat oder nicht mehr ziehen kann, verliert.'],
  start: () => ({ p: Array(24).fill(-1), hand: [9, 9], am: 0, ohne: 0, n: 0, letzt: [], weg: -1 }),
  am: s => s.am,
  anzahl: (s, w) => s.p.filter(x => x === w).length,
  springt: (s, w) => s.hand[w] === 0 && muehle.anzahl(s, w) === 3,
  ziele(s, v) { const w = s.p[v]; if (w !== s.am || s.hand[w] > 0) return []; return (muehle.springt(s, w) ? [...Array(24).keys()] : M_NB[v]).filter(i => s.p[i] === -1); },
  kannZiehen(s, w) { if (s.hand[w] > 0) return true; return s.p.some((x, i) => x === w && muehle.ziele({ ...s, am: w }, i).length); },
  wegbar(s, w) { const eig = s.p.map((x, i) => x === w ? i : -1).filter(i => i >= 0); const frei = eig.filter(i => !imMuehle(s.p, i)); return frei.length ? frei : eig; },
  anwenden(s, z) {
    const w = s.am, n = kopie(s); n.letzt = []; n.weg = -1;
    if (s.hand[w] > 0) { if (z.v !== -1 || s.p[z.n] !== -1) throw new Error('Setze auf einen freien Punkt.'); n.p[z.n] = w; n.hand[w]--; n.letzt = [z.n]; }
    else { if (s.p[z.v] !== w || !muehle.ziele(s, z.v).includes(z.n)) throw new Error('Dieser Zug geht nicht.'); n.p[z.v] = -1; n.p[z.n] = w; n.letzt = [z.v, z.n]; }
    const muehleNeu = M_MUEHLEN.some(m => m.includes(z.n) && m.every(j => n.p[j] === w));
    if (muehleNeu) {
      if (!muehle.wegbar(n, 1 - w).includes(z.x)) throw new Error('Diesen Stein darfst du nicht wegnehmen.');
      n.p[z.x] = -1; n.weg = z.x; n.ohne = 0;
    } else { if (z.x != null && z.x !== -1) throw new Error('Keine Mühle – du darfst keinen Stein wegnehmen.'); if (s.hand[0] === 0 && s.hand[1] === 0) n.ohne++; }
    n.am = 1 - w; n.n++; return n;
  },
  ende(s) {
    for (const w of [0, 1]) if (muehle.anzahl(s, w) + s.hand[w] < 3) return { sieger: 1 - w, grund: 'Nur noch zwei Steine übrig.' };
    if (!muehle.kannZiehen(s, s.am)) return { sieger: 1 - s.am, grund: 'Keine Zugmöglichkeit mehr.' };
    if (s.ohne >= M_REMIS) return { sieger: null, grund: `${M_REMIS} Züge ohne Mühle.` };
    return null;
  },
  phaseText(s, ich, ui) {
    if (s.am !== ich) return 'Der Gegner ist am Zug.';
    if (ui.x) return '🔥 Mühle! Nimm einen Stein des Gegners weg.';
    if (s.hand[ich] > 0) return `Setze einen Stein (noch ${s.hand[ich]} in der Hand).`;
    if (ui.v != null) return 'Wohin soll der Stein?';
    return muehle.springt(s, ich) ? 'Du hast nur noch 3 Steine: Du darfst springen!' : 'Wähle einen deiner Steine.';
  },
  zeichne(s, ich, ui = {}) {
    const meinZug = s.am === ich && !muehle.ende(s), K = 60, O = 30, X = i => O + M_XY[i][0] * K, Y = i => O + M_XY[i][1] * K;
    let ziel = new Set(), wahl = new Set();
    if (meinZug) {
      if (ui.x) wahl = new Set(muehle.wegbar(ui.s, 1 - ich));
      else if (s.hand[ich] > 0) ziel = new Set(s.p.map((x, i) => x === -1 ? i : -1).filter(i => i >= 0));
      else if (ui.v != null) ziel = new Set(muehle.ziele(s, ui.v));
      else wahl = new Set(s.p.map((x, i) => x === ich && muehle.ziele(s, i).length ? i : -1).filter(i => i >= 0));
    }
    const p = ui.x ? ui.s.p : s.p;
    let g = `<rect x="${O}" y="${O}" width="${6 * K}" height="${6 * K}"/><rect x="${O + K}" y="${O + K}" width="${4 * K}" height="${4 * K}"/><rect x="${O + 2 * K}" y="${O + 2 * K}" width="${2 * K}" height="${2 * K}"/>`;
    g += `<path d="M${O + 3 * K} ${O}V${O + 2 * K}M${O + 3 * K} ${O + 4 * K}V${O + 6 * K}M${O} ${O + 3 * K}H${O + 2 * K}M${O + 4 * K} ${O + 3 * K}H${O + 6 * K}"/>`;
    let pkt = '';
    for (let i = 0; i < 24; i++) {
      const st = p[i], klick = ziel.has(i) || wahl.has(i) || (ui.v === i);
      pkt += `<g class="tk-m-p ${klick ? 'klick' : ''} ${ziel.has(i) ? 'ziel' : ''} ${wahl.has(i) ? 'wahl' : ''} ${ui.v === i ? 'gewaehlt' : ''} ${s.letzt.includes(i) ? 'letzt' : ''} ${st >= 0 && imMuehle(p, i) ? 'muehle' : ''}" ${klick ? `data-f="${i}" role="button" tabindex="0" aria-label="Punkt ${i + 1}"` : ''}>
        <circle class="tk-m-loch" cx="${X(i)}" cy="${Y(i)}" r="7"/>${st >= 0 ? `<circle class="tk-m-stein s${st}" cx="${X(i)}" cy="${Y(i)}" r="19"/><circle class="tk-m-ring s${st}" cx="${X(i)}" cy="${Y(i)}" r="11"/>` : ''}
        ${klick ? `<circle class="tk-m-ziel" cx="${X(i)}" cy="${Y(i)}" r="24"/>` : ''}</g>`;
    }
    if (s.weg >= 0 && !ui.x) pkt += `<circle class="tk-m-weg" cx="${X(s.weg)}" cy="${Y(s.weg)}" r="19"/>`;
    const hand = w => `<div class="tk-m-hand s${w}">${'<i></i>'.repeat(s.hand[w])}</div>`;
    return `<div class="tk-muehle">${hand(1 - ich)}<svg viewBox="0 0 ${6 * K + 2 * O} ${6 * K + 2 * O}" class="tk-m-brett"><g class="tk-m-linien">${g}</g>${pkt}</svg>${hand(ich)}<p class="tk-hinweis">${esc(muehle.phaseText(s, ich, ui))}</p></div>`;
  },
  klick(s, ich, ui, f) {
    f = +f;
    if (ui.x) return { ui: {}, zug: { ...ui.zug, x: f } };
    let zug = null;
    if (s.hand[ich] > 0) zug = { v: -1, n: f };
    else if (ui.v == null || (s.p[f] === ich && ui.v !== f)) return { ui: { v: f } };
    else if (ui.v === f) return { ui: {} };
    else zug = { v: ui.v, n: f };
    /* Mühle geschlossen? Dann zuerst einen Stein wegnehmen lassen */
    const t = kopie(s); if (zug.v >= 0) t.p[zug.v] = -1; t.p[zug.n] = ich;
    if (M_MUEHLEN.some(m => m.includes(zug.n) && m.every(j => t.p[j] === ich))) return { ui: { x: true, s: t, zug } };
    return { ui: {}, zug: { ...zug, x: -1 } };
  }
};

/* =====================================================================
   SCHACH – vollständige Regeln (Rochade, en passant, Umwandlung, Patt, Remis)
   Felder 0–63: 0 = a8, 7 = h8, 56 = a1, 63 = h1
   ===================================================================== */
const S_START = 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR';
const weiss = p => p && p !== '.' && p === p.toUpperCase();
const farbeVon = p => p === '.' ? null : weiss(p) ? 'w' : 'b';
const fname = i => 'abcdefgh'[i % 8] + (8 - Math.floor(i / 8));
const DE = { K: 'K', Q: 'D', R: 'T', B: 'L', N: 'S', P: '' };
const SYM = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
const N_SPR = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]], K_SCHR = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const LAEUFER = [[-1, -1], [-1, 1], [1, -1], [1, 1]], TURM = [[-1, 0], [1, 0], [0, -1], [0, 1]];
function angegriffen(b, i, von) {
  const r = Math.floor(i / 8), c = i % 8, auf = (rr, cc) => rr >= 0 && rr < 8 && cc >= 0 && cc < 8 ? b[rr * 8 + cc] : null, ist = (p, t) => p && p !== '.' && farbeVon(p) === von && p.toUpperCase() === t;
  const dir = von === 'w' ? 1 : -1; /* weisse Bauern greifen nach oben (kleinere Reihe) an */
  if (ist(auf(r + dir, c - 1), 'P') || ist(auf(r + dir, c + 1), 'P')) return true;
  for (const [dr, dc] of N_SPR) if (ist(auf(r + dr, c + dc), 'N')) return true;
  for (const [dr, dc] of K_SCHR) if (ist(auf(r + dr, c + dc), 'K')) return true;
  for (const [ds, typen] of [[LAEUFER, ['B', 'Q']], [TURM, ['R', 'Q']]]) for (const [dr, dc] of ds) {
    for (let k = 1; k < 8; k++) { const p = auf(r + dr * k, c + dc * k); if (p === null) break; if (p !== '.') { if (farbeVon(p) === von && typen.includes(p.toUpperCase())) return true; break; } }
  }
  return false;
}
const koenig = (b, f) => b.indexOf(f === 'w' ? 'K' : 'k');
function pseudo(s) {
  const b = s.b, f = s.t, geg = f === 'w' ? 'b' : 'w', z = [];
  for (let i = 0; i < 64; i++) {
    const p = b[i]; if (farbeVon(p) !== f) continue;
    const r = Math.floor(i / 8), c = i % 8, t = p.toUpperCase();
    const add = (j, extra = {}) => z.push({ v: i, n: j, ...extra });
    const feld = (rr, cc) => rr >= 0 && rr < 8 && cc >= 0 && cc < 8 ? rr * 8 + cc : -1;
    if (t === 'P') {
      const d = f === 'w' ? -1 : 1, startR = f === 'w' ? 6 : 1, endR = f === 'w' ? 0 : 7;
      const mitU = j => { if (Math.floor(j / 8) === endR) for (const u of ['q', 'r', 'b', 'n']) add(j, { u }); else add(j); };
      const j1 = feld(r + d, c);
      if (j1 >= 0 && b[j1] === '.') { mitU(j1); const j2 = feld(r + 2 * d, c); if (r === startR && b[j2] === '.') add(j2); }
      for (const dc of [-1, 1]) { const j = feld(r + d, c + dc); if (j < 0) continue; if (farbeVon(b[j]) === geg) mitU(j); else if (j === s.ep) add(j, { ep: true }); }
    } else if (t === 'N' || t === 'K') {
      for (const [dr, dc] of t === 'N' ? N_SPR : K_SCHR) { const j = feld(r + dr, c + dc); if (j >= 0 && farbeVon(b[j]) !== f) add(j); }
      if (t === 'K' && !angegriffen(b, i, geg)) {
        const reihe = f === 'w' ? 56 : 0, rk = f === 'w' ? ['K', 'Q'] : ['k', 'q'];
        if (i === reihe + 4) {
          if (s.c.includes(rk[0]) && b[reihe + 5] === '.' && b[reihe + 6] === '.' && b[reihe + 7] === (f === 'w' ? 'R' : 'r') && !angegriffen(b, reihe + 5, geg) && !angegriffen(b, reihe + 6, geg)) add(reihe + 6, { ro: 'k' });
          if (s.c.includes(rk[1]) && b[reihe + 3] === '.' && b[reihe + 2] === '.' && b[reihe + 1] === '.' && b[reihe] === (f === 'w' ? 'R' : 'r') && !angegriffen(b, reihe + 3, geg) && !angegriffen(b, reihe + 2, geg)) add(reihe + 2, { ro: 'q' });
        }
      }
    } else {
      for (const [dr, dc] of t === 'B' ? LAEUFER : t === 'R' ? TURM : [...LAEUFER, ...TURM]) for (let k = 1; k < 8; k++) { const j = feld(r + dr * k, c + dc * k); if (j < 0) break; if (b[j] === '.') add(j); else { if (farbeVon(b[j]) === geg) add(j); break; } }
    }
  }
  return z;
}
function ausfuehren(s, m) {
  const b = [...s.b], p = b[m.v], f = s.t, t = p.toUpperCase(), geschlagen = m.ep ? b[m.n + (f === 'w' ? 8 : -8)] : b[m.n];
  b[m.n] = m.u ? (f === 'w' ? m.u.toUpperCase() : m.u) : p; b[m.v] = '.';
  if (m.ep) b[m.n + (f === 'w' ? 8 : -8)] = '.';
  if (m.ro) { const reihe = f === 'w' ? 56 : 0; if (m.ro === 'k') { b[reihe + 5] = b[reihe + 7]; b[reihe + 7] = '.'; } else { b[reihe + 3] = b[reihe]; b[reihe] = '.'; } }
  let c = s.c;
  if (t === 'K') c = c.replace(f === 'w' ? /[KQ]/g : /[kq]/g, '');
  for (const [feld, r] of [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']]) if (m.v === feld || m.n === feld) c = c.replace(r, '');
  const ep = t === 'P' && Math.abs(m.n - m.v) === 16 ? (m.n + m.v) / 2 : -1;
  return { b, t: f === 'w' ? 'b' : 'w', c, ep, h: t === 'P' || geschlagen !== '.' ? 0 : s.h + 1, geschlagen: geschlagen !== '.' ? geschlagen : '' };
}
const legal = s => pseudo(s).filter(m => { const n = ausfuehren(s, m); return !angegriffen(n.b, koenig(n.b, s.t), n.t); });
const sKey = s => s.b.join('') + s.t + s.c + s.ep;
const schach = {
  id: 'schach', name: 'Schach', icon: '♞', kurz: 'Das Spiel der Könige – setze den gegnerischen König matt.', farben: ['Weiss', 'Schwarz'],
  regeln: ['Weiss beginnt. Klicke eine Figur an: Die erlaubten Felder leuchten auf.', 'Rochade: Ziehe den König zwei Felder zur Seite.', 'Ein Bauer auf der letzten Reihe wird umgewandelt (Dame, Turm, Läufer oder Springer).', 'Schachmatt gewinnt. Patt, dreifache Wiederholung, 50 Züge ohne Bauernzug oder Schlagen und zu wenig Material enden unentschieden.'],
  start() { const s = { b: S_START.split(''), t: 'w', c: 'KQkq', ep: -1, h: 0, n: 0, wdh: {}, liste: [], letzt: [], weg: { w: [], b: [] } }; s.wdh[sKey(s)] = 1; return s; },
  am: s => s.t === 'w' ? 0 : 1,
  legal,
  anwenden(s, z) {
    const ok = legal(s).find(m => m.v === z.v && m.n === z.n && (m.u || '') === (z.u || ''));
    if (!ok) throw new Error('Dieser Zug ist nicht erlaubt.');
    const r = ausfuehren(s, ok), n = { ...s, ...r, n: s.n + 1, wdh: { ...s.wdh }, liste: [...s.liste], letzt: [ok.v, ok.n], weg: { w: [...s.weg.w], b: [...s.weg.b] } };
    if (r.geschlagen) n.weg[s.t].push(r.geschlagen);
    delete n.geschlagen;
    const k = sKey(n); n.wdh[k] = (n.wdh[k] || 0) + 1;
    /* Notation (deutsch): Sf3, Lxe5, O-O, e8D+ */
    const p = s.b[ok.v].toUpperCase(), schlag = r.geschlagen ? 'x' : '';
    let t = ok.ro ? (ok.ro === 'k' ? 'O-O' : 'O-O-O') : `${DE[p] || (schlag ? fname(ok.v)[0] : '')}${schlag}${fname(ok.n)}${ok.u ? DE[ok.u.toUpperCase()] : ''}`;
    const imSchach = angegriffen(n.b, koenig(n.b, n.t), s.t);
    if (imSchach) t += legal(n).length ? '+' : '#';
    n.liste.push(t);
    return n;
  },
  imSchach: s => angegriffen(s.b, koenig(s.b, s.t), s.t === 'w' ? 'b' : 'w'),
  ende(s) {
    if (!legal(s).length) return schach.imSchach(s) ? { sieger: s.t === 'w' ? 1 : 0, grund: 'Schachmatt!' } : { sieger: null, grund: 'Patt.' };
    if (s.h >= 100) return { sieger: null, grund: '50 Züge ohne Bauernzug und ohne Schlagen.' };
    if (Object.values(s.wdh).some(x => x >= 3)) return { sieger: null, grund: 'Dreimal dieselbe Stellung.' };
    const rest = s.b.filter(p => p !== '.' && p.toUpperCase() !== 'K').map(p => p.toUpperCase());
    if (!rest.length || (rest.length === 1 && ['B', 'N'].includes(rest[0]))) return { sieger: null, grund: 'Zu wenig Material für ein Matt.' };
    return null;
  },
  zeichne(s, ich, ui = {}) {
    const meinZug = schach.am(s) === ich && !schach.ende(s), zuege = meinZug ? legal(s) : [];
    const ziele = ui.v != null ? zuege.filter(m => m.v === ui.v) : [], zielSet = new Set(ziele.map(m => m.n)), kannWaehlen = new Set(zuege.map(m => m.v));
    const imS = schach.imSchach(s) ? koenig(s.b, s.t) : -1;
    const reihen = ich === 1 ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7], spalten = ich === 1 ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    let h = '<div class="tk-schach-brett">';
    for (const r of reihen) for (const c of spalten) {
      const i = r * 8 + c, p = s.b[i], hell = (r + c) % 2 === 0, klick = meinZug && (kannWaehlen.has(i) || zielSet.has(i));
      h += `<div class="tk-sf ${hell ? 'h' : 'd'} ${s.letzt.includes(i) ? 'letzt' : ''} ${ui.v === i ? 'gewaehlt' : ''} ${zielSet.has(i) ? (p !== '.' || ziele.some(m => m.n === i && m.ep) ? 'schlag' : 'ziel') : ''} ${i === imS ? 'schach' : ''} ${klick ? 'klick' : ''}" ${klick ? `data-f="${i}" role="button" tabindex="0"` : ''} aria-label="${fname(i)}">`;
      if (c === spalten[0]) h += `<span class="tk-sk r">${8 - r}</span>`;
      if (r === reihen[7]) h += `<span class="tk-sk c">${'abcdefgh'[c]}</span>`;
      if (p !== '.') h += `<span class="tk-fig ${weiss(p) ? 'w' : 'b'}">${SYM[p.toUpperCase()]}︎</span>`;
      h += '</div>';
    }
    h += '</div>';
    if (ui.umw) h += `<div class="tk-umw" role="dialog" aria-label="Umwandlung"><p>Bauernumwandlung:</p>${['q', 'r', 'b', 'n'].map(u => `<button type="button" data-f="u${u}"><span class="tk-fig ${ich === 0 ? 'w' : 'b'}">${SYM[u.toUpperCase()]}︎</span><small>${({ q: 'Dame', r: 'Turm', b: 'Läufer', n: 'Springer' })[u]}</small></button>`).join('')}</div>`;
    const weg = f => s.weg[f].map(p => `<span class="tk-fig ${weiss(p) ? 'w' : 'b'}">${SYM[p.toUpperCase()]}︎</span>`).join('');
    const ichF = ich === 0 ? 'w' : 'b', gegF = ich === 0 ? 'b' : 'w';
    return `<div class="tk-schach"><div class="tk-geschlagen">${weg(gegF)}</div>${h}<div class="tk-geschlagen">${weg(ichF)}</div>
      ${schach.imSchach(s) && !schach.ende(s) ? `<p class="tk-hinweis rot">${schach.am(s) === ich ? 'Du stehst im Schach!' : 'Schach!'}</p>` : ''}
      <ol class="tk-zugliste">${s.liste.reduce((a, z, i) => i % 2 ? a : a + `<li>${esc(z)} ${esc(s.liste[i + 1] || '')}</li>`, '')}</ol></div>`;
  },
  klick(s, ich, ui, f) {
    if (String(f)[0] === 'u') return { ui: {}, zug: { ...ui.umw, u: String(f)[1] } };
    f = +f;
    const zuege = legal(s);
    if (ui.v != null && zuege.some(m => m.v === ui.v && m.n === f)) {
      const m = zuege.filter(x => x.v === ui.v && x.n === f);
      if (m.some(x => x.u)) return { ui: { v: ui.v, umw: { v: ui.v, n: f } } };
      return { ui: {}, zug: { v: ui.v, n: f } };
    }
    if (zuege.some(m => m.v === f)) return { ui: ui.v === f ? {} : { v: f } };
    return { ui: {} };
  }
};

/* =====================================================================
   SCHIFFE VERSENKEN – 10 × 10, Flotte 5-4-3-3-2. Der Server kennt die Schiffe und wertet die Schüsse aus.
   ===================================================================== */
const FLOTTE = [['Flugzeugträger', 5], ['Schlachtschiff', 4], ['Kreuzer', 3], ['U-Boot', 3], ['Zerstörer', 2]];
const N = 10;
const zellen = sch => Array.from({ length: sch[2] }, (_, k) => sch[3] ? [sch[0] + k, sch[1]] : [sch[0], sch[1] + k]);
/* Schiffe dürfen sich nicht überlappen und nicht berühren (auch nicht schräg) */
function passt(flotte, neu, ohne = -1) {
  const z = zellen(neu); if (z.some(([x, y]) => x < 0 || y < 0 || x >= N || y >= N)) return false;
  return flotte.every((s, i) => i === ohne || !s || zellen(s).every(([a, b]) => z.every(([x, y]) => Math.abs(a - x) > 1 || Math.abs(b - y) > 1)));
}
function zufallsFlotte(rnd = Math.random) {
  for (let versuch = 0; versuch < 500; versuch++) {
    const f = [];
    for (const [, len] of FLOTTE) { let ok = false; for (let k = 0; k < 200 && !ok; k++) { const h = rnd() < 0.5, s = [Math.floor(rnd() * (h ? N - len + 1 : N)), Math.floor(rnd() * (h ? N : N - len + 1)), len, h]; if (passt(f, s)) { f.push(s); ok = true; } } if (!ok) break; }
    if (f.length === FLOTTE.length) return f;
  }
  return null;
}
const schiffe = {
  id: 'schiffe', name: 'Schiffe versenken', icon: ICON_SCHIFF, kurz: 'Versteck deine Flotte und versenke die des Gegners.', farben: ['Blau', 'Rot'],
  regeln: ['Stelle zuerst deine 5 Schiffe auf. Sie dürfen sich nicht berühren, auch nicht schräg.', 'Dann schiesst ihr abwechselnd auf das Meer des Gegners.', 'Bei einem Treffer darfst du gleich nochmals schiessen.', 'Wer zuerst alle Schiffe des Gegners versenkt, gewinnt.'],
  FLOTTE, N, zellen, passt, zufallsFlotte,
  /* Stand aus den Server-Daten: s = { bereit: [bool,bool], schuesse: [{p,x,y,t,v}], am }, flotte = meine Schiffe */
  ende(s) { for (const p of [0, 1]) { const vers = s.schuesse.filter(x => x.p === p && x.v).length; if (vers >= FLOTTE.length) return { sieger: p, grund: 'Alle Schiffe versenkt!' }; } return null; },
  am: s => s.am,
  meer(art, s, ich, flotte, ui, meinZug) {
    const schuesse = s.schuesse.filter(x => x.p === (art === 'eigen' ? 1 - ich : ich));
    const getroffen = new Map(schuesse.map(x => [x.x + ',' + x.y, x]));
    const versenkt = new Set(schuesse.filter(x => x.v).flatMap(x => x.v.map(([a, b]) => a + ',' + b)));
    const letzt = s.schuesse[s.schuesse.length - 1];
    let h = `<div class="tk-meer ${art} ${art === 'gegner' && meinZug ? 'aktiv' : ''}">`;
    h += '<span class="tk-ecke"></span>' + Array.from({ length: N }, (_, x) => `<span class="tk-ko">${'ABCDEFGHIJ'[x]}</span>`).join('');
    for (let y = 0; y < N; y++) {
      h += `<span class="tk-ko">${y + 1}</span>`;
      for (let x = 0; x < N; x++) {
        const k = x + ',' + y, sch = getroffen.get(k), klick = art === 'gegner' && meinZug && !sch;
        const istLetzt = letzt && letzt.x === x && letzt.y === y && letzt.p === (art === 'eigen' ? 1 - ich : ich);
        let teil = '';
        if (art === 'eigen' && flotte) { const si = flotte.findIndex(f => zellen(f).some(([a, b]) => a === x && b === y)); if (si >= 0) { const f = flotte[si], idx = f[3] ? x - f[0] : y - f[1]; teil = `<i class="tk-schiff ${f[3] ? 'h' : 'v'} ${idx === 0 ? 'anf' : ''} ${idx === f[2] - 1 ? 'end' : ''} ${ui.wahl === si ? 'gewaehlt' : ''}"></i>`; } }
        if (art === 'gegner' && versenkt.has(k)) teil = '<i class="tk-schiff wrack"></i>';
        h += `<span class="tk-zelle ${sch ? (sch.t ? 'treffer' : 'wasser') : ''} ${versenkt.has(k) ? 'versenkt' : ''} ${istLetzt ? 'letzt' : ''} ${klick ? 'klick' : ''} ${ui.hover === k && art === 'setzen' ? 'hover' : ''}" ${klick || art === 'setzen' ? `data-f="${x},${y}" role="button" tabindex="0"` : ''} aria-label="${'ABCDEFGHIJ'[x]}${y + 1}">${teil}${sch ? (sch.t ? '<b class="tk-boom">✕</b>' : '<b class="tk-platsch"></b>') : ''}</span>`;
      }
    }
    return h + '</div>';
  },
  zeichne(s, ich, ui = {}, flotte) {
    const meinZug = s.am === ich && s.bereit[0] && s.bereit[1] && !schiffe.ende(s);
    if (!s.bereit[ich]) return schiffe.setzen(ui);
    const meineVers = s.schuesse.filter(x => x.p === ich && x.v).length, seineVers = s.schuesse.filter(x => x.p !== ich && x.v).length;
    return `<div class="tk-schiffe">
      <div class="tk-meer-box"><h4>Meer des Gegners <small>${meineVers} von ${FLOTTE.length} versenkt</small></h4>${schiffe.meer('gegner', s, ich, null, ui, meinZug)}</div>
      <div class="tk-meer-box klein"><h4>Deine Flotte <small>${seineVers} verloren</small></h4>${schiffe.meer('eigen', s, ich, flotte, ui, false)}</div>
      ${!s.bereit[1 - ich] ? '<p class="tk-hinweis">Der Gegner stellt noch seine Schiffe auf …</p>' : ''}</div>`;
  },
  /* Aufstellen: ui.f = Flotte (Array mit Schiffen oder null), ui.wahl = Index des gewählten Schiffs, ui.h = waagrecht? */
  setzen(ui) {
    const f = ui.f || FLOTTE.map(() => null), fertig = f.every(Boolean);
    const gesetzt = f.filter(Boolean);
    let h = '<div class="tk-setzen"><div class="tk-meer setzen">' + '<span class="tk-ecke"></span>' + Array.from({ length: N }, (_, x) => `<span class="tk-ko">${'ABCDEFGHIJ'[x]}</span>`).join('');
    const vorschau = ui.hover && ui.wahl != null ? (() => { const [x, y] = ui.hover.split(',').map(Number), s = [x, y, FLOTTE[ui.wahl][1], ui.h !== false]; return { s, ok: passt(f, s, ui.wahl), z: new Set(zellen(s).map(([a, b]) => a + ',' + b)) }; })() : null;
    for (let y = 0; y < N; y++) {
      h += `<span class="tk-ko">${y + 1}</span>`;
      for (let x = 0; x < N; x++) {
        const k = x + ',' + y, si = f.findIndex(s => s && zellen(s).some(([a, b]) => a === x && b === y));
        let teil = ''; if (si >= 0) { const s = f[si], idx = s[3] ? x - s[0] : y - s[1]; teil = `<i class="tk-schiff ${s[3] ? 'h' : 'v'} ${idx === 0 ? 'anf' : ''} ${idx === s[2] - 1 ? 'end' : ''} ${ui.wahl === si ? 'gewaehlt' : ''}"></i>`; }
        h += `<span class="tk-zelle klick ${vorschau && vorschau.z.has(k) ? (vorschau.ok ? 'vorschau' : 'vorschau falsch') : ''}" data-f="${k}" role="button" tabindex="0" aria-label="${'ABCDEFGHIJ'[x]}${y + 1}">${teil}</span>`;
      }
    }
    h += '</div><div class="tk-werft"><h4>Deine Flotte</h4>';
    h += FLOTTE.map(([name, len], i) => `<button type="button" class="tk-werft-s ${ui.wahl === i ? 'on' : ''} ${f[i] ? 'gesetzt' : ''}" data-f="w${i}"><span class="tk-werft-bild">${'<i></i>'.repeat(len)}</span>${name} <small>(${len})</small>${f[i] ? ' ✓' : ''}</button>`).join('');
    h += `<div class="tk-werft-knopf"><button type="button" class="tk-k" data-f="drehen">↻ Drehen (${ui.h === false ? 'senkrecht' : 'waagrecht'})</button><button type="button" class="tk-k" data-f="zufall">🎲 Zufällig</button></div>
      <p class="small">Wähle ein Schiff und klicke ins Meer. Klicke ein gesetztes Schiff an, um es zu verschieben.</p>
      <button type="button" class="tk-k gold gross" data-f="bereit" ${fertig ? '' : 'disabled'}>${fertig ? 'Bereit! ⚓' : `Noch ${FLOTTE.length - gesetzt.length} Schiffe setzen`}</button></div></div>`;
    return h;
  },
  klickSetzen(ui, f) {
    ui = { h: true, f: FLOTTE.map(() => null), wahl: 0, ...ui }; ui.f = [...ui.f];
    if (f === 'drehen') return { ui: { ...ui, h: !ui.h } };
    if (f === 'zufall') { const z = zufallsFlotte(); return { ui: { ...ui, f: z, wahl: null } }; }
    if (f === 'bereit') return ui.f.every(Boolean) ? { ui, flotte: ui.f } : { ui };
    if (f[0] === 'w') return { ui: { ...ui, wahl: +f.slice(1) } };
    const [x, y] = f.split(',').map(Number);
    const si = ui.f.findIndex(s => s && zellen(s).some(([a, b]) => a === x && b === y));
    if (si >= 0 && ui.wahl !== si) { return { ui: { ...ui, wahl: si, h: ui.f[si][3] } }; }
    if (ui.wahl == null) return { ui };
    const neu = [x, y, FLOTTE[ui.wahl][1], ui.h !== false];
    if (!passt(ui.f, neu, ui.wahl)) return { ui, fehler: 'Da passt das Schiff nicht hin (Rand oder zu nah an einem anderen Schiff).' };
    ui.f[ui.wahl] = neu;
    const naechstes = ui.f.findIndex(s => !s);
    return { ui: { ...ui, wahl: naechstes >= 0 ? naechstes : null } };
  },
  klick: (s, ich, ui, f) => { const [x, y] = String(f).split(',').map(Number); return { ui, zug: { x, y } }; }
};

/* =====================================================================
   HANGMAN – Voci aus English und Französisch
   ===================================================================== */
const ohneAkz = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const H_LEBEN = 8;
function hangmanWoerter(sprache, unit) {
  const fachId = sprache === 'en' ? 'english' : 'franzoesisch';
  const f = (window.ZOPAMP_FAECHER || []).find(x => x.id === fachId), t = f && f.themen.find(x => x.id === unit);
  const finde = (o, seen = new Set()) => { if (!o || typeof o !== 'object' || seen.has(o)) return null; seen.add(o); if (o.typ === 'vocitrainer' && Array.isArray(o.woerter)) return o.woerter; for (const k in o) { const r = finde(o[k], seen); if (r) return r; } return null; };
  const voc = (t && finde(t)) || [];
  const out = [];
  for (const v of voc) {
    let w = String(v[0]).replace(/\s*\([^)]*\)/g, '').split(/\s+\/\s+|,\s+|\s+–\s+/)[0].trim();
    let artikel = '';
    const m = sprache === 'fr' && (w.match(/^(l')\s*(.+)$/i) || w.match(/^(les|le|la|une|un|des)\s+(.+)$/i)); if (m) { artikel = m[1]; w = m[2]; }
    if (/[/.!?]/.test(w) || w.length < 3 || w.length > 18 || w.split(' ').length > 2) continue;
    out.push({ wort: w, de: String(v[1]), artikel });
  }
  return out;
}
const hangman = {
  id: 'hangman', name: 'Hangman', icon: ICON_GALGEN, kurz: 'Errate die Voci Buchstabe für Buchstabe.', LEBEN: H_LEBEN,
  regeln: ['Du siehst das deutsche Wort. Errate das Wort auf Englisch oder Französisch Buchstabe für Buchstabe.', `Du hast ${H_LEBEN} Fehlversuche.`, 'Errätst du das Wort, kommt gleich das nächste. Die Runde endet beim ersten Wort, das du nicht errätst.', 'Für die Rangliste zählen die meisten erratenen Wörter in einer Runde.'],
  woerter: hangmanWoerter,
  buchstaben: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  neu: (eintrag) => ({ ...eintrag, geraten: [], fehler: 0 }),
  zeigen(s) { return [...s.wort].map(ch => { const b = ohneAkz(ch).toUpperCase(); return /[A-Z]/.test(b) ? (s.geraten.includes(b) ? ch : null) : ch; }); },
  geloest: s => hangman.zeigen(s).every(x => x !== null),
  verloren: s => s.fehler >= H_LEBEN,
  raten(s, b) { b = b.toUpperCase(); if (s.geraten.includes(b)) return s; const n = { ...s, geraten: [...s.geraten, b] }; if (![...ohneAkz(s.wort).toUpperCase()].includes(b)) n.fehler++; return n; },
  galgen(fehler, verloren) {
    const teile = [
      '<path d="M20 230H150"/>', '<path d="M50 230V20"/>', '<path d="M50 20H150"/>', '<path d="M50 60L90 20"/>', '<path d="M150 20V48"/>',
      '<circle cx="150" cy="70" r="22"/>', '<path d="M150 92V160"/>', '<path d="M150 110L120 140M150 110L180 140M150 160L125 205M150 160L175 205"/>'
    ];
    return `<svg class="tk-galgen ${verloren ? 'aus' : ''}" viewBox="0 0 200 240" aria-hidden="true">${teile.map((t, i) => `<g class="${i < fehler ? 'an' : ''}">${t}</g>`).join('')}</svg>`;
  }
};

/* =====================================================================
   Elo-Wertung (Start 1000, K = 32): aus allen gewerteten Partien in zeitlicher Reihenfolge
   ===================================================================== */
function elo(partien) {
  const r = {}, st = {};
  const z = id => { if (!(id in r)) { r[id] = 1000; st[id] = { s: 0, u: 0, n: 0, partien: 0 }; } };
  for (const p of [...partien].sort((a, b) => String(a.ended_at).localeCompare(String(b.ended_at)))) {
    const [a, b] = p.players; z(a); z(b);
    const ea = 1 / (1 + 10 ** ((r[b] - r[a]) / 400)), sa = p.winner === a ? 1 : p.winner === b ? 0 : 0.5;
    const k = id => st[id].partien < 10 ? 40 : 32;
    const da = Math.round(k(a) * (sa - ea)), db = Math.round(k(b) * ((1 - sa) - (1 - ea)));
    r[a] += da; r[b] += db;
    for (const [id, sc] of [[a, sa], [b, 1 - sa]]) { st[id].partien++; if (sc === 1) st[id].s++; else if (sc === 0) st[id].n++; else st[id].u++; }
    p._delta = { [a]: da, [b]: db };
  }
  return Object.keys(r).map(id => ({ id, elo: r[id], ...st[id] })).sort((x, y) => y.elo - x.elo || y.s - x.s);
}

window.ZOPAMP_TAKTIK = {
  spiele: { vier, muehle, schach, schiffe }, hangman, liste: [vier, muehle, schach, schiffe], elo,
  /* Stellung aus der Zugliste berechnen */
  stellung(spiel, zuege) { const G = this.spiele[spiel]; let s = G.start(); for (const z of zuege || []) s = G.anwenden(s, z); return s; }
};
})();
