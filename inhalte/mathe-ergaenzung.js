/* Team 1 AZ – Mathe 1: Trainingsaufgaben nach den Arbeitsblättern der Kapitel 1–9
   Pro Kapitel vier Aufgaben (Niveau 1–4, Nr. 4). Jede Aufgabe bekommt mit «↻ Neue Zahlen» frische Werte,
   wie die 25 Varianten der Arbeitsblätter. */
(() => {
const M = window.ZoPAmPMathe, { F, T: TX, svg, ohne, koord, netz, wuerfelbau, ansicht, A } = M;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = l => l[Math.floor(Math.random() * l.length)];
const mix = l => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = R(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const rd = x => +x.toFixed(6);
const d = x => String(rd(x)).replace('-', '−').replace('.', ',');            // Zahl mit Komma und echtem Minus
const tz = x => rd(x).toLocaleString('de-CH', { maximumFractionDigits: 6 }).replace('-', '−'); // mit Tausendertrennzeichen
const k = n => n < 0 ? `(${d(n)})` : d(n);                                    // negative Zahl in Klammern
const ggT = (a, b) => b ? ggT(b, a % b) : Math.abs(a), kgV = (a, b) => a * b / ggT(a, b);
const HOCH = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const z = (f, w, a) => ({ f: f.includes('▢') ? f : `${f} =`, w: rd(w), ...(a ? { a } : {}) });
const zeilen = (gen, n) => { const seen = new Set(), out = []; for (let i = 0; out.length < n && i < 400; i++) { const r = gen(out.length); if (!r || seen.has(r.f)) continue; seen.add(r.f); out.push(r); } return out; };
const L = n => n < 0 ? `[[${n}/−${-n}]]` : `[[${n}]]`;
/* Aufgabe mit Generator: erzeugt die Fragen und hängt «Neue Zahlen» an */
const AUF = (n, niv, thema, titel, gen) => {
  window.ZOPAMP_AUFGABE({ id: `ma1-k${n}-${niv}-4`, fach: 'mathe', kapitel: `m1/kap${n}`, thema, niveau: niv, titel, art: 'Übung · neue Zahlen', fragen: gen(),
    variante: () => Object.fromEntries(gen().map((q, i) => [i, q])) });
};

/* ======================= 1 Symmetrie ======================= */
const K1 = { s: 30, xmin: 0, xmax: 10, ymin: 0, ymax: 8 };
const ach = (x1, y1, x2, y2) => ({ pts: [[x1, y1], [x2, y2]], fill: 'none', stroke: F.rot, dash: true });
const NAMEN = ['A', 'B', 'C', 'D'];
const vieleck = (n, ok, xr = [0, 10], yr = [0, 8]) => { for (let t = 0; t < 20000; t++) { const p = Array.from({ length: n }, () => [R(xr[0], xr[1]), R(yr[0], yr[1])]);
  if (new Set(p.map(q => q.join())).size < n || !ok(p)) continue;
  const cx = p.reduce((s, q) => s + q[0], 0) / n, cy = p.reduce((s, q) => s + q[1], 0) / n; p.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
  const fl = p.reduce((s, q, i) => { const r = p[(i + 1) % n]; return s + q[0] * r[1] - r[0] * q[1]; }, 0); if (Math.abs(fl) < 6) continue; return p; } return null; };
const spiegelTab = (frage, p, f, achse, s = K1) => ({ typ: 'tabelle', frage, svg: koord({ ...s, polys: [{ pts: p }, achse], punkte: p.map((q, i) => ({ x: q[0], y: q[1], name: NAMEN[i] })) }),
  kopf: ['Bildpunkt', 'x', 'y'], zeilen: p.map((q, i) => { const [x, y] = f(q); return [NAMEN[i] + "'", L(x), L(y)]; }) });
AUF(1, 1, 'Achsenspiegelung', 'Vieleck an senkrechter Achse spiegeln', () => {
  const a = R(4, 6), p = vieleck(3, p => p.every(q => q[0] < a && 2 * a - q[0] <= 10), [Math.max(0, 2 * a - 10), a - 1]);
  const b = R(3, 5), q = vieleck(4, p => p.every(r => r[1] < b && 2 * b - r[1] <= 8), [0, 10], [Math.max(0, 2 * b - 8), b - 1]);
  return [spiegelTab(`Spiegle das Dreieck an der roten Achse x = ${a}. Gib die Koordinaten der Bildpunkte an.`, p, ([x, y]) => [2 * a - x, y], ach(a, 0, a, 8)),
          spiegelTab(`Spiegle das Viereck an der waagrechten Achse y = ${b}.`, q, ([x, y]) => [x, 2 * b - y], ach(0, b, 10, b))];
});
AUF(1, 2, 'Achsenspiegelung', 'Die Achse geht durch die Figur', () => {
  const a = R(4, 6), p = vieleck(4, p => p.some(q => q[0] < a) && p.some(q => q[0] > a) && p.every(q => 2 * a - q[0] >= 0 && 2 * a - q[0] <= 10), [Math.max(0, 2 * a - 10), Math.min(10, 2 * a)]);
  const b = R(3, 5), q = vieleck(3, p => p.some(r => r[1] < b) && p.some(r => r[1] > b) && p.every(r => 2 * b - r[1] >= 0 && 2 * b - r[1] <= 8), [0, 10], [Math.max(0, 2 * b - 8), Math.min(8, 2 * b)]);
  return [spiegelTab(`Die Spiegelachse x = ${a} schneidet das Viereck. Spiegle trotzdem jeden Punkt einzeln: gleicher Abstand zur Achse, auf der anderen Seite.`, p, ([x, y]) => [2 * a - x, y], ach(a, 0, a, 8)),
          spiegelTab(`Spiegle das Dreieck an der Achse y = ${b}.`, q, ([x, y]) => [x, 2 * b - y], ach(0, b, 10, b))];
});
AUF(1, 3, 'Achsenspiegelung', 'Spiegeln an der Diagonalen y = x', () => {
  const S = { s: 30, xmin: 0, xmax: 8, ymin: 0, ymax: 8 };
  const p = vieleck(3, p => p.every(q => q[0] <= 8 && q[0] > q[1]), [1, 8], [0, 7]);
  return [spiegelTab('Spiegle das Dreieck an der roten Diagonalen (y = x). Tipp: Bei dieser Achse tauschen x und y ihre Plätze.', p, ([x, y]) => [y, x], ach(0, 0, 8, 8), S),
          (() => { const c = R(2, 6), x = R(0, 8), y = R(0, 8); return { typ: 'zahl', frage: `Der Punkt P(${x}|${y}) wird zuerst an der Achse y = ${c} gespiegelt. Welche y-Koordinate hat P'?`, antwort: 2 * c - y, einheit: '' }; })()];
});
AUF(1, 4, 'Achsenspiegelung', 'Spiegelachse finden und doppelt spiegeln', () => {
  const a = R(3, 7), dd = R(1, Math.min(a, 10 - a)), y = R(1, 7), b = R(2, 6), e = R(1, Math.min(b, 8 - b)), x = R(0, 10);
  const a1 = R(1, 4), a2 = a1 + R(1, 3), px = R(0, a1 - 1 >= 0 ? a1 - 1 : 0), py = R(1, 7);
  return [{ typ: 'rechnen', frage: 'Bestimme die Spiegelachse aus Punkt und Bildpunkt.', zeilen: [z(`A(${a - dd}|${y}) ↦ A'(${a + dd}|${y}): Achse x = ▢`, a), z(`B(${x}|${b - e}) ↦ B'(${x}|${b + e}): Achse y = ▢`, b)] },
          { typ: 'zahl', frage: `P(${px}|${py}) wird an der Achse x = ${a1} gespiegelt und das Bild P' danach an der Achse x = ${a2}. Welche x-Koordinate hat P''?`, svg: koord({ ...K1, punkte: [{ x: px, y: py, name: 'P' }], polys: [ach(a1, 0, a1, 8), ach(a2, 0, a2, 8)] }), antwort: px + 2 * (a2 - a1), einheit: '' },
          { typ: 'single', frage: 'Zweimal an zwei parallelen Achsen spiegeln ergibt insgesamt …', optionen: ['*eine Verschiebung um den doppelten Achsenabstand', 'eine Drehung um 180°', 'wieder die Ausgangsfigur', 'eine Spiegelung an der Mitte'] }];
});

/* ======================= 2 Potenzen, Variablen, Teiler ======================= */
AUF(2, 1, 'Potenzen und Regeln', 'Potenzen ausrechnen und schreiben', () => [
  { typ: 'rechnen', frage: 'Rechne aus. Bei Dezimalzahlen: Achte auf die Anzahl Stellen nach dem Komma.', zeilen: zeilen(i => {
    if (i < 3) { const b = R(2, 9), e = P([2, 3]); return b ** e > 999 ? null : z(`${b}${HOCH[e]}`, b ** e); }
    if (i < 5) { const b = R(2, 19) / 10, e = 2; return z(`${d(b)}${HOCH[e]}`, b * b); }
    if (i < 6) { const b = P([0.1, 0.2, 0.3, 0.5]); return z(`${d(b)}³`, b ** 3); }
    const e = R(2, 6); return z(`10${HOCH[e]}`, 10 ** e, tz(10 ** e)); }, 8) },
  { typ: 'rechnen', frage: 'Schreibe als Potenz. Gib den Exponenten an.', zeilen: zeilen(() => { const b = R(2, 9), e = R(3, 6); return z(`${Array(e).fill(b).join(' · ')} = ${b}^▢`, e); }, 3) }
]);
AUF(2, 2, 'Potenzen und Regeln', 'Punkt vor Strich und geschickt rechnen', () => [
  { typ: 'rechnen', frage: 'Beachte: Klammern zuerst, dann Potenzen, dann Punkt vor Strich.', zeilen: zeilen(() => { const a = R(2, 20), b = R(2, 9), c = R(2, 9), s = R(0, 4);
    if (s === 0) return z(`${a} + ${b} · ${c}`, a + b * c);
    if (s === 1) return z(`(${a} + ${b}) · ${c}`, (a + b) * c);
    if (s === 2) return a * 3 < b * c ? null : z(`${a * 3} − ${b} · ${c}`, a * 3 - b * c);
    if (s === 3) return z(`${b * c} : ${b} + ${a}`, c + a);
    return z(`${a} + ${b}² · 2`, a + b * b * 2); }, 6) },
  { typ: 'rechnen', frage: 'Rechne geschickt im Kopf.', zeilen: [
    (() => { const a = R(320, 890), b = P([49, 51, 99, 101, 199]); return z(`${a} − ${b}`, a - b); })(),
    (() => { const q = R(12, 60), m = P([5, 4, 8]), n = P([2, 5, 8]); return z(`${tz(q * m * n * 10)} : ${m * 10} : ${n}`, q); })(),
    (() => { const a = R(11, 49); return z(`4 · ${a} · 25`, 100 * a); })(),
    (() => { const a = R(3, 9), b = P([98, 99, 101, 102]); return z(`${a} · ${b}`, a * b); })()] }
]);
const termAnz = (koef, vars) => { let o = ''; vars.forEach((v, i) => { const c = koef[i]; if (!c) return; const betr = Math.abs(c), t = (betr === 1 && v ? '' : betr) + v;
  o += o ? (c < 0 ? ' − ' : ' + ') + t : (c < 0 ? '−' : '') + t; }); return o || '0'; };
AUF(2, 3, 'Variablen', 'Terme mit Variablen zusammenfassen', () => [
  { typ: 'term', frage: 'Fasse so weit wie möglich zusammen.', zeilen: zeilen(i => {
    const v = P(['x', 'a', 'y', 'b']), teile = Array.from({ length: R(4, 6) }, () => [R(1, 9) * (Math.random() < .3 ? -1 : 1), Math.random() < .55 ? v : '']);
    if (i % 3 === 2) teile.push([R(1, 7), v === 'x' ? 'y' : 'c']);
    const f = teile.map(([c, w], j) => (j ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + (Math.abs(c) === 1 && w ? '' : Math.abs(c)) + w).join('');
    const sv = teile.filter(t => t[1] === v).reduce((s, t) => s + t[0], 0), sc = teile.filter(t => !t[1]).reduce((s, t) => s + t[0], 0), w2 = teile.filter(t => t[1] && t[1] !== v);
    if (!sv || !teile.some(t => !t[1]) || !teile.some(t => t[1] === v)) return null;
    const w = termAnz([sv, w2.reduce((s, t) => s + t[0], 0), sc], [v, w2[0]?.[1] || 'q', '']);
    return { f: f + ' =', w, form: 'summe' }; }, 5) }
]);
const zerlege = n => { const o = {}; for (let p = 2; n > 1; p++) while (n % p === 0) { o[p] = (o[p] || 0) + 1; n /= p; } return o; };
AUF(2, 4, 'Teiler und Primzahlen', 'Primfaktoren, Teiler, ggT und kgV', () => {
  const zahlen = mix([[3, 2, 1], [2, 2, 1], [1, 3, 1], [2, 1, 2], [4, 1, 1], [3, 1, 1], [2, 3, 0], [1, 2, 2], [5, 2, 0]]).slice(0, 3);
  const zn = zahlen.map(([a, b, c]) => 2 ** a * 3 ** b * 5 ** c);
  const tn = P([24, 36, 48, 60, 72, 90, 100]), anzT = Object.values(zerlege(tn)).reduce((s, e) => s * (e + 1), 1);
  const [g1, m1, m2] = [R(3, 12), R(2, 7), R(2, 7)]; const okG = m1 !== m2 && ggT(m1, m2) === 1;
  const p = P([6, 8, 9, 10, 12, 14, 15]), q = P([4, 6, 8, 10, 12, 15, 18, 20]);
  return [
    { typ: 'tabelle', frage: 'Zerlege in Primfaktoren und gib die Exponenten an (Beispiel: 360 = 2³ · 3² · 5¹).', kopf: ['Zahl', 'Exponent von 2', 'Exponent von 3', 'Exponent von 5'], zeilen: zahlen.map((e, i) => [tz(zn[i]), ...e.map(x => `[[${x}]]`)]) },
    { typ: 'rechnen', frage: 'Teiler, ggT und kgV', zeilen: [z(`Anzahl aller Teiler von ${tn} = ▢`, anzT), okG ? z(`ggT(${g1 * m1}, ${g1 * m2})`, g1) : z(`ggT(${2 * 18}, ${2 * 24})`, 12), p === q ? z('kgV(6, 8)', 24) : z(`kgV(${p}, ${q})`, kgV(p, q))] }
  ];
});

/* ======================= 3 Grössen und Prozente ======================= */
const UMR = [
  () => { const m = R(11, 999) / 100; return z(`${d(m)} m = ▢ cm`, m * 100); },
  () => { const c = R(15, 950); return z(`${c} cm = ▢ m`, c / 100); },
  () => { const m = R(120, 9800); return z(`${tz(m)} m = ▢ km`, m / 1000); },
  () => { const mm = R(5, 95); return z(`${mm} mm = ▢ cm`, mm / 10); },
  () => { const g = R(50, 4500); return z(`${tz(g)} g = ▢ kg`, g / 1000); },
  () => { const t = R(11, 95) / 10; return z(`${d(t)} t = ▢ kg`, t * 1000); },
  () => { const l = R(2, 95) / 10; return z(`${d(l)} l = ▢ dl`, l * 10); },
  () => { const ml = R(25, 950); return z(`${ml} ml = ▢ l`, ml / 1000); },
  () => { const cl = R(5, 75); return z(`${cl} cl = ▢ ml`, cl * 10); }
];
AUF(3, 1, 'Grössen und Prozente', 'Längen, Gewichte und Hohlmasse umrechnen', () => [
  { typ: 'rechnen', frage: 'Rechne in die verlangte Einheit um.', zeilen: zeilen(i => UMR[mix([...UMR.keys()])[0]](), 9) }
]);
AUF(3, 2, 'Grössen und Prozente', 'Zeiten und gemischte Grössen', () => [
  { typ: 'rechnen', frage: 'Rechne um.', zeilen: zeilen(i => { const s = i % 7;
    if (s === 0) { const m = R(1, 9), sec = R(5, 59); return z(`${m} min ${sec} s = ▢ s`, m * 60 + sec); }
    if (s === 1) { const h = R(1, 9), m = R(5, 59); return z(`${h} h ${m} min = ▢ min`, h * 60 + m); }
    if (s === 2) { const m = P([15, 30, 45, 6, 12, 24, 36, 48]); return z(`${m} min = ▢ h`, m / 60); }
    if (s === 3) { const kg = R(1, 9), g = R(5, 995); return z(`${kg} kg ${g} g = ▢ kg`, kg + g / 1000); }
    if (s === 4) { const m = R(1, 19), c = R(1, 99); return z(`${m} m ${c} cm = ▢ m`, m + c / 100); }
    if (s === 5) { const l = R(1, 9), dl = R(1, 9); return z(`${l} l ${dl} dl = ▢ l`, l + dl / 10); }
    const tot = R(70, 400); return z(`${tot} s = ▢ min ${tot % 60} s`, Math.floor(tot / 60)); }, 7) }
]);
AUF(3, 3, 'Grössen und Prozente', 'Bruchteile und Prozentanteile', () => [
  { typ: 'rechnen', frage: 'Berechne die Bruchteile und Prozentanteile.', zeilen: zeilen(i => { const s = i % 4;
    if (s === 0) { const n = P([3, 4, 5, 6, 8, 10]), zz = R(1, n - 1), g = n * R(3, 15); return ggT(zz, n) > 1 ? null : z(`${zz}/${n} von ${g}`, g * zz / n); }
    if (s === 1) { const p = P([5, 10, 15, 20, 25, 30, 45, 60, 75]), g = R(2, 30) * 20; return (p * g) % 100 ? null : z(`${p} % von ${g} m = ▢ m`, p * g / 100); }
    if (s === 2) { const [zz, n] = P([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 2], [7, 10], [3, 20], [1, 8]]); return z(`${zz}/${n} = ▢ %`, 100 * zz / n); }
    const p = P([10, 20, 25, 40, 50, 75]), w = R(2, 30) * 4; return (w * 100) % p ? null : z(`${p} % sind ${w} kg. 100 % = ▢ kg`, w * 100 / p); }, 8) }
]);
AUF(3, 4, 'Flächen und Volumen', 'Flächen- und Raummasse umrechnen', () => [
  { typ: 'rechnen', frage: 'Flächenmasse: Umrechnungszahl 100. Raummasse: Umrechnungszahl 1000. 1 dm³ = 1 l.', zeilen: zeilen(i => { const s = i % 8;
    if (s === 0) { const h = R(2, 90), a = R(1, 99); return z(`${h} ha ${a} a = ▢ a`, h * 100 + a); }
    if (s === 1) { const m = R(12, 95) / 10; return z(`${d(m)} m² = ▢ dm²`, m * 100); }
    if (s === 2) { const c = R(150, 9500); return z(`${tz(c)} cm² = ▢ dm²`, c / 100); }
    if (s === 3) { const km = R(12, 95) / 10; return z(`${d(km)} km² = ▢ ha`, km * 100); }
    if (s === 4) { const dm = R(2, 90), c = R(1, 999); return z(`${dm} dm³ ${c} cm³ = ▢ dm³`, dm + c / 1000); }
    if (s === 5) { const l = R(120, 950); return z(`${l} l = ▢ m³`, l / 1000); }
    if (s === 6) { const m = R(11, 95) / 10; return z(`${d(m)} m³ = ▢ l`, m * 1000); }
    const mio = R(120, 950); return z(`${mio} Mio. m³ = ▢ km³`, mio / 1000); }, 8) }
]);

/* ======================= 4 Körper und Netze ======================= */
/* Würfel über das Netz abrollen: gültig, wenn alle 6 Felder verschiedene Würfelflächen treffen */
const istWuerfelnetz = zellen => { const key = c => c.join(), set = new Set(zellen.map(key)), seen = new Map([[key(zellen[0]), { u: 0, o: 1, n: 2, s: 3, w: 4, e: 5 }]]), todo = [zellen[0]];
  while (todo.length) { const c = todo.pop(), st = seen.get(key(c));
    [[1, 0, s => ({ ...s, u: s.e, e: s.o, o: s.w, w: s.u })], [-1, 0, s => ({ ...s, u: s.w, w: s.o, o: s.e, e: s.u })], [0, 1, s => ({ ...s, u: s.s, s: s.o, o: s.n, n: s.u })], [0, -1, s => ({ ...s, u: s.n, n: s.o, o: s.s, s: s.u })]]
      .forEach(([dx, dy, f]) => { const nb = [c[0] + dx, c[1] + dy]; if (set.has(key(nb)) && !seen.has(key(nb))) { seen.set(key(nb), f(st)); todo.push(nb); } }); }
  return seen.size === 6 && new Set([...seen.values()].map(s => s.u)).size === 6; };
const zufallsSechsling = () => { for (;;) { const c = [[R(1, 3), R(1, 2)]], key = q => q.join();
  while (c.length < 6) { const b = P(c), [dx, dy] = P([[1, 0], [-1, 0], [0, 1], [0, -1]]), nb = [b[0] + dx, b[1] + dy];
    if (nb[0] < 0 || nb[0] > 4 || nb[1] < 0 || nb[1] > 3 || c.some(q => key(q) === key(nb))) continue; c.push(nb); }
  const mx = Math.min(...c.map(q => q[0])), my = Math.min(...c.map(q => q[1])); return c.map(([x, y]) => [x - mx, y - my]); } };
const netzReihe = nets => svg(nets.length * 200, 200, nets.map((zl, i) => `<g transform="translate(${i * 200 + 4} 6)">${ohne(netz(zl, { a: 30 }))}</g>${TX(i * 200 + 90, 194, NAMEN[i], 'text-anchor="middle" font-weight="700"')}`).join(''), 'Vier Netze');
AUF(4, 1, 'Körper und Netze', 'Ist das ein Würfelnetz?', () => {
  const ja = [], nein = []; while (ja.length < 2 || nein.length < 2) { const s = zufallsSechsling(); if (Math.max(...s.map(q => q[0])) > 4 || Math.max(...s.map(q => q[1])) > 4) continue; (istWuerfelnetz(s) ? ja : nein).push(s); }
  const netze = mix([...ja.slice(0, 2).map(n => [n, true]), ...nein.slice(0, 2).map(n => [n, false])]);
  return [{ typ: 'rf', frage: 'Lässt sich das Netz zu einem Würfel falten? Stell dir vor, wie die Quadrate hochklappen.', svg: netzReihe(netze.map(n => n[0])), svgBreit: true, aussagen: netze.map(([, ok], i) => [`Netz ${NAMEN[i]} ist ein Würfelnetz.`, ok]) }];
});
const vorne = h => h[0].map((_, i) => Math.max(...h.map(r => r[i])));
const rechts = h => h.map(r => Math.max(...r)).reverse();
AUF(4, 2, 'Körper und ihre Ansichten', 'Würfelgebäude zählen und ansehen', () => {
  const h = Array.from({ length: 2 }, () => Array.from({ length: 3 }, () => R(1, 3))), v = vorne(h), r = rechts(h);
  return [{ typ: 'zahl', frage: 'Aus wie vielen Würfeln besteht das Gebäude? (Es gibt keine versteckten Lücken.)', svg: wuerfelbau(h), antwort: h.flat().reduce((s, x) => s + x, 0), einheit: 'Würfel' },
    { typ: 'tabelle', frage: 'Vorderansicht (vorne = links unten im Bild, die roten Flächen): Wie hoch ist jede Spalte, von links nach rechts?', kopf: ['Spalte', '1', '2', '3'], zeilen: [['Höhe', ...v.map(x => `[[${x}]]`)]] },
    { typ: 'zahl', frage: 'Wie viele Quadrate siehst du insgesamt in der Ansicht von rechts (dunkelrote Seite)?', antwort: r.reduce((s, x) => s + x, 0), einheit: '' }];
});
const KIPP = { rechts: s => ({ o: 7 - s.r, v: s.v, r: s.o }), links: s => ({ o: s.r, v: s.v, r: 7 - s.o }), vorne: s => ({ o: 7 - s.v, v: s.o, r: s.r }), hinten: s => ({ o: s.v, v: 7 - s.o, r: s.r }) };
const isoWuerfel = s => { const c = 52, h = 30, a = 60, ox = 80, oy = 40, pt = p => p.map(q => q.join(',')).join(' ');
  const top = [[ox, oy], [ox + c, oy + h], [ox, oy + 2 * h], [ox - c, oy + h]], li = [[ox - c, oy + h], [ox, oy + 2 * h], [ox, oy + 2 * h + a], [ox - c, oy + h + a]], re = [[ox, oy + 2 * h], [ox + c, oy + h], [ox + c, oy + h + a], [ox, oy + 2 * h + a]];
  return svg(170, 180, `<polygon points="${pt(top)}" fill="#fff4d0" stroke="#222" stroke-width="2"/><polygon points="${pt(li)}" fill="#f5c9c2" stroke="#222" stroke-width="2"/><polygon points="${pt(re)}" fill="#e0a39a" stroke="#222" stroke-width="2"/>
    ${TX(ox, oy + h + 7, s.o, 'text-anchor="middle" font-size="22" font-weight="700"')}${TX(ox - c / 2, oy + 1.5 * h + a / 2 + 7, s.v, 'text-anchor="middle" font-size="22" font-weight="700"')}${TX(ox + c / 2, oy + 1.5 * h + a / 2 + 7, s.r, 'text-anchor="middle" font-size="22" font-weight="700"')}
    ${TX(ox - c / 2, 170, 'vorne', 'text-anchor="middle" font-size="11"')}${TX(ox + c / 2, 170, 'rechts', 'text-anchor="middle" font-size="11"')}`, 'Spielwürfel');
};
AUF(4, 3, 'Körper und Netze', 'Spielwürfel kippen', () => {
  const start = P([{ o: 1, v: 2, r: 3 }, { o: 2, v: 1, r: 4 }, { o: 3, v: 2, r: 6 }, { o: 5, v: 1, r: 3 }, { o: 6, v: 3, r: 5 }, { o: 4, v: 5, r: 1 }]);
  const fr = []; [1, 2, 3].forEach(n => { const folge = Array.from({ length: n }, () => P(Object.keys(KIPP))); const e = folge.reduce((s, r) => KIPP[r](s), start);
    fr.push({ typ: 'tabelle', frage: `${n > 1 ? 'Starte wieder mit dem Würfel im Bild. ' : ''}Der Würfel wird ${folge.map(r => 'nach ' + r).join(', dann ')} gekippt. Welche Zahlen siehst du danach? (Gegenüberliegende Seiten ergeben zusammen 7.)`, ...(n === 1 ? { svg: isoWuerfel(start) } : {}), kopf: ['oben', 'vorne', 'rechts'], zeilen: [[`[[${e.o}]]`, `[[${e.v}]]`, `[[${e.r}]]`]] }); });
  return fr;
});
const minMax = (f, s) => { let mn = Infinity, mx = 0; const n = f.length * s.length, H = Math.max(...f, ...s);
  for (let c = 0; c < (H + 1) ** n; c++) { let t = c; const g = []; for (let i = 0; i < n; i++) { g.push(t % (H + 1)); t = Math.floor(t / (H + 1)); }
    const ok = f.every((v, i) => Math.max(...s.map((_, j) => g[j * f.length + i])) === v) && s.every((v, j) => Math.max(...f.map((_, i) => g[j * f.length + i])) === v);
    if (ok) { const sum = g.reduce((a, b) => a + b, 0); mn = Math.min(mn, sum); mx = Math.max(mx, sum); } }
  return [mn, mx]; };
AUF(4, 4, 'Körper und ihre Ansichten', 'Körper aus Ansichten bauen', () => {
  for (;;) { const f = Array.from({ length: 3 }, () => R(1, 3)), s = Array.from({ length: 2 }, () => R(1, 3)); if (Math.max(...f) !== Math.max(...s)) continue;
    const [mn, mx] = minMax(f, s); if (mn === mx) continue;
    return [{ typ: 'rechnen', frage: 'Ein Gebäude steht auf einem Grundriss mit 3 × 2 Feldern. Du kennst nur die Ansicht von vorne und von rechts.', svg: svg(330, 140, `<g transform="translate(10 10)">${ohne(ansicht(f, { titel: 'von vorne' }))}</g><g transform="translate(180 10)">${ohne(ansicht(s, { titel: 'von rechts' }))}</g>`, 'Zwei Ansichten'),
      zeilen: [z('Mindestens ▢ Würfel', mn), z('Höchstens ▢ Würfel', mx)] }]; }
});

/* ======================= 5 Wahrscheinlichkeit ======================= */
AUF(5, 1, 'Relative Häufigkeit', 'Relative Häufigkeit berechnen', () => {
  const n = R(30, 90) * 10, kk = Math.round(n * (0.4 + Math.random() * 0.25)), g = ggT(kk, n);
  const n2 = P([50, 200, 250, 400, 500]), k2 = R(5, n2 / 2);
  return [{ typ: 'rechnen', frage: `Eine Münze wurde ${n}-mal geworfen. ${kk}-mal fiel «Zahl».`, zeilen: [z(`Relative Häufigkeit gekürzt: Zähler = ▢`, kk / g), z('Nenner = ▢', n / g), z('in Prozent, auf eine Dezimale gerundet = ▢ %', Math.round(1000 * kk / n) / 10)] },
    { typ: 'rechnen', frage: `Bei ${n2} Würfen mit einem Reissnagel lag er ${k2}-mal auf dem Rücken.`, zeilen: [z('Relative Häufigkeit in % = ▢ %', 100 * k2 / n2)] }];
});
AUF(5, 2, 'Zufall und Wahrscheinlichkeit', 'Erwartete Häufigkeit', () => {
  const n = R(2, 12) * 60, s = R(4, 10), w = R(1, s - 1), m = R(4, 20) * s;
  return [{ typ: 'rechnen', frage: 'Wie oft erwartest du das Ereignis ungefähr?', zeilen: [
    z(`Würfel, ${n} Würfe: Augenzahl 6 ▢-mal`, n / 6), z(`Würfel, ${n} Würfe: gerade Augenzahl ▢-mal`, n / 2), z(`Würfel, ${n} Würfe: Augenzahl grösser als 4 ▢-mal`, n / 3),
    z(`Glücksrad mit ${s} gleich grossen Feldern, davon ${w} rot, ${m} Drehungen: rot ▢-mal`, m * w / s)] }];
});
AUF(5, 3, 'Mehrstufige Experimente', 'Augensumme bei zwei Würfeln', () => {
  const sums = mix([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4).sort((a, b) => a - b), anz = s => 6 - Math.abs(7 - s);
  return [{ typ: 'tabelle', frage: 'Zwei Würfel werden geworfen. Es gibt 6 · 6 = 36 gleich wahrscheinliche Ergebnisse. Wie viele davon ergeben die Augensumme?', kopf: ['Augensumme', 'Anzahl Ergebnisse'], zeilen: sums.map(s => [String(s), `[[${anz(s)}]]`]) },
    { typ: 'rechnen', frage: 'Gib die Wahrscheinlichkeit als Bruch an (z. B. 5/36).', zeilen: sums.slice(0, 2).map(s => z(`P(Augensumme ${s})`, anz(s) / 36, `${anz(s)}/36`)) }];
});
AUF(5, 4, 'Mehrstufige Experimente', 'Ziehen aus der Urne', () => {
  const r = R(2, 6), b = R(2, 6), n = r + b;
  const mit = r * r / (n * n), ohne_ = r * (r - 1) / (n * (n - 1)), versch = 2 * r * b / (n * (n - 1));
  const kuerz = (a, c) => { const g = ggT(a, c); return `${a / g}/${c / g}`; };
  return [{ typ: 'rechnen', frage: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es werden zwei Kugeln gezogen. Gib die Wahrscheinlichkeiten als Bruch an.`, zeilen: [
    z('1. Kugel rot', r / n, kuerz(r, n)), z('zweimal rot, mit Zurücklegen', mit, kuerz(r * r, n * n)), z('zweimal rot, ohne Zurücklegen', ohne_, kuerz(r * (r - 1), n * (n - 1))), z('verschiedene Farben, ohne Zurücklegen', versch, kuerz(2 * r * b, n * (n - 1)))] }];
});

/* ======================= 6 Negative Zahlen ======================= */
const gz = (a, b) => R(a, b) || 1;
AUF(6, 1, 'Grundoperationen', 'Ganze Zahlen addieren und subtrahieren', () => [
  { typ: 'rechnen', frage: 'Rechne. Tipp: «minus minus» wird zu «plus».', zeilen: zeilen(i => { const a = gz(-60, 60), b = gz(-60, 60), op = i % 2 ? '−' : '+'; return z(`${d(a)} ${op} ${k(b)}`, op === '+' ? a + b : a - b); }, 8) },
  { typ: 'rechnen', frage: 'Ergänze.', zeilen: zeilen(() => { const a = gz(-30, 30), x = gz(-30, 30); return z(`${d(a)} + ▢ = ${d(a + x)}`, x); }, 3) }
]);
const mauerZahl = (n, lo, hi) => { const reihen = [Array.from({ length: n }, () => gz(lo, hi))]; while (reihen.at(-1).length > 1) { const r = reihen.at(-1); reihen.push(r.slice(1).map((v, i) => r[i] + v)); } return reihen; };
AUF(6, 2, 'Grundoperationen', 'Rechenmauern mit negativen Zahlen', () => {
  const m1 = mauerZahl(4, -15, 15), m2 = mauerZahl(4, -20, 20);
  return [{ typ: 'mauer', frage: 'Fülle die Rechenmauer aus.', mauer: m1, offen: ['1-0', '1-1', '1-2', '2-0', '2-1', '3-0'] },
          { typ: 'mauer', frage: 'Hier fehlen auch Steine unten. Rechne rückwärts: Unterer Stein = oberer Stein − Nachbarstein.', mauer: m2, offen: ['0-1', '0-3', '1-0', '2-1', '3-0'] }];
});
AUF(6, 3, 'Grundoperationen', 'Multiplizieren, Dividieren, Potenzen', () => [
  { typ: 'rechnen', frage: 'Vorzeichenregel: Gleiche Vorzeichen ergeben plus, verschiedene minus.', zeilen: zeilen(i => { const a = gz(-12, 12), b = gz(-12, 12), s = i % 4;
    if (s === 0) return z(`${d(a)} · ${k(b)}`, a * b);
    if (s === 1) return z(`${d(a * b)} : ${k(b)}`, a);
    if (s === 2) { const c = R(2, 9), e = P([2, 3]); return Math.random() < .5 ? z(`(−${c})${HOCH[e]}`, (-c) ** e) : z(`−${c}${HOCH[e]}`, -(c ** e)); }
    const c = R(2, 9), e = R(2, 6); return z(`(−${c})² − ${e}²`, c * c - e * e); }, 8) }
]);
AUF(6, 4, 'Grundoperationen', 'Gemischt rechnen und Termmauern', () => {
  const x = ['x', 'y'], basis = [[R(1, 5), 0, gz(-8, 8)], [0, R(1, 4), gz(-6, 6)], [R(-3, 3) || 2, R(1, 3), 0]];
  const anz = ([a, b, c]) => termAnz([a, b, c], ['x', 'y', '']);
  const reihen = [basis]; while (reihen.at(-1).length > 1) { const r = reihen.at(-1); reihen.push(r.slice(1).map((v, i) => v.map((q, j) => q + r[i][j]))); }
  return [
    { typ: 'rechnen', frage: 'Punkt vor Strich, auch mit negativen Zahlen.', zeilen: zeilen(i => { const a = gz(-20, 20), b = gz(-9, 9), c = gz(-9, 9), s = i % 3;
      if (s === 0) return z(`${d(a)} − ${k(b)} · ${k(c)}`, a - b * c);
      if (s === 1) return z(`${d(a)} − ${k(b * c * 10)} : ${k(c)}`, a - b * 10);
      return z(`(${d(a)} + ${k(b)}) · ${k(c)}`, (a + b) * c); }, 6) },
    { typ: 'mauer', frage: 'Termmauer: Fasse die Terme zusammen (z. B. 3x + 2y − 4).', mauer: reihen.map(r => r.map(anz)), offen: ['1-0', '1-1', '2-0'] }
  ];
});

/* ======================= 7 Vierecke und Dreiecke ======================= */
AUF(7, 1, 'Vierecke', 'Parallelogramm und Drachen', () => [
  { typ: 'rechnen', frage: 'Achtung: Nicht jede Angabe wird gebraucht! Parallelogramm: A = g · h. Drachen: A = e · f : 2.', zeilen: zeilen(i => {
    if (i % 2 === 0) { const g = R(4, 15), h = R(3, 12), b = h + R(1, 5); return z(`Parallelogramm a = ${g} cm, d = ${b} cm, hₐ = ${h} cm: A = ▢ cm²`, g * h); }
    const e = R(4, 16), f = R(3, 14) * 2; return z(`Drachen e = ${e} cm, f = ${f} cm, a = ${Math.ceil(Math.max(e, f) / 1.4)} cm: A = ▢ cm²`, e * f / 2); }, 6) }
]);
AUF(7, 2, 'Vierecke', 'Trapeze', () => [
  { typ: 'rechnen', frage: 'Trapez: A = (a + c) : 2 · h = m · h (m = Mittellinie).', zeilen: zeilen(i => { const a = R(6, 20), c = R(2, a - 2), h = R(2, 12);
    if ((a + c) % 2 && h % 2) return null;
    if (i % 3 === 2) { const m = (a + c) / 2; return z(`Mittellinie m = ${d(m)} cm, h = ${h} cm: A = ▢ cm²`, m * h); }
    return z(`a = ${a} cm, c = ${c} cm, h = ${h} cm: A = ▢ cm²`, (a + c) / 2 * h); }, 6) }
]);
AUF(7, 3, 'Dreiecke', 'Winkel im Dreieck', () => [
  { typ: 'rechnen', frage: 'Die Winkelsumme im Dreieck beträgt 180°. Im gleichschenkligen Dreieck sind die Basiswinkel gleich gross.', zeilen: zeilen(i => { const s = i % 3;
    if (s === 0) { const a = R(20, 100), b = R(20, 150 - a); return z(`α = ${a}°, β = ${b}°: γ = ▢ °`, 180 - a - b); }
    if (s === 1) { const g = R(10, 80) * 2; return z(`gleichschenklig, Spitzenwinkel γ = ${g}°: Basiswinkel α = ▢ °`, (180 - g) / 2); }
    const b = R(20, 85); return z(`gleichschenklig, Basiswinkel β = ${b}°: Spitzenwinkel γ = ▢ °`, 180 - 2 * b); }, 6) }
]);
AUF(7, 4, 'Dreiecke', 'Fehlende Grössen bei Flächen', () => [
  { typ: 'rechnen', frage: 'Rückwärts rechnen: Die Fläche ist gegeben. Berechne die fehlende Grösse.', zeilen: zeilen(i => { const s = i % 4;
    if (s === 0) { const g = R(3, 15), h = R(2, 12); return z(`Parallelogramm A = ${g * h} cm², g = ${g} cm: h = ▢ cm`, h); }
    if (s === 1) { const g = R(3, 16), h = R(2, 12); return (g * h) % 2 ? null : z(`Dreieck A = ${g * h / 2} cm², g = ${g} cm: h = ▢ cm`, h); }
    if (s === 2) { const e = R(4, 16), f = R(2, 14); return (e * f) % 2 ? null : z(`Drachen A = ${e * f / 2} cm², e = ${e} cm: f = ▢ cm`, f); }
    const a = R(6, 18), c = R(2, a - 2), h = R(2, 10); return ((a + c) * h) % 2 ? null : z(`Trapez A = ${(a + c) * h / 2} cm², a = ${a} cm, c = ${c} cm: h = ▢ cm`, h); }, 8) }
]);

/* ======================= 8 Terme und Gleichungen ======================= */
const lin = (a, b, v = 'x') => termAnz([a, b], [v, '']);
AUF(8, 1, 'Terme', 'Terme vereinfachen', () => [
  { typ: 'term', frage: 'Vereinfache so weit wie möglich.', zeilen: zeilen(i => { const v = P(['x', 'a', 't']), s = i % 3;
    if (s === 0) { const a = R(2, 9), b = gz(-9, 9), c = gz(-9, 9), e = gz(-9, 9); const f = `${a}${v} ${b < 0 ? '−' : '+'} ${Math.abs(b)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}${v} ${e < 0 ? '−' : '+'} ${Math.abs(e)}`;
      return a + c === 0 ? null : { f: f + ' =', w: lin(a + c, b + e, v), form: 'summe' }; }
    if (s === 1) { const a = R(2, 9), b = R(2, 9); return { f: `${a} · ${b}${v} =`, w: `${a * b}${v}`, form: 'summe' }; }
    const a = R(2, 9), b = R(2, 6); return { f: `${a}${v} · ${b}${v} =`, w: `${a * b}${v}²`, form: 'summe' }; }, 6) }
]);
AUF(8, 2, 'Terme', 'Ausmultiplizieren und Ausklammern', () => [
  { typ: 'term', frage: 'Multipliziere aus und vereinfache.', zeilen: zeilen(i => { const a = P([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = R(1, 7), c = gz(-9, 9), v = P(['x', 'a']);
    return { f: `${d(a)}(${b}${v} ${c < 0 ? '−' : '+'} ${Math.abs(c)}) =`, w: lin(a * b, a * c, v), form: 'summe' }; }, 3) },
  { typ: 'term', frage: 'Klammere den grössten gemeinsamen Faktor aus (Beispiel: 12x + 18 = 6(2x + 3)).', zeilen: zeilen(() => { const g = R(2, 9), b = R(1, 7), c = gz(-9, 9), v = P(['x', 'y']);
    if (ggT(b, Math.abs(c)) !== 1) return null; return { f: `${lin(g * b, g * c, v)} =`, w: `${g}(${lin(b, c, v)})`, form: 'faktor', k: g }; }, 3) }
]);
const gleichung = () => { for (;;) { const x = gz(-9, 12), a = R(2, 9), c = R(1, 9), b = gz(-20, 20); if (a === c) continue; const dd = a * x + b - c * x;
  return { f: `${lin(a, b)} = ${lin(c, dd)}   x = ▢`, w: x }; } };
AUF(8, 3, 'Gleichungen', 'Gleichungen lösen', () => [
  { typ: 'rechnen', frage: 'Löse die Gleichungen. Mache die Probe im Kopf.', zeilen: zeilen(i => { if (i < 3) { const x = gz(-9, 15), a = R(2, 9), b = gz(-20, 20); return { f: `${lin(a, b)} = ${d(a * x + b)}   x = ▢`, w: x }; } return gleichung(); }, 6) }
]);
AUF(8, 4, 'Gleichungen', 'Gleichungen mit Klammern', () => [
  { typ: 'rechnen', frage: 'Löse zuerst die Klammern auf, dann die Gleichung.', zeilen: zeilen(i => { const x = gz(-8, 10), v = P(['x', 't', 'w']);
    if (i % 2 === 0) { const a = R(2, 6), b = R(1, 6), c = R(2, 4), e = gz(-12, 12), rhs = a * (b + c * x) + e; return { f: `${rhs} = ${a}(${b} + ${c}${v}) ${e < 0 ? '−' : '+'} ${Math.abs(e)}   ${v} = ▢`, w: x }; }
    const a = R(2, 5), b = gz(-6, 6), c = R(2, 5), dd = gz(-6, 6); if (a === c) return null; const e = a * (x + b) - c * (x + dd);
    return { f: `${a}(${v} ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${c}(${v} ${dd < 0 ? '−' : '+'} ${Math.abs(dd)}) ${e < 0 ? '−' : '+'} ${Math.abs(e)}   ${v} = ▢`, w: x }; }, 4) },
  { typ: 'term', frage: 'Dividiere und vereinfache.', zeilen: zeilen(() => { const a = gz(-9, 9), b = gz(-6, 6), v = P(['a', 'x']); return { f: `${d(a * b)}${v}² : ${k(b)}${v} =`.replace(`: (${d(b)})${v}`, `: (${d(b)}${v})`), w: `${a}${v}`, form: 'summe' }; }, 2) }
]);

/* ======================= 9 Volumen und Oberfläche ======================= */
AUF(9, 1, 'Volumen', 'Volumen von Würfel und Quader', () => [
  { typ: 'rechnen', frage: 'V = a · a · a (Würfel), V = l · b · h (Quader). 1 dm³ = 1 Liter.', zeilen: zeilen(i => { const s = i % 3;
    if (s === 0) { const a = R(2, 12); return z(`Würfel a = ${a} cm: V = ▢ cm³`, a ** 3); }
    if (s === 1) { const l = R(2, 15), b = R(2, 10), h = R(2, 10); return z(`Quader ${l} cm × ${b} cm × ${h} cm: V = ▢ cm³`, l * b * h); }
    const l = R(3, 12) * 10, b = R(2, 8) * 10, h = R(2, 6) * 10; return z(`Aquarium ${l} cm × ${b} cm × ${h} cm: ▢ Liter`, l * b * h / 1000); }, 6) }
]);
AUF(9, 2, 'Volumen', 'Fehlende Kante berechnen', () => [
  { typ: 'rechnen', frage: 'Das Volumen ist gegeben. Berechne die fehlende Kante.', zeilen: zeilen(i => { const l = R(2, 15), b = R(2, 10), h = R(2, 12), s = i % 3;
    if (s === 0) return z(`V = ${l * b * h} cm³, l = ${l} cm, b = ${b} cm: h = ▢ cm`, h);
    if (s === 1) { const a = R(2, 10); return z(`Würfel V = ${tz(a ** 3)} cm³: a = ▢ cm`, a); }
    return z(`V = ${d(l * b * h / 1000)} Liter, l = ${l} cm, h = ${h} cm: b = ▢ cm`, b); }, 6) }
]);
AUF(9, 3, 'Oberfläche', 'Oberfläche von Quadern', () => [
  { typ: 'rechnen', frage: 'O = 2 · (l · b + l · h + b · h). Würfel: O = 6 · a · a.', zeilen: zeilen(i => { const l = R(2, 12), b = R(2, 9), h = R(2, 9), s = i % 3;
    if (s === 0) return z(`Quader ${l} cm × ${b} cm × ${h} cm: O = ▢ cm²`, 2 * (l * b + l * h + b * h));
    if (s === 1) { const a = R(2, 12); return z(`Würfel a = ${a} cm: O = ▢ cm²`, 6 * a * a); }
    return z(`Quader O = ${2 * (l * b + l * h + b * h)} cm², l = ${l} cm, b = ${b} cm: h = ▢ cm`, h); }, 6) }
]);
const oberflaeche = h => { const rows = h.length, cols = h[0].length, H = (j, i) => (j < 0 || i < 0 || j >= rows || i >= cols) ? 0 : h[j][i]; let o = 0;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { if (!h[j][i]) continue; o += 2; [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dj, di]) => { o += Math.max(0, h[j][i] - H(j + dj, i + di)); }); } return o; };
AUF(9, 4, 'Oberfläche', 'Zusammengesetzte Körper', () => {
  const a = P([1, 2, 3]), h = Array.from({ length: 2 }, () => Array.from({ length: 3 }, () => R(1, 3))), n = h.flat().reduce((s, x) => s + x, 0), o = oberflaeche(h);
  const L = R(4, 10), B = R(3, 8), Hh = R(3, 8), e = R(1, L - 2), f = R(1, Hh - 1);
  return [{ typ: 'rechnen', frage: `Der Körper besteht aus Würfeln mit ${a} cm Kantenlänge (keine versteckten Lücken).`, svg: wuerfelbau(h), zeilen: [z('Volumen V = ▢ cm³', n * a ** 3), z('Oberfläche O = ▢ cm²', o * a * a)] },
    { typ: 'rechnen', frage: `Aus einem Quader ${L} cm × ${B} cm × ${Hh} cm wird an einer oberen Kante eine Stufe über die ganze Breite (${B} cm) herausgesägt: ${e} cm lang und ${f} cm hoch.`, zeilen: [z('Volumen des Restkörpers = ▢ cm³', L * B * Hh - e * B * f), z('Oberfläche des Restkörpers = ▢ cm²', 2 * (L * B + L * Hh + B * Hh))] },
    { typ: 'single', frage: 'Warum bleibt die Oberfläche bei der herausgesägten Stufe gleich gross?', optionen: ['*Die zwei neuen Flächen ersetzen genau die weggesägten Stücke der Deck- und Seitenfläche.', 'Weil das Volumen gleich bleibt.', 'Weil man nur eine Kante wegnimmt.', 'Sie bleibt nicht gleich, sie wird kleiner.'] }];
});
})();
