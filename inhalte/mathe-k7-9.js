/* ZoPAmP – Mathematik 1, Kapitel 7–9 */
(() => {
const M = window.ZoPAmPMathe, { F, T, svg, ohne, karo, quader, wuerfelbau, netz, waage, A, kap, lmvz } = M;
const FL = 'rgba(59,111,216,.2)';
const mass = (x, y, t, o = '') => T(x, y, t, `text-anchor="middle" font-weight="700" ${o}`);

/* ================= 7 Vierecke und Dreiecke ================= */
function rechteck(a, b, s = 36, einheit = 'cm') {
  let o = `<rect x="40" y="20" width="${a * s}" height="${b * s}" fill="${FL}" stroke="${F.blau}" stroke-width="2.5"/>`;
  for (let i = 1; i < a; i++) o += `<path d="M${40 + i * s} 20V${20 + b * s}" stroke="#b9c9ea"/>`; for (let j = 1; j < b; j++) o += `<path d="M40 ${20 + j * s}H${40 + a * s}" stroke="#b9c9ea"/>`;
  return svg(a * s + 80, b * s + 60, o + mass(40 + a * s / 2, 44 + b * s, `${a} ${einheit}`) + mass(24, 26 + b * s / 2, `${b} ${einheit}`), 'Rechteck');
}
const VIERECKE = {
  Quadrat: '20,30 100,30 100,110 20,110', Rechteck: '10,45 130,45 130,105 10,105', Parallelogramm: '35,40 135,40 105,110 5,110', Trapez: '40,40 100,40 135,110 5,110',
  Rhombus: '70,20 115,70 70,120 25,70', Drachen: '70,20 105,55 70,125 35,55'
};
const viereckSvg = (n, f = FL) => `<svg viewBox="0 0 140 140" role="img" aria-label="${n}"><polygon points="${VIERECKE[n]}" fill="${f}" stroke="${F.blau}" stroke-width="2.5"/></svg>`;
const reihe = (namen) => svg(namen.length * 150, 165, namen.map((n, k) => `<g transform="translate(${k * 150 + 5} 0)">${ohne(viereckSvg(n))}</g>${mass(k * 150 + 75, 158, String.fromCharCode(65 + k))}`).join(''), 'Vierecke');
function hausDerVierecke() {
  const box = (x, y, n) => `<rect x="${x - 62}" y="${y - 18}" width="124" height="36" rx="8" fill="#fff" stroke="#111" stroke-width="1.5"/>${mass(x, y + 5, n)}`;
  const L = (x1, y1, x2, y2) => `<path d="M${x1} ${y1 + 18}L${x2} ${y2 - 18}" stroke="#888" stroke-width="2"/>`;
  return svg(600, 345, `${L(300, 30, 170, 110)}${L(300, 30, 450, 110)}${L(170, 110, 110, 190)}${L(170, 110, 290, 190)}${L(450, 110, 470, 270)}${L(110, 190, 200, 270)}${L(290, 190, 200, 270)}${L(290, 190, 470, 270)}${L(200, 270, 300, 320)}${L(470, 270, 300, 320)}
    ${box(300, 30, 'Viereck')}${box(170, 110, 'Trapez')}${box(450, 110, 'Drachen')}${box(110, 190, 'gleichsch. Trapez')}${box(290, 190, 'Parallelogramm')}${box(200, 270, 'Rechteck')}${box(470, 270, 'Rhombus')}<rect x="238" y="294" width="124" height="34" rx="8" fill="${F.gold}" stroke="#111"/>${mass(300, 316, 'Quadrat')}`, 'Haus der Vierecke');
}
const dreieckBild = svg(560, 200, `<rect x="30" y="40" width="200" height="120" fill="none" stroke="#999" stroke-dasharray="6 4"/><polygon points="30,160 230,160 110,40" fill="${FL}" stroke="${F.blau}" stroke-width="2.5"/><path d="M110 40V160" stroke="${F.rot}" stroke-width="2" stroke-dasharray="5 3"/>${T(116, 110, 'h', `fill="${F.rot}" font-weight="700" font-style="italic"`)}${mass(130, 182, 'g')}
  <polygon points="320,160 520,160 470,40 370,40" fill="none" stroke="#999" stroke-dasharray="6 4"/><polygon points="320,160 520,160 370,40" fill="${FL}" stroke="${F.blau}" stroke-width="2.5"/><path d="M370 40V160" stroke="${F.rot}" stroke-width="2" stroke-dasharray="5 3"/>${T(376, 110, 'h', `fill="${F.rot}" font-weight="700" font-style="italic"`)}${mass(420, 182, 'g')}`, 'Dreieck als halbes Rechteck und halbes Parallelogramm');
function lFigur() {
  const s = 30; return svg(330, 260, `<polygon points="${[[0, 0], [4, 0], [4, 3], [8, 3], [8, 6], [0, 6]].map(([x, y]) => `${40 + x * s},${20 + y * s}`).join(' ')}" fill="${FL}" stroke="${F.blau}" stroke-width="2.5"/>
    ${mass(40 + 2 * s, 14, '4 m')}${mass(40 + 4 * s, 20 + 7 * s - 4, '8 m')}${mass(22, 20 + 3 * s, '6 m')}${mass(40 + 6 * s, 20 + 3 * s - 6, '4 m')}${T(40 + 4 * s + 6, 20 + 1.5 * s + 4, '3 m', 'font-weight="700"')}`, 'L-förmige Figur');
}
kap(7).einleitung = M.einl('Vierecke und Dreiecke', 'Der **Umfang** ist die Länge des Randes, der **Flächeninhalt** die Grösse der Fläche. Viele Flächen lassen sich auf Rechtecke zurückführen.', [
  { titel: 'Rechtecke', exponate: [
    { typ: 'bild', svg: rechteck(6, 4), text: 'Ein Rechteck 6 cm × 4 cm besteht aus 6 · 4 = 24 Quadratzentimetern.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['', 'Umfang', 'Flächeninhalt'], zeilen: [['**Rechteck**', 'u = 2 · a + 2 · b', 'A = a · b'], ['**Quadrat**', 'u = 4 · a', 'A = a · a = a²']] } }, { merke: 'Umfang in **cm**, Flächeninhalt in **cm²**. Nie verwechseln!' }] }
  ]},
  { titel: 'Vierecke', exponate: [
    { typ: 'galerie', klein: true, items: Object.keys(VIERECKE).map(n => ({ svg: viereckSvg(n), titel: n, text: { Quadrat: 'vier gleich lange Seiten, vier rechte Winkel', Rechteck: 'vier rechte Winkel', Parallelogramm: 'gegenüberliegende Seiten parallel', Trapez: 'mindestens zwei Seiten parallel', Rhombus: 'vier gleich lange Seiten (Raute)', Drachen: 'zwei Paare benachbarter gleich langer Seiten' }[n] })) },
    { typ: 'bild', svg: hausDerVierecke(), text: 'Im **Haus der Vierecke** erbt jedes Viereck die Eigenschaften der Vierecke darüber. Das Quadrat hat sie alle.' }
  ]},
  { titel: 'Dreiecke', exponate: [
    { typ: 'bild', svg: dreieckBild, text: 'Jedes Dreieck ist ein **halbes Rechteck** oder ein **halbes Parallelogramm** mit gleicher Grundlinie g und Höhe h. Darum gilt: **A = g · h : 2**. Die Höhe steht immer senkrecht auf der Grundlinie.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Figur', 'Flächeninhalt'], zeilen: [['Parallelogramm', 'A = g · h'], ['Dreieck', 'A = g · h : 2'], ['Trapez', 'A = (a + c) : 2 · h']] } }] }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('7a', '7a Umfang und Flächeninhalt von Rechtecken'), lmvz('7b', '7b Vielfalt der Vierecksformen'), lmvz('7c', '7c Dreiecke – die halben Vierecke')] }] }
]);
const V1 = 'Rechtecke', V2 = 'Vierecke', V3 = 'Dreiecke';
A(7, 1, 1, V1, 'Umfang und Fläche', [
  { typ: 'zahl', frage: 'Wie gross ist der Umfang des Rechtecks?', svg: rechteck(6, 4), antwort: 20, einheit: 'cm' },
  { typ: 'zahl', frage: 'Wie gross ist der Flächeninhalt?', antwort: 24, einheit: 'cm²' }
]);
A(7, 1, 2, V1, 'Häuschen zählen', [
  { typ: 'zahl', frage: 'Wie viele Häuschen umfasst die Figur?', svg: karo({ cols: 9, rows: 7, figuren: [{ pts: [[1, 1], [4, 1], [4, 3], [7, 3], [7, 6], [1, 6]] }] }), antwort: 24, einheit: 'Häuschen' }
]);
A(7, 1, 3, V2, 'Vierecke erkennen', [
  { typ: 'zuordnen', frage: 'Wie heisst das Viereck?', svg: reihe(['Rechteck', 'Trapez', 'Quadrat', 'Parallelogramm']), svgBreit: true, paare: [['A', 'Rechteck'], ['B', 'Trapez'], ['C', 'Quadrat'], ['D', 'Parallelogramm']] }
]);
A(7, 2, 1, V1, 'Die fehlende Seite', [
  { typ: 'zahl', frage: 'Ein Rechteck hat den Flächeninhalt 48 cm² und ist 8 cm lang. Wie breit ist es?', antwort: 6, einheit: 'cm' },
  { typ: 'zahl', frage: 'Ein Rechteck hat den Umfang 30 cm und ist 9 cm lang. Wie breit ist es?', antwort: 6, einheit: 'cm' }
]);
A(7, 2, 2, V2, 'Eigenschaften', [
  { typ: 'multi', frage: 'Welche Vierecke haben immer vier rechte Winkel?', optionen: ['*Quadrat', '*Rechteck', 'Rhombus', 'Parallelogramm', 'Trapez'] },
  { typ: 'multi', frage: 'Welche Vierecke haben immer vier gleich lange Seiten?', optionen: ['*Quadrat', '*Rhombus', 'Rechteck', 'Drachen', 'Parallelogramm'] }
]);
A(7, 2, 3, V3, 'Das halbe Rechteck', [
  { typ: 'zahl', frage: 'Ein Dreieck hat die Grundlinie g = 10 cm und die Höhe h = 6 cm. Berechne den Flächeninhalt.', svg: dreieckBild, svgBreit: true, antwort: 30, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Wie viele Häuschen umfasst das Dreieck?', svg: karo({ cols: 10, rows: 6, figuren: [{ pts: [[1, 5], [9, 5], [4, 1]] }] }), antwort: 16, einheit: 'Häuschen' }
]);
A(7, 3, 1, V1, 'Zusammengesetzte Figur', [
  { typ: 'zahl', frage: 'Berechne den Flächeninhalt der Figur.', svg: lFigur(), antwort: 36, einheit: 'm²' },
  { typ: 'zahl', frage: 'Berechne den Umfang der Figur.', antwort: 28, einheit: 'm' }
]);
A(7, 3, 2, V3, 'Parallelogramm und Dreieck', [
  { typ: 'zahl', frage: 'Ein Parallelogramm hat die Grundlinie 9 cm und die Höhe 5 cm. Flächeninhalt?', antwort: 45, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Ein stumpfwinkliges Dreieck hat die Grundlinie 8 cm. Die Höhe (sie liegt ausserhalb des Dreiecks) ist 5 cm. Flächeninhalt?', antwort: 20, einheit: 'cm²' }
]);
A(7, 3, 3, V2, 'Das Haus der Vierecke', [
  { typ: 'rf', frage: 'Richtig oder falsch?', svg: hausDerVierecke(), svgBreit: true, aussagen: [['Jedes Quadrat ist ein Rechteck.', true], ['Jedes Rechteck ist ein Quadrat.', false, 'Ein Rechteck muss keine gleich langen Seiten haben.'], ['Jeder Rhombus ist ein Parallelogramm.', true], ['Jedes Trapez ist ein Parallelogramm.', false, 'Beim Trapez müssen nur zwei Seiten parallel sein.']] }
]);
A(7, 4, 1, V3, 'Das Trapez', [
  { typ: 'zahl', frage: 'Ein Trapez hat die parallelen Seiten a = 10 cm und c = 6 cm und die Höhe h = 4 cm. Berechne den Flächeninhalt mit A = (a + c) : 2 · h.', svg: svg(300, 170, `<polygon points="30,140 270,140 210,40 66,40" fill="${FL}" stroke="${F.blau}" stroke-width="2.5"/><path d="M90 40V140" stroke="${F.rot}" stroke-dasharray="5 3" stroke-width="2"/>${mass(150, 162, 'a = 10 cm')}${mass(138, 32, 'c = 6 cm')}${T(96, 96, 'h = 4 cm', `fill="${F.rot}" font-weight="700"`)}`, 'Trapez'), antwort: 32, einheit: 'cm²' }
]);
A(7, 4, 2, V1, 'Parkett verlegen', [
  { typ: 'zahl', frage: 'Ein Zimmer ist 4,5 m lang und 3,2 m breit. Wie gross ist die Bodenfläche?', antwort: 14.4, toleranz: 0.001, einheit: 'm²' },
  { typ: 'zahl', frage: 'Parkett kostet 45 Fr. pro m². Wie viel kostet das Parkett für das Zimmer?', antwort: 648, einheit: 'Fr.' }
]);
A(7, 4, 3, V1, 'Verdoppeln', [
  { typ: 'zahl', frage: 'Bei einem Rechteck werden Länge und Breite verdoppelt. Wie viel mal grösser wird der Flächeninhalt?', antwort: 4, einheit: 'mal' },
  { typ: 'zahl', frage: 'Wie viel mal grösser wird der Umfang?', antwort: 2, einheit: 'mal' },
  { typ: 'offen', frage: 'Erkläre mit einer Skizze in Worten, warum sich die Fläche vervierfacht.', muster: 'Wenn man Länge und Breite verdoppelt, passt das ursprüngliche Rechteck zweimal in die Länge und zweimal in die Breite. Das grosse Rechteck besteht also aus 2 · 2 = 4 kleinen Rechtecken. Der Umfang ist nur eine Länge und verdoppelt sich deshalb nur.', stichworte: [['2 · 2', 'zwei mal zwei', '2 mal 2', 'viermal', 'vier'], ['länge', 'breite'], ['umfang', 'nur', 'doppelt']] }
]);

/* ================= 8 Terme und Gleichungen ================= */
const kachel = (x, y, art) => art === 'x' ? `<rect x="${x}" y="${y}" width="24" height="70" rx="3" fill="${F.rot}" stroke="#111"/>${T(x + 12, y + 40, 'x', 'text-anchor="middle" fill="#fff" font-weight="700" font-style="italic"')}` : `<rect x="${x}" y="${y + 46}" width="24" height="24" rx="3" fill="${F.gold}" stroke="#111"/>`;
const kacheln = svg(520, 110, [['x', 20], ['x', 50], ['1', 80], ['1', 110], ['1', 140]].map(([a, x]) => kachel(x, 20, a)).join('') + T(190, 70, '= 2x + 3', 'font-size="26" font-weight="700"') + [['x', 340], ['1', 370], ['x', 400], ['1', 430], ['1', 460]].map(([a, x]) => kachel(x, 20, a)).join(''), 'Algebra-Kacheln');
kap(8).einleitung = M.einl('Terme und Gleichungen', 'Ein **Term** ist ein Rechenausdruck mit Zahlen und Variablen, z. B. 2x + 3. Eine **Gleichung** verbindet zwei Terme mit «=».', [
  { titel: 'Terme', exponate: [
    { typ: 'bild', svg: kacheln, text: 'Gleiche Kacheln darf man zusammenfassen – egal in welcher Reihenfolge: x + 1 + x + 1 + 1 = **2x + 3**.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Regel', 'Beispiel'], zeilen: [['Gleichartige Glieder zusammenfassen', '3a + 2b + 4a = 7a + 2b'], ['Malpunkt darf fehlen', '3 · x = 3x'], ['Klammer auflösen (Verteilungsgesetz)', '4 · (x + 2) = 4x + 8'], ['Einsetzen', 'für x = 5: 2x + 3 = 2 · 5 + 3 = 13']] } }] }
  ]},
  { titel: 'Gleichungen', exponate: [
    { typ: 'bild', svg: waage(['x', 'x', '1', '1', '1'], ['1', '1', '1', '1', '1', '1', '1']), text: 'Die Waage ist im Gleichgewicht: **2x + 3 = 7**. Nimmt man auf beiden Seiten 3 weg, bleibt 2x = 4, also **x = 2**.' },
    { typ: 'bloecke', bloecke: [{ merke: 'Eine Gleichung bleibt im Gleichgewicht, wenn du auf **beiden Seiten dasselbe** rechnest. Mit der **Probe** (Lösung einsetzen) kontrollierst du dein Ergebnis.' }, { tabelle: { kopf: ['Schritt', 'Gleichung'], zeilen: [['Start', '3x + 5 = 20'], ['− 5 auf beiden Seiten', '3x = 15'], [': 3 auf beiden Seiten', 'x = 5'], ['Probe', '3 · 5 + 5 = 20 ✓']] } }] }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('8a', '8a Terme und Termumformungen'), lmvz('8b', '8b Gleichungen')] }] }
]);
const G1 = 'Terme', G2 = 'Gleichungen', G3 = 'Sachaufgaben';
A(8, 1, 1, G1, 'Einsetzen', [
  { typ: 'tabelle', frage: 'Setze x = 4 ein.', kopf: ['Term', 'Wert'], zeilen: [['3x', '[[12]]'], ['x + 5', '[[9]]'], ['2x − 1', '[[7]]'], ['x · x', '[[16]]']] }
]);
A(8, 1, 2, G2, 'Die Waage', [
  { typ: 'zahl', frage: 'Was wiegt x? (Jede Kugel wiegt 1.)', svg: waage(['x', '1', '1', '1'], ['1', '1', '1', '1', '1', '1', '1']), antwort: 4 },
  { typ: 'zahl', frage: 'Und hier?', svg: waage(['x', 'x'], ['1', '1', '1', '1', '1', '1']), antwort: 3 }
]);
A(8, 1, 3, G1, 'Vom Text zum Term', [
  { typ: 'zuordnen', frage: 'Welcher Term passt? (x ist die gedachte Zahl.)', paare: [['das Dreifache einer Zahl', '3x'], ['eine Zahl vermehrt um 5', 'x + 5'], ['das Doppelte einer Zahl, vermindert um 1', '2x − 1'], ['die Hälfte einer Zahl', 'x : 2']] }
]);
A(8, 2, 1, G1, 'Zusammenfassen', [
  { typ: 'luecke', frage: 'Fasse zusammen.', text: '2x + 3x = {{*5x|6x|5x²}} · · · 4a + 2b + a = {{*5a + 2b|7ab|6a + b}} · · · 7y − 2y + 3 = {{*5y + 3|8y|5y − 3}}' },
  { typ: 'single', frage: 'Welcher Term ist gleichwertig zu x + x + x + 4?', svg: kacheln, optionen: ['*3x + 4', '7x', 'x³ + 4', '4x + 3'] }
]);
A(8, 2, 2, G2, 'Gleichungen lösen', [
  { typ: 'zahl', frage: 'x + 7 = 15 → x = ?', antwort: 8 }, { typ: 'zahl', frage: '3x = 21 → x = ?', antwort: 7 }, { typ: 'zahl', frage: 'x − 4 = 9 → x = ?', antwort: 13 }
]);
A(8, 2, 3, G1, 'Gleichwertige Terme', [
  { typ: 'zuordnen', frage: 'Welche Terme sind gleichwertig?', paare: [['2 · (x + 3)', '2x + 6'], ['x + x + x', '3x'], ['5 · (2 + x)', '10 + 5x'], ['4x − x + 1', '3x + 1']] },
  { typ: 'single', frage: 'Welcher Term ist NICHT gleichwertig zu 6x + 9?', optionen: ['*6 · (x + 9)', '3 · (2x + 3)', '9 + 6x', '2x + 4x + 9'] }
]);
A(8, 3, 1, G2, 'Zweischrittige Gleichungen', [
  { typ: 'zahl', frage: '2x + 5 = 17 → x = ?', antwort: 6 }, { typ: 'zahl', frage: '4x − 3 = 25 → x = ?', antwort: 7 }, { typ: 'zahl', frage: '5x + 2 = 3x + 12 → x = ?', antwort: 5 }
]);
A(8, 3, 2, G1, 'Klammern auflösen', [
  { typ: 'luecke', frage: 'Löse die Klammern auf.', text: '3 · (x + 4) = 3x + {{*12|4|7}} · · · 5 · (2a − 1) = {{*10a − 5|10a − 1|7a − 5}} · · · −2 · (x − 5) = −2x {{*+ 10|− 10|+ 3}}' }
]);
A(8, 3, 3, G3, 'Zahlenrätsel', [
  { typ: 'zahl', frage: 'Ich denke mir eine Zahl, verdopple sie und addiere 7. Ich erhalte 31. Welche Zahl habe ich gedacht?', antwort: 12 },
  { typ: 'zahl', frage: 'Ein Rechteck ist doppelt so lang wie breit. Sein Umfang beträgt 48 cm. Wie breit ist es?', antwort: 8, einheit: 'cm' }
]);
A(8, 4, 1, G2, 'Gleichungen mit Klammern', [
  { typ: 'zahl', frage: '3 · (x − 2) = x + 8 → x = ?', antwort: 7 }, { typ: 'zahl', frage: 'x : 3 + 4 = 10 → x = ?', antwort: 18 }, { typ: 'zahl', frage: '2 · (x + 5) = 4 · (x − 1) → x = ?', antwort: 7 }
]);
A(8, 4, 2, G3, 'Das Altersrätsel', [
  { typ: 'zahl', frage: 'Eine Mutter ist dreimal so alt wie ihr Sohn. In 12 Jahren ist sie doppelt so alt wie er. Wie alt ist der Sohn heute?', antwort: 12, einheit: 'Jahre' },
  { typ: 'single', frage: 'Welche Gleichung passt dazu, wenn x das heutige Alter des Sohnes ist?', optionen: ['*3x + 12 = 2 · (x + 12)', '3x = 2x + 12', '3 · (x + 12) = 2x', 'x + 12 = 3x'] }
]);
A(8, 4, 3, G2, 'Warum die Waage stimmt', [
  { typ: 'single', frage: 'Welche Zahl löst die Gleichung 5x − 4 = 2x + 11? Mache die Probe.', optionen: ['*5', '3', '7', '15'] },
  { typ: 'offen', frage: 'Erkläre mit dem Bild der Waage, warum man bei einer Gleichung auf beiden Seiten dasselbe rechnen darf.', muster: 'Eine Gleichung ist wie eine Waage im Gleichgewicht: Beide Seiten sind gleich schwer. Nimmt man auf beiden Seiten gleich viel weg oder legt gleich viel dazu, bleibt die Waage im Gleichgewicht. Dasselbe gilt, wenn man beide Seiten halbiert oder verdoppelt. So bleibt die Lösung gleich.', stichworte: [['waage', 'gleichgewicht'], ['beide', 'beiden'], ['gleich viel', 'dasselbe', 'gleiche'], ['lösung', 'bleibt']] }
]);

