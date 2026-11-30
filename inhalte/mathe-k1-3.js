/* ZoPAmP – Mathematik 1, Kapitel 1–3 (je kurze Theorie mit Grafiken und 12 Aufgaben in 4 Niveaus) */
(() => {
const M = window.ZoPAmPMathe, { F, T, svg, ohne, karo, koord, balken, kreis, A, kap, lmvz } = M;

/* ================= 1 Symmetrie ================= */
const pfeilFigur = karo({ cols: 10, rows: 9, figuren: [{ pts: [[5, 1], [8, 4], [6.5, 4], [6.5, 8], [3.5, 8], [3.5, 4], [2, 4]] }], achsen: [[5, 0], [5, 9]].length ? [[5, 0, 5, 9]] : [], label: 'Achsensymmetrische Figur' });
function formenMitAchsen() {
  const ax = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${F.rot}" stroke-width="2" stroke-dasharray="7 4"/>`;
  return svg(600, 190, `<rect x="30" y="40" width="110" height="110" fill="rgba(59,111,216,.2)" stroke="${F.blau}" stroke-width="2.5"/>${ax(85, 25, 85, 165)}${ax(15, 95, 155, 95)}${ax(20, 30, 150, 160)}${ax(150, 30, 20, 160)}${T(85, 184, 'Quadrat: 4', 'text-anchor="middle" font-weight="700"')}
    <rect x="200" y="60" width="160" height="80" fill="rgba(59,111,216,.2)" stroke="${F.blau}" stroke-width="2.5"/>${ax(280, 40, 280, 160)}${ax(185, 100, 375, 100)}${T(280, 184, 'Rechteck: 2', 'text-anchor="middle" font-weight="700"')}
    <polygon points="480,30 545,145 415,145" fill="rgba(59,111,216,.2)" stroke="${F.blau}" stroke-width="2.5"/>${ax(480, 20, 480, 160)}${ax(400, 155, 528, 80)}${ax(560, 155, 432, 80)}${T(480, 184, 'gleichseitiges Dreieck: 3', 'text-anchor="middle" font-weight="700"')}`, 'Symmetrieachsen');
}
function propeller(n, cx = 100, cy = 100, farbe = F.blau, r = 80) {
  let o = ''; for (let k = 0; k < n; k++) o += `<path d="M${cx} ${cy}Q${cx + r * .25} ${cy - r * .55} ${cx} ${cy - r}Q${cx - r * .35} ${cy - r * .5} ${cx} ${cy}Z" fill="${farbe}" opacity=".8" transform="rotate(${k * 360 / n} ${cx} ${cy})"/>`;
  return o + `<circle cx="${cx}" cy="${cy}" r="6" fill="#111"/>`;
}
const drehFiguren = svg(600, 230, `${propeller(3, 100, 110)}${T(100, 222, 'Ordnung 3: 120°', 'text-anchor="middle" font-weight="700"')}${propeller(4, 300, 110, F.rot)}${T(300, 222, 'Ordnung 4: 90°', 'text-anchor="middle" font-weight="700"')}${propeller(5, 500, 110, F.gruen)}${T(500, 222, 'Ordnung 5: 72°', 'text-anchor="middle" font-weight="700"')}`, 'Drehsymmetrische Figuren');
const drehABC = svg(600, 220, `${propeller(3, 100, 105)}${T(100, 212, 'A', 'text-anchor="middle" font-weight="700"')}${propeller(4, 300, 105, F.rot)}${T(300, 212, 'B', 'text-anchor="middle" font-weight="700"')}${propeller(5, 500, 105, F.gruen)}${T(500, 212, 'C', 'text-anchor="middle" font-weight="700"')}`, 'Drei drehsymmetrische Figuren');
const achsSpiegel = karo({ cols: 14, rows: 8, figuren: [{ pts: [[2, 2], [5, 2], [2, 6]] }, { pts: [[12, 2], [9, 2], [12, 6]], dash: true, fill: 'rgba(212,42,31,.15)', stroke: F.rot }], achsen: [[7, 0, 7, 8]], punkte: [{ x: 2, y: 2, name: 'A' }, { x: 12, y: 2, name: "A'" }], label: 'Achsenspiegelung' });
const punktSpiegel = karo({ cols: 14, rows: 9, figuren: [{ pts: [[2, 2], [5, 2], [2, 4]] }, { pts: [[12, 7], [9, 7], [12, 5]], dash: true, fill: 'rgba(212,42,31,.15)', stroke: F.rot }], punkte: [{ x: 7, y: 4.5, name: 'Z', farbe: '#111' }, { x: 2, y: 2, name: 'A' }, { x: 12, y: 7, name: "A'" }], label: 'Punktspiegelung' }).replace('</svg>', `<path d="M${10 + 2 * 26} ${10 + 2 * 26}L${10 + 12 * 26} ${10 + 7 * 26}" stroke="#999" stroke-dasharray="5 4"/></svg>`);
kap(1).einleitung = M.einl('Symmetrie', 'Symmetrische Figuren findest du überall: in Blumen, Logos, Flaggen und Gebäuden.', [
  { titel: 'Achsensymmetrie', exponate: [
    { typ: 'bild', svg: pfeilFigur, text: 'Faltet man die Figur entlang der roten **Symmetrieachse**, liegen beide Hälften genau aufeinander.' },
    { typ: 'bild', svg: formenMitAchsen() }
  ]},
  { titel: 'Drehsymmetrie', exponate: [
    { typ: 'bild', svg: drehFiguren, text: 'Eine Figur ist **drehsymmetrisch**, wenn sie nach einer Drehung um weniger als 360° wieder genau auf sich selbst passt. **Drehwinkel = 360° : Ordnung**.' }
  ]},
  { titel: 'Achsenspiegelung', exponate: [
    { typ: 'bild', svg: achsSpiegel, text: 'Bei der **Achsenspiegelung** liegt jeder Bildpunkt gleich weit hinter der Achse wie der Originalpunkt davor. Die Verbindungsstrecke steht **senkrecht** zur Achse. Die Figur wird «umgeklappt»: Der Umlaufsinn kehrt sich um.' }
  ]},
  { titel: 'Punktspiegelung', exponate: [
    { typ: 'bild', svg: punktSpiegel, text: 'Bei der **Punktspiegelung** am Zentrum Z liegt der Bildpunkt auf der Geraden durch Z – gleich weit auf der anderen Seite. Das ist dasselbe wie eine **Drehung um 180°**.' }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('1a', '1a Die Achsensymmetrie'), lmvz('1b', '1b Die Drehsymmetrie'), lmvz('1c', '1c Die Achsenspiegelung'), lmvz('1d', '1d Die Punktspiegelung')] }] }
]);
const K1 = { s: 30, xmin: 0, xmax: 10, ymin: 0, ymax: 8 };
const linie = (x1, y1, x2, y2) => ({ pts: [[x1, y1], [x2, y2]], fill: 'none', stroke: F.rot, dash: true });
const S1 = 'Achsensymmetrie', S2 = 'Drehsymmetrie', S3 = 'Achsenspiegelung', S4 = 'Punktspiegelung';
A(1, 1, 1, S1, 'Symmetrieachsen zählen', [
  { typ: 'tabelle', frage: 'Wie viele Symmetrieachsen hat die Figur?', svg: formenMitAchsen().replace(/Quadrat: 4|Rechteck: 2|gleichseitiges Dreieck: 3/g, m => m.split(':')[0]).replace(/<path d="M[^"]*" stroke="#d42a1f"[^>]*\/>/g, ''), svgBreit: true, kopf: ['Figur', 'Anzahl Achsen'], zeilen: [['Quadrat', '[[4]]'], ['Rechteck', '[[2]]'], ['gleichseitiges Dreieck', '[[3]]']] },
  { typ: 'single', frage: 'Wie viele Symmetrieachsen hat ein Kreis?', optionen: ['*unendlich viele', '1', '2', '4'] }
]);
A(1, 1, 2, S1, 'Symmetrische Buchstaben', [
  { typ: 'kategorie', frage: 'Ist der Grossbuchstabe achsensymmetrisch?', kategorien: ['achsensymmetrisch', 'nicht achsensymmetrisch'], items: [['A', 'achsensymmetrisch'], ['H', 'achsensymmetrisch'], ['M', 'achsensymmetrisch'], ['T', 'achsensymmetrisch'], ['F', 'nicht achsensymmetrisch'], ['R', 'nicht achsensymmetrisch'], ['G', 'nicht achsensymmetrisch']] }
]);
A(1, 1, 3, S3, 'Ein Punkt wird gespiegelt', [
  { typ: 'zahl', frage: 'Der Punkt P(2|3) wird an der roten Achse gespiegelt. Wie heisst die x-Koordinate des Bildpunktes P\'?', svg: koord({ ...K1, punkte: [{ x: 2, y: 3, name: 'P' }], polys: [linie(5, 0, 5, 8)] }), antwort: 8, einheit: '' },
  { typ: 'zahl', frage: 'Und die y-Koordinate von P\'?', antwort: 3, einheit: '' }
]);
A(1, 2, 1, S2, 'Drehwinkel bestimmen', [
  { typ: 'tabelle', frage: 'Bestimme Ordnung und kleinsten Drehwinkel.', svg: drehABC, svgBreit: true, kopf: ['Figur', 'Ordnung', 'Drehwinkel in °'], zeilen: [['A', '[[3]]', '[[120]]'], ['B', '[[4]]', '[[90]]'], ['C', '[[5]]', '[[72]]']] }
]);
A(1, 2, 2, S3, 'Ein Dreieck spiegeln', [
  { typ: 'tabelle', frage: 'Das Dreieck ABC wird an der Geraden x = 5 gespiegelt. Gib die Koordinaten der Bildpunkte an.', svg: koord({ ...K1, polys: [{ pts: [[1, 1], [4, 1], [1, 3]] }, linie(5, 0, 5, 8)], punkte: [{ x: 1, y: 1, name: 'A' }, { x: 4, y: 1, name: 'B' }, { x: 1, y: 3, name: 'C' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [["A'", '[[9]]', '[[1]]'], ["B'", '[[6]]', '[[1]]'], ["C'", '[[9]]', '[[3]]']] }
]);
A(1, 2, 3, S4, 'Punktsymmetrisch oder nicht?', [
  { typ: 'kategorie', frage: 'Ist die Figur punktsymmetrisch?', kategorien: ['punktsymmetrisch', 'nicht punktsymmetrisch'], items: [['Parallelogramm', 'punktsymmetrisch'], ['Rechteck', 'punktsymmetrisch'], ['Kreis', 'punktsymmetrisch'], ['Buchstabe Z', 'punktsymmetrisch'], ['gleichseitiges Dreieck', 'nicht punktsymmetrisch'], ['Buchstabe E', 'nicht punktsymmetrisch'], ['Drachenviereck', 'nicht punktsymmetrisch']] }
]);
A(1, 3, 1, S4, 'Am Zentrum spiegeln', [
  { typ: 'tabelle', frage: 'Spiegle die Punkte am Zentrum Z(5|4).', svg: koord({ ...K1, punkte: [{ x: 5, y: 4, name: 'Z', farbe: '#111' }, { x: 2, y: 2, name: 'P' }, { x: 6, y: 1, name: 'Q' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [["P'", '[[8]]', '[[6]]'], ["Q'", '[[4]]', '[[7]]']] },
  { typ: 'single', frage: 'Eine Punktspiegelung ist dasselbe wie …', optionen: ['*eine Drehung um 180°', 'eine Drehung um 90°', 'eine Achsenspiegelung', 'eine Verschiebung'] }
]);
A(1, 3, 2, S3, 'Was bleibt gleich?', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Original und Bild sind bei einer Spiegelung gleich gross.', true], ['Bei der Achsenspiegelung bleibt der Umlaufsinn (Reihenfolge A → B → C) gleich.', false, 'Er kehrt sich um – die Figur wird umgeklappt.'], ['Bei der Punktspiegelung bleibt der Umlaufsinn gleich.', true], ['Bei der Achsenspiegelung steht die Verbindung Punkt–Bildpunkt senkrecht zur Achse.', true]] }
]);
A(1, 3, 3, S3, 'Die Achse finden', [
  { typ: 'zahl', frage: 'A(2|3) wird auf A\'(8|3) gespiegelt. Die Spiegelachse ist eine senkrechte Gerade x = ?', svg: koord({ ...K1, punkte: [{ x: 2, y: 3, name: 'A' }, { x: 8, y: 3, name: "A'" }] }), antwort: 5, einheit: '' },
  { typ: 'zahl', frage: 'B(4|1) wird auf B\'(4|7) gespiegelt. Die Spiegelachse ist eine waagrechte Gerade y = ?', antwort: 4, einheit: '' }
]);
A(1, 4, 1, S2, 'Regelmässige Vielecke', [
  { typ: 'tabelle', frage: 'Ergänze für regelmässige Vielecke.', kopf: ['Vieleck', 'Symmetrieachsen', 'Ordnung der Drehsymmetrie', 'kleinster Drehwinkel in °'], zeilen: [['Fünfeck', '[[5]]', '[[5]]', '[[72]]'], ['Sechseck', '[[6]]', '[[6]]', '[[60]]'], ['Achteck', '[[8]]', '[[8]]', '[[45]]']] },
  { typ: 'offen', frage: 'Begründe: Ein regelmässiges Vieleck mit gerader Eckenzahl ist immer punktsymmetrisch.', muster: 'Ein regelmässiges n-Eck ist drehsymmetrisch mit dem Drehwinkel 360° : n. Ist n gerade, dann ist 180° ein Vielfaches dieses Drehwinkels (z. B. beim Sechseck 3 · 60° = 180°). Eine Drehung um 180° bildet die Figur also auf sich selbst ab – und das ist genau die Punktsymmetrie.', stichworte: [['180'], ['dreh'], ['vielfach', 'mal', '3 · 60', 'gerade'], ['punktsymmetr', 'punktspiegel']] }
]);
A(1, 4, 2, S3, 'Zweimal spiegeln', [
  { typ: 'zahl', frage: 'P(1|3) wird zuerst an der Achse x = 2 gespiegelt, das Bild P\' danach an der Achse x = 5. Welche x-Koordinate hat P\'\'?', svg: koord({ ...K1, punkte: [{ x: 1, y: 3, name: 'P' }], polys: [linie(2, 0, 2, 8), linie(5, 0, 5, 8)] }), antwort: 7, einheit: '' },
  { typ: 'single', frage: 'Was hat die doppelte Spiegelung an zwei parallelen Achsen insgesamt bewirkt?', optionen: ['*eine Verschiebung um den doppelten Achsenabstand', 'eine Drehung um 90°', 'nichts – P\'\' = P', 'eine Punktspiegelung'] }
]);
A(1, 4, 3, S4, 'Beides zugleich', [
  { typ: 'multi', frage: 'Welche Figuren sind achsensymmetrisch UND punktsymmetrisch?', optionen: ['*Quadrat', '*Rechteck', '*Rhombus (Raute)', '*Kreis', 'Parallelogramm (schief)', 'gleichschenkliges Trapez'] },
  { typ: 'tabelle', frage: 'A(2|1) und A\'(8|7) liegen punktsymmetrisch zum Zentrum Z. Wo liegt Z?', kopf: ['', 'x', 'y'], zeilen: [['Z', '[[5]]', '[[4]]']] }
]);

/* ================= 2 Potenzen, Variablen und Teiler ================= */
function quadratzahlen() {
  let o = ''; [1, 2, 3, 4].forEach((n, k) => { const x0 = 30 + k * 130; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o += `<circle cx="${x0 + i * 22}" cy="${40 + j * 22}" r="8" fill="${F.blau}"/>`; o += T(x0 + (n - 1) * 11, 150, `${n}² = ${n * n}`, 'text-anchor="middle" font-weight="700"'); });
  return svg(560, 170, o, 'Quadratzahlen');
}
const potenzBild = svg(420, 150, `${T(140, 100, '2', 'font-size="72" font-weight="700" text-anchor="middle"')}${T(186, 58, '5', 'font-size="40" font-weight="700" fill="#d42a1f"')}${T(250, 96, '= 2 · 2 · 2 · 2 · 2 = 32', 'font-size="20"')}
  <path d="M120 116l-40 20" stroke="#111"/>${T(20, 145, 'Basis', 'font-weight="700"')}<path d="M196 30l40-14" stroke="${F.rot}"/>${T(240, 20, 'Exponent (Hochzahl)', `font-weight="700" fill="${F.rot}"`)}`, 'Potenz');
function streichholz(n) { let o = ''; const a = 46; for (let k = 0; k < n; k++) { const x = 20 + k * a; o += `<path d="M${x} 20H${x + a}M${x} ${20 + a}H${x + a}${k === 0 ? `M${x} 20V${20 + a}` : ''}M${x + a} 20V${20 + a}" stroke="#c98a3a" stroke-width="6" stroke-linecap="round"/>`; } return o; }
const holzMuster = svg(620, 110, `<g>${streichholz(1)}</g><g transform="translate(90 0)">${streichholz(2)}</g><g transform="translate(240 0)">${streichholz(3)}</g>${T(45, 96, 'Figur 1')}${T(150, 96, 'Figur 2')}${T(320, 96, 'Figur 3')}`, 'Streichholzmuster');
function teilerRechtecke() {
  let o = ''; [[1, 12], [2, 6], [3, 4]].forEach(([r, c], k) => { const y0 = 20 + [0, 40, 100][k]; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) o += `<rect x="${30 + j * 18}" y="${y0 + i * 18}" width="16" height="16" fill="${F.gold}"/>`; o += T(270, y0 + r * 9 + 5, `${r} · ${c} = 12`, 'font-weight="700"'); });
  return svg(400, 180, o, 'Rechtecke mit 12 Feldern');
}
function sieb() {
  const prim = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  let o = ''; for (let n = 1; n <= 50; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10); o += `<rect x="${12 + i * 44}" y="${12 + j * 34}" width="42" height="32" rx="4" fill="${prim(n) ? F.rot : '#ece6da'}"/>${T(12 + i * 44 + 21, 12 + j * 34 + 21, n, `text-anchor="middle" font-weight="700" fill="${prim(n) ? '#fff' : '#777'}"`)}`; }
  return svg(464, 196, o, 'Primzahlen bis 50');
}
kap(2).einleitung = M.einl('Potenzen, Variablen und Teiler', 'Potenzen sind abgekürzte Multiplikationen, Variablen stehen für Zahlen, und mit Teilern und Primzahlen untersuchst du, wie Zahlen aufgebaut sind.', [
  { titel: 'Potenzen und Regeln', exponate: [
    { typ: 'bild', svg: potenzBild },
    { typ: 'bild', svg: quadratzahlen(), text: '**Quadratzahlen** lassen sich als Quadrate legen: n² = n · n.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Regel', 'Beispiel'], zeilen: [['**Klammern** zuerst', '(2 + 3) · 4 = 20'], ['**Potenz vor Punkt**', '2 · 3² = 2 · 9 = 18'], ['**Punkt vor Strich**', '2 + 3 · 4 = 14'], ['**Vertauschungsgesetz**', '7 · 5 = 5 · 7'], ['**Verteilungsgesetz**', '6 · (10 + 3) = 6 · 10 + 6 · 3 = 78'], ['**Potenzgesetz**', '2³ · 2⁴ = 2⁷ (gleiche Basis: Exponenten addieren)']] } }] }
  ]},
  { titel: 'Variablen', exponate: [
    { typ: 'bild', svg: holzMuster, text: 'Figur n braucht **3 · n + 1** Hölzchen. Die **Variable** n steht für eine beliebige Zahl – so beschreibt ein einziger Term das ganze Muster.' }
  ]},
  { titel: 'Teiler und Primzahlen', exponate: [
    { typ: 'bild', svg: teilerRechtecke(), text: '12 Felder lassen sich zu drei Rechtecken legen. Darum hat 12 die **Teiler** 1, 2, 3, 4, 6 und 12.' },
    { typ: 'bild', svg: sieb(), text: '**Primzahlen** (rot) haben genau zwei Teiler: 1 und sich selbst. 1 ist keine Primzahl.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Teilbar durch …', 'wenn …'], zeilen: [['2', 'die letzte Ziffer gerade ist'], ['3', 'die Quersumme durch 3 teilbar ist'], ['5', 'die letzte Ziffer 0 oder 5 ist'], ['9', 'die Quersumme durch 9 teilbar ist'], ['10', 'die letzte Ziffer 0 ist']] } }] }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('2a', '2a Potenzen, Regeln und Gesetze'), lmvz('2b', '2b Variablen'), lmvz('2c', '2c Teiler, Vielfache und Primzahlen')] }] }
]);
const P1 = 'Potenzen und Regeln', P2 = 'Variablen', P3 = 'Teiler und Primzahlen';
A(2, 1, 1, P1, 'Potenzen ausrechnen', [
  { typ: 'zahl', frage: '2³ = ?', svg: potenzBild, antwort: 8 }, { typ: 'zahl', frage: '5² = ?', antwort: 25 }, { typ: 'zahl', frage: '10⁴ = ?', antwort: 10000 }
]);
A(2, 1, 2, P3, 'Teiler von 12', [
  { typ: 'multi', frage: 'Welche Zahlen sind Teiler von 12?', svg: teilerRechtecke(), optionen: ['*1', '*2', '*3', '*4', '*6', '*12', '5', '8'] },
  { typ: 'single', frage: 'Ist 7 eine Primzahl?', optionen: ['*Ja, sie hat nur die Teiler 1 und 7.', 'Nein, sie ist ungerade.', 'Nein, sie hat drei Teiler.', 'Ja, weil sie kleiner als 10 ist.'] }
]);
A(2, 1, 3, P2, 'Zahlen einsetzen', [
  { typ: 'zahl', frage: 'Setze x = 3 ein: 4 · x = ?', antwort: 12 }, { typ: 'zahl', frage: 'Setze x = 3 ein: x + 7 = ?', antwort: 10 },
  { typ: 'tabelle', frage: 'Berechne den Term 2 · n + 1.', kopf: ['n', '2 · n + 1'], zeilen: [['1', '[[3]]'], ['2', '[[5]]'], ['5', '[[11]]']] }
]);
A(2, 2, 1, P1, 'Was kommt zuerst?', [
  { typ: 'zahl', frage: '3 + 4 · 5 = ?', antwort: 23 }, { typ: 'zahl', frage: '(3 + 4) · 5 = ?', antwort: 35 }, { typ: 'zahl', frage: '2 + 3² = ?', antwort: 11 }
]);
A(2, 2, 2, P3, 'Primzahlen erkennen', [
  { typ: 'multi', frage: 'Welche Zahlen sind Primzahlen?', optionen: ['*2', '*11', '*17', '*23', '1', '9', '15', '21'] },
  { typ: 'zahl', frage: 'Wie viele Primzahlen gibt es zwischen 1 und 20?', svg: sieb(), antwort: 8, einheit: 'Primzahlen' }
]);
A(2, 2, 3, P2, 'Das Streichholzmuster', [
  { typ: 'tabelle', frage: 'Wie viele Hölzchen braucht die Figur?', svg: holzMuster, svgBreit: true, kopf: ['Figur (Anzahl Quadrate)', 'Hölzchen'], zeilen: [['1', '4'], ['2', '[[7]]'], ['3', '[[10]]'], ['4', '[[13]]']] },
  { typ: 'single', frage: 'Welcher Term beschreibt die Anzahl Hölzchen für Figur n?', optionen: ['*3 · n + 1', '4 · n', 'n + 3', '3 · n'] }
]);
A(2, 3, 1, P1, 'Potenzgesetze', [
  { typ: 'luecke', frage: 'Ergänze den Exponenten.', text: '2³ · 2⁴ = 2^{{*7|12|1}} · · · 10² · 10³ = 10^{{*5|6|1}} · · · 5⁶ : 5² = 5^{{*4|3|8}}' },
  { typ: 'zahl', frage: '3⁴ = ?', antwort: 81 }, { typ: 'zahl', frage: '4³ = ?', antwort: 64 }
]);
A(2, 3, 2, P3, 'ggT und kgV', [
  { typ: 'zahl', frage: 'Bestimme den grössten gemeinsamen Teiler: ggT(24, 36) = ?', antwort: 12 },
  { typ: 'zahl', frage: 'Bestimme das kleinste gemeinsame Vielfache: kgV(4, 6) = ?', antwort: 12 },
  { typ: 'luecke', frage: 'Zerlege 60 in Primfaktoren.', text: '60 = 2^{{*2|3|1}} · {{*3|4|6}} · 5' }
]);
A(2, 3, 3, P1, 'Geschickt rechnen', [
  { typ: 'zahl', frage: 'Rechne geschickt mit dem Verteilungsgesetz: 7 · 98 = 7 · 100 − 7 · 2 = ?', antwort: 686 },
  { typ: 'luecke', frage: 'Löse die Klammer auf.', text: '6 · (x + 4) = 6x + {{*24|10|4}} · · · 3 · (2a − 5) = 6a − {{*15|5|8}}' }
]);
A(2, 4, 1, P3, 'Die Quersummenregel', [
  { typ: 'kategorie', frage: 'Ist die Zahl durch 3 teilbar? Nutze die Quersumme.', kategorien: ['durch 3 teilbar', 'nicht durch 3 teilbar'], items: [['123', 'durch 3 teilbar'], ['457', 'nicht durch 3 teilbar'], ['1011', 'durch 3 teilbar'], ['2222', 'nicht durch 3 teilbar'], ['9876', 'durch 3 teilbar']] },
  { typ: 'offen', frage: 'Erkläre an der Zahl 123, warum die Quersummenregel funktioniert.', muster: '123 = 1 · 100 + 2 · 10 + 3 = 1 · (99 + 1) + 2 · (9 + 1) + 3. Die Teile 99 und 9 sind immer durch 3 teilbar. Übrig bleibt 1 + 2 + 3 = 6, also die Quersumme. Ist die Quersumme durch 3 teilbar, ist es die ganze Zahl auch.', stichworte: [['99', '9', '100', 'zehn'], ['quersumme', '1 + 2 + 3', '6'], ['teilbar']] }
]);
A(2, 4, 2, P2, 'Dreieckszahlen', [
  { typ: 'tabelle', frage: 'Punkte werden zu Dreiecken gelegt: 1, 3, 6, 10, … Ergänze.', kopf: ['Figur n', 'Anzahl Punkte'], zeilen: [['1', '1'], ['2', '3'], ['3', '6'], ['4', '[[10]]'], ['5', '[[15]]']] },
  { typ: 'single', frage: 'Welcher Term beschreibt die Anzahl Punkte von Figur n?', optionen: ['*n · (n + 1) : 2', 'n · n', '2 · n + 1', 'n + 2'] },
  { typ: 'zahl', frage: 'Wie viele Punkte hat Figur 10?', antwort: 55, einheit: 'Punkte' }
]);
A(2, 4, 3, P3, 'Teiler im Alltag', [
  { typ: 'zahl', frage: 'Bus A fährt alle 12 Minuten, Bus B alle 18 Minuten. Um 8.00 Uhr fahren beide gleichzeitig ab. Nach wie vielen Minuten fahren sie wieder gleichzeitig?', antwort: 36, einheit: 'min' },
  { typ: 'zahl', frage: 'Ein Boden misst 84 cm × 60 cm. Er soll ohne Zuschnitt mit möglichst grossen quadratischen Platten belegt werden. Wie lang ist eine Plattenseite?', antwort: 12, einheit: 'cm' }
]);

