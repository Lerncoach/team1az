/* ZoPAmP – Geschichte › Absolutismus
   Virtuelles Museum «Versailles»: 7 Gemälde (Posten), je 3 Übungen (Page, Höfling, Minister).
   Grundlage: Themenheft «Absolutismus – Französische Revolution und Aufklärung» der Lehrperson. */
(() => {
const ges = window.ZOPAMP_FAECHER.find(f => f.id === 'geschichte');
const kap = ges.themen.find(t => t.id === 'absolutismus');
kap.niveaus = ['Page', 'Höfling', 'Minister'];

/* ---------- Staatsporträt Louis XIV (eigene, schematische Zeichnung) ---------- */
const PUNKTE = [
  { x: 40, y: 28, titel: 'Perücke', text: 'Die lange Lockenperücke (Allongeperücke) machte den König grösser und würdevoller. Bald trug der ganze Adel Perücke.' },
  { x: 80, y: 66, titel: 'Krone', text: 'Die Krone zeigt: Er ist König – nach damaliger Vorstellung **von Gottes Gnaden**, also von Gott eingesetzt.' },
  { x: 30, y: 67, titel: 'Zepter', text: 'Das Zepter ist das Zeichen der **Herrschaft**. Wer es hält, befiehlt.' },
  { x: 66, y: 75, titel: 'Schwert', text: 'Das Schwert zeigt den König als **obersten Heerführer**, der sein Land verteidigt und Kriege führt.' },
  { x: 44, y: 96, titel: 'Rote Absätze', text: 'Rote Absätze durften nur Adlige am Hof tragen. Louis XIV trug sie besonders hoch – er war nicht sehr gross.' },
  { x: 92, y: 47, titel: 'Main de Justice', text: 'Die «Hand der Gerechtigkeit»: Der König ist auch **oberster Richter**.' },
  { x: 25, y: 84, titel: 'Goldene Lilie', text: 'Die goldene Lilie (Fleur-de-Lis) ist das Wappenzeichen der französischen Könige aus dem Haus **Bourbon**.' },
  { x: 83, y: 27, titel: 'Thron', text: 'Vom Thron aus regiert der König. Er steht für die **Macht des Herrschers**.' },
  { x: 12, y: 60, titel: 'Säule', text: 'Die Säule steht für die **Stabilität** und Sicherheit der Monarchie – sie soll ewig halten.' }
];
function portraet(nummern = false) {
  const lilie = (x, y) => `<path transform="translate(${x} ${y})" d="M0-7q4 4 0 9q-4-5 0-9zM-6-1q4-1 5 5M6-1q-4-1-5 5M-5 4h10" stroke="#f2c200" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const hermelin = [[118, 200], [121, 250], [114, 300], [110, 350], [184, 200], [181, 250], [190, 300], [194, 350]].map(([x, y]) => `<path d="M${x} ${y}l-2 5 2-1 2 1z" fill="#111"/>`).join('');
  const locken = [];
  for (let k = 0; k < 9; k++) { const a = Math.PI * (1.08 + k * 0.105); locken.push([150 + 26 * Math.cos(a), 92 + 26 * Math.sin(a), 10]); }
  for (let k = 0; k < 6; k++) { locken.push([124 - (k % 2) * 5, 100 + k * 13, 11]); locken.push([176 + (k % 2) * 5, 100 + k * 13, 11]); }
  const wig = locken.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#3b2617" stroke="#22150c"/>`).join('');
  const nr = nummern ? PUNKTE.map((p, k) => `<g><circle cx="${p.x * 3}" cy="${p.y * 4}" r="12" fill="#d42a1f" stroke="#fff" stroke-width="2"/><text x="${p.x * 3}" y="${p.y * 4 + 5}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="14" fill="#fff">${k + 1}</text></g>`).join('') : '';
  return `<svg viewBox="0 0 300 400" role="img" aria-label="Schematisches Staatsporträt von Louis XIV">
    <rect width="300" height="400" fill="#2b1a14"/>
    <path d="M0 0h300v62c-40 26-92 8-132 26S58 72 0 112z" fill="#8e1b14"/><path d="M0 0h300v22c-50 18-100 2-150 14S40 30 0 50z" fill="#b02a20" opacity=".7"/>
    <rect x="8" y="108" width="56" height="16" fill="#a89878"/><rect x="14" y="124" width="44" height="262" fill="#c3b394"/>
    <path d="M24 128v254M34 128v254M44 128v254" stroke="#a89878" stroke-width="2"/><rect x="6" y="380" width="60" height="20" fill="#a89878"/>
    <rect x="214" y="68" width="74" height="190" rx="8" fill="#5a1a1a" stroke="#c9a227" stroke-width="5"/><circle cx="251" cy="100" r="12" fill="none" stroke="#c9a227" stroke-width="3"/>
    <path d="M206 300v96M290 300v96" stroke="#c9a227" stroke-width="6"/><rect x="198" y="290" width="98" height="12" fill="#c9a227"/>
    <ellipse cx="244" cy="284" rx="40" ry="10" fill="#1f2a5a"/>
    <path d="M226 282l-4-22 10 10 8-16 8 16 10-10-4 22z" fill="#f2c200" stroke="#8a6a00" stroke-width="1.5"/>
    <line x1="276" y1="198" x2="268" y2="284" stroke="#f2c200" stroke-width="4"/><circle cx="276" cy="190" r="8" fill="#f0d6c0" stroke="#c9a227" stroke-width="2"/><path d="M272 183v-6M276 182v-7M280 183v-6" stroke="#f0d6c0" stroke-width="3" stroke-linecap="round"/>
    <path d="M112 132C92 160 72 270 40 392h222c-32-110-48-220-70-260z" fill="#1f2a5a"/>
    <path d="M128 140L104 392h28l18-160 20 160h30L174 140z" fill="#fbfaf6"/>${hermelin}
    ${[[70, 330], [83, 340], [95, 280], [212, 300], [224, 350], [200, 230], [100, 220], [60, 370]].map(([x, y]) => lilie(x, y)).join('')}
    <path d="M132 134h36l4 100h-44z" fill="#c9a227"/><path d="M138 150h24M137 170h26M136 190h28" stroke="#8a6a00"/>
    <path d="M142 234l-6 142h12l6-142zM158 234l6 142h12l-6-142z" fill="#fbfaf6" stroke="#ddd"/>
    <ellipse cx="141" cy="382" rx="11" ry="5" fill="#111"/><ellipse cx="171" cy="382" rx="11" ry="5" fill="#111"/><rect x="128" y="378" width="6" height="12" fill="#d42a1f"/><rect x="180" y="378" width="6" height="12" fill="#d42a1f"/>
    <path d="M170 232l40 92" stroke="#cfd4da" stroke-width="5" stroke-linecap="round"/><path d="M162 236l18-8M168 226l6 14" stroke="#f2c200" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 140l-14 66 12 4 14-64z" fill="#1f2a5a"/><circle cx="108" cy="210" r="8" fill="#f0d6c0"/>
    <line x1="112" y1="180" x2="86" y2="300" stroke="#f2c200" stroke-width="5"/>${lilie(85, 306)}
    ${wig}
    <ellipse cx="150" cy="96" rx="16" ry="20" fill="#f0d6c0"/>
    <path d="M143 92h4M154 92h4" stroke="#3b2617" stroke-width="2"/><path d="M150 96l-2 7h4" stroke="#b98d70" fill="none"/><path d="M145 108q5 2 10 0" stroke="#8a3b2a" stroke-width="1.5" fill="none"/>
    <path d="M140 118q10 12 20 0l-2 16q-8 6-16 0z" fill="#fff" stroke="#ddd"/>
    ${nr}
  </svg>`;
}

/* ---------- Ständepyramide für Fragen ---------- */
const PYRAMIDE_NR = `<svg viewBox="0 0 420 300" role="img" aria-label="Ständepyramide mit Nummern">
  <polygon points="210,0 262,72 158,72" fill="#f2c200"/><polygon points="158,75 262,75 314,145 106,145" fill="#7a5a9a"/><polygon points="106,148 314,148 366,218 54,218" fill="#d42a1f"/><polygon points="54,221 366,221 418,300 2,300" fill="#3a3a3a"/>
  ${[[210, 55, 'A'], [210, 118, 'B'], [210, 191, 'C'], [210, 268, 'D']].map(([x, y, t]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24" fill="${t === 'A' ? '#111' : '#fff'}">${t}</text>`).join('')}
