/* Team 1 AZ – Mathematik 1: Kapiteltests
   Pro Kapitel 1–9 zwei gemischte Tests wie eine Lernkontrolle:
   Niveau 2 (Einstieg) und Niveau 4 (Anspruchsvoll). Alle Tests lassen sich als Arbeitsblatt drucken. */
(() => {
const M = window.ZoPAmPMathe, { F, T, svg, karo, koord, balken, kreis, quader, wuerfelbau, netz, gluecksrad } = M;
const TEST = (n, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `ma1-k${n}-test-${niveau}`, fach: 'mathe', kapitel: `m1/kap${n}`, thema: 'Kapiteltest', niveau, titel,
  art: niveau === 2 ? 'Kapiteltest · ca. 20 Min.' : 'Kapiteltest · ca. 30 Min.', fragen
});
const K1 = { s: 30, xmin: 0, xmax: 10, ymin: 0, ymax: 8 };
const achse = (x1, y1, x2, y2) => ({ pts: [[x1, y1], [x2, y2]], fill: 'none', stroke: F.rot, dash: true });
const minus = v => `${v}/${String(v).replace('-', '−')}`;

/* ================= 1 Symmetrie ================= */
TEST(1, 2, 'Kapiteltest Symmetrie', [
  { typ: 'single', frage: 'Wie viele Symmetrieachsen hat ein Rechteck, das kein Quadrat ist?', optionen: ['*2', '1', '4', 'keine'] },
  { typ: 'kategorie', frage: 'Ist der Grossbuchstabe achsensymmetrisch?', kategorien: ['achsensymmetrisch', 'nicht achsensymmetrisch'], items: [['O', 'achsensymmetrisch'], ['X', 'achsensymmetrisch'], ['W', 'achsensymmetrisch'], ['N', 'nicht achsensymmetrisch'], ['S', 'nicht achsensymmetrisch'], ['P', 'nicht achsensymmetrisch']] },
  { typ: 'tabelle', frage: 'Der Punkt P(3|2) wird an der roten Achse x = 5 gespiegelt. Gib die Koordinaten von P\' an.', svg: koord({ ...K1, punkte: [{ x: 3, y: 2, name: 'P' }], polys: [achse(5, 0, 5, 8)] }), kopf: ['', 'x', 'y'], zeilen: [["P'", '[[7]]', '[[2]]']] },
  { typ: 'tabelle', frage: 'Das Dreieck ABC wird an der Achse x = 5 gespiegelt. Gib die Bildpunkte an.', svg: koord({ ...K1, polys: [{ pts: [[1, 1], [3, 1], [1, 4]] }, achse(5, 0, 5, 8)], punkte: [{ x: 1, y: 1, name: 'A' }, { x: 3, y: 1, name: 'B' }, { x: 1, y: 4, name: 'C' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [["A'", '[[9]]', '[[1]]'], ["B'", '[[7]]', '[[1]]'], ["C'", '[[9]]', '[[4]]']] },
  { typ: 'zahl', frage: 'Eine Figur ist drehsymmetrisch mit der Ordnung 6. Wie gross ist der kleinste Drehwinkel?', antwort: 60, einheit: '°' },
  { typ: 'single', frage: 'P(2|3) wird am Zentrum Z(4|4) gespiegelt. Wo liegt P\'?', svg: koord({ ...K1, punkte: [{ x: 4, y: 4, name: 'Z', farbe: '#111' }, { x: 2, y: 3, name: 'P' }] }), optionen: ['*(6|5)', '(6|3)', '(2|5)', '(5|6)'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Bei einer Spiegelung bleibt die Figur gleich gross.', true],
    ['Eine Punktspiegelung ist dasselbe wie eine Drehung um 180°.', true],
    ['Ein Quadrat ist nicht drehsymmetrisch.', false, 'Ein Quadrat ist drehsymmetrisch mit der Ordnung 4 (90°).'],
    ['Die Verbindung von P und P\' verläuft parallel zur Spiegelachse.', false, 'Sie steht senkrecht zur Achse.']] }
]);
TEST(1, 4, 'Kapiteltest Symmetrie', [
  { typ: 'tabelle', frage: 'Ergänze für regelmässige Vielecke.', kopf: ['Vieleck', 'Symmetrieachsen', 'Ordnung', 'kleinster Drehwinkel in °'], zeilen: [['Neuneck', '[[9]]', '[[9]]', '[[40]]'], ['Zehneck', '[[10]]', '[[10]]', '[[36]]']] },
  { typ: 'tabelle', frage: 'Spiegle die Punkte am Zentrum Z(4|3).', svg: koord({ ...K1, punkte: [{ x: 4, y: 3, name: 'Z', farbe: '#111' }, { x: 1, y: 2, name: 'A' }, { x: 2, y: 5, name: 'B' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [["A'", '[[7]]', '[[4]]'], ["B'", '[[6]]', '[[1]]']] },
  { typ: 'tabelle', frage: 'A(2|1) und A\'(8|5) liegen punktsymmetrisch zueinander. Wo liegt das Zentrum Z?', kopf: ['', 'x', 'y'], zeilen: [['Z', '[[5]]', '[[3]]']] },
  { typ: 'zahl', frage: 'P(1|2) wird zuerst an der Achse x = 3 gespiegelt, das Bild P\' danach an der Achse x = 6. Welche x-Koordinate hat P\'\'?', svg: koord({ ...K1, punkte: [{ x: 1, y: 2, name: 'P' }], polys: [achse(3, 0, 3, 8), achse(6, 0, 6, 8)] }), antwort: 7 },
  { typ: 'single', frage: 'Man spiegelt eine Figur nacheinander an zwei Achsen, die sich rechtwinklig schneiden. Welcher Abbildung entspricht das insgesamt?', optionen: ['*einer Punktspiegelung (Drehung um 180°)', 'einer Verschiebung', 'einer Drehung um 90°', 'einer einzigen Achsenspiegelung'] },
  { typ: 'multi', frage: 'Welche Vierecke haben genau zwei Symmetrieachsen?', optionen: ['*Rechteck (kein Quadrat)', '*Rhombus (Raute, kein Quadrat)', 'Quadrat', 'Drachenviereck', 'gleichschenkliges Trapez', 'schiefes Parallelogramm'] },
  { typ: 'zahl', frage: 'Der kleinste Drehwinkel einer drehsymmetrischen Figur beträgt 40°. Welche Ordnung hat die Drehsymmetrie?', antwort: 9 },
  { typ: 'offen', frage: 'Ein schiefes Parallelogramm hat keine Symmetrieachse, ist aber punktsymmetrisch. Erkläre.', muster: 'Faltet man das Parallelogramm, liegen die Hälften nie deckungsgleich aufeinander – darum gibt es keine Symmetrieachse. Dreht man es aber um 180° um den Schnittpunkt der Diagonalen, passt es genau auf sich selbst. Das ist eine Punktspiegelung.', stichworte: [['180', 'halbe Drehung', 'drehung', 'drehen'], ['diagonalen', 'schnittpunkt', 'mittelpunkt', 'zentrum'], ['falten', 'deckungsgleich', 'aufeinander', 'nicht']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Jede punktsymmetrische Figur ist auch drehsymmetrisch.', true],
    ['Jede achsensymmetrische Figur ist auch punktsymmetrisch.', false, 'Gegenbeispiel: das gleichschenklige Dreieck.'],
    ['Ein gleichseitiges Dreieck ist punktsymmetrisch.', false, 'Es ist drehsymmetrisch mit 120°, aber nicht mit 180°.']] }
]);

/* ================= 2 Potenzen, Variablen und Teiler ================= */
TEST(2, 2, 'Kapiteltest Potenzen, Variablen und Teiler', [
  { typ: 'tabelle', frage: 'Berechne die Potenzen.', kopf: ['Potenz', 'Wert'], zeilen: [['2⁴', '[[16]]'], ['3³', '[[27]]'], ['5²', '[[25]]'], ['10⁴', "[[10000/10 000]]"]] },
  { typ: 'zahl', frage: 'Berechne: 3 + 4 · 2²', hinweis: 'Achte auf die Reihenfolge: Potenz vor Punkt vor Strich.', antwort: 19 },
  { typ: 'multi', frage: 'Welche Zahlen sind Teiler von 18?', optionen: ['*1', '*2', '*3', '*6', '*9', '*18', '4', '8', '12'] },
  { typ: 'single', frage: 'Welche Zahl ist eine Primzahl?', optionen: ['*29', '21', '27', '33'] },
  { typ: 'zahl', frage: 'Setze a = 5 in den Term 3 · a − 4 ein. Welchen Wert hat der Term?', antwort: 11 },
  { typ: 'luecke', frage: 'Ergänze die Teilbarkeitsregeln.', text: 'Eine Zahl ist durch 3 teilbar, wenn ihre {{*Quersumme|letzte Ziffer|erste Ziffer}} durch 3 teilbar ist. Eine Zahl ist durch 5 teilbar, wenn ihre letzte Ziffer {{*0 oder 5|gerade|ungerade}} ist.' },
  { typ: 'tabelle', frage: 'Bestimme ggT und kgV.', kopf: ['Zahlen', 'ggT', 'kgV'], zeilen: [['12 und 18', '[[6]]', '[[36]]'], ['4 und 6', '[[2]]', '[[12]]']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['1 ist eine Primzahl.', false, 'Eine Primzahl hat genau zwei Teiler – 1 hat nur einen.'],
    ['2 ist die einzige gerade Primzahl.', true],
    ['7² = 14', false, '7² = 7 · 7 = 49'],
    ['Jede Zahl ist durch 1 teilbar.', true]] }
]);
TEST(2, 4, 'Kapiteltest Potenzen, Variablen und Teiler', [
  { typ: 'tabelle', frage: 'Schreibe als eine Potenz. Welcher Exponent gehört in die Lücke?', kopf: ['Term', 'Basis', 'Exponent'], zeilen: [['2³ · 2⁴', '2', '[[7]]'], ['5⁶ : 5²', '5', '[[4]]'], ['(3²)³', '3', '[[6]]']] },
  { typ: 'zahl', frage: 'Berechne: 2 · 3² + 4³ : 8', antwort: 26 },
  { typ: 'single', frage: 'Wie lautet die Primfaktorzerlegung von 60?', optionen: ['*2² · 3 · 5', '2 · 3 · 10', '2 · 5 · 6', '2³ · 3 · 5'] },
  { typ: 'tabelle', frage: 'Bestimme ggT und kgV.', kopf: ['Zahlen', 'ggT', 'kgV'], zeilen: [['36 und 48', '[[12]]', '[[144]]'], ['8 und 12', '[[4]]', '[[24]]']] },
  { typ: 'zahl', frage: 'Zwei Busse starten um 7.00 Uhr an derselben Haltestelle. Bus A fährt alle 12 Minuten, Bus B alle 18 Minuten. Nach wie vielen Minuten fahren sie wieder gleichzeitig ab?', antwort: 36, einheit: 'Min.' },
  { typ: 'single', frage: 'Ein Streichholzmuster: 1 Quadrat braucht 4 Hölzer, 2 Quadrate in einer Reihe 7, 3 Quadrate 10. Welcher Term gibt die Anzahl Hölzer für n Quadrate an?', optionen: ['*3 · n + 1', '4 · n', 'n + 3', '3 · n + 4'] },
  { typ: 'zahl', frage: 'Wie viele Hölzer braucht es für 20 Quadrate in einer Reihe?', antwort: 61 },
  { typ: 'zahl', frage: 'Die Dreieckszahlen heissen 1, 3, 6, 10, … Wie heisst die 10. Dreieckszahl?', antwort: 55 },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Jede Zahl, die durch 6 teilbar ist, ist auch durch 3 teilbar.', true],
    ['Jede Zahl, die durch 4 und durch 6 teilbar ist, ist auch durch 24 teilbar.', false, 'Gegenbeispiel: 12. Sicher ist nur die Teilbarkeit durch das kgV 12.'],
    ['2¹⁰ = 1024', true],
    ['Eine Zahl mit der Quersumme 18 ist durch 9 teilbar.', true]] }
]);

/* ================= 3 Daten, Grössen und Prozente ================= */
const sportDia = balken({ daten: [['Fussball', 8], ['Unihockey', 5], ['Schwimmen', 3], ['Tanzen', 6]], max: 10, schritt: 2, titel: 'Lieblingssport der Klasse 7a', einheit: 'Anzahl Kinder' });
const wegDia = kreis({ daten: [['zu Fuss: 40 %', 40, F.blau], ['Velo: 32 %', 32, F.gold], ['Bus: 28 %', 28, F.rot]], titel: 'Schulweg (25 Kinder)' });
TEST(3, 2, 'Kapiteltest Daten, Grössen und Prozente', [
  { typ: 'zahl', frage: 'Wie viele Kinder haben an der Umfrage teilgenommen?', svg: sportDia, antwort: 22 },
  { typ: 'zahl', frage: 'Wie viele Kinder mehr wählen Fussball als Schwimmen?', antwort: 5 },
  { typ: 'tabelle', frage: 'Daten: 4, 6, 7, 3. Bestimme Mittelwert und Spannweite.', kopf: ['', 'Wert'], zeilen: [['Mittelwert', '[[5]]'], ['Spannweite', '[[4]]']] },
  { typ: 'zahl', frage: 'Wie viel sind 25 % von 80?', antwort: 20 },
  { typ: 'single', frage: '3/4 entspricht wie vielen Prozent?', optionen: ['*75 %', '34 %', '43 %', '70 %'] },
  { typ: 'tabelle', frage: 'Rechne um.', kopf: ['', 'Ergebnis'], zeilen: [['3 m = … cm', '[[300]]'], ['2,5 kg = … g', '[[2500/2 500]]'], ['4 h = … min', '[[240]]'], ['1500 m = … km', '[[1,5/1.5]]'], ['2,5 l = … dl', '[[25]]']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['50 % sind die Hälfte.', true],
    ['10 % von 70 sind 0,7.', false, '10 % von 70 sind 7.'],
    ['1 m² = 100 dm²', true],
    ['1 cm² = 10 mm²', false, '1 cm² = 100 mm²']] }
]);
TEST(3, 4, 'Kapiteltest Daten, Grössen und Prozente', [
  { typ: 'zahl', frage: 'Wie viele der 25 Kinder kommen mit dem Velo zur Schule?', svg: wegDia, antwort: 8 },
  { typ: 'tabelle', frage: 'Taschengeld pro Woche in Franken: 2, 3, 3, 4, 18. Bestimme Mittelwert und Median.', kopf: ['', 'Wert in Fr.'], zeilen: [['Mittelwert', '[[6]]'], ['Median', '[[3]]']] },
  { typ: 'single', frage: 'Welcher Wert beschreibt das «typische» Taschengeld hier besser?', optionen: ['*der Median, weil der Ausreisser 18 den Mittelwert stark hochzieht', 'der Mittelwert, weil er alle Werte berücksichtigt', 'die Spannweite', 'beide sind gleich gut'] },
  { typ: 'zahl', frage: 'Eine Jacke kostet 80 Fr. Im Ausverkauf gibt es 15 % Rabatt. Wie viel kostet sie jetzt?', antwort: 68, einheit: 'Fr.' },
  { typ: 'zahl', frage: '18 von 24 Kindern haben ein Haustier. Wie viel Prozent sind das?', antwort: 75, einheit: '%' },
  { typ: 'zahl', frage: '30 % einer Strecke sind 45 km. Wie lang ist die ganze Strecke?', antwort: 150, einheit: 'km' },
  { typ: 'zahl', frage: 'Ein Velo kostet 100 Fr. Der Preis steigt um 10 % und sinkt danach um 10 %. Wie viel kostet es am Schluss?', antwort: 99, einheit: 'Fr.' },
  { typ: 'tabelle', frage: 'Rechne um.', kopf: ['', 'Ergebnis'], zeilen: [['3,2 m² = … dm²', '[[320]]'], ['0,5 m³ = … dm³', '[[500]]'], ['2 ha = … m²', '[[20000/20 000]]']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['20 % von 50 sind gleich viel wie 50 % von 20.', true],
    ['Der Median ist immer einer der Datenwerte.', false, 'Bei einer geraden Anzahl Werte ist er der Mittelwert der beiden mittleren Werte.'],
    ['1 Liter = 1 dm³', true],
    ['1 km² = 1000 m²', false, '1 km² = 1 000 000 m²']] }
]);

/* ================= 4 Körper, Netze und Ansichten ================= */
const kreuzNetz = netz([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], { label: 'Netz A' });
const blockNetz = netz([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], { label: 'Netz B' });
const bauplan = netz([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], { texte: ['2', '1', '1', '3', '1'], label: 'Bauplan von oben: Zahl = Anzahl Würfel' });
TEST(4, 2, 'Kapiteltest Körper, Netze und Ansichten', [
  { typ: 'tabelle', frage: 'Ergänze die Tabelle.', kopf: ['Körper', 'Flächen', 'Kanten', 'Ecken'], zeilen: [['Würfel', '[[6]]', '[[12]]', '[[8]]'], ['Pyramide mit quadratischer Grundfläche', '[[5]]', '[[8]]', '[[5]]']] },
  { typ: 'single', frage: 'Welcher Körper hat eine Kreisfläche und eine Spitze?', optionen: ['*Kegel', 'Zylinder', 'Pyramide', 'Kugel'] },
  { typ: 'zahl', frage: 'Aus wie vielen Würfeln besteht das Gebäude? (Es sind keine Würfel versteckt.)', svg: wuerfelbau([[1, 2], [1, 1]]), antwort: 5 },
  { typ: 'single', frage: 'Lässt sich Netz A zu einem Würfel falten?', svg: kreuzNetz, optionen: ['*Ja', 'Nein'] },
  { typ: 'single', frage: 'Lässt sich Netz B zu einem Würfel falten?', svg: blockNetz, optionen: ['*Nein', 'Ja'] },
  { typ: 'zahl', frage: 'Beim Spielwürfel ergeben gegenüberliegende Augenzahlen zusammen immer 7. Welche Zahl liegt der 2 gegenüber?', antwort: 5 },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Ein Zylinder hat zwei kreisförmige Grundflächen.', true],
    ['Ein Quader hat 8 Kanten.', false, 'Ein Quader hat 12 Kanten und 8 Ecken.'],
    ['Es gibt genau 11 verschiedene Würfelnetze.', true]] }
]);
TEST(4, 4, 'Kapiteltest Körper, Netze und Ansichten', [
  { typ: 'tabelle', frage: 'Ein Prisma hat ein Sechseck als Grundfläche. Ergänze.', kopf: ['', 'Anzahl'], zeilen: [['Ecken', '[[12]]'], ['Flächen', '[[8]]'], ['Kanten', '[[18]]']] },
  { typ: 'single', frage: 'Prüfe mit der Eulerschen Formel. Welche Gleichung stimmt für jeden solchen Körper?', optionen: ['*Ecken + Flächen − Kanten = 2', 'Ecken + Kanten − Flächen = 2', 'Ecken + Flächen + Kanten = 2', 'Kanten − Ecken = Flächen'] },
  { typ: 'tabelle', frage: 'Ein Würfel aus 3 × 3 × 3 kleinen Würfeln wird aussen rot angemalt und dann zerlegt. Wie viele kleine Würfel haben …', kopf: ['', 'Anzahl'], zeilen: [['3 rote Flächen', '[[8]]'], ['2 rote Flächen', '[[12]]'], ['1 rote Fläche', '[[6]]'], ['keine rote Fläche', '[[1]]']] },
  { typ: 'zahl', frage: 'Der Bauplan zeigt von oben, wie viele Würfel auf jedem Feld stehen. Aus wie vielen Würfeln besteht das Gebäude?', svg: bauplan, antwort: 8 },
  { typ: 'single', frage: 'Wie sieht das Gebäude von vorne aus (untere Zeile des Bauplans ist vorne)? Gib die Höhen der Säulen von links nach rechts an.', optionen: ['*3 – 1 – 1', '2 – 1 – 1', '3 – 1 – 0', '5 – 2 – 1'] },
  { typ: 'zahl', frage: 'Wie viele Würfel musst du mindestens dazulegen, damit ein Quader von 3 × 2 × 3 Würfeln entsteht?', antwort: 10 },
  { typ: 'zahl', frage: 'Wie viele Kanten hat ein Prisma mit einem Siebeneck als Grundfläche?', antwort: 21 },
  { typ: 'rf', frage: 'Eine Pyramide hat ein Achteck als Grundfläche. Richtig oder falsch?', aussagen: [
    ['Sie hat 9 Ecken.', true], ['Sie hat 9 Flächen.', true], ['Sie hat 16 Kanten.', true],
    ['Jede Anordnung aus 6 Quadraten ist ein Würfelnetz.', false, 'Nur 11 Anordnungen lassen sich zu einem Würfel falten.']] }
]);

/* ================= 5 Regelmässigkeiten des Zufalls ================= */
const rad4 = gluecksrad([['1', F.rot], ['2', F.blau], ['3', F.rot], ['4', F.gold]], { label: 'Glücksrad mit 4 Feldern' });
const rad6 = gluecksrad([['G', F.rot], ['–', '#ddd'], ['–', '#ddd'], ['G', F.rot], ['–', '#ddd'], ['–', '#ddd']], { label: 'Glücksrad mit 6 Feldern, 2 Gewinnfelder' });
TEST(5, 2, 'Kapiteltest Zufall', [
  { typ: 'kategorie', frage: 'Ein normaler Spielwürfel wird einmal geworfen. Ordne zu.', kategorien: ['sicher', 'möglich', 'unmöglich'], items: [['Die Zahl ist kleiner als 7.', 'sicher'], ['Der Würfel zeigt eine 6.', 'möglich'], ['Der Würfel zeigt eine 0.', 'unmöglich'], ['Die Zahl ist gerade.', 'möglich']] },
  { typ: 'zahl', frage: 'Wie gross ist die Wahrscheinlichkeit, dass das Glücksrad auf Rot stehen bleibt?', svg: rad4, antwort: 50, einheit: '%' },
  { typ: 'zahl', frage: 'Und auf Gelb?', antwort: 25, einheit: '%' },
  { typ: 'zahl', frage: 'In einer Urne liegen 3 rote, 2 blaue und 5 weisse Kugeln. Wie gross ist die Wahrscheinlichkeit, eine blaue zu ziehen?', antwort: 20, einheit: '%' },
  { typ: 'zahl', frage: 'Lina würfelt 50-mal und erhält 12-mal eine Sechs. Wie gross ist die relative Häufigkeit der Sechs?', antwort: 24, einheit: '%' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Nach dreimal «Kopf» ist beim nächsten Münzwurf «Zahl» wahrscheinlicher.', false, 'Die Münze hat kein Gedächtnis: Es bleibt 50 %.'],
    ['Ein sicheres Ereignis hat die Wahrscheinlichkeit 100 %.', true],
    ['Eine Wahrscheinlichkeit kann grösser als 100 % sein.', false]] }
]);
TEST(5, 4, 'Kapiteltest Zufall', [
  { typ: 'tabelle', frage: 'Zwei Münzen werden gleichzeitig geworfen. Gib die Wahrscheinlichkeiten in Prozent an.', kopf: ['Ereignis', 'in %'], zeilen: [['zweimal Kopf', '[[25]]'], ['einmal Kopf und einmal Zahl', '[[50]]']] },
  { typ: 'single', frage: 'Zwei Würfel werden geworfen. Wie gross ist die Wahrscheinlichkeit für die Augensumme 7?', optionen: ['*1/6', '1/12', '7/36', '1/36'] },
  { typ: 'single', frage: 'Und für die Augensumme 12?', optionen: ['*1/36', '1/12', '1/6', '2/36'] },
  { typ: 'zahl', frage: 'Welche Augensumme kommt bei zwei Würfeln am häufigsten vor?', antwort: 7 },
  { typ: 'zahl', frage: 'Ein Würfel wird 600-mal geworfen. Wie oft erwartest du ungefähr eine Sechs?', antwort: 100 },
  { typ: 'single', frage: 'Spiel am Glücksrad: Einsatz 1 Fr. Bleibt es auf «G» stehen, bekommst du 2 Fr. Ist das Spiel fair?', svg: rad6, optionen: ['*Nein, auf lange Sicht verliert die Spielerin: Im Mittel bekommt sie nur etwa 67 Rp. pro Franken zurück.', 'Ja, denn man kann gewinnen oder verlieren.', 'Ja, weil der Gewinn doppelt so gross ist wie der Einsatz.', 'Nein, auf lange Sicht gewinnt die Spielerin.'] },
  { typ: 'single', frage: 'In einer Urne liegen 2 rote und 1 blaue Kugel. Du ziehst zwei Kugeln ohne Zurücklegen. Wie gross ist die Wahrscheinlichkeit, dass beide rot sind?', optionen: ['*1/3', '4/9', '2/3', '1/2'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Bei sehr vielen Versuchen nähert sich die relative Häufigkeit der Wahrscheinlichkeit.', true],
    ['Bei 6 Würfen kommt jede Augenzahl genau einmal.', false, 'Das ist nur zufällig möglich, aber nicht sicher.'],
    ['Die Wahrscheinlichkeiten aller möglichen Ergebnisse ergeben zusammen 100 %.', true]] }
]);

/* ================= 6 Negative Zahlen und Koordinaten ================= */
const K6 = { s: 30, xmin: -5, xmax: 5, ymin: -4, ymax: 4 };
TEST(6, 2, 'Kapiteltest Negative Zahlen und Koordinaten', [
  { typ: 'zahl', frage: 'Am Morgen ist es −4 °C. Bis am Mittag steigt die Temperatur um 9 °C. Wie warm ist es am Mittag?', antwort: 5, einheit: '°C' },
  { typ: 'reihenfolge', frage: 'Ordne von der kleinsten zur grössten Zahl.', items: ['−7', '−2', '0', '3', '5'] },
  { typ: 'tabelle', frage: 'Lies die Koordinaten der Punkte ab.', svg: koord({ ...K6, punkte: [{ x: 3, y: 2, name: 'A' }, { x: -4, y: 1, name: 'B' }, { x: -2, y: -3, name: 'C' }] }), kopf: ['Punkt', 'x', 'y'], zeilen: [['A', '[[3]]', '[[2]]'], ['B', `[[${minus(-4)}]]`, '[[1]]'], ['C', `[[${minus(-2)}]]`, `[[${minus(-3)}]]`]] },
  { typ: 'single', frage: 'In welchem Quadranten liegt der Punkt (−3|5)?', optionen: ['*im II. Quadranten', 'im I. Quadranten', 'im III. Quadranten', 'im IV. Quadranten'] },
  { typ: 'tabelle', frage: 'Rechne.', kopf: ['Rechnung', 'Ergebnis'], zeilen: [['−8 + 3', `[[${minus(-5)}]]`], ['6 − 10', `[[${minus(-4)}]]`], ['−2 − 5', `[[${minus(-7)}]]`]] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['−3 ist grösser als −1.', false, '−3 liegt weiter links auf dem Zahlenstrahl, ist also kleiner.'],
    ['Die Gegenzahl von −6 ist 6.', true],
    ['Der Punkt (0|4) liegt auf der y-Achse.', true]] }
]);
TEST(6, 4, 'Kapiteltest Negative Zahlen und Koordinaten', [
  { typ: 'tabelle', frage: 'Rechne.', kopf: ['Rechnung', 'Ergebnis'], zeilen: [['(−4) · (−5)', '[[20]]'], ['(−24) : 6', `[[${minus(-4)}]]`], ['−3 · (2 − 7)', '[[15]]'], ['(−2)³', `[[${minus(-8)}]]`]] },
  { typ: 'zahl', frage: 'Auf Jonas’ Konto sind 120 Fr. Er bezahlt 85 Fr. und 60 Fr. und bekommt 30 Fr. Lohn. Danach zahlt er nochmals 40 Fr. Wie hoch ist der Kontostand?', antwort: -35, einheit: 'Fr.' },
  { typ: 'tabelle', frage: 'A(−3|−1), B(4|−1) und C(4|3) sind Ecken eines Rechtecks ABCD. Wo liegt D?', svg: koord({ ...K6, punkte: [{ x: -3, y: -1, name: 'A' }, { x: 4, y: -1, name: 'B' }, { x: 4, y: 3, name: 'C' }] }), kopf: ['', 'x', 'y'], zeilen: [['D', `[[${minus(-3)}]]`, '[[3]]']] },
  { typ: 'zahl', frage: 'Wie gross ist die Fläche des Rechtecks ABCD (1 Einheit = 1 cm)?', antwort: 28, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Das Ufer des Toten Meeres liegt 430 m unter dem Meeresspiegel, der Gipfel des Mount Everest 8849 m darüber. Wie gross ist der Höhenunterschied?', antwort: 9279, einheit: 'm' },
  { typ: 'single', frage: 'Welche Aussage stimmt?', optionen: ['*−2² = −4, aber (−2)² = 4', '−2² = 4 und (−2)² = 4', '−2² = −4 und (−2)² = −4', '−2² = 4, aber (−2)² = −4'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Das Produkt von drei negativen Zahlen ist negativ.', true],
    ['−a ist immer eine negative Zahl.', false, 'Ist a selbst negativ, z. B. a = −3, dann ist −a = 3 positiv.'],
    ['Auf dem Zahlenstrahl liegen −5 und 3 genau 8 Einheiten auseinander.', true]] }
]);

/* ================= 7 Vierecke und Dreiecke ================= */
const lForm = karo({ cols: 12, rows: 8, figuren: [{ pts: [[1, 1], [11, 1], [11, 4], [7, 4], [7, 7], [1, 7]] }], label: 'Zusammengesetzte Figur auf Karopapier' });
TEST(7, 2, 'Kapiteltest Vierecke und Dreiecke', [
  { typ: 'tabelle', frage: 'Ein Rechteck ist 8 cm lang und 5 cm breit.', kopf: ['', 'Ergebnis'], zeilen: [['Umfang in cm', '[[26]]'], ['Fläche in cm²', '[[40]]']] },
  { typ: 'zahl', frage: 'Ein Quadrat hat die Fläche 36 cm². Wie lang ist eine Seite?', antwort: 6, einheit: 'cm' },
  { typ: 'zahl', frage: 'Ein Rechteck hat die Fläche 48 cm² und ist 8 cm lang. Wie breit ist es?', antwort: 6, einheit: 'cm' },
  { typ: 'zahl', frage: 'Ein Dreieck hat die Grundseite 10 cm und die Höhe 6 cm. Wie gross ist seine Fläche?', antwort: 30, einheit: 'cm²' },
  { typ: 'zuordnen', frage: 'Ordne jedem Viereck seine typische Eigenschaft zu.', paare: [['Quadrat', 'vier rechte Winkel und vier gleich lange Seiten'], ['Rechteck', 'vier rechte Winkel'], ['Parallelogramm', 'je zwei gegenüberliegende Seiten parallel'], ['Trapez', 'mindestens ein Paar paralleler Seiten'], ['Drachenviereck', 'zwei Paare gleich langer Nachbarseiten']] },
  { typ: 'multi', frage: 'Bei welchen Vierecken sind immer alle vier Seiten gleich lang?', optionen: ['*Quadrat', '*Rhombus (Raute)', 'Rechteck', 'Parallelogramm', 'Drachenviereck'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Jedes Quadrat ist ein Rechteck.', true],
    ['Jedes Rechteck ist ein Quadrat.', false],
    ['Die Winkel in einem Dreieck ergeben zusammen 180°.', true]] }
]);
TEST(7, 4, 'Kapiteltest Vierecke und Dreiecke', [
  { typ: 'zahl', frage: 'Ein Parallelogramm hat die Grundseite 9 cm und die Höhe 4 cm. Wie gross ist die Fläche?', antwort: 36, einheit: 'cm²' },
  { typ: 'zahl', frage: 'Ein Trapez hat die parallelen Seiten a = 10 cm und c = 6 cm und die Höhe 5 cm. Wie gross ist die Fläche?', hinweis: 'Fläche des Trapezes = (a + c) : 2 · h', antwort: 40, einheit: 'cm²' },
  { typ: 'tabelle', frage: 'Ein Häuschen ist 1 cm lang. Berechne Fläche und Umfang der Figur.', svg: lForm, kopf: ['', 'Ergebnis'], zeilen: [['Fläche in cm²', '[[48]]'], ['Umfang in cm', '[[32]]']] },
  { typ: 'single', frage: 'Alle Seiten eines Rechtecks werden verdoppelt. Was passiert mit der Fläche?', optionen: ['*Sie wird 4-mal so gross.', 'Sie wird doppelt so gross.', 'Sie bleibt gleich.', 'Sie wird 8-mal so gross.'] },
  { typ: 'zahl', frage: 'In einem Dreieck sind zwei Winkel 47° und 68° gross. Wie gross ist der dritte Winkel?', antwort: 65, einheit: '°' },
  { typ: 'zahl', frage: 'Ein Rhombus hat die Diagonalen e = 8 cm und f = 6 cm. Wie gross ist seine Fläche?', hinweis: 'Fläche = e · f : 2', antwort: 24, einheit: 'cm²' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Die Diagonalen eines Rechtecks sind gleich lang.', true],
    ['Die Diagonalen eines Rhombus stehen senkrecht aufeinander.', true],
    ['Ein schiefes Parallelogramm hat immer eine Symmetrieachse.', false, 'Es ist nur punktsymmetrisch.'],
    ['Ein Rhombus ist immer auch ein Parallelogramm.', true]] }
]);

/* ================= 8 Terme und Gleichungen ================= */
TEST(8, 2, 'Kapiteltest Terme und Gleichungen', [
  { typ: 'zahl', frage: 'Welchen Wert hat der Term 4 · x + 3 für x = 5?', antwort: 23 },
  { typ: 'tabelle', frage: 'Fasse zusammen.', kopf: ['Term', 'zusammengefasst'], zeilen: [['3a + 5a', '[[8a]]'], ['7x − 2x', '[[5x]]'], ['2b + 3 + 4b', '[[6b + 3/6b+3/3 + 6b/3+6b]]']] },
  { typ: 'tabelle', frage: 'Löse die Gleichungen.', kopf: ['Gleichung', 'x ='], zeilen: [['x + 7 = 15', '[[8]]'], ['3x = 21', '[[7]]'], ['x − 4 = 9', '[[13]]']] },
  { typ: 'single', frage: 'Welcher Term passt zu: «Das Doppelte einer Zahl, vermehrt um 5»?', optionen: ['*2 · x + 5', '2 · (x + 5)', 'x + 2 + 5', '5 · x + 2'] },
  { typ: 'zahl', frage: 'Auf einer Waage liegen links zwei gleich schwere Päckchen x und 3 Kilo, rechts 11 Kilo. Die Waage ist im Gleichgewicht. Wie schwer ist ein Päckchen?', antwort: 4, einheit: 'kg' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['x + x = 2x', true],
    ['3x und x³ bedeuten dasselbe.', false, '3x = x + x + x, aber x³ = x · x · x.'],
    ['5 − x ist immer gleich x − 5.', false]] }
]);
TEST(8, 4, 'Kapiteltest Terme und Gleichungen', [
  { typ: 'tabelle', frage: 'Löse die Gleichungen.', kopf: ['Gleichung', 'x ='], zeilen: [['5x − 7 = 23', '[[6]]'], ['3 · (x + 4) = 27', '[[5]]'], ['4x + 9 = x + 30', '[[7]]']] },
  { typ: 'single', frage: 'Löse die Klammer auf: 2 · (3a − 5)', optionen: ['*6a − 10', '6a − 5', '5a − 10', '6a + 10'] },
  { typ: 'multi', frage: 'Welche Terme sind gleichwertig zu 2 · (x + 3)?', optionen: ['*2x + 6', '*x + x + 6', '*6 + 2x', '2x + 3', 'x + 6'] },
  { typ: 'zahl', frage: 'Eine Mutter ist dreimal so alt wie ihre Tochter. Zusammen sind sie 52 Jahre alt. Wie alt ist die Tochter?', antwort: 13, einheit: 'Jahre' },
  { typ: 'zahl', frage: 'Ich denke mir eine Zahl, multipliziere sie mit 4 und subtrahiere 6. Ich erhalte 30. Welche Zahl habe ich mir gedacht?', antwort: 9 },
  { typ: 'zahl', frage: 'Eine Gruppe bezahlt fürs Kino 20 Fr. Grundgebühr und 12 Fr. pro Person, total 140 Fr. Wie viele Personen sind in der Gruppe?', antwort: 10 },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Man darf auf beiden Seiten einer Gleichung dieselbe Zahl addieren.', true],
    ['Man darf beide Seiten einer Gleichung durch 0 teilen.', false, 'Durch 0 darf man nie teilen.'],
    ['x = 3 ist die Lösung von 2x + 1 = 7.', true]] }
]);

