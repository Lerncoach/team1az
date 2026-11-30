/* ZoPAmP – Natur und Technik › Chemie › Chemische Reaktionen › Das Periodensystem
   Theorie mit dem Periodensystem der Lehrperson (assets/periodensystem.svg) und 24 Übungen (8 Themen × 3 Niveaus). */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const reakt = nt.themen.find(t => t.id === 'chemie').unterkapitel.find(t => t.id === 'reaktionen');
const theorie = reakt.unterkapitel.find(t => t.id === 'periodensystem');
const kap = reakt.unterkapitel.find(t => t.id === 'pse-uebungen');
const PSE = window.ZoPAmPPSE, E = s => PSE.find(e => e.s === s);

const BILD = '<img src="assets/periodensystem.svg" alt="Periodensystem der Elemente">';
const LEER = '<img src="assets/periodensystem-leer.svg" alt="Leeres Periodensystem">';
const LEGENDE = '<img src="assets/periodensystem-legende.svg" alt="Legende zum Periodensystem">';
const FARBE = { sq1: '#729fcf', sq2: '#cfe7f5', sq3: '#e6e6ff', sq4: '#99ff66', sq5: '#ffff99', sq6: '#ffd5d5', sq7: '#ffffff' };
const ZUSTAND = { fest: '#111', 'flüssig': '#3465a4', 'gasförmig': '#f00', unbekannt: '#999' };

/* Elementkarte im Stil des Periodensystems */
function karte(e, mitText = true) {
  return `<svg viewBox="0 0 260 300" role="img" aria-label="Elementkarte ${e.n}"><rect x="4" y="4" width="252" height="292" rx="6" fill="${FARBE[e.sq]}" stroke="#111" stroke-width="3"/>
    ${mitText ? `<text x="18" y="38" font-family="Arial" font-weight="700" font-size="24" fill="#111">${e.z}</text><text x="242" y="38" font-family="Arial" font-size="22" text-anchor="end" fill="#111">${e.m}</text>
    <text x="130" y="150" font-family="Arial" font-weight="700" font-size="84" text-anchor="middle" fill="${ZUSTAND[e.st]}">${e.s}</text><text x="130" y="196" font-family="Arial" font-size="22" text-anchor="middle" fill="#111">${e.n}</text>
    <text x="18" y="280" font-family="Arial" font-size="22" fill="#111">${e.en}</text><text x="242" y="280" font-family="Arial" font-size="22" text-anchor="end" fill="#111">${e.d}</text>` : ''}</svg>`;
}
const KP = { z: [10, 11], m: [86, 11], s: [50, 42], n: [50, 63], en: [9, 92], d: [88, 92] };
const kz = (k, name) => ({ name, x: KP[k][0], y: KP[k][1], s: KP[k][0] > 60 ? 'l' : 'r' });
/* Schalenmodell */
function schalen(z, verteilung) {
  const R = [42, 72, 102];
  let o = `<svg viewBox="0 0 240 240" role="img" aria-label="Schalenmodell"><rect width="240" height="240" rx="8" fill="#f6f3ec"/>`;
  verteilung.forEach((n, i) => { o += `<circle cx="120" cy="120" r="${R[i]}" fill="none" stroke="#9a9a9a" stroke-width="1.5"/>`; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n + i * 0.3; o += `<circle cx="${(120 + R[i] * Math.cos(a)).toFixed(1)}" cy="${(120 + R[i] * Math.sin(a)).toFixed(1)}" r="6" fill="#3b6fd8" stroke="#1d3f86"/>`; } });
  return o + `<circle cx="120" cy="120" r="20" fill="#d42a1f"/><text x="120" y="126" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#fff">${z}+</text></svg>`;
}
const pz = (s, name, seite) => { const e = E(s); return { name: name || `${e.s} (${e.n})`, x: e.x, y: e.y, s: seite || (e.x > 60 ? 'l' : 'r') }; };