</svg>`;

/* ---------- Die Ausstellung ---------- */
kap.ausstellung = {
  plan: 'versailles',
  titel: 'Versailles – Macht, Glanz und Umsturz',
  untertitel: 'Sieben Gemälde, hundert Jahre Geschichte. Fahre über ein Bild, um es zu vergrössern, und klicke, um einzutreten.',
  professor: 'Armand, Comte de Sombreval',
  vonText: 'Eine Führung durch Armand, Comte de Sombreval · Zeremonienmeister',
  fuehrer: 'graf',
  raumWort: 'Gemälde',
  halleWort: 'Zurück zum Schlossplan',
  tippTitel: 'Flüstern am Hof',
  auftragTitel: 'Aufträge des Zeremonienmeisters',
  begruessung: 'Armand, Comte de Sombreval. Zeremonienmeister des Königs. Sie betreten **Versailles**. Hier gilt die Etikette: Wer sich verbeugt, bleibt. Wer nicht … nun ja, die Bastille hat noch Zimmer frei. Sieben Gemälde, 21 Prüfungen. Folgen Sie mir.',
  niveauText: '★ Page · ★★ Höfling · ★★★ Minister.',
  raeume: [
    {
      id: 'abs-louis', symbol: 'sonne', nr: 1, kurz: 'Sonnenkönig', farbe: '#c9a227', pos: [612, 310],
      titel: 'Louis XIV – der Sonnenkönig',
      untertitel: '«Der Staat bin ich» – 72 Jahre absolute Macht',
      intro: 'Seine Majestät Louis XIV. König mit vier Jahren, Herrscher für 72 Jahre. Er entschied **alles allein**. Betrachten Sie sein Porträt genau – jedes Detail ist eine Botschaft.',
      exponate: [
        { typ: 'bildanalyse', titel: 'Das Staatsporträt', anleitung: 'Klicke auf die Nummern. Was will der König mit jedem Detail zeigen?', svg: portraet(), punkte: PUNKTE, quelle: 'Schematische Zeichnung nach dem berühmten Porträt von Hyacinthe Rigaud (1701).' },
        { typ: 'zeitleiste', titel: 'Ein Leben auf dem Thron', ereignisse: [
          { jahr: '1638', titel: 'Geburt', text: 'Louis kommt in Saint-Germain-en-Laye bei Paris zur Welt.' },
          { jahr: '1643', titel: 'König mit vier Jahren', text: 'Sein Vater Louis XIII stirbt. Für das Kind regieren zuerst seine Mutter und Kardinal Mazarin.' },
          { jahr: '1653', titel: 'Der Sonnenkönig tanzt', text: 'Im «Ballet de la nuit» tanzt der junge König die aufgehende Sonne. Die **Sonne** wird sein Symbol: Alles soll sich um ihn drehen.' },
          { jahr: '1661', titel: 'Ich regiere selbst', text: 'Nach Mazarins Tod regiert Louis ohne ersten Minister. Er entscheidet **alles allein**.' },
          { jahr: '1682', titel: 'Umzug nach Versailles', text: 'Der Hof zieht ins neue Schloss. Der Adel muss mitkommen – unter den Augen des Königs.' },
          { jahr: '1715', titel: 'Tod nach 72 Jahren', text: 'Louis XIV stirbt. Sein Urenkel Louis XV erbt den Thron – und einen Berg Schulden.' }
        ]},
        { typ: 'quelle', titel: 'Ein berühmter Satz', zitat: 'L’État, c’est moi! – Der Staat bin ich!', herkunft: 'Louis XIV zugeschrieben. Ob er den Satz wirklich gesagt hat, ist unsicher.', frage: 'Was sagt dieser Satz über die Macht des Königs aus? Wer kontrolliert ihn?' },
        { typ: 'video', titel: 'Film ab', videotitel: 'Absolutismus unter dem Sonnenkönig', kanal: 'musstewissen Geschichte', youtube: 'jlr-oxi1Bw8' }
      ],
      tipp: 'Der König tanzte selbst Ballett. Schon mit 14 Jahren trat er als aufgehende Sonne auf – daher sein Beiname.',
      auftraege: [
        { art: 'Vergleich', titel: 'König gegen Präsident', text: 'Schau das Video «Die Macht des US-Präsidenten» (Link unten). Notiere in einer Tabelle: Was durfte Louis XIV, was darf der US-Präsident? Wer hat mehr Macht?' },
        { art: 'Recherche', titel: 'Könige von heute', text: 'Gestalte ein Factsheet zu einem heutigen König mit viel Macht, z. B. in Saudi-Arabien, Oman oder Brunei. Wie viel darf er allein entscheiden?' },
        { art: 'Kreativ', titel: 'Dein Staatsporträt', text: 'Zeichne ein Porträt von dir als Herrscherin oder Herrscher. Wähle drei Gegenstände, die deine Macht zeigen, und erkläre sie.' }
      ],
      links: [
        { art: 'Video', quelle: 'YouTube · ZDF heuteplus', titel: 'Die Macht des US-Präsidenten', url: 'https://www.youtube.com/watch?v=0mnwsuMHzxE' },
        { art: 'Text', quelle: 'Château de Versailles', titel: 'Geschichte des Schlosses (englisch)', url: 'https://en.chateauversailles.fr/discover/history' }
      ]
    },
    {
      id: 'abs-versailles', symbol: 'schloss', nr: 2, kurz: 'Spiegelsaal', farbe: '#b8860b', pos: [500, 310],
      titel: 'Das Schloss Versailles',
      untertitel: 'Gold, Spiegel und eine goldene Falle für den Adel',
      intro: 'Sie stehen im **Spiegelsaal**. 357 Spiegel, 73 Meter. Hier sieht jeder jeden. Genau so wollte es der König.',
      exponate: [
        { typ: 'zahlen', titel: 'Versailles in Zahlen', zahlen: [
          { zahl: '2 300', text: 'Räume' }, { zahl: '63 000 m²', text: 'Fläche des Schlosses' }, { zahl: '357', text: 'Spiegel im Spiegelsaal' },
          { zahl: '73 m', text: 'lang ist der Spiegelsaal' }, { zahl: '800 ha', text: 'Gärten und Park' }, { zahl: '50', text: 'grosse Brunnen' },
          { zahl: 'Tausende', text: 'Adlige lebten am Hof' }, { zahl: '8 Mio.', text: 'Touristen besuchen das Schloss jedes Jahr' }
        ]},
        { typ: 'zeitleiste', titel: 'Ein Tag im Leben des Königs', anleitung: 'Der Tag des Königs war ein Theater. Der Adel schaute zu – und durfte mitspielen.', ereignisse: [
          { jahr: '8.30 Uhr', titel: 'Le Lever – das Aufstehen', text: 'Hunderte Adlige drängen sich ins Schlafzimmer. Wer dem König das Hemd reichen darf, ist ein gemachter Mann.' },
          { jahr: '10 Uhr', titel: 'Messe in der Kapelle', text: 'Der ganze Hof betet mit dem König. Wer fehlt, fällt auf.' },
          { jahr: '11 Uhr', titel: 'Rat der Minister', text: 'Der König berät sich mit seinen Ministern – entscheiden tut er allein.' },
          { jahr: '13 Uhr', titel: 'Mittagessen', text: 'Der König isst allein an einem Tisch. Höflinge stehen und schauen zu.' },
          { jahr: 'Nachmittag', titel: 'Jagd und Spaziergang', text: 'Jagen durfte nur der Adel. Oder der König spaziert durch die Gärten mit ihren Wasserspielen.' },
          { jahr: 'Abend', titel: 'Bälle, Musik, Theater', text: 'Glanzvolle Feste mit Feuerwerk – teuer bezahlt vom Volk.' },
          { jahr: '23.30 Uhr', titel: 'Le Coucher – das Zubettgehen', text: 'Wieder schaut der Hof zu. Wer den Kerzenleuchter halten darf, ist hoch geehrt.' }
        ]},
        { typ: 'bloecke', titel: 'Die goldene Falle', bloecke: [
          'Der König holte den **Adel** nach Versailles. Für die Adligen war das eine Ehre – aber auch eine Pflicht.',
          { liste: ['Am Hof konnte der König seine möglichen **Gegner beobachten**.', 'Die Adligen gaben ihr Geld für Kleider und Feste aus – statt für eigene Soldaten.', 'In ihren Regionen hatten sie keine Macht mehr: Die Macht war in Versailles **zentralisiert**.'] },
          { merke: 'Wer nah beim König sein durfte, hatte Einfluss. Wer weit weg war, war niemand.' }
        ]}
      ],
      tipp: 'Spiegel waren damals unbezahlbar. Sie kamen aus Venedig – bis Frankreich eigene Spiegelmacher anwarb, die das Geheimnis verrieten.',
      auftraege: [
        { art: 'Virtueller Rundgang', titel: 'Durch das Schloss', text: 'Öffne den Rundgang auf segu (Link unten). Starte im Spiegelsaal und suche das Porträt von Louis XIV. Welche zwei Tiere liegen vor dem Kamin?' },
        { art: 'Mathematik', titel: 'Wie viele Fussballfelder?', text: 'Das Anwesen misst 8 km², ein Fussballfeld 0,00741 km². Wie viele Fussballfelder passen hinein? Schreibe die Rechnung auf.' },
        { art: 'Zeichnen', titel: 'Alles symmetrisch', text: 'Zeichne die Hälfte eines Schlosses auf Häuschenpapier und lass deine Nachbarin die andere Hälfte spiegeln.' }
      ],
      links: [
        { art: 'Rundgang', quelle: 'segu Geschichte', titel: 'Versailles virtuell erkunden', url: 'https://segu-geschichte.de/versailles/' },
        { art: 'Rundgang', quelle: 'Google Arts & Culture', titel: 'Versailles: The Palace is Yours', url: 'https://artsandculture.google.com/project/versailles' },
        { art: '360°', quelle: 'Château de Versailles', titel: '360°-Rundgänge im Schloss', url: 'https://en.chateauversailles.fr/discover/resources/360deg-virtual-tours' }
      ]
    },
    {
      id: 'abs-staende', symbol: 'pyramide', nr: 3, kurz: 'Stände', farbe: '#7a5a9a', pos: [705, 186],
      titel: 'Die Ständegesellschaft',
      untertitel: 'Beten, schützen, arbeiten – und wer bezahlt?',
      intro: 'In Frankreich entschied die **Geburt** über dein ganzes Leben. Oben wenige, die nichts bezahlten. Unten fast alle, die alles bezahlten. Klicken Sie auf die Pyramide.',
      exponate: [
        { typ: 'pyramide', titel: 'Die Ständepyramide', anleitung: 'Klicke auf eine Stufe.', start: 3, stufen: [
          { name: 'König', farbe: '#f2c200', schrift: '#111', wer: 'Der absolute Herrscher an der Spitze.', felder: [['Macht', 'alle Macht im Staat'], ['Steuern', 'bezahlt keine – er bekommt sie']] },
          { name: '1. Stand: Klerus', farbe: '#7a5a9a', wer: 'Geistliche: Priester, Bischöfe, Mönche.', felder: [['Anteil', 'zusammen mit dem Adel nur etwa **2 %** der Bevölkerung'], ['Privilegien', 'keine Steuern, viel Land, Einnahmen aus der Kirchensteuer'], ['Aufgaben', 'Bildung und Erziehung, Taufe, Hochzeit, Beerdigung']] },
          { name: '2. Stand: Adel', farbe: '#d42a1f', wer: 'Adlige Familien mit Titeln wie Graf oder Herzog.', felder: [['Privilegien', 'keine Steuern, viel Land, hohe Ämter in Politik und Militär, Recht auf Jagd und Fischerei'], ['Leben', 'oft am Hof von Versailles']] },
          { name: '3. Stand', farbe: '#3a3a3a', wer: 'Bürger (Kaufleute, Handwerker), Bauern, Arbeiter und Arme.', felder: [['Anteil', 'etwa **98 %** der Bevölkerung'], ['Lasten', 'bezahlten Steuern an den König und Abgaben an Adel und Kirche'], ['Rechte', 'kaum Mitsprache, ein Aufstieg war fast unmöglich']] }
        ]},
        { typ: 'mengenbild', titel: '100 Menschen in Frankreich', anzahl: 100, markiert: 2, figur: 'mensch', legende: ['1. und 2. Stand (privilegiert)', '3. Stand'], text: 'Von 100 Menschen gehörten nur etwa **2** dem Klerus oder dem Adel an. Die anderen **98** trugen die Lasten.' },
        { typ: 'quelle', titel: 'Ein lateinischer Leitspruch', zitat: 'Tu supplex ora, tu protege, tuque labora. – Du bete demütig, du schütze, und du arbeite!', herkunft: 'Alter Spruch zur Ordnung der drei Stände', frage: 'Wer ist mit «du bete», «du schütze» und «du arbeite» gemeint? Ist diese Aufteilung fair?' }
      ],
      tipp: 'Auf einer berühmten Karikatur trägt ein alter Bauer einen Bischof und einen Adligen auf dem Rücken. Mehr muss man nicht sagen.',
      auftraege: [
        { art: 'Rollenspiel', titel: 'Drei Leben', text: 'Bildet Dreiergruppen: Bischof, Gräfin, Bäuerin. Jede Person erzählt eine Minute von ihrem Tag. Was fällt auf?' },
        { art: 'Diskussion', titel: 'Und heute?', text: 'In vielen Ländern besitzt das reichste Prozent einen sehr grossen Teil des Vermögens. Diskutiert zu zweit: Gibt es heute auch «Stände»? Was ist anders?' }
      ],
      links: [
        { art: 'Text', quelle: 'Kinderzeitmaschine', titel: 'Absolutismus und Ständegesellschaft', url: 'https://www.kinderzeitmaschine.de/neuzeit/absolutismus/' },
        { art: 'Text + Video', quelle: 'studyflix', titel: 'Ständegesellschaft einfach erklärt', text: 'Achtung: erklärt vor allem das Mittelalter.', url: 'https://studyflix.de/geschichte/standegesellschaft-3731' }
      ]
    },
    {
      id: 'abs-aufklaerung', symbol: 'licht', nr: 4, kurz: 'Aufklärung', farbe: '#e0a800', pos: [528, 130],
      titel: 'Die Aufklärung',
      untertitel: 'Das Zeitalter der Vernunft',
      intro: 'Gefährliche Gedanken in diesem Saal. Philosophen fragen: Warum soll **einer** über alle bestimmen? Ich würde Ihnen raten, nicht zu laut zu denken.',
      exponate: [
        { typ: 'karten', titel: 'Wer bin ich?', anleitung: 'Lies die Vorderseite, rate – und dreh die Karte um.', karten: [
          { symbol: '⚖', vorne: 'Ich will die Macht auf **drei Gewalten** verteilen.', hinten: '**Montesquieu** (1689–1755), Frankreich. Sein Buch «Vom Geist der Gesetze» (1748) erklärt die Gewaltenteilung.' },
          { symbol: '🗳', vorne: 'Die Macht soll vom **Volk** ausgehen.', hinten: '**Jean-Jacques Rousseau** (1712–1778), geboren in **Genf**. Buch: «Der Gesellschaftsvertrag» (1762).' },
          { symbol: '✒', vorne: 'Ich kämpfe für **Meinungs- und Religionsfreiheit**.', hinten: '**Voltaire** (1694–1778), Frankreich. Er sass für seine Schriften sogar in der Bastille.' },
          { symbol: '💡', vorne: '«Habe Mut, dich deines **eigenen Verstandes** zu bedienen!»', hinten: '**Immanuel Kant** (1724–1804), Deutschland. So erklärte er 1784, was Aufklärung ist.' },
          { symbol: '🛡', vorne: 'Jeder Mensch hat ein Recht auf **Leben, Freiheit und Eigentum**.', hinten: '**John Locke** (1632–1704), England. Seine Ideen prägten später die Amerikaner.' }
        ]},
        { typ: 'gewalten', titel: 'Wer hat die Macht?', anleitung: 'Vergleiche die drei Ansichten.' },
        { typ: 'zeitleiste', titel: 'Wissenschaft erklärt die Welt', ereignisse: [
          { jahr: '1665', titel: 'Das Mikroskop', text: 'Robert Hooke zeichnet, was er unter dem Mikroskop sieht – und entdeckt die **Zelle**.' },
          { jahr: '1671', titel: 'Der König bei den Forschern', text: 'Louis XIV besucht die Akademie der Wissenschaften. Auch der König fördert die Forschung.' },
          { jahr: '1752', titel: 'Der Blitzableiter', text: 'Benjamin Franklin zeigt: Der Blitz ist **Elektrizität** – keine Strafe Gottes.' },
          { jahr: '1769', titel: 'Die Dampfmaschine', text: 'James Watt verbessert die Dampfmaschine. Bald treibt sie Fabriken an.' },
          { jahr: '1783', titel: 'Der Heissluftballon', text: 'Die Brüder Montgolfier lassen in Versailles einen Ballon steigen – mit Schaf, Ente und Hahn an Bord.' }
        ]},
        { typ: 'video', titel: 'Film ab', videotitel: 'Die Aufklärung – Das Zeitalter der Vernunft', kanal: 'musstewissen Geschichte', youtube: 'F3i6D2bON4A' }
      ],
      tipp: 'In den Pariser **Salons** trafen sich Gelehrte, Künstlerinnen und Adlige zum Diskutieren. Oft war die Gastgeberin eine Frau, etwa Madame Geoffrin.',
      auftraege: [
        { art: 'Recherche', titel: 'Drei Menschenrechte', text: 'Suche drei Menschenrechte und erkläre, was sie für dich im Alltag bedeuten.' },
        { art: 'Debatte', titel: 'Demokratie oder Absolutismus?', text: 'Sammelt Argumente für beide Seiten. Welches System ist für die ganze Bevölkerung gerechter?' },
        { art: 'Präsentation', titel: 'Erfindung von heute', text: 'Bring einen Gegenstand mit, der unser Leben verändert hat, und erkläre ihn wie eine Forscherin im Salon.' }
      ],
      links: [
        { art: 'Text', quelle: 'Kinderzeitmaschine', titel: 'Absolutismus und Aufklärung', url: 'https://www.kinderzeitmaschine.de/neuzeit/absolutismus/' }
      ]
    },
    {
      id: 'abs-amerika', symbol: 'flagge', nr: 5, kurz: 'Amerika', farbe: '#8e1b14', pos: [705, 434],
      titel: 'Amerikas Unabhängigkeit',
      untertitel: '13 Kolonien sagen Nein zum König',
      intro: 'Ein Gemälde von jenseits des Ozeans. Dort haben Untertanen ihrem König **die Gefolgschaft gekündigt**. Der König von Frankreich half ihnen sogar – ein teurer Fehler.',
      exponate: [
        { typ: 'zeitleiste', titel: 'Der Weg zur Unabhängigkeit', ereignisse: [
          { jahr: '1492', titel: 'Kolumbus erreicht Amerika', text: 'Danach erobern und besiedeln Europäer den Kontinent. Im Norden leben bald britische und französische Siedler.' },
          { jahr: '1607', titel: 'Die erste britische Kolonie', text: 'Jamestown wird gegründet. Mit der Zeit entstehen **13 Kolonien**. Auf Plantagen müssen versklavte Menschen Baumwolle, Tabak und Reis anbauen.' },
          { jahr: '1765', titel: 'Neue Steuern', text: 'Grossbritannien verlangt immer mehr Steuern. Die Siedler dürfen aber nicht mitbestimmen: «No taxation without representation!»' },
          { jahr: '1773', titel: 'Boston Tea Party', text: 'Als Protest gegen die Teesteuer werfen Siedler im Hafen von Boston 342 Kisten Tee ins Meer.' },
          { jahr: '1774', titel: 'Kontinentalkongress', text: 'Abgeordnete der 13 Kolonien treffen sich, um gemeinsam gegen Grossbritannien zu protestieren.' },
          { jahr: '4. Juli 1776', titel: 'Unabhängigkeitserklärung', text: 'Mitten im Krieg erklären die 13 Kolonien ihre Unabhängigkeit. Der 4. Juli ist heute Nationalfeiertag der USA.' },
          { jahr: '1778', titel: 'Frankreich hilft', text: 'Frankreich schickt Soldaten, Schiffe und Geld. Das kostet viel – bezahlen muss der **3. Stand**.' },
          { jahr: '1783', titel: 'Frieden', text: 'Grossbritannien erkennt die USA an. Der Krieg ist vorbei.' },
          { jahr: '1789', titel: 'Der erste Präsident', text: 'George Washington, der Oberbefehlshaber im Krieg, wird erster Präsident der USA.' }
        ]},
        { typ: 'quelle', titel: 'Die Unabhängigkeitserklärung', zitat: 'Wir halten diese Wahrheiten für selbstverständlich: dass alle Menschen gleich geschaffen sind, dass sie von ihrem Schöpfer mit unveräusserlichen Rechten ausgestattet sind, darunter Leben, Freiheit und das Streben nach Glück.', herkunft: 'Unabhängigkeitserklärung der USA, 4. Juli 1776 (übersetzt)', frage: 'Galt das wirklich für **alle** Menschen in Amerika? Denk an die Plantagen.' },
        { typ: 'karten', titel: 'Warum die Siedler genug hatten', karten: [
          { symbol: '💰', vorne: 'Steuern', hinten: 'Hohe Steuern auf Tee, Papier und andere Waren flossen nach London.' },
          { symbol: '🗣', vorne: 'Keine Mitsprache', hinten: 'Im britischen Parlament sass kein einziger Vertreter der Kolonien.' },
          { symbol: '🧭', vorne: 'Neue Identität', hinten: 'Viele fühlten sich nicht mehr als Briten, sondern als Amerikaner.' },
          { symbol: '📜', vorne: 'Neue Ideen', hinten: 'Die Ideen der Aufklärung (Locke!) sagten: Jeder Mensch hat Rechte.' }
        ]},
        { typ: 'video', titel: 'Film ab', videotitel: 'Ursachen der Amerikanischen Revolution', kanal: 'simpleclub', youtube: 'QKvUPuoCTbg' }
      ],
      tipp: 'Der junge Marquis de La Fayette kämpfte als Freiwilliger für Amerika. Zurück in Frankreich, schrieb er 1789 an der Erklärung der Menschenrechte mit. Ideen reisen schneller als Schiffe.',
      auftraege: [
        { art: 'Video', titel: 'Boston Tea Party', text: 'Schau das Video zur Boston Tea Party (Link unten). Erzähle die Geschichte in fünf Sätzen aus der Sicht eines Hafenarbeiters.' },
        { art: 'Flaggen-Geschichte', titel: 'Sterne und Streifen', text: 'Warum hat die US-Flagge 13 Streifen und 50 Sterne? Recherchiere und vergleiche mit der ersten Flagge.' }
      ],
      links: [
        { art: 'Video', quelle: 'YouTube · dokumentARfilm', titel: 'Boston Tea Party und Kontinentalkongress', url: 'https://www.youtube.com/watch?v=JE4fQcdXBIU' }
      ]
    },
    {
      id: 'abs-revolution', symbol: 'kokarde', nr: 6, kurz: 'Revolution', farbe: '#d42a1f', pos: [885, 196],
      titel: 'Die Französische Revolution',
      untertitel: '1789: Das Volk stürzt den König',
      intro: 'Dieses Bild hänge ich nicht gern auf. 1789 stand das Volk **vor diesem Tor**. Der König war pleite, das Brot teuer, der 3. Stand wütend. Den Rest kennen Sie.',
      exponate: [
        { typ: 'zeitleiste', titel: 'Zehn Jahre Umsturz', ereignisse: [
          { jahr: '5. Mai 1789', titel: 'Die Generalstände', text: 'Die Staatskasse ist leer. Louis XVI ruft Vertreter aller drei Stände nach Versailles.' },
          { jahr: '20. Juni 1789', titel: 'Der Ballhausschwur', text: 'Die Abgeordneten des 3. Standes nennen sich **Nationalversammlung** und schwören in einer Sporthalle: Wir gehen erst, wenn Frankreich eine Verfassung hat.' },
          { jahr: '14. Juli 1789', titel: 'Sturm auf die Bastille', text: 'Pariser Bürger stürmen das Gefängnis, in dem Waffen lagern. Heute ist der 14. Juli Frankreichs **Nationalfeiertag**.' },
          { jahr: '26. Aug. 1789', titel: 'Die Menschenrechte', text: 'Die Nationalversammlung verkündet die **Erklärung der Menschen- und Bürgerrechte**.' },
          { jahr: 'Okt. 1789', titel: 'Marsch nach Versailles', text: 'Tausende Pariserinnen marschieren nach Versailles und holen die Königsfamilie nach Paris.' },
          { jahr: '1791', titel: 'Die erste Verfassung', text: 'Der König darf bleiben, muss sich aber an die Verfassung halten.' },
          { jahr: '1792', titel: 'Republik', text: 'Der König wird abgesetzt. Frankreich wird eine **Republik**.' },
          { jahr: '1793', titel: 'Hinrichtung und Terror', text: 'Louis XVI wird im Januar 1793 mit der Guillotine hingerichtet. Unter Robespierre herrscht die **Schreckensherrschaft** – Tausende sterben.' },
          { jahr: '1799', titel: 'Napoleon übernimmt', text: 'General Napoleon Bonaparte ergreift mit einem Staatsstreich die Macht. Die Revolution ist zu Ende.' }
        ]},
        { typ: 'generalstaende', titel: 'Der Abstimmungs-Trick', anleitung: 'Im Mai 1789 gab es etwa 300 Vertreter des Klerus, 300 des Adels und 600 des 3. Standes. Aber wie wird gezählt?' },
        { typ: 'quelle', titel: 'Artikel 1', zitat: 'Die Menschen werden frei und gleich an Rechten geboren und bleiben es.', herkunft: 'Erklärung der Menschen- und Bürgerrechte, 26. August 1789', frage: 'Welche Ordnung aus dem Gemälde «Ständegesellschaft» wird mit diesem Satz abgeschafft?' },
        { typ: 'video', titel: 'Film ab', videotitel: 'Französische Revolution – Beginn', kanal: 'musstewissen Geschichte', youtube: 'WCiYpgmSwLw' }
      ],
      tipp: 'Der Wahlspruch der Revolution steht bis heute an vielen Rathäusern und Schulen in Frankreich: **Liberté, Égalité, Fraternité** – Freiheit, Gleichheit, Brüderlichkeit.',
      auftraege: [
        { art: 'Video', titel: 'Frankreich wird Republik', text: 'Schau das zweite Video (Link unten) und erkläre einer Kollegin in drei Sätzen, warum der König hingerichtet wurde.' },
        { art: 'Revolution heute', titel: 'Der Arabische Frühling', text: 'Recherchiere: Was geschah 2011 in Tunesien und Ägypten? Was ist ähnlich wie 1789, was anders?' },
        { art: 'Spiel', titel: 'Revolutions-Memory', text: 'Gestaltet 10 Kartenpaare: Datum und Ereignis. Spielt danach in der Gruppe.' }
      ],
      links: [
        { art: 'Video', quelle: 'YouTube · musstewissen Geschichte', titel: 'Frankreich wird zur Republik', url: 'https://www.youtube.com/watch?v=YMcYJ7QFSbU' }
      ]
    },
    {
      id: 'abs-napoleon', symbol: 'zweispitz', nr: 7, kurz: 'Napoleon', farbe: '#1a1a1a', pos: [528, 490],
      titel: 'Napoleon Bonaparte',
      untertitel: 'Vom General zum Kaiser – und ins Exil',
      intro: 'Ein kleiner Korse, der sich **selbst die Krone aufsetzte**. Er beendete die Revolution und eroberte Europa – auch die Schweiz. Bis der russische Winter kam.',
      exponate: [
        { typ: 'zeitleiste', titel: 'Aufstieg und Fall', ereignisse: [
          { jahr: '1769', titel: 'Geburt auf Korsika', text: 'Napoleon Bonaparte kommt am 15. August in Ajaccio zur Welt.' },
          { jahr: '1796', titel: 'Siege in Italien', text: 'Als junger General gewinnt er Schlacht um Schlacht. Danach folgt ein Feldzug nach Ägypten.' },
          { jahr: '1798', titel: 'Frankreich in der Schweiz', text: 'Französische Truppen besetzen die Schweiz. Die **Helvetische Republik** entsteht, Hauptstadt wird kurz Aarau.' },
          { jahr: '1799', titel: 'Staatsstreich', text: 'Napoleon stürzt die Regierung und wird **Erster Konsul**. Die Revolution ist vorbei.' },
          { jahr: '1803', titel: 'Mediationsakte', text: 'Napoleon gibt der Schweiz eine neue Ordnung. Sie stellt die alten Kantone wieder her.' },
          { jahr: '1804', titel: 'Kaiser der Franzosen', text: 'In Notre-Dame setzt er sich **selbst** die Krone auf. Im gleichen Jahr erscheint sein Gesetzbuch, der **Code civil**.' },
          { jahr: '1812', titel: 'Russlandfeldzug', text: 'Mit rund 600 000 Soldaten zieht er nach Russland. Nur etwa 20 000 kommen zurück.' },
          { jahr: '1814', titel: 'Verbannung nach Elba', text: 'Napoleon muss abdanken und wird auf die Mittelmeerinsel Elba verbannt.' },
          { jahr: '1815', titel: 'Waterloo', text: 'Er kehrt zurück, verliert aber die Schlacht bei Waterloo und wird nach St. Helena im Atlantik verbannt. Dort stirbt er 1821.' }
        ]},
        { typ: 'mengenbild', titel: 'Der Russlandfeldzug 1812', anzahl: 30, markiert: 1, figur: 'soldat', knopf: 'Feldzug starten', legende: ['kam zurück', 'erfroren, verhungert, gefallen oder gefangen'], text: 'Jede Figur steht für **20 000 Soldaten**. Die Russen zogen sich zurück und brannten Dörfer und Städte nieder (**Taktik der verbrannten Erde**). Die Grande Armée fand weder Essen noch Schutz vor der Kälte.' },
        { typ: 'bloecke', titel: 'Was Napoleon der Schweiz hinterliess', bloecke: [
          { liste: ['den **Franken** als gemeinsame Währung (eingeführt in der Helvetik)', 'Ideen der Revolution: gleiche Rechte, keine Untertanengebiete mehr', '**Hausnummern** und das metrische System (Meter, Kilogramm)', 'die **Mediationsakte** (1803), Grundlage für spätere Verfassungen'] },
          'Aber auch: Die Schweiz musste Napoleon **Söldner** stellen. Tausende Schweizer zogen 1812 mit nach Russland, nur wenige kehrten heim.'
        ]}
      ],
      tipp: 'Das berühmte Bild von Napoleon auf dem sich aufbäumenden Pferd am **Grossen St. Bernhard** ist geschönt. In Wahrheit überquerte er den Pass auf einem Maultier.',
      auftraege: [
        { art: 'Steckbrief', titel: 'Napoleon auf einer Seite', text: 'Gestalte einen Steckbrief: Geburt, Herkunft, grösster Erfolg, grösste Niederlage, Spuren bis heute.' },
        { art: 'Film', titel: 'Napoleon im Kino', text: 'Schau den Trailer zum Film «Napoleon» (2023). Welche Fakten, Gegenstände und Bilder erkennst du aus diesem Museum wieder?' },
        { art: 'Paris', titel: 'Bauwerke Napoleons', text: 'Recherchiere den Arc de Triomphe. Wer liess ihn bauen, und warum?' }
      ],
      links: [
        { art: 'Video', quelle: 'ZDF · musstewissen Geschichte', titel: 'Napoleon Bonaparte – Der Aufstieg', url: 'https://www.zdf.de/video/explainer/funk-collection-funk-1066-590/funk-napoleon-bonaparte-i-der-aufstieg-i-musstewissen-geschichte-100' },
        { art: 'Text + Video', quelle: 'studyflix', titel: 'Napoleon Bonaparte', url: 'https://studyflix.de/geschichte/napoleon-bonaparte-5053' }
      ]
    }
  ]
};

/* ---------- Übungen ---------- */
const U = (raum, niveau, titel, kurz, fragen) => window.ZOPAMP_AUFGABE({
  id: `ges-museum-${raum.replace('abs-', '')}-${niveau}`, fach: 'geschichte', kapitel: 'absolutismus', raum,
  thema: kap.ausstellung.raeume.find(r => r.id === raum).titel, niveau, titel, kurz, art: 'Museumsübung', fragen
});
const STAND = ['Klerus', 'Adel', '3. Stand'];

/* Gemälde 1: Louis XIV */
U('abs-louis', 1, 'Audienz beim Sonnenkönig', 'Richtig/Falsch, Zahlen, Symbole', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Louis XIV regierte 72 Jahre lang.', true],
    ['Louis XIV liess den mächtigen Adel nach Versailles kommen.', true],
    ['Der König ging sehr sparsam mit Geld um.', false, 'Er lebte verschwenderisch; das Volk bezahlte.'],
    ['Nach seinem Tod folgte sein Urenkel Louis XV.', true],
    ['Der Bevölkerung ging es gut, sie konnte sich alles leisten.', false, 'Viele Menschen hungerten.']
  ]},
  { typ: 'zahl', frage: 'Wie alt war Louis, als er König wurde?', antwort: 4, einheit: 'Jahre' },
  { typ: 'single', frage: 'Das Wort «Absolutismus» kommt vom lateinischen «absolutus». Was heisst das?', optionen: ['*uneingeschränkt, losgelöst', 'gerecht, ehrlich', 'gewählt, bestimmt', 'reich, prächtig'] },
  { typ: 'single', frage: 'Warum wählte Louis XIV die Sonne als Symbol?', optionen: ['*Wie sich alles um die Sonne dreht, sollte sich alles um ihn drehen.', 'Weil er nur bei Sonnenschein regierte.', 'Weil Versailles im Süden liegt.', 'Weil sein Vater «Mondkönig» hiess.'] }
]);
U('abs-louis', 2, 'Das Staatsporträt entschlüsseln', 'Bildanalyse und Machtbereiche', [
  { typ: 'zuordnen', frage: 'Welcher Gegenstand ist mit welcher Nummer markiert?', svg: portraet(true), paare: [['Nummer 2', 'Krone'], ['Nummer 3', 'Zepter'], ['Nummer 4', 'Schwert'], ['Nummer 5', 'Rote Absätze'], ['Nummer 6', 'Main de Justice'], ['Nummer 9', 'Säule']] },
  { typ: 'zuordnen', frage: 'Was soll der Gegenstand über den König aussagen?', paare: [['Schwert', 'Er ist oberster Heerführer.'], ['Main de Justice', 'Er ist oberster Richter.'], ['Krone', 'Er ist von Gott eingesetzt.'], ['Säule', 'Seine Herrschaft ist stabil.'], ['Goldene Lilie', 'Er gehört zum Haus Bourbon.']] },
  { typ: 'kategorie', frage: 'Louis XIV hatte die Macht über alle Bereiche. Ordne zu.', kategorien: ['Verwaltung', 'Heer', 'Justiz', 'Kirche'], items: [
    ['Er ernennt die Beamten, die Steuern eintreiben.', 'Verwaltung'], ['Er befiehlt die Armee und führt Kriege.', 'Heer'], ['Er allein erlässt Gesetze und entscheidet über Urteile.', 'Justiz'], ['Er sieht sich als König von Gottes Gnaden.', 'Kirche'], ['Er erobert Gebiete im Osten Frankreichs.', 'Heer'], ['Er bestimmt, was Beamte in den Regionen tun.', 'Verwaltung']
  ]}
]);
U('abs-louis', 3, 'König gegen Präsident', 'Vergleichen und beurteilen', [
  { typ: 'kategorie', frage: 'Gilt das für Louis XIV, für den heutigen US-Präsidenten oder für beide?', kategorien: ['Louis XIV', 'US-Präsident', 'beide'], items: [
    ['Wird vom Volk gewählt.', 'US-Präsident'], ['Bekommt die Macht durch Geburt.', 'Louis XIV'], ['Ist Oberbefehlshaber der Armee.', 'beide'], ['Darf höchstens acht Jahre regieren.', 'US-Präsident'], ['Ein Parlament und Gerichte können ihn stoppen.', 'US-Präsident'], ['Regiert bis zum Tod.', 'Louis XIV']
  ]},
  { typ: 'offen', frage: 'Wie gelang es Louis XIV, seine Macht zu sichern? Nenne mindestens drei Mittel.', muster: 'Er holte den Adel nach Versailles und hatte ihn so unter Kontrolle. Die Macht wurde in Versailles zentralisiert, regionale Herrscher verloren ihre Macht. Er hatte ein grosses Heer und führte Kriege. Mit Prunk, Festen und Kunst zeigte er seine Grösse.', stichworte: [['adel', 'adlige'], ['versailles', 'hof'], ['kontroll', 'beobacht', 'im blick', 'zentral'], ['heer', 'armee', 'krieg', 'soldat'], ['prunk', 'fest', 'gold', 'kunst', 'pracht', 'reich']] },
  { typ: 'single', frage: 'In welchem dieser Länder regiert heute noch ein König mit fast absoluter Macht?', optionen: ['*Saudi-Arabien', 'Schweden', 'Spanien', 'Grossbritannien'] },
  { typ: 'offen', frage: '«Der Staat bin ich.» Beurteile: Wäre ein solcher Herrscher heute in der Schweiz möglich? Begründe mit zwei Argumenten.', muster: 'Nein. In der Schweiz ist die Macht auf Parlament, Bundesrat und Gerichte verteilt. Das Volk wählt und kann mit Initiativen und Referenden mitbestimmen. Eine einzelne Person kann nicht allein entscheiden.', stichworte: [['nein', 'nicht möglich', 'unmöglich', 'kaum'], ['gewalt', 'parlament', 'bundesrat', 'gericht', 'verteilt'], ['volk', 'wahl', 'wähl', 'abstimm', 'initiative', 'referend', 'demokratie']] }
]);

/* Gemälde 2: Versailles */
U('abs-versailles', 1, 'Rundgang für Pagen', 'Zahlen und Tagesablauf', [
  { typ: 'zahl', frage: 'Wie viele Spiegel schmücken den Spiegelsaal?', antwort: 357, einheit: 'Spiegel' },
  { typ: 'multi', frage: 'Was gab es in Versailles? Wähle alle richtigen.', optionen: ['*über 2 300 Räume', '*etwa 50 grosse Brunnen', '*kilometerlange Wasserkanäle', '*eine Kapelle', 'einen Bahnhof', 'ein Fussballstadion'] },
  { typ: 'reihenfolge', frage: 'Bring den Tag des Königs in die richtige Reihenfolge.', items: ['Le Lever – das öffentliche Aufstehen', 'Messe in der Kapelle', 'Rat der Minister', 'Mittagessen vor Zuschauern', 'Jagd oder Spaziergang', 'Ball, Musik oder Theater', 'Le Coucher – das Zubettgehen'] },
  { typ: 'single', frage: 'Wo wohnten die vielen Tausend Diener des Königs?', optionen: ['*In einer Kaserne in der Nähe', 'Im Spiegelsaal', 'In Paris', 'Im Grand Canal'] }
]);
U('abs-versailles', 2, 'Höfling mit Taschenrechner', 'Rechnen, Lücken, Richtig/Falsch', [
  { typ: 'zahl', frage: 'Das Anwesen misst 8 km², ein Fussballfeld 0,00741 km². Wie viele Fussballfelder passen ungefähr hinein? (gerundet)', antwort: 1080, toleranz: 5, einheit: 'Fussballfelder' },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Der König holte den {{*Adel|Klerus|3. Stand}} nach Versailles. So konnte er mögliche {{*Gegner|Freunde|Bauern}} beobachten. Die Macht lag nicht mehr in den Regionen, sondern in Versailles – sie war {{*zentralisiert|verteilt|gewählt}}. Für die Adligen war die Einladung eine Ehre, aber auch eine {{*Pflicht|Wahl|Strafe}}.' },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Die Gäste konnten die Einladung des Königs ignorieren.', false, 'Die Einladung war Pflicht und mit Erwartungen verbunden.'],
    ['Schon das Aufstehen des Königs war eine öffentliche Zeremonie.', true],
    ['Der König lebte sehr zurückgezogen.', false, 'Sein ganzer Tag war öffentlich, der Hof schaute zu.'],
    ['Das Leben am Hof war extrem teuer.', true]
  ]}
]);
U('abs-versailles', 3, 'Die goldene Falle', 'Erklären und Perspektive wechseln', [
  { typ: 'offen', frage: 'Erkläre, warum man Versailles eine «goldene Falle» für den Adel nennen kann.', muster: 'Für den Adel war das Leben am Hof prächtig und eine Ehre (golden). Gleichzeitig war es eine Falle: Die Adligen mussten am Hof bleiben, gaben ihr Geld für Kleider und Feste aus, standen unter der Beobachtung des Königs und verloren in ihren Regionen die Macht.', stichworte: [['ehre', 'prächtig', 'pracht', 'luxus', 'fest', 'gold'], ['beobacht', 'kontroll', 'im blick', 'überwach'], ['geld', 'teuer', 'kosten', 'ausgaben'], ['macht', 'region', 'einfluss']] },
  { typ: 'offen', frage: 'Du bist eine junge Adlige und lebst seit einem Monat in Versailles. Schreibe einen kurzen Tagebucheintrag (4–6 Sätze): Was gefällt dir, was stört dich?', zeilen: 6, muster: 'Liebes Tagebuch, heute durfte ich beim Lever des Königs dabei sein – welche Ehre! Die Bälle und das Feuerwerk sind wunderschön. Aber alles ist so teuer, ich brauche ständig neue Kleider. Ich vermisse unser Schloss auf dem Land. Und immer schaut jemand zu, was ich tue.', stichworte: [['könig', 'majestät', 'louis'], ['ball', 'fest', 'feuerwerk', 'theater', 'musik', 'spiegel', 'garten'], ['teuer', 'geld', 'kleid', 'schulden'], ['beobacht', 'vermiss', 'langweil', 'stört', 'leider', 'aber', 'eng', 'heimweh']] },
  { typ: 'single', frage: 'Schloss und Gärten sind streng symmetrisch. Was wollte der König damit zeigen?', optionen: ['*Er bringt Ordnung in alles – sogar in die Natur.', 'Er wollte Baumaterial sparen.', 'Symmetrie war damals gesetzlich vorgeschrieben.', 'So verirrten sich die Gäste nicht.'] }
]);

/* Gemälde 3: Ständegesellschaft */
U('abs-staende', 1, 'Oben und unten', 'Pyramide und Stände', [
  { typ: 'zuordnen', frage: 'Welcher Buchstabe gehört zu welcher Stufe?', svg: PYRAMIDE_NR, paare: [['A', 'König'], ['B', 'Klerus (1. Stand)'], ['C', 'Adel (2. Stand)'], ['D', 'Bürger, Bauern, Arbeiter (3. Stand)']] },
  { typ: 'zahl', frage: 'Wie viel Prozent der Bevölkerung gehörten zum 3. Stand?', antwort: 98, toleranz: 1, einheit: '%' },
  { typ: 'kategorie', frage: 'Welcher Stand?', kategorien: STAND, items: [
    ['Priester, Bischöfe und Mönche', 'Klerus'], ['Hatte das Recht auf Jagd und Fischerei', 'Adel'], ['Musste oft Hunger leiden', '3. Stand'], ['Taufte, traute und beerdigte die Menschen', 'Klerus'], ['Besetzte hohe Ämter im Militär', 'Adel'], ['Bezahlte Steuern und Abgaben', '3. Stand']
  ]}
]);
U('abs-staende', 2, 'Privilegien aufdecken', 'Markieren und Zuordnen', [
  { typ: 'markieren', frage: 'Klicke alle Privilegien (Vorrechte) an, die der Adel hatte.', hinweis: 'Es sind 5 Privilegien.', text: 'Der Graf von Sombreval besitzt [[viel Land]]. Er zahlt [[keine Steuern]] und hat das [[Recht auf die Jagd]]. Er arbeitet nicht auf dem Feld. Als Offizier hat er ein [[hohes Amt im Militär]]. Am Hof darf er [[rote Absätze]] tragen. Er wohnt oft in Versailles.' },
  { typ: 'zuordnen', frage: 'Der lateinische Spruch «Du bete, du schütze, du arbeite» – wer ist gemeint?', paare: [['Du bete demütig!', 'Klerus'], ['Du schütze!', 'Adel'], ['Du arbeite!', '3. Stand']] },
  { typ: 'kategorie', frage: 'In welchem Stand wären diese heutigen Berufe damals gewesen?', kategorien: STAND, items: [
    ['Pfarrerin', 'Klerus'], ['General', 'Adel'], ['Bäcker', '3. Stand'], ['Bischof', 'Klerus'], ['Kaufmann', '3. Stand'], ['Bäuerin', '3. Stand']
  ]},
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wer tüchtig war, konnte leicht vom 3. Stand in den Adel aufsteigen.', false, 'Man wurde in seinen Stand hineingeboren; ein Aufstieg war fast unmöglich.'], ['Auch reiche Bürger gehörten zum 3. Stand.', true]] }
]);
U('abs-staende', 3, 'Wer trägt die Last?', 'Beurteilen und vergleichen', [
  { typ: 'offen', frage: 'Wie waren Macht und Geld in Frankreich verteilt? War das gerecht? Begründe.', muster: 'Klerus und Adel waren nur etwa 2 % der Bevölkerung, besassen aber viel Land, zahlten keine Steuern und hatten die Macht. Der 3. Stand (98 %) musste alles bezahlen und durfte kaum mitbestimmen. Das war ungerecht, weil die Geburt entschied und nicht die Leistung.', stichworte: [['2 %', 'zwei prozent', 'wenige', 'kleine'], ['98', 'mehrheit', 'fast alle', 'grösste'], ['steuer', 'bezahl', 'abgabe'], ['ungerecht', 'nicht gerecht', 'unfair', 'nicht fair'], ['geburt', 'geboren', 'hineingeboren']] },
  { typ: 'offen', frage: 'Gibt es heute in der Schweiz auch so etwas wie «Stände»? Nenne eine Gemeinsamkeit und einen wichtigen Unterschied zur Zeit von Louis XIV.', muster: 'Gemeinsamkeit: Auch heute sind Geld und Vermögen ungleich verteilt, einige wenige besitzen sehr viel. Unterschied: Heute haben alle die gleichen Rechte vor dem Gesetz, alle zahlen Steuern, und man kann durch Bildung und Arbeit aufsteigen. Niemand ist wegen seiner Geburt privilegiert.', stichworte: [['ungleich', 'reich', 'vermögen', 'geld', 'wenige'], ['gleiche rechte', 'gesetz', 'gleich', 'menschenrecht'], ['steuer', 'aufsteig', 'bildung', 'beruf', 'wählen', 'demokratie', 'geburt']] },
  { typ: 'fehlersuche', frage: 'Ein Höfling hat die Ständegesellschaft beschrieben – mit vier Fehlern.', text: 'Der erste Stand war der [[Adel>Klerus]]. Klerus und Adel zahlten [[hohe>keine]] Steuern. Der dritte Stand machte etwa [[50>98]] Prozent der Bevölkerung aus. Die Bauern zahlten Abgaben an Adel und Kirche. Ein Aufstieg in einen höheren Stand war [[einfach>unmöglich]].' }
]);

/* Gemälde 4: Aufklärung */
U('abs-aufklaerung', 1, 'Licht an!', 'Ideen und Gewalten', [
  { typ: 'multi', frage: 'Was forderten die Aufklärer? Wähle alle richtigen.', optionen: ['*gleiche Rechte für alle Menschen', '*Religionsfreiheit', '*geteilte Gewalten', 'mehr Macht für den König', 'Steuerfreiheit für den Adel'] },
  { typ: 'zuordnen', frage: 'Welche Gewalt tut was?', paare: [['Legislative (Parlament)', 'macht die Gesetze'], ['Exekutive (Regierung)', 'führt die Gesetze aus'], ['Judikative (Gericht)', 'spricht Recht']] },
  { typ: 'single', frage: 'Was stand bei der Aufklärung im Mittelpunkt?', optionen: ['*Das eigene Denken und die Vernunft', 'Der Gehorsam gegenüber dem König', 'Die Jagd und das Fischen', 'Die Eroberung neuer Länder'] },
  { typ: 'single', frage: 'Wer war im Absolutismus Legislative, Exekutive und Judikative zugleich?', optionen: ['*Der König', 'Das Parlament', 'Der Papst', 'Das Volk'] }
]);
U('abs-aufklaerung', 2, 'Im Salon der Denker', 'Aufklärer und Lückentext', [
  { typ: 'zuordnen', frage: 'Welche Idee gehört zu wem?', paare: [['Montesquieu', 'Gewaltenteilung'], ['Rousseau', 'Die Macht geht vom Volk aus.'], ['Voltaire', 'Meinungs- und Religionsfreiheit'], ['Kant', 'Habe Mut, selbst zu denken!'], ['Locke', 'Recht auf Leben, Freiheit und Eigentum']] },
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Die {{*Vernunft|Religion|Jagd}} war die treibende Kraft der Aufklärung. Jeder Mensch galt als {{*gleichwertig|untertan|adlig}}. Statt dass der {{*König|Bauer|Pfarrer}} die ganze Macht hat, sollte ein unabhängiges Parlament die Gesetze machen. Bei Streit sollte ein unabhängiges {{*Gericht|Heer|Kloster}} entscheiden. Dieses Prinzip heisst [[Gewaltenteilung]].' },
  { typ: 'zuordnen', frage: 'So ist die Gewaltenteilung in der Schweiz umgesetzt. Ordne zu.', paare: [['Legislative', 'Bundesversammlung'], ['Exekutive', 'Bundesrat'], ['Judikative', 'Bundesgericht']] },
  { typ: 'kategorie', frage: 'Absolutismus oder Aufklärung?', kategorien: ['Absolutismus', 'Aufklärung'], items: [['Der König ist von Gott eingesetzt.', 'Absolutismus'], ['Alle Menschen sind gleichwertig.', 'Aufklärung'], ['Jeder darf glauben, was er will.', 'Aufklärung'], ['Die Geburt entscheidet über dein Leben.', 'Absolutismus'], ['Blitze erklärt man mit Elektrizität.', 'Aufklärung'], ['Einer allein macht die Gesetze.', 'Absolutismus']] }
]);
U('abs-aufklaerung', 3, 'Habe Mut!', 'Zitate deuten, Stellung nehmen', [
  { typ: 'offen', frage: 'Kant schrieb 1784: «Habe Mut, dich deines eigenen Verstandes zu bedienen!» Erkläre den Satz in eigenen Worten und nenne ein Beispiel aus deinem Alltag.', muster: 'Man soll selbst nachdenken und nicht einfach glauben, was andere (König, Kirche, Werbung, Social Media) sagen. Das braucht Mut, weil man vielleicht anderer Meinung ist. Beispiel: Ich prüfe eine Nachricht im Internet, bevor ich sie weiterschicke.', stichworte: [['selbst', 'eigen', 'selber'], ['denk', 'nachdenk', 'überleg', 'verstand'], ['mut', 'trau'], ['beispiel', 'zum beispiel', 'z. b', 'z.b', 'internet', 'social', 'schule', 'werbung', 'freund']] },
  { typ: 'zuordnen', frage: 'Erfindungen der Aufklärung: Wer erfand oder entdeckte was?', paare: [['Robert Hooke', 'Zellen unter dem Mikroskop'], ['Benjamin Franklin', 'Blitzableiter'], ['James Watt', 'verbesserte Dampfmaschine'], ['Brüder Montgolfier', 'Heissluftballon']] },
  { typ: 'offen', frage: 'Die Aufklärer sagten, die Vernunft sei wichtiger als die Religion. Nimm Stellung: Wie siehst du das? Begründe deine Meinung in 3–4 Sätzen.', zeilen: 5, muster: 'Ich finde, beides kann wichtig sein. Die Vernunft hilft, die Welt zu erklären, zum Beispiel mit Wissenschaft. Die Religion kann Menschen Halt geben. Wichtig ist, dass jeder glauben darf, was er will, und niemand gezwungen wird.', stichworte: [['ich finde', 'meiner meinung', 'ich denke', 'ich glaube', 'für mich', 'ich bin'], ['weil', 'denn', 'deshalb', 'darum', 'da '], ['vernunft', 'wissenschaft', 'denken', 'verstand'], ['religion', 'glaube', 'gott', 'kirche']] }
]);

/* Gemälde 5: Amerika */
U('abs-amerika', 1, 'Brief aus Boston', 'Grundwissen Unabhängigkeit', [
  { typ: 'zahl', frage: 'Wie viele britische Kolonien gründeten die USA?', antwort: 13, einheit: 'Kolonien' },
  { typ: 'single', frage: 'Wann erklärten die Kolonien ihre Unabhängigkeit?', optionen: ['*am 4. Juli 1776', 'am 14. Juli 1789', 'am 1. August 1291', 'am 4. Juli 1492'] },
  { typ: 'single', frage: 'Wer wurde erster Präsident der USA?', optionen: ['*George Washington', 'Abraham Lincoln', 'Louis XVI', 'Benjamin Franklin'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Auf den Plantagen mussten versklavte Menschen arbeiten.', true],
    ['Die Siedler durften im britischen Parlament mitbestimmen.', false, 'Sie hatten kein Mitspracherecht.'],
    ['Wegen hoher Steuern wurden die Siedler immer unzufriedener.', true],
    ['Die Siedler verloren den Unabhängigkeitskrieg.', false, 'Sie gewannen; 1783 wurden die USA anerkannt.']
  ]}
]);
U('abs-amerika', 2, 'Der Weg zur Freiheit', 'Reihenfolge und Ursachen', [
  { typ: 'reihenfolge', frage: 'Bring die Ereignisse in die richtige Reihenfolge.', items: ['Kolumbus erreicht Amerika.', 'Britische Siedler gründen Kolonien.', 'Grossbritannien erhöht die Steuern.', 'Boston Tea Party', 'Unabhängigkeitserklärung', 'Frieden und Anerkennung der USA'] },
  { typ: 'zuordnen', frage: 'Verbinde die Satzteile.', paare: [['Der Kontinent wurde lange …', '… von Briten und Franzosen dominiert.'], ['Die Steuern waren für die Siedler …', '… deutlich zu hoch.'], ['Frankreich unterstützte die Unabhängigkeit …', '… mit Soldaten, Schiffen und Geld.'], ['Der Krieg dauerte …', '… bis ins Jahr 1783.'], ['Die Unabhängigkeit wurde …', '… mitten im Krieg erklärt.']] },
  { typ: 'multi', frage: 'Welche waren Ursachen der Amerikanischen Revolution?', optionen: ['*hohe Steuern', '*kein Mitspracherecht im Parlament', '*neue Ideen der Aufklärung', '*ein eigenes amerikanisches Gefühl', 'der Sturm auf die Bastille', 'die Krönung Napoleons'] }
]);
U('abs-amerika', 3, 'Alle Menschen gleich?', 'Quelle kritisch prüfen', [
  { typ: 'offen', frage: 'Erkläre die Forderung «No taxation without representation» (Keine Steuern ohne Vertretung).', muster: 'Die Siedler mussten Steuern an Grossbritannien bezahlen, durften aber im britischen Parlament nicht mitbestimmen, weil sie dort keine Vertreter hatten. Sie fanden: Wer Steuern zahlt, muss auch mitreden dürfen.', stichworte: [['steuer'], ['parlament', 'vertret', 'abgeordn'], ['mitbestimm', 'mitred', 'mitsprache', 'mitentscheid', 'stimme']] },
  { typ: 'rf', frage: 'Prüfe die Unabhängigkeitserklärung kritisch. Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Die Erklärung sagt, dass alle Menschen gleich geschaffen sind.', true],
    ['Nach 1776 waren in den USA alle Menschen frei.', false, 'Die Sklaverei blieb bestehen; sie wurde erst 1865 abgeschafft.'],
    ['Frauen durften in den USA sofort wählen.', false, 'Frauen bekamen das Wahlrecht erst viel später (1920).'],
    ['Die Ideen der Erklärung beeinflussten später die Französische Revolution.', true]
  ]},
  { typ: 'offen', frage: 'Frankreich half den Amerikanern – und schadete damit sich selbst. Erkläre zwei Gründe.', muster: 'Der Krieg kostete Frankreich sehr viel Geld; die Staatskasse war leer und der 3. Stand musste noch mehr Steuern zahlen. Ausserdem brachten französische Soldaten die Ideen von Freiheit und Gleichheit nach Hause. Beides führte 1789 zur Revolution.', stichworte: [['geld', 'teuer', 'schulden', 'kosten', 'pleite', 'staatskasse'], ['steuer', '3. stand', 'dritte stand', 'volk'], ['idee', 'freiheit', 'gleichheit', 'soldat', 'vorbild'], ['revolution', '1789']] }
]);

/* Gemälde 6: Revolution */
U('abs-revolution', 1, 'Bürger, zu den Waffen!', 'Daten und Ereignisse', [
  { typ: 'zuordnen', frage: 'Was geschah wann?', paare: [['5. Mai 1789', 'Die Generalstände treffen sich.'], ['20. Juni 1789', 'Ballhausschwur'], ['14. Juli 1789', 'Sturm auf die Bastille'], ['1793', 'Hinrichtung von Louis XVI'], ['1799', 'Staatsstreich Napoleons']] },
  { typ: 'single', frage: 'Was war die Bastille?', optionen: ['*Ein Gefängnis in Paris, in dem Waffen lagerten', 'Das Schlafzimmer des Königs', 'Eine Kirche in Versailles', 'Ein Hafen in Boston'] },
  { typ: 'single', frage: 'Was ist eine Revolution?', optionen: ['*Ein oft gewaltsamer Umsturz der Regierung', 'Eine Wahl alle vier Jahre', 'Ein Fest des Königs', 'Ein Vertrag zwischen zwei Ländern'] },
  { typ: 'luecke', frage: 'Der Wahlspruch der Revolution: Ergänze.', text: 'Liberté, Égalité, Fraternité – [[Freiheit]], [[Gleichheit]], Brüderlichkeit.' }
]);
U('abs-revolution', 2, 'Der Abstimmungs-Trick', 'Generalstände und Ursachen', [
  { typ: 'luecke', frage: 'Ergänze. Das Ausstellungsstück «Der Abstimmungs-Trick» hilft dir.', text: 'Bei den Generalständen 1789 hatte der 3. Stand etwa [[600]] Vertreter, Klerus und Adel je etwa 300. Gezählt wurde aber nur eine Stimme pro {{*Stand|Person|Stadt}}. So stand es immer {{*2 : 1|1 : 2|600 : 600}} gegen den 3. Stand. Der 3. Stand forderte deshalb die Abstimmung nach {{*Köpfen|Ständen|Städten}}.' },
  { typ: 'kategorie', frage: 'Ursache oder Folge der Revolution?', kategorien: ['Ursache', 'Folge'], items: [['Die Staatskasse war leer.', 'Ursache'], ['Brot war sehr teuer, viele hungerten.', 'Ursache'], ['Frankreich wurde eine Republik.', 'Folge'], ['Der 3. Stand zahlte alle Steuern.', 'Ursache'], ['Die Menschenrechte wurden verkündet.', 'Folge'], ['Die Ideen der Aufklärung verbreiteten sich.', 'Ursache']] },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Weil die Kassen leer waren, rief der König die Generalstände zusammen.', true],
    ['Beim Ballhausschwur wollte der 3. Stand Frankreich eine Verfassung geben.', true],
    ['Der 14. Juni ist Frankreichs Nationalfeiertag.', false, 'Es ist der 14. Juli, der Tag des Sturms auf die Bastille.'],
    ['Unter Robespierre herrschte Frieden und Ruhe.', false, 'Es war die Schreckensherrschaft, Tausende wurden hingerichtet.']
  ]}
]);
U('abs-revolution', 3, 'Stimmen aus Paris', 'Erklären und schreiben', [
  { typ: 'offen', frage: 'Warum war der Ballhausschwur ein direkter Angriff auf die Macht des Königs?', muster: 'Mit einer Verfassung wäre die Macht des Königs durch Gesetze begrenzt gewesen. Bisher regierte er ohne Verfassung und entschied alles allein. Der 3. Stand erklärte sich ausserdem selbst zur Nationalversammlung und handelte ohne Erlaubnis des Königs.', stichworte: [['verfassung'], ['begrenz', 'einschränk', 'kontroll', 'nicht mehr allein', 'regeln'], ['nationalversammlung', '3. stand', 'dritte stand', 'volk']] },
  { typ: 'fehlersuche', frage: 'In diesem Zeitungsbericht stecken vier Fehler.', text: 'Am 14. Juli 1789 stürmten Pariser Bürger das [[Schloss>Gefängnis]] der Bastille. Kurz darauf verkündete die Nationalversammlung die Erklärung der [[Königsrechte>Menschenrechte]]. Im Oktober marschierten Tausende Pariserinnen nach [[London>Versailles]] und holten den König nach Paris. 1792 wurde Frankreich eine [[Monarchie>Republik]].' },
  { typ: 'offen', frage: 'Du bist Marie, Bäckerin in Paris, im Juli 1789. Schreibe einen kurzen Brief an deine Schwester auf dem Land (4–6 Sätze): Was passiert, wie geht es dir, was hoffst du?', zeilen: 6, muster: 'Liebe Jeanne, in Paris ist alles in Aufruhr! Das Mehl ist so teuer, dass ich kaum Brot backen kann. Gestern haben die Leute die Bastille gestürmt. Ich habe Angst, aber auch Hoffnung: Vielleicht müssen bald auch Adel und Kirche Steuern zahlen. Ich wünsche mir, dass wir endlich mitbestimmen dürfen.', stichworte: [['bastille', 'sturm', 'aufstand', 'revolution', 'unruhe', 'aufruhr'], ['brot', 'mehl', 'hunger', 'teuer', 'preis'], ['hoff', 'wünsch', 'angst', 'freu', 'fürcht'], ['steuer', 'gleich', 'freiheit', 'recht', 'mitbestimm', 'könig', 'adel']] }
]);

/* Gemälde 7: Napoleon */
U('abs-napoleon', 1, 'Steckbrief des Kaisers', 'Grundwissen Napoleon', [
  { typ: 'luecke', frage: 'Ergänze den Steckbrief.', text: 'Name: Napoleon Bonaparte · Geboren: 1769 auf der Insel {{*Korsika|Elba|Sizilien}} · 1804 krönte er sich zum {{*Kaiser|Papst|Präsidenten}} · Sein Gesetzbuch heisst Code {{*civil|royal|suisse}} · Grösste Niederlage: Feldzug nach {{*Russland|Spanien|Italien}} (1812)' },
  { typ: 'multi', frage: 'Was stimmt über Napoleon? Wähle alle richtigen.', optionen: ['*Er kam aus Korsika.', '*Er war ein genialer Feldherr.', '*Er herrschte über fast ganz Europa.', 'Er regierte in Grossbritannien.', 'Er gewann den Russlandfeldzug.'] },
  { typ: 'zahl', frage: 'Napoleon zog mit rund 600 000 Soldaten nach Russland. Wie viele kamen ungefähr zurück?', antwort: 20000, toleranz: 0, einheit: 'Soldaten' }
]);
U('abs-napoleon', 2, 'Aufstieg und Fall', 'Zeitleiste und Schweiz', [
  { typ: 'reihenfolge', frage: 'Bring Napoleons Leben in die richtige Reihenfolge.', items: ['Geburt auf Korsika', 'Siege als General in Italien', 'Staatsstreich: Napoleon wird Erster Konsul', 'Krönung zum Kaiser', 'Russlandfeldzug', 'Verbannung nach Elba', 'Niederlage bei Waterloo'] },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Der Code civil war ein Kriminalroman.', false, 'Er war ein Gesetzbuch und wirkt bis heute in vielen Ländern nach.'],
    ['Nach dem Russlandfeldzug wurde Napoleon nach Malta verbannt.', false, 'Er wurde 1814 nach Elba verbannt.'],
    ['Die Russen brannten Dörfer und Städte nieder, damit die Franzosen nichts mehr fanden.', true],
    ['Nach Napoleon regierten wieder Könige aus dem Haus Bourbon, aber mit weniger Macht.', true]
  ]},
  { typ: 'kategorie', frage: 'Was brachte die napoleonische Zeit der Schweiz – und was nicht?', kategorien: ['kam damals', 'kam nicht damals'], items: [['der Franken', 'kam damals'], ['Hausnummern', 'kam damals'], ['die Mediationsakte', 'kam damals'], ['der Euro', 'kam nicht damals'], ['das Frauenstimmrecht', 'kam nicht damals'], ['die Helvetische Republik', 'kam damals']] }
]);
U('abs-napoleon', 3, 'Held oder Tyrann?', 'Rechnen, erklären, urteilen', [
  { typ: 'zahl', frage: 'Rechne: Wie viel Prozent der 600 000 Soldaten kehrten zurück, wenn 20 000 überlebten? (eine Stelle nach dem Komma)', antwort: 3.3, toleranz: 0.1, einheit: '%' },
  { typ: 'offen', frage: 'Erkläre die «Taktik der verbrannten Erde» und warum sie Napoleon so schadete.', muster: 'Die Russen zogen sich zurück und zündeten Dörfer, Städte und Vorräte an. So fanden die Franzosen weder Nahrung noch Unterkunft. Im eisigen Winter erfroren und verhungerten die meisten Soldaten.', stichworte: [['zurück', 'rückzug'], ['brann', 'brenn', 'feuer', 'zünd', 'niederbr', 'zerstör'], ['essen', 'nahrung', 'vorrät', 'unterkunft', 'schutz', 'versorg'], ['winter', 'kälte', 'kalt', 'erfror']] },
  { typ: 'offen', frage: 'Napoleon wird «Vollender» und «Verräter» der Revolution genannt. Beurteile: Was passt besser? Nenne ein Argument für jede Seite und entscheide dich.', zeilen: 6, muster: 'Vollender: Mit dem Code civil machte er die Gleichheit vor dem Gesetz zur Regel und verbreitete die Ideen der Revolution in Europa. Verräter: Er krönte sich selbst zum Kaiser und regierte fast so absolut wie ein König. Ich finde, er war eher ein Verräter, weil das Volk nicht mehr mitbestimmen durfte.', stichworte: [['code civil', 'gesetz', 'gleichheit', 'ideen', 'reform'], ['kaiser', 'krönt', 'allein', 'absolut', 'diktat', 'macht'], ['ich finde', 'meiner meinung', 'ich denke', 'eher', 'deshalb', 'weil']] },
  { typ: 'single', frage: 'Das berühmte Gemälde zeigt Napoleon auf einem sich aufbäumenden Pferd am Grossen St. Bernhard. Wie überquerte er den Pass wirklich?', optionen: ['*Auf einem Maultier', 'Mit einem Heissluftballon', 'Zu Fuss im Schnee', 'Gar nicht – er blieb in Paris'] }
]);
})();
