/* Team 1 AZ – Mathe 1: Zeichenaufgaben
   Kapitel 1: Figuren auf Karopapier spiegeln (Fragetyp «spiegeln»).
   Kapitel 3: Liniendiagramme lesen und Balken- und Liniendiagramme zeichnen (Fragetyp «diagramm»).
   Mit «↻ Neue Zahlen» gibt es neue Figuren und neue Werte. */
(() => {
const M = window.ZoPAmPMathe, { F, linie, balken } = M;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), P = l => l[Math.floor(Math.random() * l.length)];
const AUF = (n, niv, nr, thema, titel, gen, art = 'Zeichnen') => window.ZOPAMP_AUFGABE({ id: `ma1-k${n}-${niv}-${nr}`, fach: 'mathe', kapitel: `m1/kap${n}`, thema, niveau: niv, titel, art, fragen: gen(),
  variante: () => Object.fromEntries(gen().map((q, i) => [i, q])) });

/* ======================= 1 Spiegeln auf Karopapier ======================= */
/* Formen in Häuschen (x nach rechts, y nach unten), Ursprung oben links der Form */
const FORMEN = [
  [[0, 0], [2, 0], [2, 3], [0, 3]],                         // Rechteck
  [[0, 0], [1, 0], [1, 3], [3, 3], [3, 4], [0, 4]],         // L
  [[0, 3], [2, 0], [3, 3]],                                 // Dreieck
  [[0, 0], [3, 0], [3, 1], [2, 1], [2, 3], [0, 3]],         // Stufe
  [[1, 0], [3, 1], [2, 3], [0, 2]],                         // schiefes Viereck
  [[0, 0], [3, 0], [1, 2]],                                 // flaches Dreieck
  [[0, 1], [1, 0], [3, 0], [3, 2], [1, 3]],                 // Fünfeck
  [[0, 0], [2, 0], [2, 1], [4, 1], [4, 2], [0, 2]]          // Treppe
];
const breite = f => Math.max(...f.map(p => p[0])), hoehe = f => Math.max(...f.map(p => p[1]));
const schieben = (f, dx, dy) => f.map(([x, y]) => [x + dx, y + dy]);
/* senkrechte Achse x = a, Figur links davon (Abstand d) */
const senkrecht = (cols, rows, abstand) => { const f = P(FORMEN), a = Math.floor(cols / 2), d = abstand ?? R(0, 2), x0 = a - d - breite(f), y0 = R(1, rows - 1 - hoehe(f));
  return { cols, rows, figur: schieben(f, x0, y0), achse: [a, 0, a, 1] }; };
/* waagrechte Achse y = b, Figur oberhalb */
const waagrecht = (cols, rows) => { const f = P(FORMEN), b = Math.floor(rows / 2), d = R(0, 1), y0 = b - d - hoehe(f), x0 = R(1, cols - 1 - breite(f));
  return { cols, rows, figur: schieben(f, x0, y0), achse: [0, b, 1, b] }; };
/* Achse geht durch die Figur */
const durch = (cols, rows) => { for (;;) { const f = P(FORMEN), a = Math.floor(cols / 2); if (breite(f) < 2) continue; const x0 = a - R(1, breite(f) - 1), y0 = R(1, rows - 1 - hoehe(f));
  return { cols, rows, figur: schieben(f, x0, y0), achse: [a, 0, a, 1] }; } };
/* Diagonale Achse von oben links nach unten rechts (x und y tauschen) */
const diagonal = n => { for (;;) { const f = P(FORMEN), x0 = R(2, n - 1 - breite(f)), y0 = R(0, 3), fig = schieben(f, x0, y0);
  if (fig.every(([x, y]) => x > y) && fig.every(([x, y]) => y <= n && x <= n)) return { cols: n, rows: n, figur: fig, achse: [0, 0, 1, 1] }; } };
const SP = 'Achsenspiegelung';
AUF(1, 1, 5, SP, 'Spiegeln auf Karopapier: senkrechte Achse', () => [
  { typ: 'spiegeln', frage: 'Spiegle die blaue Figur an der roten Achse. Jede Ecke hat auf der anderen Seite den gleichen Abstand zur Achse.', ...senkrecht(16, 9, 0) },
  { typ: 'spiegeln', frage: 'Spiegle die blaue Figur an der roten Achse. Achtung: Die Figur berührt die Achse nicht.', ...senkrecht(16, 9, R(1, 2)) }
]);
AUF(1, 2, 5, SP, 'Spiegeln auf Karopapier: waagrecht und durch die Figur', () => [
  { typ: 'spiegeln', frage: 'Spiegle die blaue Figur an der waagrechten Achse.', ...waagrecht(14, 12) },
  { typ: 'spiegeln', frage: 'Die Achse geht durch die Figur. Spiegle jede Ecke einzeln – auch die Ecken rechts der Achse kommen auf die andere Seite.', ...durch(16, 9) }
]);
AUF(1, 3, 5, SP, 'Spiegeln auf Karopapier: schräge Achse', () => [
  { typ: 'spiegeln', frage: 'Spiegle die blaue Figur an der schrägen Achse. Tipp: Zähle die Häuschen zur Achse diagonal ab – oder vertausche bei jeder Ecke «nach rechts» und «nach unten».', ...diagonal(11) },
  { typ: 'spiegeln', frage: 'Und noch eine: Spiegle die Figur an der schrägen Achse.', ...diagonal(11) }
]);

/* ======================= 3 Liniendiagramme ======================= */
const kap3 = M.kap(3), tab = kap3.einleitung.tabs.find(t => t.titel === 'Daten darstellen');
tab.exponate.push(
  { typ: 'bild', svg: linie({ x: ['6 Uhr', '9 Uhr', '12 Uhr', '15 Uhr', '18 Uhr', '21 Uhr'], reihen: [{ name: 'Temperatur', werte: [8, 12, 18, 20, 15, 10] }], max: 25, schritt: 5, titel: 'Temperatur an einem Frühlingstag', einheit: '°C', xTitel: 'Uhrzeit' }),
    text: 'Ein **Liniendiagramm** zeigt, wie sich etwas **über die Zeit verändert**. Auf der waagrechten Achse (x-Achse) steht die Zeit, auf der senkrechten Achse (y-Achse) der Wert. Die Punkte werden mit Linien verbunden: Geht die Linie **hinauf**, nimmt der Wert zu, geht sie **hinunter**, nimmt er ab. Je **steiler** die Linie, desto schneller die Veränderung.' },
  { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Diagramm', 'Wofür?', 'Beispiel'], zeilen: [['**Balkendiagramm**', 'Anzahlen oder Werte **vergleichen**', 'Lieblingsfächer der Klasse'], ['**Liniendiagramm**', 'eine **Entwicklung über die Zeit** zeigen', 'Temperatur im Laufe eines Tages'], ['**Kreisdiagramm**', '**Anteile** am Ganzen zeigen', 'Schulweg in Prozent']] } },
    { merke: '**So zeichnest du ein Diagramm:** 1. Achsen zeichnen und beschriften (mit Einheit). 2. Eine passende Skala wählen (z. B. 1 Häuschen = 5 °C). 3. Werte eintragen. 4. Beim Liniendiagramm die Punkte der Reihe nach mit dem Lineal verbinden. 5. Titel nicht vergessen!' }] }
);
const D1 = 'Daten darstellen';
const TAG = ['6 Uhr', '9 Uhr', '12 Uhr', '15 Uhr', '18 Uhr', '21 Uhr'];
window.ZOPAMP_AUFGABE({ id: 'ma1-k3-1-5', fach: 'mathe', kapitel: 'm1/kap3', thema: D1, niveau: 1, titel: 'Ein Liniendiagramm lesen', art: 'Übung', fragen: [
  { typ: 'zahl', frage: 'Wie warm ist es um 12 Uhr?', svg: linie({ x: TAG, reihen: [{ name: 'Temperatur', werte: [8, 12, 18, 20, 15, 10] }], max: 25, schritt: 5, titel: 'Temperatur an einem Frühlingstag', einheit: '°C', xTitel: 'Uhrzeit' }), antwort: 18, einheit: '°C' },
  { typ: 'single', frage: 'Um welche Uhrzeit ist es am wärmsten?', optionen: ['*15 Uhr', '12 Uhr', '18 Uhr', '21 Uhr'] },
  { typ: 'zahl', frage: 'Um wie viele Grad wird es zwischen 6 Uhr und 15 Uhr wärmer?', antwort: 12, einheit: '°C' },
  { typ: 'single', frage: 'Was passiert am Abend (ab 15 Uhr)?', optionen: ['*Es wird kühler.', 'Es wird wärmer.', 'Die Temperatur bleibt gleich.'] }
] });
const WOCHEN = ['0', '1', '2', '3', '4', '5', '6'], BLUME = [5, 12, 25, 45, 70, 90, 100];
window.ZOPAMP_AUFGABE({ id: 'ma1-k3-2-5', fach: 'mathe', kapitel: 'm1/kap3', thema: D1, niveau: 2, titel: 'Wie schnell wächst die Sonnenblume?', art: 'Übung', fragen: [
  { typ: 'zahl', frage: 'Wie gross ist die Sonnenblume nach 3 Wochen?', svg: linie({ x: WOCHEN, reihen: [{ name: 'Höhe', werte: BLUME, farbe: F.gruen }], max: 110, schritt: 10, titel: 'Höhe einer Sonnenblume', einheit: 'cm', xTitel: 'Woche' }), antwort: 45, einheit: 'cm' },
  { typ: 'zahl', frage: 'Um wie viele Zentimeter wächst sie von Woche 3 bis Woche 4?', antwort: 25, einheit: 'cm' },
  { typ: 'single', frage: 'In welcher Woche wächst sie am meisten? (Dort ist die Linie am steilsten.)', optionen: ['*von Woche 3 bis 4', 'von Woche 0 bis 1', 'von Woche 5 bis 6', 'von Woche 1 bis 2'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Am Anfang wächst die Sonnenblume langsam.', true], ['Am Ende wächst sie schneller als in der Mitte.', false, 'Am Ende wird die Linie flacher: Sie wächst langsamer (5 → 6: nur 10 cm).'], ['Nach 6 Wochen ist sie 1 m gross.', true]] }
] });
const MON = ['Mai', 'Jun', 'Jul', 'Aug', 'Sep'], FREI = [4, 12, 18, 15, 3], HALLE = [8, 5, 3, 4, 9];
window.ZOPAMP_AUFGABE({ id: 'ma1-k3-3-5', fach: 'mathe', kapitel: 'm1/kap3', thema: D1, niveau: 3, titel: 'Zwei Linien vergleichen', art: 'Übung', fragen: [
  { typ: 'zahl', frage: 'Wie viele Tausend Personen besuchten im Juli das Freibad?', svg: linie({ x: MON, reihen: [{ name: 'Freibad', werte: FREI, farbe: F.blau }, { name: 'Hallenbad', werte: HALLE, farbe: F.rot }], max: 20, schritt: 2, titel: 'Besucher pro Monat (in Tausend)', einheit: 'Tausend', xTitel: 'Monat' }), antwort: 18, einheit: 'Tausend' },
  { typ: 'multi', frage: 'In welchen Monaten hatte das Freibad mehr Besucher als das Hallenbad?', optionen: ['*Juni', '*Juli', '*August', 'Mai', 'September'] },
  { typ: 'zahl', frage: 'Wie gross ist der Unterschied zwischen Freibad und Hallenbad im Juli? (in Tausend)', antwort: 15, einheit: 'Tausend' },
  { typ: 'zahl', frage: 'Wie viele Tausend Besucher hatte das Hallenbad insgesamt von Mai bis September?', antwort: 29, einheit: 'Tausend' },
  { typ: 'offen', frage: 'Warum verlaufen die beiden Linien gegengleich (wenn die eine steigt, sinkt die andere)? Erkläre in einem Satz.', zeilen: 2, muster: 'Im Sommer ist es warm, darum gehen die Leute ins Freibad und weniger ins Hallenbad; im Frühling und Herbst ist es umgekehrt.', stichworte: [['Sommer', 'warm', 'Wetter', 'heiss', 'Sonne'], ['Freibad', 'Hallenbad', 'draussen', 'drinnen']] }
] });

/* Zeichnen */
const FAECHER = ['Mathe', 'Deutsch', 'Sport', 'Musik', 'Englisch', 'Gestalten'];
AUF(3, 1, 6, D1, 'Ein Balkendiagramm zeichnen', () => [
  { typ: 'diagramm', art: 'balken', frage: 'Die Klasse 7a hat abgestimmt: Welches ist dein Lieblingsfach? Zeichne das Balkendiagramm.', titel: 'Lieblingsfächer der Klasse 7a', kopf: ['Fach', 'Stimmen'], einheit: 'Stimmen',
    kategorien: FAECHER.slice(0, 5), werte: FAECHER.slice(0, 5).map(() => R(1, 9)), max: 10, schritt: 1 }
]);
const WOCHE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
AUF(3, 2, 6, D1, 'Ein Liniendiagramm zeichnen', () => { let t = R(8, 14); const werte = WOCHE.map(() => (t = Math.max(2, Math.min(24, t + R(-4, 4)))));
  return [{ typ: 'diagramm', art: 'linie', frage: 'Lea hat eine Woche lang jeden Mittag die Temperatur gemessen. Zeichne das Liniendiagramm. Die Hilfslinien zeigen jeweils 1 °C.', titel: 'Temperatur am Mittag', kopf: ['Tag', '°C'], einheit: '°C', xTitel: 'Tag',
    kategorien: WOCHE, werte, max: 25, schritt: 5, raster: 1 }]; });
AUF(3, 3, 6, D1, 'Diagramme mit eigener Skala zeichnen', () => { let z = P([1, 1.5, 2]); const handy = WOCHE.map(() => (z = Math.max(0.5, Math.min(5, z + P([-1, -0.5, 0, 0.5, 1]))))), buecher = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai'].map(() => R(2, 14) * 5);
  return [
    { typ: 'diagramm', art: 'balken', frage: 'Die Schulbibliothek hat gezählt, wie viele Bücher ausgeliehen wurden. Zeichne das Balkendiagramm. Achtung: Eine Hilfslinie zeigt 5 Bücher.', titel: 'Ausgeliehene Bücher', kopf: ['Monat', 'Bücher'], einheit: 'Bücher', kategorien: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai'], werte: buecher, max: 80, schritt: 10, raster: 5 },
    { typ: 'diagramm', art: 'linie', frage: 'So viele Stunden war Nico jeden Tag am Handy. Zeichne das Liniendiagramm. Eine Hilfslinie zeigt eine halbe Stunde.', titel: 'Bildschirmzeit von Nico', kopf: ['Tag', 'Stunden'], einheit: 'Stunden', xTitel: 'Tag', kategorien: WOCHE, werte: handy, max: 6, schritt: 1, raster: 0.5 },
    { typ: 'single', frage: 'Welches Diagramm passt besser, um Nicos Bildschirmzeit über die Woche zu zeigen?', optionen: ['*das Liniendiagramm, weil es eine Entwicklung über die Zeit zeigt', 'das Kreisdiagramm, weil es Anteile zeigt', 'eine Tabelle ist immer besser'] }
  ]; }, 'Zeichnen');
})();