/* ================= 9 Körper, Volumen und Oberfläche ================= */
TEST(9, 2, 'Kapiteltest Volumen und Oberfläche', [
  { typ: 'zahl', frage: 'Berechne das Volumen des Quaders.', svg: quader({ l: 5, b: 3, h: 2 }), antwort: 30, einheit: 'cm³' },
  { typ: 'tabelle', frage: 'Ein Würfel hat die Kantenlänge 4 cm.', kopf: ['', 'Ergebnis'], zeilen: [['Volumen in cm³', '[[64]]'], ['Oberfläche in cm²', '[[96]]']] },
  { typ: 'tabelle', frage: 'Rechne um.', kopf: ['', 'Ergebnis'], zeilen: [['1 dm³ = … cm³', '[[1000/1 000]]'], ['1 l = … dm³', '[[1]]'], ['3000 cm³ = … l', '[[3]]']] },
  { typ: 'zahl', frage: 'Ein Aquarium ist 50 cm lang, 30 cm breit und 40 cm hoch. Wie viele Liter Wasser passen hinein?', antwort: 60, einheit: 'l' },
  { typ: 'zahl', frage: 'Wie viele Würfel mit 1 cm Kantenlänge passen in einen Quader von 4 cm × 3 cm × 2 cm?', antwort: 24 },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Die Oberfläche misst man in cm².', true],
    ['Das Volumen misst man in cm.', false, 'Das Volumen misst man in cm³.'],
    ['Ein Würfel hat 6 gleich grosse Flächen.', true]] }
]);
TEST(9, 4, 'Kapiteltest Volumen und Oberfläche', [
  { typ: 'tabelle', frage: 'Ein Quader ist 8 cm lang, 5 cm breit und 3 cm hoch.', svg: quader({ l: 8, b: 5, h: 3, s: 26 }), kopf: ['', 'Ergebnis'], zeilen: [['Volumen in cm³', '[[120]]'], ['Oberfläche in cm²', '[[158]]']] },
  { typ: 'zahl', frage: 'Ein Quader hat das Volumen 96 cm³. Er ist 6 cm lang und 4 cm breit. Wie hoch ist er?', antwort: 4, einheit: 'cm' },
  { typ: 'tabelle', frage: 'Die Kantenlänge eines Würfels wird verdoppelt. Wie viel Mal grösser wird …', kopf: ['', 'Faktor'], zeilen: [['das Volumen?', '[[8]]'], ['die Oberfläche?', '[[4]]']] },
  { typ: 'zahl', frage: 'Ein Körper besteht aus zwei Quadern: 4 cm × 3 cm × 2 cm und 2 cm × 3 cm × 2 cm. Wie gross ist sein Volumen?', antwort: 36, einheit: 'cm³' },
  { typ: 'zahl', frage: 'Ein Schwimmbecken ist 25 m lang, 10 m breit und 2 m tief. Wie viele m³ Wasser fasst es?', antwort: 500, einheit: 'm³' },
  { typ: 'zahl', frage: 'Ein Würfel hat die Oberfläche 150 cm². Wie gross ist sein Volumen?', antwort: 125, einheit: 'cm³' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Zwei Quader mit gleichem Volumen haben immer die gleiche Oberfläche.', false, 'Beispiel: 1 × 1 × 8 und 2 × 2 × 2 haben beide 8 cm³, aber 34 cm² und 24 cm² Oberfläche.'],
    ['1 m³ = 1000 Liter', true]] }
]);