/* ---------- Theorie ---------- */
const PUNKTE = [
  ['H', 'Wasserstoff – Nummer 1', 'Das **leichteste** und häufigste Element im Weltall. Es steht allein oben links, ist aber kein Metall.'],
  ['Na', 'Die Alkalimetalle (Gruppe 1)', 'Weiche Metalle, die man mit dem Messer schneiden kann. Sie reagieren **heftig mit Wasser**. Darum lagert man sie unter Öl.'],
  ['Ca', 'Die Erdalkalimetalle (Gruppe 2)', 'Calcium steckt in Knochen, Zähnen und Kalkstein. Magnesium brennt mit grellem Licht.'],
  ['Fe', 'Die Übergangsmetalle', 'Der breite Block in der Mitte: lauter Metalle wie Eisen, Kupfer, Silber und Gold.'],
  ['Hg', 'Quecksilber – ein flüssiges Metall', 'Das einzige Metall, das bei 20 °C **flüssig** ist. Darum ist sein Symbol im Periodensystem blau geschrieben.'],
  ['Si', 'Die Halbmetalle', 'Das grüne Band trennt Metalle und Nichtmetalle. **Silicium** braucht man für Computerchips und Solarzellen.'],
  ['C', 'Kohlenstoff', 'Grundbaustein allen Lebens. Als Diamant ist er der härteste natürliche Stoff, als Grafit steckt er im Bleistift.'],
  ['O', 'Sauerstoff', 'Rotes Symbol = **gasförmig** bei 20 °C. Ohne Sauerstoff kein Feuer und keine Atmung.'],
  ['Cl', 'Die Halogene (Gruppe 17)', 'Sehr reaktionsfreudige Nichtmetalle. Chlor desinfiziert das Wasser im Schwimmbad.'],
  ['Ne', 'Die Edelgase (Gruppe 18)', 'Sie reagieren fast mit nichts. Neon leuchtet in Reklameröhren rot, Helium füllt Ballone.'],
  ['U', 'Uran', 'Ein Element **ohne stabile Form** (gestrichelt unterstrichen): Es zerfällt langsam und ist radioaktiv.']
];
theorie.einleitung = {
  titel: 'Das Periodensystem der Elemente',
  text: 'Im **Periodensystem** (PSE) sind alle 118 Elemente geordnet – nach ihrer **Ordnungszahl**. Elemente in derselben Spalte haben ähnliche Eigenschaften.',
  tabs: [
    { titel: 'Überblick', exponate: [
      { typ: 'bild', svg: BILD },
      { typ: 'links', links: [{ art: 'Bild', quelle: 'Team 1 AZ', titel: 'Periodensystem in voller Grösse öffnen', text: 'Zum Vergrössern und Ausdrucken', url: 'assets/periodensystem.svg' }] },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Begriff', 'Bedeutung'], zeilen: [
        ['**Periode**', 'eine **Zeile** (I bis VII). Von links nach rechts steigt die Ordnungszahl um 1.'],
        ['**Gruppe**', 'eine **Spalte** (1 bis 18). Elemente einer Gruppe sind «Verwandte» mit ähnlichen Eigenschaften.'],
        ['**Hauptgruppen**', 'die Gruppen 1, 2 und 13 bis 18 – die acht hohen Spalten links und rechts.'],
        ['**Lanthanoide und Actinoide**', 'zwei Reihen, die unten herausgezogen sind, damit die Tabelle nicht zu breit wird.']
      ] } }] }
    ]},
    { titel: 'Ein Kästchen lesen', exponate: [
      { typ: 'bild', svg: LEGENDE, text: 'Die Legende zeigt, was in jedem Kästchen steht – am Beispiel von Uran.' },
      { typ: 'galerie', items: ['O', 'Fe', 'Hg'].map(s => { const e = E(s); return { svg: karte(e), titel: e.n, text: [`Ordnungszahl ${e.z} · Atommasse ${e.m} u`, `Bei 20 °C **${e.st}** (Farbe des Symbols)`, `Dichte ${e.d} ${e.st === 'gasförmig' ? 'g/l' : 'g/cm³'}`] }; }) },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Farbe des Symbols', 'Zustand bei 20 °C'], zeilen: [['schwarz', 'fest'], ['blau', 'flüssig (nur Quecksilber und Brom)'], ['rot', 'gasförmig'], ['grau', 'unbekannt']] } }] }
    ]},
    { titel: 'Entdeckungsreise', exponate: [
      { typ: 'bildanalyse', breit: true, gross: true, titel: 'Elf Stationen im Periodensystem', anleitung: 'Klicke auf die Nummern.', svg: BILD, punkte: PUNKTE.map(([s, titel, text]) => ({ x: E(s).x, y: E(s).y, titel, text })) }
    ]},
    { titel: 'Metalle und Nichtmetalle', exponate: [
      { typ: 'bloecke', bloecke: [
        { tabelle: { kopf: ['', 'Metalle', 'Halbmetalle', 'Nichtmetalle'], zeilen: [
          ['**Farbe im PSE**', 'blau (links und Mitte)', 'grün', 'gelb (rechts oben)'], ['**Anzahl**', 'die grosse Mehrheit', 'wenige', 'etwa 20'],
          ['**Eigenschaften**', 'glänzen, leiten Strom und Wärme, lassen sich verformen', 'leiten Strom ein wenig (Halbleiter)', 'glänzen nicht, leiten kaum, oft Gase oder spröde Feststoffe'],
          ['**Beispiele**', 'Eisen, Kupfer, Gold, Aluminium', 'Silicium, Germanium, Bor', 'Sauerstoff, Stickstoff, Schwefel, Chlor']
        ] } },
        { tabelle: { kopf: ['Hauptgruppe', 'Name', 'Typisch'], zeilen: [
          ['1', '**Alkalimetalle** (ohne Wasserstoff)', 'weich, reagieren heftig mit Wasser'], ['2', '**Erdalkalimetalle**', 'reagieren mit Wasser, aber weniger heftig'], ['13', 'Borgruppe', 'Aluminium ist das häufigste Metall der Erdkruste'], ['14', 'Kohlenstoffgruppe', 'Kohlenstoff und Silicium'],
          ['15', 'Stickstoffgruppe', 'Stickstoff macht 78 % der Luft aus'], ['16', 'Sauerstoffgruppe', 'Sauerstoff und Schwefel'], ['17', '**Halogene** («Salzbildner»)', 'sehr reaktionsfreudig, bilden mit Metallen Salze'], ['18', '**Edelgase**', 'reagieren fast nie']
        ] } }
      ]}
    ]},
    { titel: 'Atombau', exponate: [
      { typ: 'galerie', items: [['H', [1]], ['C', [2, 4]], ['Na', [2, 8, 1]]].map(([s, v]) => { const e = E(s); return { svg: schalen(e.z, v), titel: `${e.n} (${e.s})`, text: `${e.z} Protonen im Kern, ${e.z} Elektronen auf ${v.length} Schale${v.length > 1 ? 'n' : ''}` }; }) },
      { typ: 'bloecke', bloecke: [
        'Heute weiss man: Ein Atom besteht aus einem winzigen **Kern** mit positiv geladenen **Protonen** und einer **Hülle** mit negativ geladenen **Elektronen**. Die Elektronen sind auf **Schalen** verteilt.',
        { tabelle: { kopf: ['Im Periodensystem …', '… verrät dir'], zeilen: [['die **Ordnungszahl**', 'die Anzahl Protonen (und Elektronen)'], ['die **Periode**', 'die Anzahl Elektronenschalen'], ['die **Hauptgruppe**', 'die Anzahl Elektronen auf der äussersten Schale (Gruppe 1 → 1, Gruppe 2 → 2, Gruppe 13 → 3 … Gruppe 18 → 8; Helium hat 2)']] } }
      ]}
    ]},
    { titel: 'Geschichte', exponate: [
      { typ: 'bloecke', bloecke: [
        '1869 ordnete der russische Chemiker **Dmitri Mendelejew** die damals bekannten 63 Elemente in einer Tabelle. Dabei liess er **Lücken** für Elemente, die noch niemand kannte – und sagte ihre Eigenschaften voraus.',
        { merke: 'Ein Beispiel: Mendelejew beschrieb das noch unbekannte «Eka-Silicium». 1886 wurde es entdeckt – das heutige **Germanium**. Seine Eigenschaften passten fast genau zur Vorhersage.' }
      ]},
      { typ: 'links', links: [
        { art: 'Text + Video', quelle: 'studyflix', titel: 'PSE einfach erklärt', url: 'https://studyflix.de/chemie/pse-5803' },
        { art: 'Text + Video', quelle: 'studyflix', titel: 'Periodensystem Hauptgruppen', url: 'https://studyflix.de/chemie-schueler/periodensystem-hauptgruppen-4190' },
        { art: 'Text + Video', quelle: 'studyflix', titel: 'Metalle und Nichtmetalle', url: 'https://studyflix.de/chemie/metalle-und-nichtmetalle-5038/metalle-und-nichtmetalle' }
      ]}
    ]}
  ]
};
kap.einleitung = { titel: 'Das Wichtigste in Kürze', text: 'Die ganze Theorie findest du im Ordner «Das Periodensystem». Hier kannst du das Periodensystem jederzeit öffnen.', tabs: [{ titel: 'PSE', exponate: [
  { typ: 'bild', svg: BILD }, { typ: 'links', links: [{ art: 'Bild', quelle: 'Team 1 AZ', titel: 'Periodensystem in voller Grösse öffnen', url: 'assets/periodensystem.svg' }] }
]}] };

