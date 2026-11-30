/* ZoPAmP – Mathematik 1, Kapitel 4–6 */
(() => {
const M = window.ZoPAmPMathe, { F, T, svg, ohne, koord, koordPct, zahlenstrahl, wuerfelbau, ansicht, draufsicht, netz, wuerfel, gluecksrad, A, kap, lmvz } = M;

/* ================= 4 Körper, Netze und Ansichten ================= */
const KF = { f1: '#f2d36b', f2: '#d9b648', f3: '#b8962e' };
const KOERPER = {
  'Würfel': `<polygon points="40,60 100,60 100,120 40,120" fill="${KF.f1}" stroke="#333" stroke-width="2"/><polygon points="40,60 70,35 130,35 100,60" fill="${KF.f2}" stroke="#333" stroke-width="2"/><polygon points="100,60 130,35 130,95 100,120" fill="${KF.f3}" stroke="#333" stroke-width="2"/>`,
  'Quader': `<polygon points="20,70 110,70 110,120 20,120" fill="${KF.f1}" stroke="#333" stroke-width="2"/><polygon points="20,70 45,50 135,50 110,70" fill="${KF.f2}" stroke="#333" stroke-width="2"/><polygon points="110,70 135,50 135,100 110,120" fill="${KF.f3}" stroke="#333" stroke-width="2"/>`,
  'Prisma': `<polygon points="20,120 70,120 45,70" fill="${KF.f1}" stroke="#333" stroke-width="2"/><polygon points="70,120 140,95 115,45 45,70" fill="${KF.f3}" stroke="#333" stroke-width="2"/><path d="M20 120L90 95L115 45M90 95L140 95" stroke="#333" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>`,
  'Pyramide': `<polygon points="30,115 100,125 80,30" fill="${KF.f1}" stroke="#333" stroke-width="2"/><polygon points="100,125 135,100 80,30" fill="${KF.f3}" stroke="#333" stroke-width="2"/><path d="M30 115L65 92L135 100M65 92L80 30" stroke="#333" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>`,
  'Zylinder': `<path d="M40 40V115A40 12 0 0 0 120 115V40" fill="${KF.f1}" stroke="#333" stroke-width="2"/><ellipse cx="80" cy="40" rx="40" ry="12" fill="${KF.f2}" stroke="#333" stroke-width="2"/>`,
  'Kegel': `<path d="M40 115L80 25L120 115A40 12 0 0 1 40 115Z" fill="${KF.f1}" stroke="#333" stroke-width="2"/><path d="M40 115A40 12 0 0 1 120 115" stroke="#333" stroke-dasharray="4 3" fill="none"/>`,
  'Kugel': `<defs><radialGradient id="kg-k" cx=".35" cy=".35"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#c9a53a"/></radialGradient></defs><circle cx="80" cy="78" r="50" fill="url(#kg-k)" stroke="#333" stroke-width="2"/><ellipse cx="80" cy="78" rx="50" ry="14" fill="none" stroke="#333" stroke-dasharray="4 3"/>`
};
const koerperSvg = n => `<svg viewBox="0 0 160 140" role="img" aria-label="${n}">${KOERPER[n]}</svg>`;
const vierKoerper = (liste) => svg(liste.length * 160, 160, liste.map((n, k) => `<g transform="translate(${k * 160} 0)">${ohne(koerperSvg(n))}</g>${T(k * 160 + 80, 152, String.fromCharCode(65 + k), 'text-anchor="middle" font-weight="700"')}`).join(''), 'Körper');
const kreuz = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
const netzABCD = svg(700, 200, [[kreuz, 'A'], [[[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], 'B'], [[[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1]], 'C'], [[[0, 1], [1, 1], [2, 1], [3, 1], [3, 0], [0, 2]], 'D']].map(([z, n], k) => `<g transform="translate(${k * 175} 20)">${ohne(netz(z, { a: 36 }))}</g>${T(k * 175 + 70, 194, n, 'text-anchor="middle" font-weight="700"')}`).join(''), 'Vier Netze');
const BAU = [[2, 1, 0], [1, 1, 1], [3, 2, 1]];
kap(4).einleitung = M.einl('Körper, Netze und Ansichten', 'Körper haben **Flächen**, **Kanten** und **Ecken**. Faltet man ein **Netz**, entsteht ein Körper. **Ansichten** zeigen den Körper von vorne, von der Seite und von oben.', [
  { titel: 'Körper', exponate: [
    { typ: 'galerie', klein: true, items: Object.keys(KOERPER).map(n => ({ svg: koerperSvg(n), titel: n })) },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Körper', 'Flächen', 'Kanten', 'Ecken'], zeilen: [['Würfel', '6', '12', '8'], ['Quader', '6', '12', '8'], ['dreiseitiges Prisma', '5', '9', '6'], ['quadratische Pyramide', '5', '8', '5']] } }, { merke: 'Für alle Körper mit ebenen Flächen gilt: **Ecken − Kanten + Flächen = 2** (Eulersche Polyederformel).' }] }
  ]},
  { titel: 'Netze', exponate: [
    { typ: 'bild', svg: netz(kreuz, { texte: [2, 3, 1, 4, 6, 5] }), text: 'Ein **Würfelnetz** besteht aus 6 Quadraten. Beim Spielwürfel ergeben gegenüberliegende Seiten zusammen immer **7**. Es gibt genau **11** verschiedene Würfelnetze.' }
  ]},
  { titel: 'Ansichten', exponate: [
    { typ: 'bild', svg: wuerfelbau(BAU), text: 'Ein Würfelgebäude aus 12 Würfeln.' },
    { typ: 'bild', svg: svg(560, 170, `<g transform="translate(10 20)">${ohne(ansicht([3, 2, 1], { titel: 'von vorne' }))}</g><g transform="translate(200 20)">${ohne(ansicht([3, 1, 2], { titel: 'von rechts' }))}</g><g transform="translate(390 20)">${ohne(draufsicht(BAU))}</g>${T(400, 22, 'von oben', 'font-size="12" font-weight="700"')}`, 'Drei Ansichten'), text: 'Die **Vorderansicht** zeigt die höchsten Würfel jeder Spalte, die **Draufsicht** (von oben) zeigt den Grundriss.' }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('4a', '4a Geometrische Körper und ihre Netze'), lmvz('4b', '4b Körper und ihre Ansichten')] }] }
]);
const K1 = 'Körper und Netze', K2 = 'Körper und ihre Ansichten';
A(4, 1, 1, K1, 'Körper benennen', [
  { typ: 'zuordnen', frage: 'Wie heisst der Körper?', svg: vierKoerper(['Zylinder', 'Pyramide', 'Kugel', 'Quader']), svgBreit: true, paare: [['A', 'Zylinder'], ['B', 'Pyramide'], ['C', 'Kugel'], ['D', 'Quader']] }
]);
A(4, 1, 2, K1, 'Der Würfel genau betrachtet', [
  { typ: 'tabelle', frage: 'Zähle beim Würfel.', svg: koerperSvg('Würfel'), kopf: ['', 'Anzahl'], zeilen: [['Flächen', '[[6]]'], ['Kanten', '[[12]]'], ['Ecken', '[[8]]']] }
]);
A(4, 1, 3, K1, 'Der Spielwürfel', [
  { typ: 'zahl', frage: 'Beim Spielwürfel ergeben gegenüberliegende Seiten zusammen 7. Welche Zahl liegt der 2 gegenüber?', svg: svg(220, 90, `${wuerfel(2, 20, 15, 60)}${wuerfel(5, 130, 15, 60)}`, 'Würfelseiten'), antwort: 5 },
  { typ: 'zahl', frage: 'Welche Zahl liegt der 6 gegenüber?', antwort: 1 }
]);
A(4, 2, 1, K1, 'Welche Netze passen?', [
  { typ: 'multi', frage: 'Aus welchen Netzen kann man einen Würfel falten?', svg: netzABCD, svgBreit: true, optionen: ['*A', '*B', '*D', 'C'] }
]);
A(4, 2, 2, K2, 'Würfel zählen', [
  { typ: 'zahl', frage: 'Aus wie vielen Würfeln besteht das Gebäude? (Es hat keine versteckten Lücken.)', svg: wuerfelbau([[1, 1], [2, 1]]), antwort: 5, einheit: 'Würfel' },
  { typ: 'zahl', frage: 'Und dieses Gebäude?', svg: wuerfelbau([[2, 2, 1], [1, 1, 1]]), antwort: 8, einheit: 'Würfel' }
]);
A(4, 2, 3, K1, 'Flächen, Kanten, Ecken', [
  { typ: 'tabelle', frage: 'Ergänze.', svg: vierKoerper(['Quader', 'Prisma', 'Pyramide']), svgBreit: true, kopf: ['Körper', 'Flächen', 'Kanten', 'Ecken'], zeilen: [['A Quader', '[[6]]', '[[12]]', '[[8]]'], ['B dreiseitiges Prisma', '[[5]]', '[[9]]', '[[6]]'], ['C quadratische Pyramide', '[[5]]', '[[8]]', '[[5]]']] }
]);
const BAU2 = [[1, 2, 1], [2, 3, 1]];
A(4, 3, 1, K2, 'Die richtige Ansicht', [
  { typ: 'single', frage: 'Welches Bild zeigt das Gebäude von vorne? (Vorne ist unten links im Bild, du schaust von links unten.)', svg: svg(620, 190, `<g transform="translate(0 0)">${ohne(wuerfelbau(BAU2, { a: 26 }))}</g><g transform="translate(230 50)">${ohne(ansicht([2, 3, 1]))}</g>${T(275, 40, 'A', 'font-weight="700"')}<g transform="translate(360 50)">${ohne(ansicht([1, 2, 1]))}</g>${T(405, 40, 'B', 'font-weight="700"')}<g transform="translate(490 50)">${ohne(ansicht([2, 2, 3]))}</g>${T(535, 40, 'C', 'font-weight="700"')}`, 'Gebäude und drei Ansichten'), svgBreit: true, optionen: ['*A', 'B', 'C'] },
  { typ: 'zahl', frage: 'Aus wie vielen Würfeln besteht das Gebäude?', antwort: 10, einheit: 'Würfel' }
]);
A(4, 3, 2, K1, 'Gegenüberliegende Seiten', [
  { typ: 'tabelle', frage: 'Das Netz wird zu einem Würfel gefaltet. Welche Zahl liegt gegenüber?', svg: netz(kreuz, { texte: ['A', 'B', 'C', 'D', 'E', 'F'] }), kopf: ['Fläche', 'liegt gegenüber von'], zeilen: [['A', '[[F]]'], ['B', '[[D]]'], ['C', '[[E]]']] }
]);
A(4, 3, 3, K2, 'Von oben betrachtet', [
  { typ: 'zahl', frage: 'Die Zahlen in der Draufsicht geben an, wie viele Würfel übereinander stehen. Wie viele Würfel sind es insgesamt?', svg: svg(150, 120, [[3, 1, 2], [2, 1, 1]].map((z, j) => z.map((hh, i) => `<rect x="${15 + i * 40}" y="${15 + j * 40}" width="40" height="40" fill="#f2d36b" stroke="#333"/>${T(35 + i * 40, 41 + j * 40, hh, 'text-anchor="middle" font-weight="700"')}`).join('')).join(''), 'Draufsicht mit Zahlen'), antwort: 10, einheit: 'Würfel' },
  { typ: 'single', frage: 'Wie sieht dieses Gebäude von vorne aus? (Vorne ist unten in der Draufsicht.)', svg: svg(420, 150, `<g transform="translate(10 10)">${ohne(ansicht([3, 1, 2]))}</g>${T(50, 145, 'A', 'font-weight="700"')}<g transform="translate(150 10)">${ohne(ansicht([2, 1, 1]))}</g>${T(190, 145, 'B', 'font-weight="700"')}<g transform="translate(290 10)">${ohne(ansicht([3, 2, 1]))}</g>${T(330, 145, 'C', 'font-weight="700"')}`, 'Drei Ansichten'), optionen: ['*A', 'B', 'C'] }
]);
A(4, 4, 1, K1, 'Die Eulersche Formel', [
  { typ: 'tabelle', frage: 'Ein Prisma hat ein Sechseck als Grund- und Deckfläche. Ergänze.', kopf: ['', 'Anzahl'], zeilen: [['Ecken', '[[12]]'], ['Flächen', '[[8]]'], ['Kanten', '[[18]]']] },
  { typ: 'zahl', frage: 'Ein Körper hat 10 Ecken und 15 Kanten. Wie viele Flächen hat er? (E − K + F = 2)', antwort: 7, einheit: 'Flächen' }
]);
A(4, 4, 2, K1, 'Der angemalte Würfel', [
  { typ: 'tabelle', frage: 'Ein Würfel aus 3 · 3 · 3 = 27 kleinen Würfeln wird aussen rot angemalt und dann zerlegt. Wie viele kleine Würfel haben …', svg: wuerfelbau([[3, 3, 3], [3, 3, 3], [3, 3, 3]], { a: 24 }), kopf: ['rote Flächen', 'Anzahl kleine Würfel'], zeilen: [['3', '[[8]]'], ['2', '[[12]]'], ['1', '[[6]]'], ['0', '[[1]]']] }
]);
A(4, 4, 3, K2, 'Wie viele Netze?', [
  { typ: 'single', frage: 'Wie viele verschiedene Würfelnetze gibt es?', optionen: ['*11', '6', '8', '24'] },
  { typ: 'offen', frage: 'Ein Netz besteht aus vier Quadraten in einer Reihe. Dazu kommt je ein Quadrat oberhalb und unterhalb des zweiten Quadrats. Ist das ein Würfelnetz? Begründe.', muster: 'Die vier Quadrate in der Reihe bilden beim Falten die vier Seitenflächen rundherum. Die beiden anderen Quadrate werden Deckel und Boden. Liegen sie an derselben Reihen-Fläche oben und unten an, klappt eines nach oben und eines nach unten – das ergibt einen geschlossenen Würfel. Es ist also ein Würfelnetz.', stichworte: [['vier', '4', 'reihe', 'rundherum', 'seiten'], ['deckel', 'boden', 'oben', 'unten'], ['würfelnetz', 'würfel', 'geschlossen', 'ja']] }
]);

/* ================= 5 Regelmässigkeiten des Zufalls ================= */
const RAD = gluecksrad([['1', F.rot], ['2', F.blau], ['1', F.rot], ['3', F.gold]]);
kap(5).einleitung = M.einl('Regelmässigkeiten des Zufalls', 'Beim Würfeln weiss niemand, was als Nächstes kommt. Bei vielen Würfen zeigen sich aber **Regelmässigkeiten**.', [
  { titel: 'Würfel-Simulator', exponate: [{ typ: 'zufall', titel: 'Würfle 1000-mal!', anleitung: 'Beobachte die Balken: Was passiert, wenn du sehr oft würfelst?' }] },
  { titel: 'Wahrscheinlichkeit', exponate: [
    { typ: 'bloecke', bloecke: [
      { tabelle: { kopf: ['Begriff', 'Bedeutung', 'Beispiel Würfel'], zeilen: [['**Zufallsexperiment**', 'Der Ausgang ist nicht vorhersehbar.', 'einmal würfeln'], ['**Ergebnisse**', 'alle möglichen Ausgänge', '1, 2, 3, 4, 5, 6'], ['**Ereignis**', 'eine Auswahl von Ergebnissen', '«gerade Zahl» = 2, 4, 6'], ['**Wahrscheinlichkeit**', 'günstige Fälle : mögliche Fälle', 'P(gerade) = 3/6 = ½ = 50 %']] } },
      { merke: '**Relative Häufigkeit** = Anzahl Treffer : Anzahl Versuche. Bei sehr vielen Versuchen kommt sie der Wahrscheinlichkeit immer näher (**Gesetz der grossen Zahlen**).' }
    ]},
    { typ: 'bild', svg: RAD, text: 'Bei diesem Glücksrad ist die Wahrscheinlichkeit für «1» gleich 2/4 = 50 %, für «2» und «3» je 25 %.' }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('5', '5 Regelmässigkeiten des Zufalls')] }] }
]);
const Z1 = 'Zufall und Wahrscheinlichkeit', Z2 = 'Relative Häufigkeit', Z3 = 'Mehrstufige Experimente';
A(5, 1, 1, Z1, 'Sicher, möglich, unmöglich', [
  { typ: 'kategorie', frage: 'Du würfelst mit einem normalen Spielwürfel einmal.', kategorien: ['sicher', 'möglich', 'unmöglich'], items: [['Ich würfle eine 7.', 'unmöglich'], ['Ich würfle eine Zahl zwischen 1 und 6.', 'sicher'], ['Ich würfle eine 4.', 'möglich'], ['Ich würfle eine gerade Zahl.', 'möglich'], ['Ich würfle eine 0.', 'unmöglich']] }
]);
A(5, 1, 2, Z1, 'Das Glücksrad', [
  { typ: 'single', frage: 'Welche Zahl kommt bei diesem Glücksrad am wahrscheinlichsten?', svg: RAD, optionen: ['*1', '2', '3', 'alle gleich wahrscheinlich'] },
  { typ: 'zahl', frage: 'Wie gross ist die Wahrscheinlichkeit für «3» in Prozent?', antwort: 25, einheit: '%' }
]);
A(5, 1, 3, Z1, 'Eine Sechs würfeln', [
  { typ: 'single', frage: 'Wie gross ist die Wahrscheinlichkeit, mit einem Würfel eine 6 zu werfen?', optionen: ['*1/6', '1/2', '6/6', '1/36'] },
  { typ: 'single', frage: 'Lena hat dreimal hintereinander eine 6 gewürfelt. Wie gross ist die Wahrscheinlichkeit für eine 6 beim nächsten Wurf?', optionen: ['*immer noch 1/6', 'kleiner als 1/6', 'grösser als 1/6', '0'] }
]);
A(5, 2, 1, Z1, 'Ereignisse beim Würfeln', [
  { typ: 'single', frage: 'Wie gross ist die Wahrscheinlichkeit für eine gerade Zahl?', optionen: ['*1/2', '1/3', '1/6', '2/3'] },
  { typ: 'single', frage: 'Wie gross ist die Wahrscheinlichkeit für eine Zahl grösser als 4?', optionen: ['*1/3', '1/2', '1/6', '2/3'] }
]);
A(5, 2, 2, Z2, 'Relative Häufigkeit', [
  { typ: 'zahl', frage: 'Luca würfelt 120-mal und erhält 30 Sechser. Wie gross ist die relative Häufigkeit der Sechs in Prozent?', antwort: 25, einheit: '%' },
  { typ: 'single', frage: 'Was erwartest du, wenn Luca 12 000-mal würfelt?', optionen: ['*Die relative Häufigkeit der Sechs kommt nahe an 1/6 (etwa 16,7 %).', 'Es bleiben 25 %.', 'Die Sechs kommt nie mehr.', 'Genau 2000 Sechser, keiner mehr und keiner weniger.'] }
]);
A(5, 2, 3, Z1, 'Die Kugelurne', [
  { typ: 'zahl', frage: 'In einer Urne liegen 3 rote, 5 blaue und 2 gelbe Kugeln. Du ziehst blind eine Kugel. Wie gross ist die Wahrscheinlichkeit für Rot in Prozent?', svg: svg(300, 120, [...Array(3).fill(F.rot), ...Array(5).fill(F.blau), ...Array(2).fill(F.gold)].map((f, k) => `<circle cx="${30 + k * 26}" cy="60" r="11" fill="${f}" stroke="#333"/>`).join(''), 'Kugeln'), antwort: 30, einheit: '%' },
  { typ: 'zahl', frage: 'Wie gross ist die Wahrscheinlichkeit für Blau in Prozent?', antwort: 50, einheit: '%' }
]);
A(5, 3, 1, Z3, 'Zwei Münzen', [
  { typ: 'tabelle', frage: 'Du wirfst zwei Münzen. Ergänze alle Ergebnisse (K = Kopf, Z = Zahl).', kopf: ['1. Münze', '2. Münze'], zeilen: [['K', 'K'], ['K', '[[Z]]'], ['[[Z]]', 'K'], ['Z', '[[Z]]']] },
  { typ: 'zahl', frage: 'Wie gross ist die Wahrscheinlichkeit, einmal Kopf und einmal Zahl zu werfen (in Prozent)?', antwort: 50, einheit: '%' }
]);
A(5, 3, 2, Z2, 'Vorhersagen', [
  { typ: 'zahl', frage: 'Du würfelst 600-mal. Wie viele Sechser erwartest du ungefähr?', antwort: 100, einheit: 'Sechser' },
  { typ: 'zahl', frage: 'Ein Glücksrad hat 8 gleich grosse Felder, 2 davon sind Gewinnfelder. Wie oft gewinnt man bei 200 Drehungen ungefähr?', antwort: 50, einheit: 'mal' }
]);
A(5, 3, 3, Z2, 'Das Gesetz der grossen Zahlen', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Nach vielen Würfen ohne Sechs ist eine Sechs «fällig» und kommt wahrscheinlicher.', false, 'Der Würfel hat kein Gedächtnis – die Wahrscheinlichkeit bleibt 1/6.'], ['Bei 10 Würfen kann die Sechs gut 4-mal vorkommen.', true], ['Je mehr Würfe, desto näher liegt die relative Häufigkeit bei der Wahrscheinlichkeit.', true]] }
]);
A(5, 4, 1, Z3, 'Zwei Würfel', [
  { typ: 'zahl', frage: 'Du wirfst zwei Würfel (einen roten und einen blauen). Wie viele verschiedene Ergebnisse gibt es?', antwort: 36, einheit: 'Ergebnisse' },
  { typ: 'zahl', frage: 'Bei wie vielen davon ist die Augensumme 7?', antwort: 6, einheit: '' },
  { typ: 'single', frage: 'Welche Augensumme kommt am häufigsten vor?', optionen: ['*7', '12', '6 und 8 gleich oft wie 7', '2'] }
]);
A(5, 4, 2, Z1, 'Ein Glücksrad bauen', [
  { typ: 'zahl', frage: 'Ein Glücksrad hat 12 gleich grosse Felder. Die Gewinnwahrscheinlichkeit soll 25 % sein. Wie viele Felder müssen Gewinnfelder sein?', antwort: 3, einheit: 'Felder' },
  { typ: 'zahl', frage: 'Ein Glücksrad hat 20 Felder, davon 4 Gewinnfelder. Wie gross ist die Gewinnwahrscheinlichkeit in Prozent?', antwort: 20, einheit: '%' }
]);
A(5, 4, 3, Z3, 'Ist das Spiel fair?', [
  { typ: 'zahl', frage: 'Mit zwei Würfeln: Anna gewinnt bei einer Augensumme von 2 bis 6, Ben bei 7 bis 12. Bei wie vielen der 36 Ergebnisse gewinnt Anna?', antwort: 15, einheit: 'Ergebnisse' },
  { typ: 'offen', frage: 'Ist das Spiel fair? Begründe und mache einen Vorschlag für faire Regeln.', muster: 'Das Spiel ist nicht fair. Anna gewinnt bei 15 der 36 Ergebnisse, Ben bei 21. Ben hat also bessere Chancen. Fair wäre zum Beispiel: Anna gewinnt bei gerader Augensumme, Ben bei ungerader (je 18 Ergebnisse).', stichworte: [['nicht fair', 'unfair', 'ungerecht'], ['15', '21'], ['ben', 'mehr', 'bessere'], ['gerade', 'ungerade', '18', 'gleich viele', 'vorschlag']] }
]);