/* ================= Ergänzungen nach den Arbeitsblättern ================= */
const r = (f, w, a) => ({ f: f.includes('▢') ? f : `${f} =`, w, ...(a ? { a } : {}) });
const ZUSATZ = {
  '1-2': [
    { typ: 'tabelle', frage: 'Spiegle das Dreieck an der Achse x = 5.', svg: koord({ ...K1, polys: [{ pts: [[1, 2], [4, 2], [2, 5]] }, achse(5, 0, 5, 8)], punkte: [{ x: 1, y: 2, name: 'A' }, { x: 4, y: 2, name: 'B' }, { x: 2, y: 5, name: 'C' }] }), kopf: ['Bildpunkt', 'x', 'y'], zeilen: [["A'", '[[9]]', '[[2]]'], ["B'", '[[6]]', '[[2]]'], ["C'", '[[8]]', '[[5]]']] },
    { typ: 'rechnen', frage: 'Bestimme die Spiegelachse.', zeilen: [r("A(2|3) ↦ A'(8|3): Achse x = ▢", 5), r("B(4|1) ↦ B'(4|7): Achse y = ▢", 4)] }],
  '1-4': [
    { typ: 'tabelle', frage: 'Die Achse x = 5 geht durch das Viereck. Spiegle jeden Eckpunkt.', svg: koord({ ...K1, polys: [{ pts: [[3, 1], [7, 2], [6, 5], [2, 4]] }, achse(5, 0, 5, 8)], punkte: [{ x: 3, y: 1, name: 'A' }, { x: 7, y: 2, name: 'B' }, { x: 6, y: 5, name: 'C' }, { x: 2, y: 4, name: 'D' }] }), kopf: ['Bildpunkt', 'x', 'y'], zeilen: [["A'", '[[7]]', '[[1]]'], ["B'", '[[3]]', '[[2]]'], ["C'", '[[4]]', '[[5]]'], ["D'", '[[8]]', '[[4]]']] },
    { typ: 'tabelle', frage: 'Spiegle an der Diagonalen y = x.', kopf: ['Punkt', "Bild x", "Bild y"], zeilen: [['P(6|2)', '[[2]]', '[[6]]'], ['Q(1|7)', '[[7]]', '[[1]]']] }],
  '2-2': [
    { typ: 'rechnen', frage: 'Rechne aus.', zeilen: [r('1,3²', 1.69), r('0,2³', 0.008), r('2⁵', 32), r('18 + 4 · 6', 42), r('(18 + 4) · 6', 132), r('486 − 51', 435)] },
    { typ: 'term', frage: 'Fasse zusammen.', zeilen: [{ f: '3x − 5 − x + 5x =', w: '7x − 5', form: 'summe' }, { f: '4a + 3 + 2a − 7 =', w: '6a − 4', form: 'summe' }] }],
  '2-4': [
    { typ: 'tabelle', frage: 'Zerlege in Primfaktoren (Exponenten angeben).', kopf: ['Zahl', 'Exponent von 2', 'Exponent von 3', 'Exponent von 5'], zeilen: [['360', '[[3]]', '[[2]]', '[[1]]'], ['600', '[[3]]', '[[1]]', '[[2]]']] },
    { typ: 'rechnen', frage: 'Teiler, ggT, kgV und geschickt rechnen.', zeilen: [r('Anzahl Teiler von 72 = ▢', 12), r('ggT(84, 126)', 42), r('kgV(18, 24)', 72), r('1600 : 5 : 8', 40)] },
    { typ: 'term', frage: 'Fasse zusammen.', zeilen: [{ f: '2a + 3b − a + 5 − 4b + 2 =', w: 'a − b + 7', form: 'summe' }] }],
  '3-2': [
    { typ: 'rechnen', frage: 'Rechne um oder berechne.', zeilen: [r('1/8 von 72', 9), r('45 % von 80 m = ▢ m', 36), r('1 min 40 s = ▢ s', 100), r('2 kg 350 g = ▢ kg', 2.35), r('3,5 m² = ▢ dm²', 350)] }],
  '3-4': [
    { typ: 'rechnen', frage: 'Rechne in die verlangte Einheit um.', zeilen: [r('70 ha 61 a = ▢ a', 7061), r('68 dm³ 565 cm³ = ▢ dm³', 68.565), r('347 l = ▢ m³', 0.347), r('713 Mio. m³ = ▢ km³', 0.713), r('2 h 45 min = ▢ min', 165), r('3/5 = ▢ %', 60)] }],
  '4-2': [
    { typ: 'tabelle', frage: 'Ein Spielwürfel zeigt oben 1, vorne 2, rechts 3. Er wird nach rechts gekippt. Was siehst du jetzt? (Gegenüber ergibt immer 7.)', kopf: ['oben', 'vorne', 'rechts'], zeilen: [['[[4]]', '[[2]]', '[[1]]']] }],
  '4-4': [
    { typ: 'tabelle', frage: 'Ein Spielwürfel zeigt oben 1, vorne 2, rechts 3. Er wird zuerst nach vorne, dann nach rechts gekippt.', kopf: ['oben', 'vorne', 'rechts'], zeilen: [['[[4]]', '[[1]]', '[[5]]']] },
    { typ: 'rechnen', frage: 'Ein Gebäude auf 3 × 2 Feldern hat von vorne die Spaltenhöhen 2, 1, 3 und von rechts die Höhen 3, 1.', zeilen: [r('Mindestens ▢ Würfel', 6), r('Höchstens ▢ Würfel', 9)] }],
  '5-2': [
    { typ: 'rechnen', frage: 'Eine Münze wurde 620-mal geworfen, 358-mal fiel «Zahl».', zeilen: [r('Relative Häufigkeit gekürzt: Zähler = ▢', 179), r('Nenner = ▢', 310), r('in Prozent, auf eine Dezimale = ▢ %', 57.7), r('Würfel, 300 Würfe: Augenzahl 6 erwartet ▢-mal', 50)] }],
  '5-4': [
    { typ: 'rechnen', frage: 'Gib die Wahrscheinlichkeiten als Bruch an.', zeilen: [r('Urne mit 3 roten und 5 blauen Kugeln, zweimal rot ohne Zurücklegen', 3 / 28, '3/28'), r('dieselbe Urne, zweimal rot mit Zurücklegen', 9 / 64, '9/64'), r('zwei Würfel, Augensumme 9', 1 / 9, '1/9')] }],
  '6-2': [
    { typ: 'rechnen', frage: 'Rechne.', zeilen: [r('−23 + 15', -8), r('12 − (−9)', 21), r('−7 − 13', -20), r('(−8)² − 2²', 60)] },
    { typ: 'mauer', frage: 'Fülle die Rechenmauer aus.', mauer: [[-5, 3, -2], [-2, 1], [-1]], offen: ['1-0', '1-1', '2-0'] }],
  '6-4': [
    { typ: 'rechnen', frage: 'Punkt vor Strich mit negativen Zahlen.', zeilen: [r('9 − (−80) : (−2)', -31), r('−36 : (−4) + (−3) · 5', -6)] },
    { typ: 'mauer', frage: 'Fülle die Rechenmauer aus. Auch unten fehlt ein Stein.', mauer: [[4, -7, 2, -3], [-3, -5, -1], [-8, -6], [-14]], offen: ['0-1', '1-2', '2-0', '2-1', '3-0'] },
    { typ: 'mauer', frage: 'Termmauer: Fasse zusammen.', mauer: [['x', '2x + 3', '−4'], ['3x + 3', '2x − 1'], ['5x + 2']], offen: ['1-0', '1-1', '2-0'] }],
  '7-2': [
    { typ: 'rechnen', frage: 'Berechne. Nicht jede Angabe wird gebraucht.', zeilen: [r('Parallelogramm g = 8 cm, h = 5 cm, Seite b = 6 cm: A = ▢ cm²', 40), r('Drachen e = 10 cm, f = 7 cm: A = ▢ cm²', 35), r('Trapez a = 9 cm, c = 5 cm, h = 4 cm: A = ▢ cm²', 28), r('Dreieck α = 48°, β = 67°: γ = ▢ °', 65)] }],
  '7-4': [
    { typ: 'rechnen', frage: 'Berechne die fehlende Grösse.', zeilen: [r('Trapez A = 60 cm², a = 11 cm, c = 4 cm: h = ▢ cm', 8), r('gleichschenklig, Spitzenwinkel 38°: Basiswinkel = ▢ °', 71), r('Dreieck A = 27 cm², g = 9 cm: h = ▢ cm', 6), r('Drachen A = 42 cm², e = 12 cm: f = ▢ cm', 7)] }],
  '8-2': [
    { typ: 'term', frage: 'Vereinfache, multipliziere aus oder klammere aus.', zeilen: [{ f: '3x − 5 − x + 5x =', w: '7x − 5', form: 'summe' }, { f: '4(2x + 3) =', w: '8x + 12', form: 'summe' }, { f: '12a + 18 =', w: '6(2a + 3)', form: 'faktor', k: 6 }] },
    { typ: 'rechnen', frage: 'Löse die Gleichungen.', zeilen: [r('5x − 7 = 18   x = ▢', 5), r('6w − 5 = 9w − 11   w = ▢', 2)] }],
  '8-4': [
    { typ: 'rechnen', frage: 'Löse die Gleichungen.', zeilen: [r('34 = 2(5 + 2t) − 8   t = ▢', 8), r('3(x − 2) = 2(x + 4) − 5   x = ▢', 9)] },
    { typ: 'term', frage: 'Vereinfache.', zeilen: [{ f: '−36a² : (−9a) =', w: '4a', form: 'summe' }, { f: '−3(2a − 5b) =', w: '−6a + 15b', form: 'summe' }, { f: '15x − 20 =', w: '5(3x − 4)', form: 'faktor', k: 5 }] }],
  '9-2': [
    { typ: 'rechnen', frage: 'Volumen und Oberfläche', zeilen: [r('Würfel a = 6 cm: V = ▢ cm³', 216), r('Quader 8 cm × 5 cm × 3 cm: V = ▢ cm³', 120), r('Quader 8 cm × 5 cm × 3 cm: O = ▢ cm²', 158), r('Aquarium 50 cm × 30 cm × 40 cm: ▢ Liter', 60)] }],
  '9-4': [
    { typ: 'rechnen', frage: 'Volumen und Oberfläche', zeilen: [r('V = 360 cm³, l = 12 cm, b = 6 cm: h = ▢ cm', 5), r('Würfel a = 7 cm: O = ▢ cm²', 294), r('Quader O = 184 cm², l = 8 cm, b = 5 cm: h = ▢ cm', 4)] },
    { typ: 'rechnen', frage: 'Aus einem Quader 10 cm × 6 cm × 5 cm wird an einer oberen Kante eine Stufe über die ganze Breite (6 cm) gesägt: 4 cm lang, 2 cm hoch.', zeilen: [r('Volumen des Restkörpers = ▢ cm³', 252), r('Oberfläche des Restkörpers = ▢ cm²', 280)] }]
};
const alleA = k => [...(k.aufgaben || []), ...(k.unterkapitel || []).flatMap(alleA)];
Object.entries(ZUSATZ).forEach(([key, fr]) => { const [n, nv] = key.split('-'), t = alleA(M.kap(n)).find(a => a.id === `ma1-k${n}-test-${nv}`); if (t) t.fragen.push(...fr); });
})();