/* ================= 9 Körper, Volumen und Oberfläche ================= */
function quadernetz(l, b, h, s = 26) {
  const R = (x, y, w, hh, t) => `<rect x="${x}" y="${y}" width="${w * s}" height="${hh * s}" fill="#fff4d0" stroke="#333" stroke-width="2"/>${t ? mass(x + w * s / 2, y + hh * s / 2 + 5, t, 'font-size="12"') : ''}`;
  const x0 = 10 + h * s, y0 = 10 + h * s;
  return svg((2 * l + 2 * h) * s + 20, (2 * h + b) * s + 20, `${R(x0, 10, l, h, `${l}×${h}`)}${R(x0, y0, l, b, `${l}×${b}`)}${R(10, y0, h, b, `${h}×${b}`)}${R(x0 + l * s, y0, h, b, `${h}×${b}`)}${R(x0 + l * s + h * s, y0, l, b, `${l}×${b}`)}${R(x0, y0 + b * s, l, h, `${l}×${h}`)}`, 'Netz eines Quaders');
}
kap(9).einleitung = M.einl('Körper, Volumen und Oberfläche', 'Das **Volumen** sagt, wie viel in einen Körper hineinpasst. Die **Oberfläche** ist die Summe aller Aussenflächen – so viel Papier bräuchte man zum Einpacken.', [
  { titel: 'Körper skizzieren', exponate: [
    { typ: 'bild', svg: quader({ l: 5, b: 3, h: 2 }), text: 'Im **Schrägbild** zeichnet man die Vorderfläche in wahrer Grösse. Die nach hinten laufenden Kanten werden schräg (45°) und **verkürzt** gezeichnet. **Verdeckte Kanten** sind gestrichelt.' }
  ]},
  { titel: 'Volumen', exponate: [
    { typ: 'bild', svg: wuerfelbau([[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 2, 2]]), text: 'Dieser Quader besteht aus 4 · 3 · 2 = 24 Einheitswürfeln. **Volumen des Quaders: V = l · b · h**, beim Würfel V = a · a · a = a³.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Einheit', 'entspricht'], zeilen: [['1 cm³', '1 ml'], ['1 dm³ = 1000 cm³', '1 Liter'], ['1 m³ = 1000 dm³', '1000 Liter']] } }] }
  ]},
  { titel: 'Oberfläche', exponate: [
    { typ: 'bild', svg: quadernetz(5, 3, 2), text: 'Das **Netz** des Quaders 5 × 3 × 2 besteht aus drei Paaren gleicher Rechtecke. **O = 2 · (l · b + l · h + b · h)** = 2 · (15 + 10 + 6) = 62. Beim Würfel: O = 6 · a².' }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('9a', '9a Körper untersuchen und skizzieren'), lmvz('9b', '9b Volumen und Oberflächeninhalt')] }] }
]);
const W1 = 'Körper skizzieren', W2 = 'Volumen', W3 = 'Oberfläche';
A(9, 1, 1, W2, 'Würfel zählen', [
  { typ: 'zahl', frage: 'Der Quader ist aus Zentimeterwürfeln gebaut. Wie gross ist sein Volumen?', svg: wuerfelbau([[3, 3, 3], [3, 3, 3]]), antwort: 18, einheit: 'cm³' }
]);
A(9, 1, 2, W2, 'Volumen des Quaders', [
  { typ: 'zahl', frage: 'Berechne das Volumen des Quaders.', svg: quader({ l: 5, b: 4, h: 3 }), antwort: 60, einheit: 'cm³' },
  { typ: 'zahl', frage: 'Ein Würfel hat die Kantenlänge 3 cm. Volumen?', antwort: 27, einheit: 'cm³' }
]);
A(9, 1, 3, W1, 'Das Schrägbild', [
  { typ: 'single', frage: 'Welche Kanten zeichnet man im Schrägbild gestrichelt?', svg: quader({ l: 4, b: 3, h: 2 }), optionen: ['*die verdeckten Kanten, die man nicht sieht', 'die vorderen Kanten', 'die längsten Kanten', 'alle senkrechten Kanten'] },
  { typ: 'tabelle', frage: 'Zähle beim Quader.', kopf: ['', 'Anzahl'], zeilen: [['Kanten insgesamt', '[[12]]'], ['davon gestrichelt', '[[3]]']] }
]);
A(9, 2, 1, W3, 'Oberfläche des Würfels', [
  { typ: 'zahl', frage: 'Ein Würfel hat die Kantenlänge 4 cm. Wie gross ist seine Oberfläche?', antwort: 96, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Wie gross ist eine einzelne Fläche dieses Würfels?', antwort: 16, einheit: 'cm²' }
]);
A(9, 2, 2, W3, 'Volumen und Oberfläche', [
  { typ: 'zahl', frage: 'Ein Quader ist 6 cm lang, 4 cm breit und 2 cm hoch. Volumen?', svg: quader({ l: 6, b: 4, h: 2, s: 30 }), antwort: 48, einheit: 'cm³' },
  { typ: 'zahl', frage: 'Oberfläche?', antwort: 88, einheit: 'cm²' }
]);
A(9, 2, 3, W1, 'Regeln fürs Schrägbild', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Die Vorderfläche wird in wahrer Grösse gezeichnet.', true], ['Die nach hinten laufenden Kanten werden meist verkürzt gezeichnet.', true], ['Verdeckte Kanten lässt man ganz weg.', false, 'Man zeichnet sie gestrichelt.'], ['Parallele Kanten bleiben im Schrägbild parallel.', true]] }
]);
A(9, 3, 1, W2, 'Die fehlende Kante', [
  { typ: 'zahl', frage: 'Ein Quader hat das Volumen 120 cm³. Er ist 6 cm lang und 5 cm breit. Wie hoch ist er?', antwort: 4, einheit: 'cm' },
  { typ: 'zahl', frage: 'Ein Würfel hat das Volumen 64 cm³. Wie lang ist eine Kante?', antwort: 4, einheit: 'cm' }
]);
A(9, 3, 2, W2, 'Wie viele Liter?', [
  { typ: 'zahl', frage: 'Ein Gefäss in Quaderform ist innen 30 cm lang, 20 cm breit und 25 cm hoch. Wie viele Liter fasst es?', antwort: 15, einheit: 'l' },
  { typ: 'zahl', frage: 'Ein Tank fasst 2,4 m³. Wie viele Liter sind das?', antwort: 2400, einheit: 'l' }
]);
A(9, 3, 3, W3, 'Das Netz des Quaders', [
  { typ: 'tabelle', frage: 'Das Netz gehört zu einem Quader 5 cm × 3 cm × 2 cm. Ergänze die Flächeninhalte.', svg: quadernetz(5, 3, 2), svgBreit: true, kopf: ['Rechteck', 'Anzahl', 'Fläche je Stück (cm²)'], zeilen: [['5 × 3', '2', '[[15]]'], ['5 × 2', '2', '[[10]]'], ['3 × 2', '2', '[[6]]']] },
  { typ: 'zahl', frage: 'Wie gross ist die ganze Oberfläche?', antwort: 62, einheit: 'cm²' }
]);
A(9, 4, 1, W3, 'Vom Volumen zur Oberfläche', [
  { typ: 'zahl', frage: 'Ein Würfel hat das Volumen 125 cm³. Wie gross ist seine Oberfläche?', antwort: 150, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Ein Geschenk in Quaderform (20 cm × 15 cm × 10 cm) wird eingepackt. Für Überlappungen rechnet man 10 % Papier dazu. Wie viel Papier braucht es?', antwort: 1430, einheit: 'cm²' }
]);
A(9, 4, 2, W2, 'Zusammengesetzte Körper', [
  { typ: 'zahl', frage: 'Das Gebäude besteht aus Würfeln mit 2 cm Kantenlänge. Wie viele Würfel sind es?', svg: wuerfelbau([[2, 1, 1], [2, 1, 1]]), antwort: 8, einheit: 'Würfel' },
  { typ: 'zahl', frage: 'Wie gross ist das Volumen des Gebäudes?', antwort: 64, einheit: 'cm³' }
]);
A(9, 4, 3, W2, 'Doppelt so gross?', [
  { typ: 'zahl', frage: 'Alle Kanten eines Würfels werden verdoppelt. Wie viel mal grösser wird das Volumen?', antwort: 8, einheit: 'mal' },
  { typ: 'zahl', frage: 'Wie viel mal grösser wird die Oberfläche?', antwort: 4, einheit: 'mal' },
  { typ: 'offen', frage: 'Erkläre, warum das Volumen stärker wächst als die Oberfläche.', muster: 'Beim Volumen werden drei Längen miteinander multipliziert: 2 · 2 · 2 = 8. Bei der Oberfläche sind es Flächen, also nur zwei Längen: 2 · 2 = 4. Darum wächst das Volumen achtmal, die Oberfläche nur viermal.', stichworte: [['2 · 2 · 2', 'drei', '8', 'acht'], ['2 · 2', 'zwei', '4', 'vier'], ['volumen'], ['fläche', 'oberfläche']] }
]);
})();