/* ================= 3 Daten, Grössen und Prozente ================= */
const schulweg = balken({ daten: [['Velo', 9], ['zu Fuss', 6], ['Bus', 4], ['Auto', 2], ['Trotti', 1]], max: 10, schritt: 2, titel: 'Schulweg der Klasse 1b', einheit: 'Anzahl' });
function hunderter(n) { let o = ''; for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10); o += `<rect x="${14 + i * 20}" y="${14 + j * 20}" width="18" height="18" fill="${k < n ? F.rot : '#ece6da'}"/>`; } return svg(228, 228, o, `Hunderterfeld mit ${n} Feldern`); }
function treppe() {
  const stufen = [['km', 'm', '1000'], ['m', 'dm', '10'], ['dm', 'cm', '10'], ['cm', 'mm', '10']];
  let o = T(20, 26, 'Längen: Faktor 10 (km → m: 1000)', 'font-weight="700"') + T(20, 132, 'Flächen: Faktor 100 · Volumen: Faktor 1000', 'font-weight="700"');
  ['km', 'm', 'dm', 'cm', 'mm'].forEach((e, k) => { o += `<rect x="${20 + k * 110}" y="40" width="90" height="40" rx="6" fill="${F.blau}"/>${T(65 + k * 110, 66, e, 'text-anchor="middle" fill="#fff" font-weight="700"')}`; if (k < 4) o += `<path d="M${112 + k * 110} 60h14" stroke="#111" stroke-width="2"/>${T(119 + k * 110, 100, '· ' + stufen[k][2], 'text-anchor="middle" font-size="12"')}`; });
  ['m²', 'dm²', 'cm²', 'mm²'].forEach((e, k) => { o += `<rect x="${20 + k * 110}" y="146" width="90" height="34" rx="6" fill="${F.gold}"/>${T(65 + k * 110, 168, e, 'text-anchor="middle" font-weight="700"')}`; });
  ['m³', 'dm³ = l', 'cm³ = ml'].forEach((e, k) => { o += `<rect x="${20 + k * 140}" y="196" width="120" height="34" rx="6" fill="${F.gruen}"/>${T(80 + k * 140, 218, e, 'text-anchor="middle" font-weight="700" fill="#fff"')}`; });
  return svg(580, 244, o, 'Einheiten');
}
kap(3).einleitung = M.einl('Daten, Grössen und Prozente', 'Mit Diagrammen machst du Daten sichtbar. Prozente vergleichen Anteile, und Einheiten helfen dir, Grössen richtig umzurechnen.', [
  { titel: 'Daten darstellen', exponate: [
    { typ: 'bild', svg: schulweg, text: 'Ein **Balkendiagramm** vergleicht Anzahlen.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Kennwert', 'So berechnest du ihn (Beispiel 2, 4, 4, 6, 9)'], zeilen: [['**Mittelwert**', 'Summe : Anzahl = 25 : 5 = 5'], ['**Median**', 'der Wert in der Mitte der geordneten Liste = 4'], ['**Spannweite**', 'grösster − kleinster Wert = 9 − 2 = 7']] } }] }
  ]},
  { titel: 'Prozente', exponate: [
    { typ: 'bild', svg: hunderter(25), text: '**Prozent** heisst «von Hundert»: 25 von 100 Feldern sind rot = **25 %** = ¼.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Prozent', 'Bruch', 'Beispiel: von 80 Fr.'], zeilen: [['100 %', 'das Ganze', '80 Fr.'], ['50 %', '½', '40 Fr.'], ['25 %', '¼', '20 Fr.'], ['10 %', '1/10', '8 Fr.'], ['1 %', '1/100', '0,80 Fr.']] } }, { merke: '**Prozentwert = Grundwert · Prozentsatz : 100.** Beispiel: 20 % von 80 = 80 · 20 : 100 = 16.' }] },
    { typ: 'bild', svg: kreis({ daten: [['Velo', 50, F.blau], ['zu Fuss', 25, F.gold], ['Bus', 15, F.rot], ['Auto', 10, F.grau]], titel: 'Anteile in %' }), text: 'Ein **Kreisdiagramm** zeigt Anteile am Ganzen (100 %).' }
  ]},
  { titel: 'Flächen und Volumen', exponate: [
    { typ: 'bild', svg: treppe(), text: 'Bei **Flächen** springt jede Stufe um den Faktor 100 (1 m² = 100 dm²), bei **Volumen** um 1000 (1 m³ = 1000 dm³). **1 dm³ = 1 Liter**.' }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('3a', '3a Daten darstellen'), lmvz('3b', '3b Grössen und Prozente'), lmvz('3c', '3c Flächen und Volumen')] }] }
]);
const D1 = 'Daten darstellen', D2 = 'Grössen und Prozente', D3 = 'Flächen und Volumen';
A(3, 1, 1, D1, 'Ein Diagramm lesen', [
  { typ: 'zahl', frage: 'Wie viele Kinder kommen mit dem Velo?', svg: schulweg, antwort: 9, einheit: 'Kinder' },
  { typ: 'zahl', frage: 'Wie viele Kinder sind es insgesamt?', antwort: 22, einheit: 'Kinder' }
]);
A(3, 1, 2, D2, 'Prozent heisst «von Hundert»', [
  { typ: 'zahl', frage: 'Wie viel Prozent des Hunderterfeldes sind rot?', svg: hunderter(35), antwort: 35, einheit: '%' },
  { typ: 'zuordnen', frage: 'Was gehört zusammen?', paare: [['50 %', 'die Hälfte'], ['25 %', 'ein Viertel'], ['10 %', 'ein Zehntel'], ['100 %', 'das Ganze']] }
]);
A(3, 1, 3, D3, 'Einheiten umrechnen', [
  { typ: 'zahl', frage: '3 m = ? cm', antwort: 300, einheit: 'cm' }, { typ: 'zahl', frage: '2 kg = ? g', antwort: 2000, einheit: 'g' }, { typ: 'zahl', frage: '1,5 h = ? min', antwort: 90, einheit: 'min' }
]);
A(3, 2, 1, D1, 'Mittelwert und Spannweite', [
  { typ: 'zahl', frage: 'An vier Tagen wurden mittags 12 °C, 15 °C, 9 °C und 14 °C gemessen. Berechne den Mittelwert.', antwort: 12.5, toleranz: 0.01, einheit: '°C' },
  { typ: 'zahl', frage: 'Wie gross ist die Spannweite?', antwort: 6, einheit: '°C' }
]);
A(3, 2, 2, D2, 'Prozente berechnen', [
  { typ: 'zahl', frage: 'Wie viel sind 20 % von 80 Fr.?', antwort: 16, einheit: 'Fr.' },
  { typ: 'zahl', frage: '15 von 60 Kindern spielen Fussball. Wie viel Prozent sind das?', antwort: 25, einheit: '%' }
]);
A(3, 2, 3, D3, 'Flächeneinheiten', [
  { typ: 'zahl', frage: '1 m² = ? dm²', svg: treppe(), antwort: 100, einheit: 'dm²' }, { typ: 'zahl', frage: '3 m² = ? cm²', antwort: 30000, einheit: 'cm²' }, { typ: 'zahl', frage: '500 cm² = ? dm²', antwort: 5, einheit: 'dm²' }
]);
const kreis240 = kreis({ daten: [['Velo', 50, F.blau], ['zu Fuss', 25, F.gold], ['Bus', 15, F.rot], ['Auto', 10, F.grau]], titel: 'Schulweg von 240 Kindern' });
A(3, 3, 1, D1, 'Das Kreisdiagramm', [
  { typ: 'zahl', frage: 'Das Diagramm zeigt den Schulweg von 240 Kindern. «Zu Fuss» sind 25 %. Wie viele Kinder sind das?', svg: kreis240, antwort: 60, einheit: 'Kinder' },
  { typ: 'zahl', frage: '«Bus» sind 15 %. Wie viele Kinder sind das?', antwort: 36, einheit: 'Kinder' }
]);
A(3, 3, 2, D2, 'Rabatt und Aufschlag', [
  { typ: 'zahl', frage: 'Eine Jacke kostet 120 Fr. Im Ausverkauf gibt es 25 % Rabatt. Wie viel kostet sie jetzt?', antwort: 90, einheit: 'Fr.' },
  { typ: 'zahl', frage: 'Ein Velo kostet 480 Fr. Der Preis steigt um 5 %. Wie viel kostet es neu?', antwort: 504, einheit: 'Fr.' }
]);
A(3, 3, 3, D3, 'Volumen und Liter', [
  { typ: 'zahl', frage: '2,5 l = ? cm³ (Tipp: 1 cm³ = 1 ml)', antwort: 2500, einheit: 'cm³' },
  { typ: 'zahl', frage: 'Ein Aquarium ist 50 cm lang, 30 cm breit und 40 cm hoch. Wie viele Liter fasst es?', antwort: 60, einheit: 'l' }
]);
A(3, 4, 1, D1, 'Mittelwert oder Median?', [
  { typ: 'zahl', frage: 'Fünf Kinder haben 3, 4, 4, 5 und 30 Fr. Sackgeld pro Woche. Berechne den Mittelwert.', antwort: 9.2, toleranz: 0.01, einheit: 'Fr.' },
  { typ: 'zahl', frage: 'Bestimme den Median.', antwort: 4, einheit: 'Fr.' },
  { typ: 'offen', frage: 'Welcher Kennwert beschreibt hier das «typische» Sackgeld besser? Begründe.', muster: 'Der Median (4 Fr.) beschreibt es besser. Der eine Wert von 30 Fr. ist ein Ausreisser und zieht den Mittelwert stark nach oben. Vier von fünf Kindern haben weniger als den Mittelwert von 9,20 Fr. Der Median wird vom Ausreisser nicht beeinflusst.', stichworte: [['median'], ['ausreisser', '30', 'extrem', 'aussergewöhnlich'], ['mittelwert', 'durchschnitt', 'nach oben', 'verzerrt']] }
]);
A(3, 4, 2, D2, 'Prozentsatz und Grundwert', [
  { typ: 'zahl', frage: '30 % der Besucher eines Konzerts sind Kinder. Das sind 45 Kinder. Wie viele Besucher sind es insgesamt?', antwort: 150, einheit: 'Personen' },
  { typ: 'zahl', frage: 'Ein Preis steigt von 80 Fr. auf 92 Fr. Um wie viel Prozent ist er gestiegen?', antwort: 15, einheit: '%' }
]);
A(3, 4, 3, D3, 'Grosse Flächen, grosse Volumen', [
  { typ: 'zahl', frage: 'Ein Fussballfeld ist 105 m lang und 68 m breit. Wie viele Hektaren sind das? (1 ha = 10 000 m², drei Stellen nach dem Komma)', antwort: 0.714, toleranz: 0.0005, einheit: 'ha' },
  { typ: 'zahl', frage: 'Ein Pool ist 8 m lang, 4 m breit und 1,5 m tief. Wie viele Liter Wasser braucht es, um ihn ganz zu füllen?', antwort: 48000, einheit: 'l' }
]);
})();