/* ---------- Übungen ---------- */
const U = (slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-che-pse-${slug}-${niveau}`, fach: 'nt', kapitel: 'chemie/reaktionen/pse-uebungen', thema, niveau, titel, art: 'Übung', fragen });
const T1 = 'Perioden und Gruppen', T2 = 'Das Elementkästchen', T3 = 'Elementsymbole', T4 = 'Metalle, Halbmetalle, Nichtmetalle', T5 = 'Elementfamilien', T6 = 'Elemente finden', T7 = 'Atombau und Periodensystem', T8 = 'Rätsel und Rekorde';
const tip = 'Tipp: Öffne das Periodensystem im Ordner «Das Periodensystem».';

U('aufbau', T1, 1, 'Zeilen und Spalten', [
  { typ: 'zuordnen', frage: 'Wie heisst was?', paare: [['eine Zeile im Periodensystem', 'Periode'], ['eine Spalte im Periodensystem', 'Gruppe'], ['die Nummer eines Elements', 'Ordnungszahl']] },
  { typ: 'zahl', frage: `In welcher Periode steht Natrium (Na)? Gib die Zahl an. ${tip}`, svg: BILD, svgBreit: true, antwort: E('Na').p, einheit: '' },
  { typ: 'zahl', frage: 'In welcher Gruppe steht Sauerstoff (O)?', antwort: E('O').g, einheit: '' }
]);
U('aufbau', T1, 2, 'Die Adresse eines Elements', [
  { typ: 'tabelle', frage: 'Gib für jedes Element Periode und Gruppe an (als Zahlen).', svg: BILD, svgBreit: true, kopf: ['Element', 'Periode', 'Gruppe'], zeilen: ['Ca', 'Cl', 'Fe', 'Ne', 'Al'].map(s => { const e = E(s); return [`${e.n} (${e.s})`, `[[${e.p}]]`, `[[${e.g}]]`]; }) }
]);
U('aufbau', T1, 3, 'Warum «periodisch»?', [
  { typ: 'zahl', frage: 'Wie viele Elemente stehen in der 2. Periode?', svg: BILD, svgBreit: true, antwort: 8, einheit: 'Elemente' },
  { typ: 'zahl', frage: 'Welches Element folgt auf Neon (Ordnungszahl 10)? Gib seine Ordnungszahl an.', antwort: 11, einheit: '' },
  { typ: 'offen', frage: 'Warum heisst die Tabelle «Periodensystem»?', muster: 'Ordnet man die Elemente nach ihrer Ordnungszahl, wiederholen sich ihre Eigenschaften in regelmässigen Abständen (periodisch). Darum beginnt man nach jedem Edelgas eine neue Zeile. So stehen Elemente mit ähnlichen Eigenschaften untereinander in derselben Gruppe.', stichworte: [['wiederhol', 'regelmässig', 'periodisch'], ['eigenschaft'], ['untereinander', 'gruppe', 'spalte'], ['ordnungszahl', 'zeile', 'periode']] }
]);
U('kaestchen', T2, 1, 'Was steht im Kästchen?', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle der Elementkarte.', bild: karte(E('C')), ziele: [kz('z', 'Ordnungszahl'), kz('m', 'Atommasse'), kz('s', 'Elementsymbol'), kz('n', 'Elementname')] }
]);
U('kaestchen', T2, 2, 'Daten ablesen', [
  { typ: 'platzieren', frage: 'Setze alle Begriffe an die richtige Stelle.', bild: karte(E('Fe')), ziele: [kz('z', 'Ordnungszahl'), kz('m', 'Atommasse'), kz('s', 'Elementsymbol'), kz('n', 'Elementname'), kz('en', 'Elektronegativität'), kz('d', 'Dichte')] },
  { typ: 'zahl', frage: 'Lies ab: Wie gross ist die Dichte von Eisen in g/cm³?', svg: karte(E('Fe')), antwort: 7.87, toleranz: 0.001, einheit: 'g/cm³' }
]);
U('kaestchen', T2, 3, 'Was verrät die Farbe?', [
  { typ: 'beschriften', frage: 'Beschrifte die Elementkarte ohne Hilfe.', bild: karte(E('S')), ziele: [kz('z', 'Ordnungszahl/Kernladungszahl/Protonenzahl'), kz('m', 'Atommasse/Masse/relative Atommasse'), kz('s', 'Elementsymbol/Symbol/Zeichen'), kz('n', 'Elementname/Name'), kz('en', 'Elektronegativität/EN'), kz('d', 'Dichte')] },
  { typ: 'kategorie', frage: 'Welchen Zustand hat das Element bei 20 °C? Achte auf die Farbe des Symbols.', svg: BILD, svgBreit: true, kategorien: ['fest', 'flüssig', 'gasförmig'], items: [['Brom (Br)', 'flüssig'], ['Stickstoff (N)', 'gasförmig'], ['Schwefel (S)', 'fest'], ['Quecksilber (Hg)', 'flüssig'], ['Argon (Ar)', 'gasförmig'], ['Kupfer (Cu)', 'fest']] }
]);
U('symbole', T3, 1, 'Die wichtigsten Symbole', [
  { typ: 'zuordnen', frage: 'Welches Symbol gehört zu welchem Element?', paare: [['H', 'Wasserstoff'], ['O', 'Sauerstoff'], ['C', 'Kohlenstoff'], ['N', 'Stickstoff'], ['Fe', 'Eisen']] },
  { typ: 'single', frage: 'Wie schreibt man ein Elementsymbol richtig?', optionen: ['*Der erste Buchstabe gross, ein allfälliger zweiter klein (z. B. Fe).', 'Immer alles gross (z. B. FE).', 'Immer alles klein (z. B. fe).', 'Immer mit drei Buchstaben.'] }
]);
U('symbole', T3, 2, 'Latein im Periodensystem', [
  { typ: 'zuordnen', frage: 'Manche Symbole stammen aus dem Lateinischen. Ordne zu.', paare: [['Na', 'Natrium'], ['K', 'Kalium'], ['Ag', 'Silber'], ['Au', 'Gold'], ['Pb', 'Blei'], ['Cu', 'Kupfer']] },
  { typ: 'single', frage: 'Warum steht für Gold das Symbol «Au»?', optionen: ['*Es kommt vom lateinischen Wort «aurum».', 'Weil Gold in Australien entdeckt wurde.', 'Weil «Go» schon besetzt ist.', 'Zufall – die Symbole wurden ausgelost.'] }
]);
U('symbole', T3, 3, 'Vom Namen zum Symbol', [
  { typ: 'tabelle', frage: 'Schreibe das Symbol. Achte auf Gross- und Kleinschreibung.', kopf: ['Element', 'Symbol'], zeilen: [['Schwefel', '[[S]]'], ['Zinn', '[[Sn]]'], ['Phosphor', '[[P]]'], ['Silicium', '[[Si]]'], ['Chlor', '[[Cl]]'], ['Quecksilber', '[[Hg]]']] },
  { typ: 'offen', frage: '«Co» und «CO» sehen fast gleich aus. Erkläre den Unterschied.', muster: '«Co» ist das Elementsymbol für Cobalt (ein Metall). «CO» besteht aus zwei grossen Buchstaben, also zwei Elementen: C für Kohlenstoff und O für Sauerstoff. CO ist die Verbindung Kohlenstoffmonoxid, ein giftiges Gas. Darum ist die Gross- und Kleinschreibung so wichtig.', stichworte: [['cobalt', 'kobalt'], ['kohlenstoff', 'zwei elemente', 'verbindung'], ['sauerstoff'], ['gross', 'klein']] }
]);
U('metalle', T4, 1, 'Metall oder nicht?', [
  { typ: 'kategorie', frage: 'Metall oder Nichtmetall?', kategorien: ['Metall', 'Nichtmetall'], items: [['Eisen', 'Metall'], ['Sauerstoff', 'Nichtmetall'], ['Kupfer', 'Metall'], ['Schwefel', 'Nichtmetall'], ['Gold', 'Metall'], ['Stickstoff', 'Nichtmetall'], ['Aluminium', 'Metall']] },
  { typ: 'single', frage: 'Wo stehen im Periodensystem die meisten Metalle?', optionen: ['*links und in der Mitte', 'rechts oben', 'nur in der letzten Spalte', 'nur in der ersten Zeile'] }
]);
U('metalle', T4, 2, 'Typische Eigenschaften', [
  { typ: 'kategorie', frage: 'Typisch für Metalle oder für Nichtmetalle?', kategorien: ['Metalle', 'Nichtmetalle'], items: [['leiten elektrischen Strom gut', 'Metalle'], ['glänzen', 'Metalle'], ['lassen sich biegen und hämmern', 'Metalle'], ['viele sind bei 20 °C gasförmig', 'Nichtmetalle'], ['feste Nichtmetalle sind oft spröde', 'Nichtmetalle'], ['leiten Wärme schlecht', 'Nichtmetalle']] },
  { typ: 'single', frage: 'Welche Farbe haben die Nichtmetalle in unserem Periodensystem?', svg: BILD, svgBreit: true, optionen: ['*gelb', 'grün', 'dunkelblau', 'rosa'] }
]);
U('metalle', T4, 3, 'Die Halbmetalle', [
  { typ: 'kategorie', frage: 'Ordne nach unserem Periodensystem zu.', svg: BILD, svgBreit: true, kategorien: ['Metall', 'Halbmetall', 'Nichtmetall'], items: [['Silicium (Si)', 'Halbmetall'], ['Natrium (Na)', 'Metall'], ['Bor (B)', 'Halbmetall'], ['Phosphor (P)', 'Nichtmetall'], ['Germanium (Ge)', 'Halbmetall'], ['Zink (Zn)', 'Metall'], ['Iod (I)', 'Nichtmetall']] },
  { typ: 'offen', frage: 'Silicium ist ein Halbmetall. Erkläre, warum es für Computerchips und Solarzellen so wichtig ist.', muster: 'Halbmetalle wie Silicium leiten den Strom nicht so gut wie Metalle, aber besser als Nichtmetalle. Man nennt sie Halbleiter. Ihre Leitfähigkeit lässt sich gezielt steuern – zum Beispiel durch Licht oder durch Zugabe kleiner Mengen anderer Stoffe. So kann man winzige Schalter (Transistoren) bauen oder in Solarzellen Licht in Strom umwandeln.', stichworte: [['halbleiter', 'leitet', 'leitfähig'], ['steuer', 'schalt', 'transistor', 'ein und aus'], ['licht', 'solar', 'strom']] }
]);
U('familien', T5, 1, 'Die Familiennamen', [
  { typ: 'zuordnen', frage: 'Wie heisst die Gruppe?', paare: [['Gruppe 1', 'Alkalimetalle'], ['Gruppe 2', 'Erdalkalimetalle'], ['Gruppe 17', 'Halogene'], ['Gruppe 18', 'Edelgase']] },
  { typ: 'single', frage: 'Welche Elemente reagieren fast mit nichts?', optionen: ['*die Edelgase', 'die Alkalimetalle', 'die Halogene', 'die Erdalkalimetalle'] }
]);
U('familien', T5, 2, 'Wer gehört zu wem?', [
  { typ: 'kategorie', frage: 'Zu welcher Familie gehört das Element?', svg: BILD, svgBreit: true, kategorien: ['Alkalimetalle', 'Erdalkalimetalle', 'Halogene', 'Edelgase'], items: [['Lithium', 'Alkalimetalle'], ['Kalium', 'Alkalimetalle'], ['Magnesium', 'Erdalkalimetalle'], ['Calcium', 'Erdalkalimetalle'], ['Fluor', 'Halogene'], ['Brom', 'Halogene'], ['Neon', 'Edelgase'], ['Argon', 'Edelgase']] }
]);
U('familien', T5, 3, 'Helium statt Wasserstoff', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Natrium wird unter Öl aufbewahrt, weil es heftig mit Wasser und Luft reagiert.', true], ['Wasserstoff gehört zu den Alkalimetallen.', false, 'Er steht zwar in Gruppe 1, ist aber ein Nichtmetall und ein Gas.'], ['Elemente einer Gruppe haben ähnliche Eigenschaften.', true]] },
  { typ: 'offen', frage: 'Wasserstoff ist leichter als Helium. Warum füllt man Ballone trotzdem mit Helium?', muster: 'Helium ist ein Edelgas und reagiert praktisch nicht: Es brennt nicht und explodiert nicht. Wasserstoff dagegen ist sehr brennbar und bildet mit Luft ein explosives Gemisch (Knallgas). Darum ist Helium viel sicherer, obwohl es etwas schwerer ist.', stichworte: [['edelgas', 'reagiert nicht', 'reaktionsträge'], ['brenn', 'explo', 'knallgas', 'entzünd'], ['sicher', 'gefährlich']] }
]);
U('finden', T6, 1, 'Erste Orientierung', [
  { typ: 'platzieren', frage: 'Setze die Elemente an ihren Platz im leeren Periodensystem.', breit: true, gross: true, bild: LEER, ziele: [pz('H'), pz('He'), pz('C'), pz('Na')] }
]);
U('finden', T6, 2, 'Acht Elemente', [
  { typ: 'platzieren', frage: 'Setze die Elemente an ihren Platz: O (Sauerstoff), N (Stickstoff), Cl (Chlor), Ne (Neon), Ca (Calcium), Fe (Eisen), Cu (Kupfer), Au (Gold).', breit: true, gross: true, bild: LEER, ziele: ['O', 'N', 'Cl', 'Ne', 'Ca', 'Fe', 'Cu', 'Au'].map(s => pz(s, s)) }
]);
U('finden', T6, 3, 'Ohne Hilfe', [
  { typ: 'beschriften', frage: 'Schreibe zu jeder Nummer das Elementsymbol.', breit: true, gross: true, bild: LEER, ziele: ['H', 'Li', 'O', 'Mg', 'Al', 'S', 'Ar', 'K'].map(s => ({ name: s, x: E(s).x, y: E(s).y })) }
]);
U('atombau', T7, 1, 'Was die Ordnungszahl verrät', [
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die Ordnungszahl gibt die Anzahl der {{*Protonen|Neutronen|Schalen}} im Kern an. Ein Atom hat gleich viele Elektronen wie {{*Protonen|Schalen|Gruppen}}. Die Periode gibt die Anzahl {{*Elektronenschalen|Protonen|Elemente}} an.' },
  { typ: 'zahl', frage: 'Wie viele Protonen hat ein Kohlenstoffatom?', svg: karte(E('C')), antwort: 6, einheit: 'Protonen' }
]);
U('atombau', T7, 2, 'Atome im Steckbrief', [
  { typ: 'tabelle', frage: 'Ergänze mit Hilfe des Periodensystems.', svg: BILD, svgBreit: true, kopf: ['Element', 'Protonen', 'Elektronen', 'Schalen', 'Aussenelektronen'], zeilen: [['Natrium', '[[11]]', '[[11]]', '[[3]]', '[[1]]'], ['Sauerstoff', '[[8]]', '[[8]]', '[[2]]', '[[6]]'], ['Magnesium', '[[12]]', '[[12]]', '[[3]]', '[[2]]']] }
]);
U('atombau', T7, 3, 'Wer bin ich?', [
  { typ: 'tabelle', frage: 'Welche Elemente zeigen die Schalenmodelle? Schreibe den Namen.', svg: `<svg viewBox="0 0 520 260" role="img" aria-label="Zwei Schalenmodelle">${schalen(17, [2, 8, 7]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}<g transform="translate(270 0)">${schalen(3, [2, 1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><text x="120" y="256" text-anchor="middle" class="gh-t">A</text><text x="390" y="256" text-anchor="middle" class="gh-t">B</text></svg>`, svgBreit: true, kopf: ['Modell', 'Element'], zeilen: [['A', '[[Chlor/Cl]]'], ['B', '[[Lithium/Li]]']] },
  { typ: 'offen', frage: 'Lithium, Natrium und Kalium reagieren alle heftig mit Wasser. Erkläre mit dem Atombau, warum sie sich so ähnlich verhalten.', muster: 'Alle drei stehen in der ersten Hauptgruppe. Darum haben sie gleich viele Aussenelektronen, nämlich genau eines. Die Aussenelektronen bestimmen, wie ein Atom reagiert. Weil sie gleich viele haben, verhalten sie sich chemisch ähnlich.', stichworte: [['gruppe', 'hauptgruppe', 'spalte'], ['aussenelektron', 'äussere', 'valenz'], ['eines', 'ein elektron', '1'], ['ähnlich', 'gleich']] }
]);
U('raetsel', T8, 1, 'Besondere Elemente', [
  { typ: 'single', frage: 'Welches Metall ist bei 20 °C flüssig?', svg: BILD, svgBreit: true, optionen: ['*Quecksilber (Hg)', 'Eisen (Fe)', 'Gold (Au)', 'Natrium (Na)'] },
  { typ: 'single', frage: 'Welches Element hat die kleinste Ordnungszahl?', optionen: ['*Wasserstoff', 'Helium', 'Sauerstoff', 'Kohlenstoff'] }
]);
U('raetsel', T8, 2, 'Element-Steckbriefe', [
  { typ: 'zuordnen', frage: 'Welches Element wird beschrieben?', svg: BILD, svgBreit: true, paare: [['Periode 2, Gruppe 18, ein Edelgas', 'Neon'], ['Periode 6, Gruppe 11, ein Edelmetall', 'Gold'], ['Periode 3, Gruppe 16, ein gelbes Nichtmetall', 'Schwefel'], ['Periode 4, Gruppe 8, wird vom Magneten angezogen', 'Eisen']] }
]);
U('raetsel', T8, 3, 'Rekorde im Periodensystem', [
  { typ: 'single', frage: 'Welches Element hat laut unserem Periodensystem die grösste Dichte?', svg: BILD, svgBreit: true, optionen: [`*Osmium (${E('Os').d} g/cm³)`, `Gold (${E('Au').d} g/cm³)`, `Blei (${E('Pb').d} g/cm³)`, `Uran (${E('U').d} g/cm³)`] },
  { typ: 'zahl', frage: `Gold hat die Dichte ${E('Au').d} g/cm³, Aluminium ${E('Al').d} g/cm³. Wie viel mal schwerer ist ein Goldwürfel als ein gleich grosser Aluminiumwürfel? (eine Stelle nach dem Komma)`, antwort: 7.2, toleranz: 0.05, einheit: 'mal' },
  { typ: 'offen', frage: 'Mendelejew liess 1869 in seiner Tabelle Lücken. Erkläre, warum das eine geniale Idee war.', muster: 'Mendelejew merkte, dass sich die Eigenschaften der Elemente regelmässig wiederholen. Wo kein passendes Element bekannt war, liess er eine Lücke, statt die Ordnung zu zerstören. Aus den Nachbarn konnte er die Eigenschaften der fehlenden Elemente vorhersagen. Später wurden diese Elemente tatsächlich entdeckt, z. B. Germanium – das bewies, dass sein System stimmt.', stichworte: [['lücke', 'fehlend', 'unbekannt'], ['vorhersag', 'voraussag', 'vorausgesagt'], ['entdeckt', 'gefunden'], ['germanium', 'eigenschaft', 'nachbar']] }
]);
})();