/* ================= 6 Negative Zahlen und Koordinaten ================= */
function thermometer(werte) {
  const X = k => 60 + k * 120, Y = v => 220 - (v + 20) * 4;
  let o = ''; [-20, -10, 0, 10, 20, 30].forEach(v => { o += `<path d="M30 ${Y(v)}H${60 + werte.length * 120 - 40}" stroke="#e2ddd2"/>${T(24, Y(v) + 4, v + ' °C', 'text-anchor="end" font-size="11" fill="#555"')}`; });
  werte.forEach(([n, v], k) => { o += `<rect x="${X(k) - 7}" y="${Y(30)}" width="14" height="${Y(-20) - Y(30)}" rx="7" fill="#fff" stroke="#888"/><rect x="${X(k) - 4}" y="${Y(v)}" width="8" height="${Y(-20) - Y(v) + 6}" fill="${F.rot}"/><circle cx="${X(k)}" cy="${Y(-20) + 12}" r="11" fill="${F.rot}"/>${T(X(k), 260, n, 'text-anchor="middle" font-weight="700"')}`; });
  return svg(60 + werte.length * 120, 272, o, 'Thermometer');
}
const KO = { xmin: -5, xmax: 5, ymin: -4, ymax: 4, s: 32 };
kap(6).einleitung = M.einl('Negative Zahlen und Koordinaten', 'Zahlen unter null kennst du vom Thermometer, vom Lift im Untergeschoss und vom Konto. Mit ihnen kann man auch rechnen.', [
  { titel: 'Negative Zahlen', exponate: [
    { typ: 'bild', svg: zahlenstrahl({ min: -10, max: 10, marken: [{ w: -7, name: '−7' }, { w: 3, name: '3' }] }), text: 'Links von 0 liegen die **negativen** Zahlen. Je weiter links, desto **kleiner**: −7 < 3, aber auch −7 < −2.' },
    { typ: 'bild', svg: thermometer([['Zürich', 4], ['Davos', -9], ['Lugano', 12]]) }
  ]},
  { titel: 'Koordinaten', exponate: [
    { typ: 'bild', svg: koord({ ...KO, punkte: [{ x: 3, y: 2, name: 'A(3|2)' }, { x: -4, y: 1, name: 'B(−4|1)' }, { x: -2, y: -3, name: 'C(−2|−3)' }, { x: 4, y: -2, name: 'D(4|−2)' }] }), text: 'Ein Punkt hat zwei **Koordinaten**: zuerst **x** (nach rechts/links), dann **y** (nach oben/unten). Die Achsen teilen die Ebene in vier **Quadranten**.' }
  ]},
  { titel: 'Rechnen', exponate: [
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Rechnung', 'Merkhilfe', 'Beispiel'], zeilen: [['**Addieren** einer negativen Zahl', 'wie Subtrahieren', '5 + (−8) = 5 − 8 = −3'], ['**Subtrahieren** einer negativen Zahl', 'wie Addieren', '4 − (−6) = 4 + 6 = 10'], ['**Multiplizieren / Dividieren**', 'gleiche Vorzeichen → plus, verschiedene → minus', '(−3) · (−5) = 15 · (−24) : 6 = −4']] } }, { merke: 'Am Zahlenstrahl: **Plus** heisst nach rechts gehen, **Minus** heisst nach links gehen.' }] }
  ]},
  { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [lmvz('6a', '6a Negative Zahlen oder das «Unter-Null»'), lmvz('6b', '6b Koordinaten'), lmvz('6c', '6c Grundoperationen')] }] }
]);
const N1 = 'Negative Zahlen', N2 = 'Koordinaten', N3 = 'Grundoperationen';
const STR = { min: -10, max: 10 };
A(6, 1, 1, N1, 'Zahlen am Zahlenstrahl', [
  { typ: 'tabelle', frage: 'Welche Zahlen zeigen die Pfeile?', svg: zahlenstrahl({ ...STR, marken: [{ w: -6, name: 'A' }, { w: -1, name: 'B' }, { w: 4, name: 'C' }] }), svgBreit: true, kopf: ['Pfeil', 'Zahl'], zeilen: [['A', '[[-6/−6]]'], ['B', '[[-1/−1]]'], ['C', '[[4]]']] }
]);
A(6, 1, 2, N1, 'Ordnen', [
  { typ: 'reihenfolge', frage: 'Ordne von der kleinsten zur grössten Zahl.', items: ['−7', '−2', '0', '3', '5'] },
  { typ: 'single', frage: 'Welche Temperatur ist am kältesten?', svg: thermometer([['Zürich', 4], ['Davos', -9], ['Lugano', 12]]), optionen: ['*Davos', 'Zürich', 'Lugano'] }
]);
A(6, 1, 3, N2, 'Punkte ablesen', [
  { typ: 'tabelle', frage: 'Lies die Koordinaten ab.', svg: koord({ ...KO, punkte: [{ x: 2, y: 3, name: 'A' }, { x: 4, y: 1, name: 'B' }, { x: -3, y: 2, name: 'C' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [['A', '[[2]]', '[[3]]'], ['B', '[[4]]', '[[1]]'], ['C', '[[-3/−3]]', '[[2]]']] }
]);
A(6, 2, 1, N1, 'Temperaturunterschiede', [
  { typ: 'zahl', frage: 'Am Morgen sind es −5 °C, am Mittag 8 °C. Um wie viele Grad ist es wärmer geworden?', antwort: 13, einheit: '°C' },
  { typ: 'zahl', frage: 'In der Nacht sind es −3 °C. Bis am Morgen sinkt die Temperatur um 6 Grad. Wie kalt ist es dann?', antwort: -9, einheit: '°C' }
]);
A(6, 2, 2, N2, 'Alle vier Quadranten', [
  { typ: 'tabelle', frage: 'Lies die Koordinaten ab.', svg: koord({ ...KO, punkte: [{ x: 3, y: 2, name: 'P' }, { x: -4, y: 3, name: 'Q' }, { x: -2, y: -3, name: 'R' }, { x: 4, y: -1, name: 'S' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [['P', '[[3]]', '[[2]]'], ['Q', '[[-4/−4]]', '[[3]]'], ['R', '[[-2/−2]]', '[[-3/−3]]'], ['S', '[[4]]', '[[-1/−1]]']] }
]);
A(6, 2, 3, N3, 'Addieren und Subtrahieren', [
  { typ: 'zahl', frage: '−4 + 9 = ?', antwort: 5 }, { typ: 'zahl', frage: '3 − 8 = ?', antwort: -5 }, { typ: 'zahl', frage: '−6 − 4 = ?', antwort: -10 }, { typ: 'zahl', frage: '5 − (−3) = ?', antwort: 8 }
]);
A(6, 3, 1, N3, 'Multiplizieren und Dividieren', [
  { typ: 'zahl', frage: '(−3) · 4 = ?', antwort: -12 }, { typ: 'zahl', frage: '(−5) · (−6) = ?', antwort: 30 }, { typ: 'zahl', frage: '(−24) : 6 = ?', antwort: -4 }, { typ: 'zahl', frage: '(−18) : (−3) = ?', antwort: 6 }
]);
A(6, 3, 2, N2, 'In welchem Quadranten?', [
  { typ: 'kategorie', frage: 'In welchem Quadranten liegt der Punkt?', svg: koord({ ...KO, beschrift: true }).replace('</svg>', `${T(240, 110, 'I', 'font-size="22" font-weight="700" fill="#d42a1f"')}${T(90, 110, 'II', 'font-size="22" font-weight="700" fill="#d42a1f"')}${T(85, 250, 'III', 'font-size="22" font-weight="700" fill="#d42a1f"')}${T(240, 250, 'IV', 'font-size="22" font-weight="700" fill="#d42a1f"')}</svg>`), kategorien: ['I', 'II', 'III', 'IV'], items: [['(3|−2)', 'IV'], ['(−4|1)', 'II'], ['(−2|−5)', 'III'], ['(5|3)', 'I'], ['(−1|−1)', 'III']] }
]);
A(6, 3, 3, N1, 'Der Kontostand', [
  { typ: 'zahl', frage: 'Auf Mias Konto sind 120 Fr. Sie bezahlt eine Rechnung über 200 Fr. Wie hoch ist der Kontostand danach?', antwort: -80, einheit: 'Fr.' },
  { typ: 'zahl', frage: 'Danach bekommt sie ihren Lohn von 150 Fr. Wie hoch ist der Kontostand jetzt?', antwort: 70, einheit: 'Fr.' }
]);
A(6, 4, 1, N3, 'Klammern und Potenzen', [
  { typ: 'zahl', frage: '(−2)³ = ?', antwort: -8 }, { typ: 'zahl', frage: '−3 · (4 − 7) = ?', antwort: 9 }, { typ: 'zahl', frage: '(−12) : (−3) + (−5) = ?', antwort: -1 }
]);
A(6, 4, 2, N2, 'Das Rechteck', [
  { typ: 'tabelle', frage: 'A(−3|−2), B(4|−2) und C(4|3) sind Ecken eines Rechtecks ABCD. Wo liegt D?', svg: koord({ xmin: -5, xmax: 5, ymin: -4, ymax: 4, s: 30, punkte: [{ x: -3, y: -2, name: 'A' }, { x: 4, y: -2, name: 'B' }, { x: 4, y: 3, name: 'C' }] }), kopf: ['', 'x', 'y'], zeilen: [['D', '[[-3/−3]]', '[[3]]']] },
  { typ: 'zahl', frage: 'Wie gross ist der Flächeninhalt des Rechtecks (1 Häuschen = 1 Flächeneinheit)?', antwort: 35, einheit: 'FE' }
]);
A(6, 4, 3, N1, 'Höhen über und unter dem Meer', [
  { typ: 'zahl', frage: 'Das Ufer des Toten Meeres liegt rund 430 m unter dem Meeresspiegel (−430 m), der Säntis 2502 m darüber. Wie gross ist der Höhenunterschied?', antwort: 2932, einheit: 'm' },
  { typ: 'zahl', frage: 'Ein U-Boot taucht auf −120 m. Danach steigt es um 45 m. Auf welcher Höhe ist es jetzt?', antwort: -75, einheit: 'm' }
]);
})();
