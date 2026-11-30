/* ZoPAmP – Mathe: gemeinsame Zeichenhilfen und Ordnerstruktur für Mathematik 1
   (Gliederung nach dem Lehrmittel «Mathematik 1 Sekundarstufe I», LMVZ) */
(() => {
const ma = window.ZOPAMP_FAECHER.find(f => f.id === 'mathe');
const NIV4 = ['Grundlagen', 'Einstieg', 'Mittel', 'Anspruchsvoll'];
const TITEL = ['Symmetrie', 'Potenzen, Variablen und Teiler', 'Daten, Grössen und Prozente', 'Körper, Netze und Ansichten', 'Regelmässigkeiten des Zufalls', 'Negative Zahlen und Koordinaten', 'Vierecke und Dreiecke', 'Terme und Gleichungen', 'Körper, Volumen und Oberfläche'];
const m1 = { id: 'm1', titel: 'Mathematik 1', aufgaben: [], unterkapitel: TITEL.map((t, k) => ({ id: `kap${k + 1}`, titel: `${k + 1} ${t}`, niveaus: NIV4, aufgaben: [] })) };
m1.unterkapitel.unshift({ id: 'kap0', titel: '0 Kopfrechnen', niveaus: ['Grundlagen', 'Mittel', 'Anspruchsvoll'], aufgaben: [] });
ma.themen = [m1, { id: 'sprint', titel: 'Ghost Race', sprint: 'mathe', aufgaben: [] }];

const F = { rot: '#d42a1f', gold: '#e0a800', grau: '#6b6b6b', tinte: '#111', blau: '#3b6fd8', gruen: '#3f9a52', lila: '#7a4fa0', hell: '#f6f3ec' };
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="Arial" font-size="14" fill="#111" ${o}>${t}</text>`;
const svg = (w, h, inhalt, label = 'Grafik') => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><rect width="${w}" height="${h}" rx="8" fill="#fbfaf6"/>${inhalt}</svg>`;
const ohne = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');

/* Karopapier mit Figuren in Gitterkoordinaten (x nach rechts, y nach unten) */
function karo({ cols = 16, rows = 10, s = 26, figuren = [], achsen = [], punkte = [], label = 'Karopapier' }) {
  const ox = 10, oy = 10, W = cols * s + 20, H = rows * s + 20, X = x => ox + x * s, Y = y => oy + y * s;
  let o = '';
  for (let c = 0; c <= cols; c++) o += `<path d="M${X(c)} ${oy}V${Y(rows)}" stroke="#dcd6c8"/>`;
  for (let r = 0; r <= rows; r++) o += `<path d="M${ox} ${Y(r)}H${X(cols)}" stroke="#dcd6c8"/>`;
  figuren.forEach(f => { o += `<polygon points="${f.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${f.fill || 'rgba(59,111,216,.25)'}" stroke="${f.stroke || F.blau}" stroke-width="2.5" ${f.dash ? 'stroke-dasharray="6 4"' : ''}/>`; });
  achsen.forEach(([x1, y1, x2, y2]) => { o += `<path d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}" stroke="${F.rot}" stroke-width="2.5" stroke-dasharray="10 5"/>`; });
  punkte.forEach(p => { o += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${p.farbe || F.rot}"/>${p.name ? T(X(p.x) + 7, Y(p.y) - 7, p.name, 'font-weight="700"') : ''}`; });
  return svg(W, H, o, label);
}
/* Koordinatensystem */
function koord({ xmin = -5, xmax = 5, ymin = -5, ymax = 5, s = 34, punkte = [], polys = [], label = 'Koordinatensystem', beschrift = true }) {
  const W = (xmax - xmin) * s + 60, H = (ymax - ymin) * s + 60, X = x => 30 + (x - xmin) * s, Y = y => 30 + (ymax - y) * s;
  let o = '';
  for (let x = xmin; x <= xmax; x++) o += `<path d="M${X(x)} ${Y(ymin)}V${Y(ymax)}" stroke="#e2ddd2"/>`;
  for (let y = ymin; y <= ymax; y++) o += `<path d="M${X(xmin)} ${Y(y)}H${X(xmax)}" stroke="#e2ddd2"/>`;
  if (ymin <= 0 && ymax >= 0) o += `<path d="M${X(xmin)} ${Y(0)}H${X(xmax) + 14}" stroke="#111" stroke-width="2"/><path d="M${X(xmax) + 14} ${Y(0) - 6}l12 6-12 6z" fill="#111"/>${T(X(xmax) + 10, Y(0) + 22, 'x', 'font-style="italic"')}`;
  if (xmin <= 0 && xmax >= 0) o += `<path d="M${X(0)} ${Y(ymin)}V${Y(ymax) - 14}" stroke="#111" stroke-width="2"/><path d="M${X(0) - 6} ${Y(ymax) - 14}l6-12 6 12z" fill="#111"/>${T(X(0) + 10, Y(ymax) - 10, 'y', 'font-style="italic"')}`;
  if (beschrift) {
    for (let x = xmin; x <= xmax; x++) if (x) o += T(X(x), Y(Math.max(ymin, Math.min(0, ymax))) + 16, x, 'text-anchor="middle" font-size="11" fill="#555"');
    for (let y = ymin; y <= ymax; y++) if (y) o += T(X(Math.max(xmin, Math.min(0, xmax))) - 6, Y(y) + 4, y, 'text-anchor="end" font-size="11" fill="#555"');
  }
  polys.forEach(p => { o += `<polygon points="${p.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${p.fill || 'rgba(59,111,216,.22)'}" stroke="${p.stroke || F.blau}" stroke-width="2.5" ${p.dash ? 'stroke-dasharray="6 4"' : ''}/>`; });
  punkte.forEach(p => { o += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.5" fill="${p.farbe || F.rot}"/>${p.name ? T(X(p.x) + 8, Y(p.y) - 8, p.name, 'font-weight="700"') : ''}`; });
  return svg(W, H, o, label);
}
const koordPct = (c, x, y) => { const s = c.s || 34, xmin = c.xmin ?? -5, xmax = c.xmax ?? 5, ymin = c.ymin ?? -5, ymax = c.ymax ?? 5, W = (xmax - xmin) * s + 60, H = (ymax - ymin) * s + 60; return [(30 + (x - xmin) * s) / W * 100, (30 + (ymax - y) * s) / H * 100]; };
/* Zahlenstrahl */
function zahlenstrahl({ min = -10, max = 10, schritt = 1, beschr = 5, marken = [], w = 640, label = 'Zahlenstrahl' }) {
  const X = v => 30 + (v - min) / (max - min) * (w - 60);
  let o = `<path d="M20 60H${w - 14}" stroke="#111" stroke-width="2"/><path d="M${w - 14} 54l12 6-12 6z" fill="#111"/>`;
  for (let v = min; v <= max + 1e-9; v += schritt) { const lang = Math.abs(v / beschr - Math.round(v / beschr)) < 1e-9; o += `<path d="M${X(v)} ${lang ? 50 : 54}V${lang ? 70 : 66}" stroke="#111" stroke-width="${v === 0 ? 3 : 1.5}"/>${lang ? T(X(v), 90, +v.toFixed(2), 'text-anchor="middle" font-size="13"') : ''}`; }
  marken.forEach(m => { o += `<path d="M${X(m.w)} 60l-7-20h14z" fill="${m.farbe || F.rot}"/>${T(X(m.w), 32, m.name, 'text-anchor="middle" font-weight="700"')}`; });
  return svg(w, 104, o, label);
}
const strahlPct = (c, v) => { const w = c.w || 640, min = c.min ?? -10, max = c.max ?? 10; return [(30 + (v - min) / (max - min) * (w - 60)) / w * 100, 57]; };
/* Balkendiagramm */
function balken({ daten, max, schritt, titel = '', einheit = '', farbe = F.blau, w = 520, h = 300 }) {
  const L = 54, B = 46, R = 14, Tp = 34, PW = w - L - R, PH = h - Tp - B, bw = PW / daten.length;
  let o = titel ? T(L, 22, titel, 'font-weight="700"') : '';
  for (let v = 0; v <= max + 1e-9; v += schritt) { const y = Tp + PH - v / max * PH; o += `<path d="M${L} ${y}H${L + PW}" stroke="#e2ddd2"/>${T(L - 6, y + 4, v, 'text-anchor="end" font-size="12" fill="#555"')}`; }
  daten.forEach(([n, v, f], k) => { const hh = v / max * PH, x = L + k * bw + bw * 0.18; o += `<rect x="${x}" y="${Tp + PH - hh}" width="${bw * 0.64}" height="${hh}" fill="${f || farbe}"/>${T(x + bw * 0.32, Tp + PH + 18, n, 'text-anchor="middle" font-size="12"')}`; });
  o += `<path d="M${L} ${Tp}V${Tp + PH}H${L + PW}" stroke="#111" stroke-width="2" fill="none"/>${einheit ? T(10, Tp - 10, einheit, 'font-size="12" fill="#555"') : ''}`;
  return svg(w, h, o, titel || 'Balkendiagramm');
}
/* Liniendiagramm: reihen = [{ name, werte, farbe }], x = Beschriftungen */
function linie({ x, reihen, max, schritt, titel = '', einheit = '', xTitel = '', w = 560, h = 300 }) {
  const L = 56, B = 46, R = 16, Tp = 40, PW = w - L - R, PH = h - Tp - B, cw = PW / x.length, Y = v => Tp + PH - v / max * PH, X = i => L + cw * (i + .5);
  let o = titel ? T(L, 22, titel, 'font-weight="700"') : '';
  for (let v = 0; v <= max + 1e-9; v += schritt) o += `<path d="M${L} ${Y(v)}H${L + PW}" stroke="#e2ddd2"/>${T(L - 6, Y(v) + 4, String(+v.toFixed(2)).replace('.', ','), 'text-anchor="end" font-size="12" fill="#555"')}`;
  x.forEach((t, i) => { o += `<path d="M${X(i)} ${Tp + PH}v5" stroke="#111"/>${T(X(i), Tp + PH + 19, t, 'text-anchor="middle" font-size="12"')}`; });
  o += `<path d="M${L} ${Tp - 6}V${Tp + PH}H${L + PW}" stroke="#111" stroke-width="2" fill="none"/>${einheit ? T(8, Tp - 14, einheit, 'font-size="12" fill="#555"') : ''}${xTitel ? T(L + PW, h - 6, xTitel, 'text-anchor="end" font-size="12" fill="#555"') : ''}`;
  reihen.forEach((r, k) => { const f = r.farbe || [F.rot, F.blau, F.gruen][k];
    o += `<polyline points="${r.werte.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${f}" stroke-width="2.5"/>${r.werte.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="${f}"/>`).join('')}`;
    if (reihen.length > 1) o += `<rect x="${L + 10 + k * 150}" y="${Tp - 30}" width="14" height="4" fill="${f}"/>${T(L + 30 + k * 150, Tp - 24, r.name, 'font-size="12"')}`; });
  return svg(w, h, o, titel || 'Liniendiagramm');
}
/* Kreisdiagramm */
function kreis({ daten, titel = '', r = 100 }) {
  const cx = 130, cy = 140; let a = -Math.PI / 2, o = titel ? T(20, 24, titel, 'font-weight="700"') : '';
  daten.forEach(([n, p, f], k) => { const b = a + p / 100 * 2 * Math.PI, gr = p > 50 ? 1 : 0; o += `<path d="M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 ${gr} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z" fill="${f}" stroke="#fff" stroke-width="2"/>`; o += `<rect x="260" y="${50 + k * 26}" width="14" height="14" fill="${f}"/>${T(282, 62 + k * 26, n, 'font-size="13"')}`; a = b; });
  return svg(440, 270, o, titel || 'Kreisdiagramm');
}
/* Quader im Schrägbild (Masse in Einheiten), verdeckte Kanten gestrichelt */
function quader({ l = 4, b = 3, h = 2, s = 34, labels = true, einheit = 'cm', farbe = 'rgba(59,111,216,.18)', label = 'Quader' }) {
  const dx = b * s * 0.5 * Math.cos(Math.PI / 4), dy = b * s * 0.5 * Math.sin(Math.PI / 4), x0 = 40, y0 = 30 + dy, W = l * s + dx + 90, H = h * s + dy + 70;
  const A = [x0, y0 + h * s], B = [x0 + l * s, y0 + h * s], C = [x0 + l * s, y0], D = [x0, y0], P = ([x, y]) => [x + dx, y - dy];
  const pt = p => p.join(','), [A2, B2, C2, D2] = [A, B, C, D].map(P);
  let o = `<polygon points="${[A, B, C, D].map(pt).join(' ')}" fill="${farbe}" stroke="#111" stroke-width="2"/><polygon points="${[D, C, C2, D2].map(pt).join(' ')}" fill="${farbe}" stroke="#111" stroke-width="2"/><polygon points="${[B, B2, C2, C].map(pt).join(' ')}" fill="${farbe}" stroke="#111" stroke-width="2"/>`;
  o += `<path d="M${pt(A)}L${pt(A2)}M${pt(A2)}L${pt(B2)}M${pt(A2)}L${pt(D2)}" stroke="#111" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  if (labels) o += T((A[0] + B[0]) / 2, A[1] + 20, `${String(l).replace('.', ',')} ${einheit}`, 'text-anchor="middle"') + T(B[0] + dx / 2 + 8, B[1] - dy / 2 + 12, `${String(b).replace('.', ',')} ${einheit}`) + T(B2[0] + 8, (B2[1] + C2[1]) / 2 + 4, `${String(h).replace('.', ',')} ${einheit}`);
  return svg(W, H, o, label);
}
/* Würfelgebäude isometrisch: hoehen[zeile][spalte], Zeile 0 = hinten */
function wuerfelbau(hoehen, { a = 30, label = 'Würfelgebäude' } = {}) {
  const rows = hoehen.length, cols = hoehen[0].length, c = Math.cos(Math.PI / 6) * a, sn = a / 2, maxH = Math.max(...hoehen.flat());
  const W = (cols + rows) * c + 40, H = (cols + rows) * sn + maxH * a + 40, ox = 20 + rows * c, oy = 20 + maxH * a;
  const P = (i, j, k) => [ox + (i - j) * c, oy + (i + j) * sn - k * a];
  const liste = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) for (let k = 0; k < hoehen[j][i]; k++) liste.push([i, j, k]);
  liste.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]);
  const poly = (pts, f) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${f}" stroke="#333" stroke-width="1.2"/>`;
  let o = '';
  liste.forEach(([i, j, k]) => {
    o += poly([P(i, j, k + 1), P(i + 1, j, k + 1), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)], '#f2d36b');
    o += poly([P(i, j + 1, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)], '#d42a1f');
    o += poly([P(i + 1, j, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i + 1, j, k + 1)], '#9a2016');
  });
  return svg(W, H, o, label);
}
/* Ansicht als Quadrate: spalten = Höhen von links nach rechts */
function ansicht(spalten, { a = 26, titel = '' } = {}) {
  const maxH = Math.max(...spalten), W = spalten.length * a + 20, H = maxH * a + 44;
  let o = titel ? T(10, 18, titel, 'font-size="12" font-weight="700"') : '';
  spalten.forEach((hh, i) => { for (let k = 0; k < hh; k++) o += `<rect x="${10 + i * a}" y="${H - 10 - (k + 1) * a}" width="${a}" height="${a}" fill="#f2d36b" stroke="#333"/>`; });
  return svg(W, H, o, titel || 'Ansicht');
}
const draufsicht = (hoehen, a = 26) => { const W = hoehen[0].length * a + 20, H = hoehen.length * a + 20; let o = ''; hoehen.forEach((z, j) => z.forEach((hh, i) => { if (hh) o += `<rect x="${10 + i * a}" y="${10 + j * a}" width="${a}" height="${a}" fill="#f2d36b" stroke="#333"/>`; })); return svg(W, H, o, 'Draufsicht'); };
/* Netz aus Quadraten [spalte, zeile], optional mit Beschriftung */
function netz(zellen, { a = 40, texte = [], label = 'Netz' } = {}) {
  const cols = Math.max(...zellen.map(z => z[0])) + 1, rows = Math.max(...zellen.map(z => z[1])) + 1;
  let o = ''; zellen.forEach(([c, r], k) => { o += `<rect x="${10 + c * a}" y="${10 + r * a}" width="${a}" height="${a}" fill="#fff4d0" stroke="#333" stroke-width="2"/>${texte[k] !== undefined ? T(10 + c * a + a / 2, 10 + r * a + a / 2 + 6, texte[k], 'text-anchor="middle" font-size="18" font-weight="700"') : ''}`; });
  return svg(cols * a + 20, rows * a + 20, o, label);
}
/* Würfelauge */
function wuerfel(n, x = 0, y = 0, g = 60) {
  const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[n];
  return `<rect x="${x}" y="${y}" width="${g}" height="${g}" rx="${g * .15}" fill="#fff" stroke="#111" stroke-width="2.5"/>${P.map(([a, b]) => `<circle cx="${x + a * g}" cy="${y + b * g}" r="${g * .09}" fill="${n === 1 ? F.rot : '#111'}"/>`).join('')}`;
}
/* Glücksrad */
function gluecksrad(sektoren, { r = 110, label = 'Glücksrad' } = {}) {
  const cx = 140, cy = 140, n = sektoren.length; let o = '';
  sektoren.forEach(([t, f], k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, b = a + 2 * Math.PI / n, m = (a + b) / 2; o += `<path d="M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z" fill="${f}" stroke="#fff" stroke-width="2"/>${T(cx + r * .65 * Math.cos(m), cy + r * .65 * Math.sin(m) + 6, t, 'text-anchor="middle" font-size="18" font-weight="700" fill="#fff"')}`; });
  return svg(280, 290, o + `<circle cx="${cx}" cy="${cy}" r="8" fill="#111"/><path d="M${cx - 10} 12h20l-10 22z" fill="#111"/>`, label);
}
/* Waage für Gleichungen */
function waage(links, rechts, label = 'Waage') {
  const teil = (x, liste) => liste.map((t, k) => t === 'x' ? `<rect x="${x + k * 34}" y="96" width="30" height="30" rx="4" fill="${F.rot}"/>${T(x + k * 34 + 15, 117, 'x', 'text-anchor="middle" fill="#fff" font-weight="700" font-style="italic"')}` : `<circle cx="${x + k * 34 + 15}" cy="112" r="13" fill="${F.gold}"/>${T(x + k * 34 + 15, 117, '1', 'text-anchor="middle" font-weight="700"')}`).join('');
  return svg(560, 220, `<path d="M280 140V196M240 200h80" stroke="#555" stroke-width="6"/><path d="M60 136H500" stroke="#555" stroke-width="5"/><path d="M270 136l10-12 10 12z" fill="#555"/>
    <path d="M60 136l-10 0M500 136h10" stroke="#555" stroke-width="5"/>${teil(70, links)}${teil(300, rechts)}`, label);
}
window.ZoPAmPMathe = { m1, NIV4, F, T, svg, ohne, karo, koord, koordPct, zahlenstrahl, strahlPct, balken, linie, kreis, quader, wuerfelbau, ansicht, draufsicht, netz, wuerfel, gluecksrad, waage,
  kap: n => m1.unterkapitel.find(k => k.id === 'kap' + n),
  A: (n, niveau, nr, thema, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `ma1-k${n}-${niveau}-${nr}`, fach: 'mathe', kapitel: `m1/kap${n}`, thema, niveau, titel, art: 'Übung', fragen }),
  lmvz: (k, t) => ({ art: 'Lehrmittel', quelle: 'LMVZ Mathematik 1', titel: t, text: 'Materialien und GeoGebra-Applets', url: `https://003.lmvz.ch/lehrmittelsites/mathe_sek/de/m1/m1_${k}.html` }),
  einl: (titel, text, tabs) => ({ titel, text, tabs })
};
})();
