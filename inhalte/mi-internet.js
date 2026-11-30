/* ZoPAmP – Medien und Informatik › Das Internet
   Eine Reise ins Innere des Computers mit Bit, dem Datenpaket. Vier Stationen nach dem Dossier
   «Eine Entdeckungsreise durch das Internet» (connected 3), S. 9–27. */
(() => {
const mi = window.ZOPAMP_FAECHER.find(f => f.id === 'informatik');
const kap = mi.themen.find(t => t.id === 'internet');
kap.niveaus = ['Einsteigen', 'Verstehen', 'Anwenden', 'Profi'];
const T = (x, y, t, st = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;

/* ===================== Grafiken ===================== */
/* Vereinfachte Weltkarte (600 × 380) für die Datenwege */
const WELT = `<g fill="#cfeae5" stroke="#9fd2c9" stroke-width="1.5">
  <path d="M0 40q40-30 110-25t90 40q10 40-20 70t-40 70q-30 30-70 30T0 180z"/>
  <path d="M120 250q40-10 70 10t20 60q-10 40-40 60h-60q10-60 10-130z"/>
  <path d="M330 30q60-40 140-20t130 40v150q-50 10-110 0t-120-10q-40-20-50-70t10-90z"/>
  <path d="M280 220q60-20 150-10t170 10v160H330q-30-60-50-160z"/></g>
  ${T(70, 30, 'Nordamerika', 'font-size:11px;fill:#5b8a83;font-weight:700')}${T(470, 18, 'Europa', 'font-size:11px;fill:#5b8a83;font-weight:700')}${T(470, 372, 'Afrika', 'font-size:11px;fill:#5b8a83;font-weight:700')}${T(230, 200, 'Atlantik', 'font-size:12px;fill:#7fb3e0;font-style:italic')}`;
const KNOTEN_WELT = [
  { id: 'u1', x: 50, y: 102, typ: 'router' }, { id: 'u2', x: 143, y: 129, typ: 'router' }, { id: 'u3', x: 121, y: 175, typ: 'router' }, { id: 'u4', x: 22, y: 176, typ: 'router' }, { id: 'u5', x: 60, y: 225, typ: 'router' },
  { id: 'c', x: 75, y: 150, typ: 'server', farbe: '#3f9a52', name: 'Chat-Server', ly: -20 },
  { id: 'e1', x: 518, y: 40, typ: 'router' }, { id: 'e2', x: 495, y: 123, typ: 'router' }, { id: 'e3', x: 430, y: 140, typ: 'router' }, { id: 'e4', x: 381, y: 163, typ: 'router' }, { id: 'e5', x: 577, y: 152, typ: 'router' }, { id: 'e6', x: 508, y: 190, typ: 'router' }, { id: 'e7', x: 339, y: 215, typ: 'router' },
  { id: 'a1', x: 363, y: 292, typ: 'router' }, { id: 'a2', x: 547, y: 304, typ: 'router' }, { id: 'a3', x: 300, y: 350, typ: 'router' }, { id: 'a4', x: 430, y: 349, typ: 'router' },
  { id: 'lisa', x: 352, y: 112, typ: 'person', name: 'Lisa', ly: -20 }, { id: 'aylin', x: 452, y: 168, typ: 'person', farbe: '#3d9ad8', name: 'Aylin', ly: 28 }
];
const KANTEN_WELT = [['u1', 'u2'], ['u1', 'u4'], ['u2', 'u3'], ['u4', 'u5'], ['u3', 'u5'], ['c', 'u3'], ['c', 'u4'],
  ['u2', 'e4'], ['u3', 'e7'], ['u5', 'a1'],
  ['e1', 'e2'], ['e1', 'e5'], ['e2', 'e3'], ['e2', 'e5'], ['e3', 'e4'], ['e3', 'e6'], ['e4', 'e7'], ['e5', 'e6'], ['e6', 'a2'], ['e7', 'a1'],
  ['a1', 'a2'], ['a1', 'a3'], ['a3', 'a4'], ['a4', 'a2'], ['lisa', 'e4'], ['lisa', 'e7'], ['aylin', 'e3']];

/* Netz aus dem Dossier (S. 19/20) für den Algorithmus von Prim */
const KN_PRIM = [{ id: 'A', x: 330, y: 40, name: 'A', ly: -16 }, { id: 'B', x: 120, y: 100, name: 'B', ly: -16 }, { id: 'C', x: 90, y: 230, name: 'C', ly: 30 }, { id: 'D', x: 350, y: 190, name: 'D', lx: 22, ly: 26 }, { id: 'E', x: 520, y: 190, name: 'E', lx: 22, ly: 5 }, { id: 'F', x: 340, y: 300, name: 'F', ly: 30 }];
const KA_PRIM = [['A', 'B', 6], ['A', 'D', 3], ['A', 'E', 4], ['B', 'D', 6], ['B', 'C', 1], ['C', 'D', 6], ['C', 'F', 5], ['D', 'F', 5], ['D', 'E', 6], ['E', 'F', 2]];

/* Seesterne am Strand (S. 18): Kosten = Anzahl Sandlöcher */
const KN_STERNE = [{ id: 's1', x: 90, y: 70, typ: 'stern' }, { id: 's2', x: 270, y: 50, typ: 'stern' }, { id: 's3', x: 230, y: 150, typ: 'stern' }, { id: 's4', x: 420, y: 140, typ: 'stern' }, { id: 's5', x: 60, y: 230, typ: 'stern' }, { id: 's6', x: 470, y: 260, typ: 'stern' }, { id: 's7', x: 220, y: 300, typ: 'stern' }, { id: 's8', x: 380, y: 340, typ: 'stern' }];
const KA_STERNE = [['s1', 's2', 4], ['s1', 's3', 3], ['s1', 's5', 4], ['s2', 's3', 2], ['s2', 's4', 4], ['s3', 's4', 4], ['s3', 's5', 5], ['s3', 's7', 3], ['s4', 's6', 3], ['s4', 's7', 6], ['s5', 's7', 4], ['s6', 's8', 2], ['s7', 's8', 4], ['s6', 's7', 5]];
const STRAND = `<rect width="600" height="380" rx="10" fill="#f3e3bf"/><path d="M0 0h600v30q-150 20-300 0T0 30z" fill="#9fd2e8"/>`;

/* Schulareal: Gebäude vernetzen (Kosten = Kabellänge in 10 m) */
const KN_SCHULE = [{ id: 'h', x: 300, y: 60, typ: 'server', name: 'Serverraum', ly: -18 }, { id: 'a', x: 110, y: 90, name: 'Trakt A' }, { id: 'b', x: 480, y: 80, name: 'Trakt B' }, { id: 't', x: 90, y: 250, name: 'Turnhalle' }, { id: 'm', x: 260, y: 190, name: 'Mensa' }, { id: 'bi', x: 420, y: 210, name: 'Bibliothek' }, { id: 'w', x: 520, y: 320, name: 'Werkstatt' }, { id: 'l', x: 250, y: 330, name: 'Lehrerzimmer' }, { id: 'k', x: 400, y: 340, name: 'Kindergarten' }];
const KA_SCHULE = [['h', 'a', 4], ['h', 'b', 3], ['h', 'm', 2], ['a', 'm', 3], ['a', 't', 4], ['t', 'm', 5], ['t', 'l', 3], ['m', 'bi', 3], ['m', 'l', 4], ['b', 'bi', 2], ['bi', 'w', 3], ['bi', 'k', 4], ['l', 'k', 3], ['k', 'w', 2], ['b', 'w', 6]];

/* Soziales Netzwerk: Menschen sind die Knoten, Kontakte die Verbindungen */
const KN_SOZIAL = [{ id: 'lisa', x: 90, y: 190, typ: 'person', name: 'Lisa' }, { id: 'emma', x: 230, y: 90, typ: 'person', farbe: '#d42a1f', name: 'Emma' }, { id: 'linh', x: 230, y: 290, typ: 'person', farbe: '#3f9a52', name: 'Linh' }, { id: 'zoe', x: 360, y: 190, typ: 'person', farbe: '#7a4fa0', name: 'Zoé' }, { id: 'amy', x: 380, y: 60, typ: 'person', farbe: '#3d9ad8', name: 'Amy' }, { id: 'rafi', x: 500, y: 250, typ: 'person', farbe: '#e86a1a', name: 'Rafi' }, { id: 'chef', x: 540, y: 110, typ: 'person', farbe: '#555', name: 'Lehrmeisterin', ly: -22 }];
const KA_SOZIAL = [['lisa', 'emma'], ['lisa', 'linh'], ['emma', 'amy'], ['emma', 'zoe'], ['linh', 'zoe'], ['zoe', 'rafi'], ['amy', 'chef'], ['rafi', 'chef']];

/* Glaceläden in Saint-Jean-de-Luz (S. 13) */
const GLACE = `<svg viewBox="0 0 600 260" role="img" aria-label="Suchergebnisse für Glaceläden"><rect width="600" height="260" rx="10" fill="#fff" stroke="#ccc"/>
  ${T(24, 32, '<tspan fill="#d42a1f" font-weight="800">suchly</tspan>  marchand de glaces', 'font-size:16px', 'start')}
  ${[['Chez Sophie', '★★★★☆', '3,6 (30 Bewertungen)', 'schliesst um 19:30'], ['Maison de la Glace', '★★★★★', '4,5 (2 Bewertungen)', 'schliesst um 20:00'], ['Sorbet d’Amour', '☆☆☆☆☆', 'keine Rezensionen', 'schliesst um 22:00']].map(([n, s, r, z], k) => `
    <line x1="20" x2="580" y1="${52 + k * 68}" y2="${52 + k * 68}" stroke="#eee"/>
    ${T(24, 76 + k * 68, n, 'font-size:15px;font-weight:700;fill:#2a5fb0', 'start')}${T(24, 98 + k * 68, `<tspan fill="#7a4fa0">${s}</tspan>  ${r} · Glacegeschäft`, 'font-size:13px', 'start')}${T(576, 88 + k * 68, z, 'font-size:12px;fill:#666', 'end')}`).join('')}
</svg>`;
/* Vier Situationen: Worauf hat die IP-Adresse Einfluss? (S. 12) */
const IP_BILDER = `<svg viewBox="0 0 640 300" role="img" aria-label="Vier Situationen A bis D"><rect width="640" height="300" rx="10" fill="#faf8f2"/>
  <g><rect x="15" y="15" width="295" height="125" rx="8" fill="#333"/><rect x="35" y="45" width="60" height="50" rx="10" fill="#d42a1f"/>${T(65, 77, '&gt;&lt;', 'font-size:20px;fill:#fff;font-weight:800')}${T(110, 62, 'Dieses Video ist in deinem', 'font-size:12px;fill:#fff', 'start')}${T(110, 80, 'Land nicht verfügbar.', 'font-size:12px;fill:#fff', 'start')}${T(30, 128, 'A', 'font-size:16px;fill:#f2c200;font-weight:900', 'start')}</g>
  <g><rect x="330" y="15" width="295" height="125" rx="8" fill="#fff" stroke="#ccc"/>${T(350, 45, 'Suche: «Haarausfall»', 'font-size:12px;fill:#333', 'start')}${T(350, 75, 'Am nächsten Tag …', 'font-size:12px;fill:#666;font-style:italic', 'start')}<rect x="350" y="85" width="180" height="40" rx="6" fill="#fde7c7"/>${T(440, 110, 'Werbung: Haar-Shampoo!', 'font-size:11px;fill:#8a5a00;font-weight:700')}${T(612, 128, 'B', 'font-size:16px;fill:#d42a1f;font-weight:900', 'end')}</g>
  <g><rect x="15" y="160" width="295" height="125" rx="8" fill="#fff" stroke="#ccc"/>${T(40, 190, 'SHOP', 'font-size:13px;font-weight:800', 'start')}<circle cx="110" cy="230" r="28" fill="#d42a1f"/>${T(110, 236, 'CHF', 'font-size:15px;fill:#fff;font-weight:800')}${T(175, 190, 'SHOP', 'font-size:13px;font-weight:800', 'start')}<circle cx="245" cy="230" r="28" fill="#d42a1f"/>${T(245, 236, 'EUR', 'font-size:15px;fill:#fff;font-weight:800')}${T(30, 278, 'C', 'font-size:16px;fill:#d42a1f;font-weight:900', 'start')}</g>
  <g><rect x="330" y="160" width="295" height="125" rx="8" fill="#cfeae5"/><rect x="450" y="190" width="56" height="56" rx="12" fill="#3f9a52"/>${T(478, 226, '💬', 'font-size:24px')}<circle cx="478" cy="218" r="38" fill="none" stroke="#d42a1f" stroke-width="7"/><path d="M451 245l54-54" stroke="#d42a1f" stroke-width="7"/>${T(612, 278, 'D', 'font-size:16px;fill:#d42a1f;font-weight:900', 'end')}</g>
</svg>`;
/* Bewertungen für einen Kopfhörer (fiktiv) */
const REZ = [
  ['Mara_14', '★★★★★', 'vor 2 Wochen', 'Ich nutze den Kopfhörer seit drei Monaten jeden Tag im Zug. Der Akku hält etwa 20 Stunden. Nur das Kabel zum Laden ist etwas kurz.'],
  ['user8812', '★★★★★', 'gestern', 'BESTER KOPFHÖRER DER WELT!!! KAUFEN!!!'],
  ['Tobias R.', '★★☆☆☆', 'vor 1 Monat', 'Nach zwei Wochen ist der linke Lautsprecher kaputtgegangen. Der Kundendienst hat mir aber schnell einen neuen geschickt.'],
  ['anonym', '★★★★★', 'gestern', 'Super Produkt, super Preis, super Qualität. Empfehle ich allen.'],
  ['Lea_Gamerin', '★★★★☆', 'vor 3 Monaten', 'Beim Gamen ist der Sound sehr gut, das Mikrofon rauscht aber ein bisschen. Für den Preis bin ich zufrieden.'],
  ['anonym', '★★★★★', 'gestern', 'Super Produkt!! Beste Qualität!! Empfehle ich allen!!']
];
const REZ_HTML = `<div class="rez-liste">${REZ.map(([n, s, d, t], k) => `<div class="rez"><b>${k + 1}. ${n}</b> <span class="rez-st">${s}</span> <span class="small">${d}</span><p>${t}</p></div>`).join('')}</div>`;
/* Bewertungsverteilung (Profi) */
const VERTEILUNG = `<svg viewBox="0 0 620 230" role="img" aria-label="Bewertungen eines Restaurants über die Zeit"><rect width="620" height="230" rx="10" fill="#fff" stroke="#ccc"/>
  ${T(20, 28, 'Restaurant «Seeblick» · 4,8 ★ (53 Bewertungen)', 'font-size:14px;font-weight:700', 'start')}
  <path d="M50 190h540M50 50v140" stroke="#999"/>${['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'].map((m, k) => T(95 + k * 90, 210, m, 'font-size:12px;fill:#666')).join('')}
  ${[[3, 0], [2, 1], [4, 0], [2, 0], [38, 0], [1, 1]].map(([gut, schlecht], k) => `<rect x="${78 + k * 90}" y="${190 - gut * 3.4}" width="34" height="${gut * 3.4}" fill="#3f9a52"/>${schlecht ? `<rect x="${114 + k * 90}" y="${190 - schlecht * 3.4 - 1}" width="10" height="${schlecht * 3.4 + 1}" fill="#d42a1f"/>` : ''}${T(95 + k * 90, 185 - gut * 3.4, gut, 'font-size:11px;font-weight:700')}`).join('')}
  ${T(495, 60, '■ 5 Sterne', 'font-size:12px;fill:#3f9a52', 'start')}${T(495, 78, '■ 1–2 Sterne', 'font-size:12px;fill:#d42a1f', 'start')}
</svg>`;
/* Post-Weg: Lisa – Internet – Likely-Server (S. 21/22) */
const POSTWEG = `<svg viewBox="0 0 640 200" role="img" aria-label="Lisa, Daten, Internet, Likely-Server"><rect width="640" height="200" rx="10" fill="#f5f3fb"/>
  <rect x="20" y="130" width="600" height="16" fill="#cfcbe0"/>${T(320, 175, 'Internet: Kabel, Router (Infrastruktur)', 'font-size:13px;fill:#555')}
  <circle cx="60" cy="85" r="26" fill="#e0a800"/>${T(60, 92, '🙂', 'font-size:22px')}${T(60, 40, 'Lisa', 'font-size:13px;font-weight:700')}
  <g><rect x="230" y="70" width="150" height="56" rx="6" fill="#2a5fb0"/><rect x="380" y="90" width="40" height="36" rx="5" fill="#2a5fb0"/><circle cx="260" cy="130" r="9" fill="#333"/><circle cx="400" cy="130" r="9" fill="#333"/>${T(305, 104, 'www', 'font-size:18px;fill:#fff;font-weight:800')}${T(320, 58, 'Daten (der Post)', 'font-size:12px;fill:#333')}</g>
  <rect x="540" y="55" width="54" height="75" rx="6" fill="#7a4fa0"/>${T(567, 80, 'likely', 'font-size:11px;fill:#fff;font-weight:800')}${T(567, 45, 'Likely-Server', 'font-size:12px;font-weight:700')}
</svg>`;

/* ===================== Ausstellung ===================== */
kap.ausstellung = {
  plan: 'computer', fuehrer: 'bit',
  titel: 'Das Internet', vonText: 'Eine Reise ins Innere des Computers mit Bit, dem Datenpaket',
  untertitel: 'Vier Stationen auf der Hauptplatine – vom Netzwerkchip bis zum Speicher.',
  professor: 'Bit', raumWort: 'Station', halleWort: 'Zurück zur Hauptplatine', passTitel: 'Dein Logbuch', passText: 'Ein Stempel pro Niveau, sobald du dort eine Übung gelöst hast', tippTitel: 'Tipp von Bit', auftragTitel: 'Aufträge für unterwegs', uebungenTitel: 'Übungen an dieser Station',
  begruessung: 'Hallo, ich bin **Bit** – ein kleines Datenpaket! Jeden Tag reise ich millionenfach durch Kabel, Chips und Leiterbahnen. Komm mit: Wir steigen durch die **Netzwerkbuchse** ins Innere des Computers und besuchen **vier Stationen**. Folge der gelben Linie!',
  niveauText: '★ Einsteigen · ★★ Verstehen · ★★★ Anwenden · ★★★★ Profi.',
  raeume: [
    { id: 'mi-internet-funktion', nr: 1, kurz: 'Netzwerkchip', bauteil: 'Station 1 · Netzwerkchip', symbol: 'netz', farbe: '#3d7fc4', x: 195, y: 505, lx: 34, ly: -46,
      titel: 'So funktioniert das Internet', untertitel: 'Hier verlassen die Daten den Computer – und hier kommen sie wieder an.',
      intro: 'Willkommen beim **Netzwerkchip**! Lisa ist in den Ferien in Frankreich und schickt ihrer Freundin Aylin in der Schweiz ein Foto. Der Server der Chat-App steht aber in den **USA**. Wie kommt das Foto dorthin – und wieder zurück nach Europa?',
      exponate: [
        { typ: 'karten', titel: 'Drei wichtige Begriffe', anleitung: 'Klicke auf eine Karte, um sie umzudrehen.', karten: [
          { symbol: '✛', vorne: 'Router', hinten: 'Ein **Router** ist wie eine Kreuzung: Er leitet die Datenpakete weiter und wählt den nächsten Wegabschnitt aus.' },
          { symbol: '☎', vorne: 'Provider', hinten: 'Der **Provider** (Internetanbieter, z. B. Swisscom, Sunrise, Salt) verbindet dein Gerät oder dein Zuhause mit dem Internet.' },
          { symbol: '▤', vorne: 'Server', hinten: 'Ein **Server** ist ein Computer, der Daten speichert und auf Anfrage verschickt – z. B. Webseiten, Videos oder Chat-Nachrichten.' }
        ] },
        { typ: 'bloecke', titel: 'So reisen Daten', bloecke: [
          { liste: ['Ein Foto wird in viele kleine **Datenpakete** zerlegt. Jedes Paket trägt die Adresse des Ziels.', 'Die Pakete reisen über **Kabel** (auch Unterseekabel durch den Atlantik) und viele **Router**.', 'Nicht alle Pakete nehmen denselben Weg. Fällt ein Router aus, wählen die Pakete einfach einen **Umweg**.', 'Am Ziel werden die Pakete wieder **zusammengesetzt**.'] },
          { merke: 'Das Internet ist ein **Netz**: Es gibt fast immer mehrere Wege zum Ziel. Darum funktioniert es auch, wenn einzelne Teile kaputtgehen.' }
        ] }
      ],
      tipp: 'Auch eine Nachricht an jemanden im Nachbarhaus kann über einen Server auf einem anderen Kontinent reisen – und trotzdem in Sekundenbruchteilen ankommen.' },
    { id: 'mi-internet-bewertungen', nr: 2, kurz: 'Prozessor', bauteil: 'Station 2 · Prozessor (CPU)', symbol: 'bewertung', farbe: '#e0a800', x: 500, y: 315, lx: 34, ly: -70,
      titel: 'Online-Bewertungen', untertitel: 'Im Prozessor wird gerechnet und geprüft – genau wie du Bewertungen prüfen solltest.',
      intro: 'Wir sind im **Prozessor**, dem Gehirn des Computers. Lisa sucht am Ferienort die beste Glace. Die Suchmaschine weiss, wo sie ist – dank ihrer **IP-Adresse**. Und dann muss Lisa entscheiden: Kann sie den **Sternen und Kommentaren** trauen?',
      exponate: [
        { typ: 'bloecke', titel: 'IP-Adressen', bloecke: [
          'Damit ein Server die Treffer zurückschicken kann, muss er die **Adresse** deines Geräts kennen – wie bei einer Postkarte. Die Adressen im Internet heissen **IP-Adressen** (IP = Internet-Protokoll) und bestehen aus Zahlen, z. B. **193.246.181.24**.',
          { liste: ['Zu vielen IP-Adressen gibt es eine **Ortsangabe**. So zeigen Kartendienste die Umgebung an.', 'Die IP-Adresse beeinflusst auch, welche **Videos** du sehen darfst, welche **Werbung** und **Preise** du bekommst und ob eine **App** in deinem Land funktioniert.'] }
        ] },
        { typ: 'bloecke', titel: 'Online-Bewertungen einschätzen', bloecke: [
          'Viele Menschen vertrauen Online-Bewertungen mehr als dem Gespräch mit Bekannten. Aber: Wo man anonym bewerten kann, sind Bewertungen **leicht zu fälschen**.',
          { tabelle: { kopf: ['Kriterium', 'Darauf achtest du'], zeilen: [['1', 'mindestens **20** verschiedene Bewertungen'], ['2', 'nicht nur Sterne, sondern auch ein **Textkommentar**'], ['3', 'der Kommentar ist **fehlerfrei** geschrieben'], ['4', '**persönliche Erfahrungen** mit dem Produkt'], ['5', 'Bewertungen über einen **längeren Zeitraum**'], ['6', 'die Bewertungen sind **aktuell**'], ['7', 'Bewertungen von Personen **meiner Altersgruppe**'], ['8', 'der **Name** der bewertenden Person ist bekannt']] } }
        ] }
      ],
      tipp: 'Viele gleich klingende 5-Sterne-Bewertungen am selben Tag? Das ist oft ein Warnsignal für gekaufte Bewertungen.' },
    { id: 'mi-internet-netzwerke', nr: 3, kurz: 'Hauptplatine', bauteil: 'Station 3 · Leiterbahnen der Hauptplatine', symbol: 'netzplan', farbe: '#3f9a52', x: 560, y: 115, lx: -210, ly: -10, stufen: 3,
      titel: 'Netzwerke planen', untertitel: 'Die Leiterbahnen verbinden alle Bauteile – wie ein gut geplantes Netzwerk.',
      intro: 'Siehst du die goldenen **Leiterbahnen**? Sie verbinden alle Bauteile – aber nicht mehr als nötig. Lisa plant am Strand ein Netzwerk aus **Seesternen**. Jede Leitung kostet etwas. Wie findet man das **günstigste** Netzwerk?',
      exponate: [
        { typ: 'bloecke', titel: 'Knoten, Verbindungen, Kosten', bloecke: [
          { liste: ['Die **Knoten** sind die Punkte, die verbunden werden (Seesterne, Computer, Gebäude).', 'Zwischen den Knoten werden **Verbindungen** (Leitungen) gebaut. Jede kostet etwas.', 'In einem echten Netzwerk ist **jeder Knoten angeschlossen**.', 'Das **günstigste** Netzwerk hat möglichst wenige Verbindungen: bei 8 Knoten genau **7**.'] }
        ] },
        { typ: 'bloecke', titel: 'Der Algorithmus von Prim', bloecke: [
          { liste: ['**1.** Wähle einen beliebigen Knoten als Start und markiere ihn.', '**2.** Suche von allen markierten Knoten aus die **günstigste Verbindung** zu einem noch nicht markierten Knoten.', '**3.** Markiere diese Verbindung und den neuen Knoten.', '**4.** Wiederhole Schritt 2 und 3, bis **alle Knoten** angeschlossen sind.'] },
          { merke: 'Zwei Knoten, die schon angeschlossen sind, dürfen **nicht** miteinander verbunden werden. Ein festes Verfahren wie dieses nennt man **Algorithmus**. Er heisst nach dem Mathematiker **Robert Prim**.' }
        ] }
      ],
      tipp: 'Egal, bei welchem Knoten du startest: Der Algorithmus von Prim findet immer ein Netz mit denselben, kleinsten Gesamtkosten.' },
    { id: 'mi-internet-social', nr: 4, kurz: 'Speicher', bauteil: 'Station 4 · Speicher (SSD)', symbol: 'social', farbe: '#d42a1f', x: 820, y: 490, lx: -150, ly: -50,
      titel: 'Social Media', untertitel: 'Im Speicher bleibt alles liegen – auch das, was man im Netz teilt.',
      intro: 'Endstation: der **Speicher**! Hier wird alles abgelegt, was nicht verloren gehen soll. Lisa schaut sich die Ferienfotos ihrer Freundin Emma an – und fühlt sich plötzlich langweilig. Dabei zeigen Fotos nur einen kleinen Ausschnitt. Und: Was einmal online ist, bleibt oft **für immer** gespeichert.',
      exponate: [
        { typ: 'bloecke', titel: 'Wie ein Post zu dir kommt', bloecke: [
          'In einem **sozialen Netzwerk** sind die Menschen die Knoten, die **Kontakte** sind die Verbindungen: Wer jemandem folgt oder sich befreundet, baut eine Verbindung.',
          { liste: ['Emmas Post ist auf dem **Server** des sozialen Netzwerks gespeichert.', 'Lisas Gerät verbindet sich mit dem Internet und bekommt eine **IP-Adresse**.', 'Die **App** oder der **Browser** fordert die Daten vom Server an.', 'Ein **Internetdienst** sorgt dafür, dass die Daten vollständig und korrekt ankommen – wie ein Speditionsunternehmen mit Lastwagen.'] },
          { tabelle: { kopf: ['Internetdienst', 'transportiert'], zeilen: [['**WWW** (World Wide Web)', 'Webseiten, Videos, Posts'], ['**E-Mail**', 'E-Mails'], ['**Dateitransfer**', 'Dateien'], ['**Internettelefonie**', 'Anrufe']] } },
          { merke: 'Alle Internetdienste benutzen dieselbe **Infrastruktur** (Kabel und Router) – so wie verschiedene Lastwagen dieselben Strassen.' }
        ] },
        { typ: 'bloecke', titel: 'Aufmerksamkeit um jeden Preis?', bloecke: [
          'Spektakuläre Fotos bringen viel Aufmerksamkeit. Aber: Texte, Bilder und Videos lassen sich nur schwer wieder **löschen**. Auch wenn du einen Beitrag schnell entfernst, kann er schon von **Suchmaschinen archiviert** oder von anderen **kopiert** und weiterverbreitet worden sein.',
          { merke: '**Faustregel:** Bewirbst du dich auf eine Lehrstelle, wird im Internet nach dir gesucht – besonders nach Fotos, die du gepostet hast.' }
        ] }
      ],
      tipp: 'Ferienfotos zeigen meistens nur die schönsten Momente. Den Regentag, den Streit und die langweilige Autofahrt postet kaum jemand.' }
  ]
};

/* ===================== Aufgaben ===================== */
const U = (raum, niveau, nr, titel, kurz, fragen) => window.ZOPAMP_AUFGABE({
  id: `mi-internet-${raum}-${niveau}-${nr}`, fach: 'informatik', kapitel: 'internet', raum: `mi-internet-${raum}`,
  thema: kap.ausstellung.raeume.find(r => r.id === `mi-internet-${raum}`).titel, niveau, titel, kurz, art: 'Stations-Übung', fragen
});
const WELT_Q = extra => ({ typ: 'netz', w: 600, h: 380, bild: WELT, hintergrund: '#eaf4fb', knoten: KNOTEN_WELT, kanten: KANTEN_WELT, ...extra });

/* ---------- Station 1: So funktioniert das Internet (8) ---------- */
U('funktion', 1, 1, 'Router, Provider, Server', 'Begriffe zuordnen', [
  { typ: 'zuordnen', frage: 'Was passt zu welchem Begriff?', paare: [['Router', 'leitet Datenpakete weiter – wie eine Kreuzung'], ['Provider', 'verbindet dein Zuhause mit dem Internet'], ['Server', 'speichert Daten und verschickt sie auf Anfrage'], ['Kabel', 'transportiert die Daten zwischen den Routern']] },
  { typ: 'single', frage: 'Lisa schickt Aylin ein Foto über eine Chat-App. Wo wird das Foto zuerst hingeschickt?', optionen: ['*zum Server der Chat-App', 'direkt auf Aylins Handy', 'zu Lisas Provider – dort bleibt es', 'zu einem Satelliten'] }
]);
U('funktion', 1, 2, 'Wer macht was?', 'Rollen im Internet', [
  { typ: 'kategorie', frage: 'Ordne die Beispiele zu.', kategorien: ['Router', 'Provider', 'Server'], items: [['Swisscom, Sunrise oder Salt', 'Provider'], ['ein Computer, auf dem eine Website gespeichert ist', 'Server'], ['das Gerät, das an einer «Kreuzung» den Weg für die Daten wählt', 'Router'], ['die Firma, mit der deine Familie einen Internet-Vertrag hat', 'Provider'], ['der Rechner von YouTube, auf dem die Videos liegen', 'Server']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Ein Foto wird für die Reise in viele kleine Datenpakete zerlegt.', true], ['Alle Datenpakete nehmen immer genau denselben Weg.', false, 'Die Pakete können unterschiedliche Wege nehmen.'], ['Zwischen Europa und Amerika liegen Kabel im Meer.', true]] }
]);
U('funktion', 2, 1, 'Lisas Foto reist um die Welt', 'Einen Weg einzeichnen', [
  WELT_Q({ frage: 'Lisa schickt Aylin ein Foto. Es reist zuerst zum Chat-Server in den USA und dann zu Aylin. Klicke die Verbindungen an, über die das Foto reisen könnte.', modus: 'weg', start: 'lisa', via: ['c'], ziel: 'aylin' }),
  { typ: 'reihenfolge', frage: 'In welcher Reihenfolge passiert es?', items: ['Lisa tippt auf «Senden».', 'Das Foto wird in Datenpakete zerlegt.', 'Die Pakete reisen über Router und Kabel zum Chat-Server.', 'Der Server schickt die Pakete weiter zu Aylin.', 'Aylins Handy setzt die Pakete wieder zum Foto zusammen.'] }
]);
U('funktion', 2, 2, 'Pakete auf Reisen', 'Lückentext', [
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Wer im Internet etwas verschickt, verschickt eigentlich viele kleine {{*Datenpakete|Briefe|Kabel}}. An jeder Kreuzung entscheidet ein {{*Router|Server|Provider}}, wohin ein Paket weiterreist. Damit du überhaupt ins Internet kommst, brauchst du einen {{*Provider|Router|Browser}}. Webseiten und Videos sind auf {{*Servern|Routern|Kabeln}} gespeichert.' },
  { typ: 'single', frage: 'Warum kommt das Foto bei Aylin auch dann an, wenn ein Router unterwegs kaputt ist?', optionen: ['*Weil die Pakete einen anderen Weg nehmen können.', 'Weil das Foto immer per Satellit geschickt wird.', 'Weil der Router das Foto vorher speichert.', 'Das Foto kommt dann nicht an.'] }
]);
U('funktion', 3, 1, 'Störung im Netz', 'Umweg finden', [
  WELT_Q({ frage: 'Zwei Router sind ausgefallen (rot durchgestrichen). Finde trotzdem einen Weg von Lisa zum Chat-Server in den USA.', modus: 'weg', start: 'lisa', ziel: 'c', gesperrt: ['e4', 'u3'] }),
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wenn ein Router ausfällt, ist das ganze Internet unterbrochen.', false, 'Es gibt fast immer einen Umweg.'], ['Ein Umweg kann dazu führen, dass die Daten etwas länger brauchen.', true]] }
]);
U('funktion', 3, 2, 'Erkläre es in eigenen Worten', 'Begriffe erklären', [
  { typ: 'fehlersuche', frage: 'In dieser Erklärung sind 4 Begriffe vertauscht. Klicke sie an.', text: 'Mein [[Server>Provider]] verbindet unsere Wohnung mit dem Internet. Die Datenpakete reisen über viele [[Server>Router]], die an jeder Kreuzung den Weg wählen. Das Video, das ich schaue, ist auf einem [[Router>Server]] gespeichert. Am Ziel werden die Pakete wieder [[zerlegt>zusammengesetzt]].' },
  { typ: 'offen', frage: 'Erkläre einem jüngeren Kind, was ein Router ist. Verwende einen Vergleich aus dem Alltag.', zeilen: 3, muster: 'Ein Router ist wie eine Kreuzung im Strassenverkehr. Er schaut, wohin ein Datenpaket will, und schickt es auf die richtige Strasse weiter.', stichworte: [['kreuzung', 'wegweiser', 'verkehr', 'post', 'weiche'], ['weiter', 'leitet', 'schickt'], ['daten', 'paket']] }
]);
U('funktion', 4, 1, 'Unterseekabel gekappt', 'Netz trennen', [
  WELT_Q({ frage: 'Welche Verbindungen müssten gleichzeitig unterbrochen werden, damit KEINE Daten mehr zwischen Europa und Nordamerika fliessen können? Klicke so wenige Verbindungen wie möglich an.', modus: 'schnitt', gruppeA: ['lisa', 'aylin', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'], gruppeB: ['c', 'u1', 'u2', 'u3', 'u4', 'u5'] }),
  { typ: 'single', frage: 'In Wirklichkeit liegen viel mehr Kabel zwischen Europa und den USA. Selbst wenn alle Atlantikkabel kaputt wären: Was würde passieren?', optionen: ['*Die Daten könnten über Afrika und Südamerika oder über Asien und den Pazifik reisen.', 'Das Internet würde weltweit ausfallen.', 'Die Daten würden per Flugzeug transportiert.', 'Nur noch E-Mails würden funktionieren.'] }
]);
U('funktion', 4, 2, 'Warum das Internet robust ist', 'Begründen', [
  { typ: 'offen', frage: 'Das Internet wurde so gebaut, dass es weiter funktioniert, auch wenn Teile davon kaputtgehen. Erkläre, wie das möglich ist.', zeilen: 4, muster: 'Das Internet ist ein Netz mit vielen Routern und Kabeln. Zwischen zwei Orten gibt es fast immer mehrere Wege. Fällt ein Router oder ein Kabel aus, schicken die anderen Router die Datenpakete einfach über einen Umweg.', stichworte: [['netz', 'viele'], ['wege', 'weg', 'umweg', 'umwege'], ['router', 'kabel'], ['ausfällt', 'fällt', 'kaputt', 'ausfall', 'defekt']] },
  { typ: 'kategorie', frage: 'Was macht ein Netz robust, was macht es anfällig?', kategorien: ['robust', 'anfällig'], items: [['viele verschiedene Wege zwischen zwei Orten', 'robust'], ['alle Daten laufen über einen einzigen Router', 'anfällig'], ['mehrere Kabel durch den Atlantik', 'robust'], ['ein einziges Kabel verbindet zwei Kontinente', 'anfällig']] }
]);

/* ---------- Station 2: Online-Bewertungen (14) ---------- */
U('bewertungen', 1, 1, 'Die Adresse im Internet', 'IP-Adressen', [
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Lisas Suchanfrage reist durch das Internet zur {{*Suchmaschine|Post|Router}}. Damit der Server die Treffer zurückschicken kann, braucht er die {{*Adresse|Telefonnummer|Farbe}} von Lisas Smartphone. Die Adressen im Internet heissen {{*IP-Adressen|WWW-Adressen|Postadressen}}. Sie bestehen aus einer Abfolge von {{*Zahlen|Buchstaben|Farben}}. IP steht für {{*Internet-Protokoll|Internet-Programm|Internet-Post}}.' },
  { typ: 'single', frage: 'Womit vergleicht das Dossier die IP-Adresse?', optionen: ['*mit der Postadresse auf einer Postkarte', 'mit einem Passwort', 'mit einer Kreditkarte', 'mit einem Fingerabdruck'] }
]);
U('bewertungen', 1, 2, 'Was die Suchmaschine weiss', 'Standort', [
  { typ: 'multi', frage: 'Woher kann eine Suchmaschine wissen, welche Glaceläden in deiner Nähe sind? Wähle alle passenden Antworten.', optionen: ['*von der IP-Adresse deines Geräts', '*vom GPS-Standort, wenn du ihn freigegeben hast', '*von früheren Suchanfragen am selben Ort', 'von deiner Lieblingsfarbe', 'von deiner Schuhgrösse'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Darf das Gerät den genauen Standort verwenden, werden die Treffer meist genauer.', true], ['Ohne Standortfreigabe weiss die Suchmaschine gar nichts über deinen Ort.', false, 'Auch die IP-Adresse verrät ungefähr, wo du bist.']] }
]);
U('bewertungen', 1, 3, 'Drei Glaceläden', 'Bewertungen lesen', [
  { typ: 'single', frage: 'Welcher Glaceladen hat die meisten Bewertungen?', svg: GLACE, svgBreit: true, optionen: ['*Chez Sophie', 'Maison de la Glace', 'Sorbet d’Amour'] },
  { typ: 'zahl', frage: 'Wie viele Personen haben «Maison de la Glace» bewertet?', antwort: 2, einheit: 'Personen' },
  { typ: 'single', frage: 'Welcher Laden hat am längsten offen?', optionen: ['*Sorbet d’Amour', 'Chez Sophie', 'Maison de la Glace'] }
]);
U('bewertungen', 1, 4, 'Wörter rund um Bewertungen', 'Begriffe', [
  { typ: 'zuordnen', frage: 'Ordne die Begriffe zu.', paare: [['Rezension', 'eine Bewertung mit Textkommentar'], ['Rating', 'eine Bewertung mit Sternen oder Punkten'], ['anonym', 'man weiss nicht, wer es geschrieben hat'], ['Suchmaschine', 'findet Webseiten und Orte zu einem Suchbegriff']] }
]);
U('bewertungen', 2, 1, 'Die IP-Adresse hat Einfluss', 'Vier Situationen', [
  { typ: 'zuordnen', frage: 'Was passiert in den Bildern A bis D? Ordne zu.', svg: IP_BILDER, svgBreit: true, paare: [['Bild A', 'Ein Video ist in deinem Land gesperrt.'], ['Bild B', 'Nach einer Suche bekommst du passende Werbung.'], ['Bild C', 'Ein Online-Shop zeigt Preise in deiner Landeswährung.'], ['Bild D', 'Eine App ist in einem Land nicht erlaubt.']] },
  { typ: 'single', frage: 'Warum sieht man in der Schweiz manchmal andere Preise als in Deutschland?', optionen: ['*Der Shop erkennt an der IP-Adresse, aus welchem Land die Anfrage kommt.', 'Weil Schweizer Computer anders rechnen.', 'Weil der Bildschirm in der Schweiz grösser ist.', 'Das ist reiner Zufall.'] }
]);
U('bewertungen', 2, 2, 'Welche Glace für Lisa?', 'Entscheiden und begründen', [
  { typ: 'single', frage: 'Alle drei Läden sind gleich weit entfernt. Welche Bewertung ist am aussagekräftigsten?', svg: GLACE, svgBreit: true, optionen: ['*Chez Sophie: 3,6 Sterne von 30 Personen', 'Maison de la Glace: 4,5 Sterne von 2 Personen', 'Sorbet d’Amour: keine Bewertungen'] },
  { typ: 'offen', frage: 'Welchen Laden würdest du an Lisas Stelle besuchen? Begründe deine Antwort.', zeilen: 3, muster: 'Ich würde zu Chez Sophie gehen, weil 30 Bewertungen sind viel aussagekräftiger als 2. Die 4,5 Sterne von Maison de la Glace könnten auch von Freunden des Besitzers stammen.', stichworte: [['chez sophie', 'maison', 'sorbet'], ['weil', 'denn', 'da'], ['bewertungen', 'personen', 'viele', 'wenige', 'anzahl']] }
]);
U('bewertungen', 2, 3, 'Wer fälscht Bewertungen?', 'Interessen erkennen', [
  { typ: 'multi', frage: 'Wer könnte ein Interesse daran haben, Online-Bewertungen zu fälschen? Wähle alle passenden Antworten.', optionen: ['*der Besitzer, der mehr verkaufen will', '*ein Konkurrent, der dem anderen schaden will', '*eine Agentur, die für gute Bewertungen bezahlt wird', '*Freunde des Besitzers, die ihm helfen wollen', 'die Polizei'] },
  { typ: 'kategorie', frage: 'Was für eine gefälschte Bewertung würden sie schreiben?', kategorien: ['eher zu gut', 'eher zu schlecht'], items: [['der Besitzer über sein eigenes Geschäft', 'eher zu gut'], ['ein Konkurrent über das andere Geschäft', 'eher zu schlecht'], ['eine bezahlte Agentur', 'eher zu gut'], ['ein verärgerter Ex-Mitarbeiter', 'eher zu schlecht']] }
]);
U('bewertungen', 2, 4, 'Acht Kriterien', 'Kriterien ordnen', [
  { typ: 'kategorie', frage: 'Worum geht es bei diesen Kriterien?', kategorien: ['Menge und Zeit', 'Inhalt', 'Person'], items: [['mindestens 20 verschiedene Bewertungen', 'Menge und Zeit'], ['Bewertungen über einen längeren Zeitraum', 'Menge und Zeit'], ['die Bewertungen sind aktuell', 'Menge und Zeit'], ['nicht nur Sterne, sondern auch ein Textkommentar', 'Inhalt'], ['der Kommentar ist fehlerfrei geschrieben', 'Inhalt'], ['persönliche Erfahrungen werden beschrieben', 'Inhalt'], ['Personen aus meiner Altersgruppe', 'Person'], ['der Name der bewertenden Person ist bekannt', 'Person']] }
]);
U('bewertungen', 3, 1, 'Echt oder verdächtig?', 'Bewertungen prüfen', [
  { typ: 'kategorie', frage: 'Lies die sechs Bewertungen für den Kopfhörer «BassBuddy X3». Welche wirken glaubwürdig, welche verdächtig?', svg: REZ_HTML, svgBreit: true, kategorien: ['glaubwürdig', 'verdächtig'], items: [['Bewertung 1 (Mara_14)', 'glaubwürdig'], ['Bewertung 2 (user8812)', 'verdächtig'], ['Bewertung 3 (Tobias R.)', 'glaubwürdig'], ['Bewertung 4 (anonym)', 'verdächtig'], ['Bewertung 5 (Lea_Gamerin)', 'glaubwürdig'], ['Bewertung 6 (anonym)', 'verdächtig']] },
  { typ: 'multi', frage: 'Woran erkennst du die verdächtigen Bewertungen? Wähle alle passenden Antworten.', optionen: ['*Sie beschreiben keine persönlichen Erfahrungen.', '*Mehrere klingen fast gleich und kamen am selben Tag.', '*Sie sind anonym oder haben einen Fantasienamen.', 'Sie haben 2 Sterne.', 'Sie sind zu lang.'] }
]);
U('bewertungen', 3, 2, 'Kriterien anwenden', 'Bewertungen auswerten', [
  { typ: 'rf', frage: 'Schau die sechs Bewertungen nochmals an. Stimmen die Aussagen?', svg: REZ_HTML, svgBreit: true, aussagen: [['Kriterium 1 ist erfüllt: Es gibt mindestens 20 Bewertungen.', false, 'Es sind nur sechs Bewertungen.'], ['Kriterium 2 ist erfüllt: Alle Bewertungen haben einen Textkommentar.', true], ['Kriterium 5 ist erfüllt: Die Bewertungen stammen aus einem längeren Zeitraum.', true], ['Kriterium 8 ist erfüllt: Alle Namen sind bekannt.', false, 'Zwei Bewertungen sind anonym.']] },
  { typ: 'single', frage: 'Gesamturteil: Wie vertrauenswürdig sind diese Bewertungen?', optionen: ['*Teilweise – die ausführlichen Bewertungen sind hilfreich, die kurzen 5-Sterne-Bewertungen eher nicht.', 'Völlig vertrauenswürdig, weil der Durchschnitt hoch ist.', 'Gar nicht, weil es eine 2-Sterne-Bewertung gibt.', 'Man kann es nicht beurteilen.'] }
]);
U('bewertungen', 3, 3, 'IP-Adressen lesen', 'Gültig oder nicht?', [
  { typ: 'kategorie', frage: 'Eine IP-Adresse (Version 4) besteht aus vier Zahlen von 0 bis 255, getrennt durch Punkte. Welche sind gültig?', kategorien: ['gültig', 'ungültig'], items: [['193.246.181.24', 'gültig'], ['192.168.1.1', 'gültig'], ['256.10.4.1', 'ungültig'], ['10.0.0', 'ungültig'], ['8.8.8.8', 'gültig'], ['172.16.300.2', 'ungültig']] },
  { typ: 'single', frage: 'Mit welchen Suchbegriffen findest du heraus, wo der Server einer Website steht?', optionen: ['*«IP-Location» oder «IP-Tracker»', '«Server kaufen»', '«WLAN-Passwort»', '«Website löschen»'] }
]);
U('bewertungen', 4, 1, 'Das Restaurant mit dem Trick', 'Diagramm deuten', [
  { typ: 'multi', frage: 'Schau dir die Bewertungen des Restaurants «Seeblick» an. Was fällt dir auf? Wähle alle passenden Antworten.', svg: VERTEILUNG, svgBreit: true, optionen: ['*Im Mai kamen plötzlich sehr viele 5-Sterne-Bewertungen.', '*In den anderen Monaten gab es nur wenige Bewertungen.', '*Ohne den Mai wären es viel weniger Bewertungen.', 'Im Mai gab es viele schlechte Bewertungen.', 'Die Bewertungen sind gleichmässig verteilt.'] },
  { typ: 'offen', frage: 'Was könnte im Mai passiert sein? Nenne zwei mögliche Erklärungen und beurteile, ob du den 4,8 Sternen traust.', zeilen: 4, muster: 'Vielleicht hat das Restaurant Bewertungen gekauft oder Freunde gebeten, 5 Sterne zu geben. Es könnte auch eine Aktion gegeben haben, bei der man für eine Bewertung ein Dessert bekam. Ich traue den 4,8 Sternen nicht ganz, weil die meisten Bewertungen im gleichen Monat kamen.', stichworte: [['gekauft', 'bezahlt', 'gefälscht', 'freunde', 'aktion', 'gratis', 'werbung'], ['vertraue', 'traue', 'vertrauen', 'glaubwürdig'], ['mai', 'monat', 'plötzlich', 'gleichzeitig']] }
]);
U('bewertungen', 4, 2, 'Meine Top-3-Kriterien', 'Auswählen und begründen', [
  { typ: 'offen', frage: 'Wähle aus den acht Kriterien die drei aus, die dir beim Kauf eines Produkts am meisten helfen. Begründe deine Wahl.', zeilen: 5, muster: 'Kriterium 4, weil persönliche Erfahrungen zeigen, wie das Produkt im Alltag ist. Kriterium 1, weil viele Bewertungen schwerer zu fälschen sind. Kriterium 6, weil sich Produkte verändern und alte Bewertungen nicht mehr stimmen könnten.', stichworte: [['kriterium'], ['weil', 'denn', 'da'], ['erfahrung', 'aktuell', 'viele', 'zeitraum', 'text', 'name', 'alter', 'fehlerfrei']] }
]);
U('bewertungen', 4, 3, 'Produktcheck', 'Eigene Recherche', [
  { typ: 'schreiben', frage: 'Wähle ein Produkt aus, zu dem es Online-Bewertungen gibt (z. B. Kopfhörer, Game, App). Prüfe die Bewertungen mit drei bis vier Kriterien und dokumentiere: Mein Produkt · ausgewählte Kriterien mit Auswertung · Gesamturteil (Wie aussagekräftig und vertrauenswürdig sind die Bewertungen?).', zeilen: 12, platzhalter: 'Mein Produkt: …\n\nKriterium … : …\nKriterium … : …\nKriterium … : …\n\nGesamturteil: …', muster: 'Mein Produkt: Kopfhörer XY\nKriterium 4 (persönliche Erfahrungen): Nur in einer Bewertung wird beschrieben, wie das Gerät benutzt wurde.\nKriterium 1 (mindestens 20 Bewertungen): Es gibt 134 Bewertungen.\nKriterium 6 (aktuell): Die neuste Bewertung ist von letzter Woche.\nGesamturteil: Die Bewertungen sind eher vertrauenswürdig, aber wenig aussagekräftig, weil kaum jemand Erfahrungen beschreibt.' }
]);

/* ---------- Station 3: Netzwerke planen (10, drei Niveaus) ---------- */
const MINI = (titel, nodes, edges) => `<svg viewBox="0 0 180 140" width="180" role="img" aria-label="${titel}"><rect width="180" height="140" rx="8" fill="#f6f3ea"/>${edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#e0a800" stroke-width="4"/>`).join('')}${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#111" stroke-width="3"/>`).join('')}${T(90, 132, titel, 'font-size:13px;font-weight:800')}</svg>`;
const NP = [[30, 30], [150, 30], [90, 70], [30, 105], [150, 105]];
const NETZE4 = `<div class="mini-netze">${MINI('Netz A', NP, [[0, 2], [1, 2], [2, 3], [2, 4]])}${MINI('Netz B', NP, [[0, 1], [3, 4], [0, 2]])}${MINI('Netz C', NP, [[0, 1], [1, 4], [4, 3], [3, 0], [0, 2], [1, 2]])}${MINI('Netz D', NP, [[0, 2], [2, 4], [1, 2]])}</div>`;
const TEUER = (() => { const kn = KN_STERNE, ka = [['s1', 's2', 4], ['s1', 's5', 4], ['s2', 's4', 4], ['s3', 's4', 4], ['s3', 's7', 3], ['s5', 's7', 4], ['s4', 's6', 3], ['s7', 's8', 4], ['s6', 's8', 2], ['s3', 's5', 5]];
  const K = Object.fromEntries(kn.map(k => [k.id, k]));
  return `<svg viewBox="0 0 600 380" role="img" aria-label="Ein teures Netzwerk">${STRAND}${ka.map(([a, b, c]) => { const A = K[a], B = K[b], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#e0a800" stroke-width="5"/><circle cx="${mx}" cy="${my}" r="11" fill="#fff" stroke="#111" stroke-width="1.5"/>${T(mx, my + 4.5, c, 'font-size:13px;font-weight:800')}`; }).join('')}${kn.map(k => `<path d="M${k.x} ${k.y - 15}l4.4 9 9.9 1.4-7.2 7 1.7 9.8-8.8-4.6-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="#d42a1f" stroke="#7a0f0a" stroke-width="1.5"/>`).join('')}</svg>`; })();
U('netzwerke', 1, 1, 'Knoten und Verbindungen', 'Begriffe', [
  { typ: 'zuordnen', frage: 'Ordne die Begriffe zu.', paare: [['Knoten', 'ein Punkt im Netz, z. B. ein Seestern oder ein Computer'], ['Verbindung', 'eine Leitung zwischen zwei Knoten'], ['Kosten', 'was der Bau einer Leitung kostet'], ['Algorithmus', 'ein festes Verfahren, das Schritt für Schritt zur Lösung führt']] },
  { typ: 'single', frage: 'Wann ist ein Netzwerk «echt»?', optionen: ['*wenn jeder Knoten angeschlossen ist', 'wenn es möglichst viele Verbindungen hat', 'wenn alle Leitungen gleich lang sind', 'wenn es genau 8 Knoten hat'] }
]);
U('netzwerke', 1, 2, 'Ein teures Netzwerk', 'Kosten zählen', [
  { typ: 'zahl', frage: 'Hier siehst du ein Netzwerk mit vielen Verbindungen. Die Zahlen sind die Kosten (Sandlöcher). Wie hoch sind die Gesamtkosten?', svg: TEUER, svgBreit: true, antwort: 37, einheit: 'Löcher' },
  { typ: 'zahl', frage: 'Wie viele Verbindungen hat dieses Netzwerk?', antwort: 10, einheit: 'Verbindungen' }
]);
U('netzwerke', 1, 3, 'Ist das ein Netzwerk?', 'Netze vergleichen', [
  { typ: 'kategorie', frage: 'Schau dir die vier Netze an. Sind alle Knoten angeschlossen?', svg: NETZE4, svgBreit: true, kategorien: ['alle Knoten angeschlossen', 'nicht alle angeschlossen'], items: [['Netz A', 'alle Knoten angeschlossen'], ['Netz B', 'nicht alle angeschlossen'], ['Netz C', 'alle Knoten angeschlossen'], ['Netz D', 'nicht alle angeschlossen']] },
  { typ: 'single', frage: 'Welches der vier Netze verbindet alle Knoten mit den wenigsten Verbindungen?', optionen: ['*Netz A', 'Netz B', 'Netz C', 'Netz D'] }
]);
U('netzwerke', 1, 4, 'Wie viele Verbindungen?', 'Mindestanzahl', [
  { typ: 'tabelle', frage: 'Ein günstigstes Netzwerk hat immer eine Verbindung weniger als Knoten. Ergänze.', kopf: ['Knoten', 'Verbindungen im günstigsten Netz'], zeilen: [['4', '[[3]]'], ['6', '[[5]]'], ['8', '[[7]]'], ['20', '[[19]]']] },
  { typ: 'single', frage: 'Warum braucht ein Netz mit 8 Knoten mindestens 7 Verbindungen?', optionen: ['*Der Startknoten braucht keine eigene Leitung, jeder weitere Knoten braucht genau eine.', 'Weil 7 eine Glückszahl ist.', 'Weil jeder Knoten zwei Leitungen braucht.', 'Weil man immer einen Knoten weglassen darf.'] }
]);
U('netzwerke', 2, 1, 'Lisas Seesterne', 'Günstigstes Netz', [
  { typ: 'netz', frage: 'Verbinde alle acht Seesterne so günstig wie möglich. Die Zahlen zeigen die Kosten (Sandlöcher). Klicke die Leitungen an, die gebaut werden sollen.', modus: 'baum', w: 600, h: 380, bild: STRAND, knoten: KN_STERNE, kanten: KA_STERNE },
  { typ: 'single', frage: 'Wie viele Leitungen braucht das günstigste Netz für 8 Seesterne?', optionen: ['*7', '8', '6', '14'] }
]);
U('netzwerke', 2, 2, 'Die Schritte von Prim', 'Reihenfolge', [
  { typ: 'reihenfolge', frage: 'Bringe die Schritte des Algorithmus von Prim in die richtige Reihenfolge.', items: ['Einen beliebigen Knoten als Start wählen.', 'Den Startknoten farbig markieren.', 'Von allen farbigen Knoten aus die günstigste Verbindung zu einem neuen Knoten suchen.', 'Diese Verbindung und den neuen Knoten markieren.', 'Wiederholen, bis alle Knoten angeschlossen sind.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Zwei Knoten, die schon angeschlossen sind, darf man nicht miteinander verbinden.', true], ['Gibt es zwei gleich günstige Verbindungen, darf man eine davon auswählen.', true], ['Man beginnt immer beim Knoten ganz links.', false, 'Man darf bei einem beliebigen Knoten beginnen.']] }
]);
U('netzwerke', 2, 3, 'Schritt für Schritt', 'Prim nachvollziehen', [
  { typ: 'single', frage: 'Start bei F. Welche Verbindung wählt der Algorithmus als Erstes?', svg: `<svg viewBox="0 0 600 340" role="img" aria-label="Netz mit Knoten A bis F"><rect width="600" height="340" rx="10" fill="#f6f3ea"/>${KA_PRIM.map(([a, b, c]) => { const A = KN_PRIM.find(k => k.id === a), B = KN_PRIM.find(k => k.id === b), mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#b9b2a2" stroke-width="3" stroke-dasharray="6 6"/><circle cx="${mx}" cy="${my}" r="11" fill="#fff" stroke="#111" stroke-width="1.5"/>${T(mx, my + 4.5, c, 'font-size:13px;font-weight:800')}`; }).join('')}${KN_PRIM.map(k => `<circle cx="${k.x}" cy="${k.y}" r="11" fill="${k.id === 'F' ? '#f2c200' : '#fff'}" stroke="#111" stroke-width="3"/>${T(k.x + (k.lx || 0), k.y + (k.ly || 26), k.name, 'font-size:14px;font-weight:800')}`).join('')}</svg>`, svgBreit: true, optionen: ['*F–E (2)', 'F–C (5)', 'F–D (5)', 'B–C (1)'] },
  { typ: 'single', frage: 'Jetzt sind F und E markiert. Welche Verbindung kommt als Nächstes?', optionen: ['*E–A (4)', 'B–C (1)', 'F–D (5)', 'D–E (6)'] },
  { typ: 'single', frage: 'Markiert sind F, E und A. Und jetzt?', optionen: ['*A–D (3)', 'B–C (1)', 'A–B (6)', 'F–C (5)'] },
  { typ: 'single', frage: 'Warum wählt der Algorithmus nicht sofort B–C (1), obwohl das die günstigste Verbindung ist?', optionen: ['*Weil weder B noch C schon angeschlossen ist.', 'Weil 1 zu wenig ist.', 'Weil B und C zu weit weg sind.', 'Weil man diese Verbindung nie braucht.'] }
]);
U('netzwerke', 3, 1, 'Prim zu Ende führen', 'Günstigstes Netz', [
  { typ: 'netz', frage: 'Führe den Algorithmus von Prim zu Ende und baue das günstigste Netz für die Knoten A bis F. Klicke die Verbindungen an.', modus: 'baum', start: 'F', w: 600, h: 340, knoten: KN_PRIM, kanten: KA_PRIM },
  { typ: 'zahl', frage: 'Wie hoch sind die Gesamtkosten des günstigsten Netzes?', antwort: 15, einheit: 'Kosten' }
]);
U('netzwerke', 3, 2, 'Anderer Startpunkt', 'Vergleichen', [
  { typ: 'luecke', frage: 'Starte den Algorithmus diesmal bei B. Ergänze die Kosten in der Reihenfolge, in der Prim die Verbindungen wählt.', text: 'Start B: [[1]] + [[5]] + [[2]] + [[4]] + [[3]] = [[15]]' },
  { typ: 'single', frage: 'Vergleiche mit dem Start bei F. Was fällt dir auf?', optionen: ['*Die Gesamtkosten sind gleich – egal, wo man startet.', 'Der Start bei B ist günstiger.', 'Der Start bei F ist günstiger.', 'Bei B findet man keine Lösung.'] },
  { typ: 'offen', frage: 'Erkläre: Warum ist ein Algorithmus besonders nützlich, wenn ein Netz sehr viele Knoten hat?', zeilen: 3, muster: 'Bei wenigen Knoten kann man ausprobieren. Bei vielen Knoten dauert das viel zu lange. Ein Algorithmus findet die günstigste Lösung Schritt für Schritt und systematisch, egal wie viele Knoten es sind.', stichworte: [['ausprobieren', 'probieren'], ['lange', 'viele', 'zeit'], ['schritt', 'systematisch', 'immer', 'sicher']] }
]);
U('netzwerke', 3, 3, 'Das Schulnetz', 'Netz planen', [
  { typ: 'netz', frage: 'Alle Gebäude des Schulareals sollen ans Netz. Die Zahlen sind die Kabellängen (in 10 m). Plane das günstigste Netz.', modus: 'baum', w: 600, h: 380, knoten: KN_SCHULE, kanten: KA_SCHULE },
  { typ: 'zahl', frage: 'Wie viele Meter Kabel braucht das günstigste Netz? (Die Zahlen sind 10-m-Stücke.)', antwort: 210, einheit: 'm' }
]);

/* ---------- Station 4: Social Media (16) ---------- */
U('social', 1, 1, 'Soziale Netzwerke', 'Lückentext', [
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Auch bei Social Media spricht man von einem {{*Netzwerk|Kabel|Router}}. Hier bilden die {{*Menschen|Computer|Kabel}} die Knoten. Die Verbindungen sind die {{*Kontakte|Leitungen|Server}}. Eine Verbindung entsteht, wenn man jemandem {{*folgt|schreibt|antwortet}} oder sich mit jemandem befreundet.' },
  { typ: 'netz', frage: 'Lisas Post wird geteilt und weitergeteilt. Zeige einen Weg, wie er bis zur Lehrmeisterin gelangen kann.', modus: 'weg', start: 'lisa', ziel: 'chef', w: 600, h: 340, knoten: KN_SOZIAL, kanten: KA_SOZIAL }
]);
U('social', 1, 2, 'Der Weg eines Posts', 'Reihenfolge', [
  { typ: 'reihenfolge', frage: 'Wie kommt Emmas Post auf Lisas Handy? Bringe die Schritte in die richtige Reihenfolge.', svg: POSTWEG, svgBreit: true, items: ['Emmas Post wird auf dem Likely-Server gespeichert.', 'Lisas Handy verbindet sich mit dem Internet und bekommt eine IP-Adresse.', 'Lisas App fordert die Daten vom Likely-Server an.', 'Ein Internetdienst transportiert die Daten über Kabel und Router.', 'Der Post erscheint auf Lisas Bildschirm.'] }
]);
U('social', 1, 3, 'Internetdienste', 'Zuordnen', [
  { typ: 'zuordnen', frage: 'Welcher Internetdienst ist wofür zuständig?', paare: [['WWW-Dienst', 'Webseiten, Videos und Posts'], ['E-Mail-Dienst', 'E-Mails'], ['Dateitransfer', 'grosse Dateien verschicken'], ['Internettelefonie', 'Anrufe über das Internet']] },
  { typ: 'single', frage: 'Wofür steht WWW?', optionen: ['*World Wide Web – weltweites Netz', 'World Wireless Web – kabelloses Netz', 'Wide Web Window – breites Fenster', 'Web With Words – Netz mit Wörtern'] }
]);
U('social', 1, 4, 'Strassen, Ladung, Lastwagen', 'Vergleich verstehen', [
  { typ: 'zuordnen', frage: 'Das Internet als Strassennetz: Was entspricht was?', svg: POSTWEG, svgBreit: true, paare: [['Strassennetz', 'Infrastruktur: Kabel und Router'], ['Ladung', 'Daten, z. B. ein Foto'], ['Speditionsfirma mit Lastwagen', 'Internetdienst'], ['Lagerhaus am Ziel', 'Server']] }
]);
U('social', 2, 1, 'Tolle Fotos – tolle Ferien?', 'Fotos hinterfragen', [
  { typ: 'rf', frage: 'Emma postet spektakuläre Ferienfotos: Strandparty, Surfstunde, Tauchen, eine neue beste Freundin. Lisa denkt, Emma erlebe viel mehr als sie. Stimmen die Aussagen?', aussagen: [['Fotos zeigen nur einen kleinen Ausschnitt der Ferien.', true], ['Wer viele Fotos postet, hat sicher die besseren Ferien.', false, 'Man sieht nur, was jemand zeigen will.'], ['Viele Menschen posten vor allem die schönsten Momente.', true], ['Manche Aktivitäten macht man nur, um sie posten zu können.', true]] },
  { typ: 'single', frage: 'Welcher Rat hilft Lisa am meisten?', optionen: ['*Vergleiche deine Ferien nicht mit den Fotos anderer – sie zeigen nur die Highlights.', 'Poste sofort mehr Fotos als Emma.', 'Lösche dein Konto.', 'Schreib Emma, dass ihre Fotos langweilig sind.'] }
]);
U('social', 2, 2, 'Was Fotos nicht zeigen', 'Gezeigt oder nicht?', [
  { typ: 'kategorie', frage: 'Was landet eher auf Social Media, was eher nicht?', kategorien: ['wird oft gepostet', 'wird selten gepostet'], items: [['Sonnenuntergang am Strand', 'wird oft gepostet'], ['zwei Stunden Stau auf der Autobahn', 'wird selten gepostet'], ['das perfekte Essen im Restaurant', 'wird oft gepostet'], ['ein Streit mit den Eltern', 'wird selten gepostet'], ['ein Regentag im Hotelzimmer', 'wird selten gepostet'], ['das erste Mal auf dem Surfbrett', 'wird oft gepostet']] },
  { typ: 'single', frage: 'Was bedeutet das für Lisa?', optionen: ['*Emmas Ferien sind wahrscheinlich nicht so perfekt, wie die Fotos zeigen.', 'Emma lügt mit ihren Fotos.', 'Lisa hat schlechtere Ferien.', 'Fotos zeigen immer die ganze Wahrheit.'] }
]);
U('social', 2, 3, 'Einmal online – immer online?', 'Text verstehen', [
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Einmal im Internet veröffentlichte Bilder lassen sich nur schwer wieder {{*löschen|teilen|speichern}}. Auch wenn du einen Beitrag schnell entfernst, kann er schon von {{*Suchmaschinen|Routern|Providern}} archiviert worden sein. Andere Personen können ihn {{*kopiert|gelöscht|vergessen}} und weiterverbreitet haben.' },
  { typ: 'multi', frage: 'Wie kann ein gelöschtes Foto trotzdem weiterleben? Wähle alle passenden Antworten.', optionen: ['*Jemand hat einen Screenshot gemacht.', '*Jemand hat das Foto heruntergeladen und weitergeschickt.', '*Eine Suchmaschine hat eine Kopie gespeichert.', 'Das Foto wird automatisch ausgedruckt.', 'Das ist unmöglich.'] }
]);
U('social', 2, 4, 'Infrastruktur, Dienst, WWW', 'Begriffe erklären', [
  { typ: 'kategorie', frage: 'Gehört es zur Infrastruktur oder ist es ein Internetdienst?', kategorien: ['Infrastruktur', 'Internetdienst'], items: [['Unterseekabel', 'Infrastruktur'], ['Router', 'Infrastruktur'], ['WWW-Dienst', 'Internetdienst'], ['E-Mail', 'Internetdienst'], ['Glasfaserkabel in der Strasse', 'Infrastruktur'], ['Internettelefonie', 'Internetdienst']] },
  { typ: 'offen', frage: 'Erkläre in eigenen Worten den Unterschied zwischen der Infrastruktur des Internets und einem Internetdienst.', zeilen: 3, muster: 'Die Infrastruktur sind die Kabel und Router – wie die Strassen. Ein Internetdienst ist wie eine Speditionsfirma, die die Daten darauf transportiert, zum Beispiel der WWW-Dienst oder der E-Mail-Dienst.', stichworte: [['kabel', 'router', 'strassen'], ['dienst', 'transport', 'spedition'], ['www', 'e-mail', 'mail', 'daten']] }
]);
U('social', 3, 1, 'Bildwirkung', 'Fotos einschätzen', [
  { typ: 'kategorie', frage: 'Wie wirken diese Fotos auf eine Person, die Lernende für eine Lehrstelle aussucht?', kategorien: ['👍 guter Eindruck', '➖ eher neutral', '👎 schlechter Eindruck'], items: [['beim Wandern vor einem Wasserfall', '👍 guter Eindruck'], ['mit dem Basketballteam nach einem Turnier', '👍 guter Eindruck'], ['jubelnd an einem Konzert', '➖ eher neutral'], ['lustige Grimassen in einer Fotobox', '➖ eher neutral'], ['betrunken auf dem Boden an einer Party', '👎 schlechter Eindruck'], ['beim Filmen einer Schlägerei', '👎 schlechter Eindruck']] }
]);
U('social', 3, 2, 'Begründe deine Einschätzung', 'Begründen', [
  { typ: 'offen', frage: 'Ein Jugendlicher hat ein Video gepostet, in dem er eine Schlägerei filmt, statt Hilfe zu holen. Warum könnte das bei einer Bewerbung schaden? Schreibe zwei bis drei Sätze.', zeilen: 4, muster: 'Das Video zeigt, dass er nicht hilft, sondern zuschaut und filmt. Die Lehrmeisterin könnte denken, dass er sich nicht verantwortungsvoll verhält. Das Video lässt sich zudem kaum mehr löschen.', stichworte: [['hilft', 'hilfe', 'helfen'], ['eindruck', 'denken', 'verantwortung', 'vertrauen'], ['löschen', 'internet', 'online', 'gefunden', 'suchen']] },
  { typ: 'single', frage: 'Was sagt die Faustregel aus dem Dossier?', optionen: ['*Bei einer Bewerbung wird im Internet nach dir gesucht – besonders nach Fotos.', 'Bei einer Bewerbung schaut niemand ins Internet.', 'Nur Erwachsene werden im Internet gesucht.', 'Fotos sind bei Bewerbungen egal.'] }
]);
U('social', 3, 3, 'Meinung oder Tatsache?', 'Aussagen beurteilen', [
  { typ: 'kategorie', frage: 'Sind das Meinungen oder Tatsachen?', kategorien: ['Meinung', 'Tatsache'], items: [['Es ist wichtig, regelmässig Ferienfotos zu posten.', 'Meinung'], ['Gelöschte Posts können von anderen kopiert worden sein.', 'Tatsache'], ['Nur Aussenseiter posten keine Ferienfotos.', 'Meinung'], ['Ein Post wird auf einem Server gespeichert.', 'Tatsache'], ['Ferien sind zum Ausspannen da.', 'Meinung'], ['Alle Internetdienste nutzen die gleiche Infrastruktur.', 'Tatsache']] },
  { typ: 'single', frage: '«Nur Aussenseiter posten keine Fotos aus den Ferien.» Was hältst du von dieser Aussage?', optionen: ['*Sie ist ein Vorurteil – viele Menschen posten bewusst wenig.', 'Sie stimmt immer.', 'Sie ist eine wissenschaftliche Tatsache.', 'Sie gilt nur in der Schweiz.'] }
]);
U('social', 3, 4, 'Videobotschaft für Lisa', 'Tipps formulieren', [
  { typ: 'offen', frage: 'Lisa findet ihre Ferien wegen Emmas Fotos langweilig. Schreib den Text für eine kurze Videobotschaft an Lisa (max. 1 Minute): Beruhige sie und gib ihr zwei bis drei Tipps.', zeilen: 6, muster: 'Hoi Lisa! Mach dir keinen Stress: Emma zeigt nur die schönsten Momente. Vergleiche deine Ferien nicht mit Fotos. Geniesse lieber, was du gerade erlebst, zum Beispiel die beste Glace der Stadt. Und wenn du Lust hast, poste etwas – aber nur, weil es dir Freude macht.', stichworte: [['vergleich', 'vergleiche', 'nur die schönsten', 'ausschnitt'], ['geniess', 'erleb', 'spass', 'freude'], ['tipp', 'du kannst', 'versuch', 'mach']] }
]);
U('social', 4, 1, 'Der digitale Fussabdruck', 'Fehler finden', [
  { typ: 'fehlersuche', frage: 'In diesem Text sind 4 Fehler. Klicke die falschen Wörter an.', text: 'Was du im Internet veröffentlichst, lässt sich [[leicht>schwer]] wieder löschen. Auch nach dem Löschen kann ein Beitrag von [[Routern>Suchmaschinen]] archiviert sein. Andere Personen können ihn [[gelöscht>kopiert]] und weiterverbreitet haben. Darum solltest du [[sofort>vorher]] überlegen, was du postest.' },
  { typ: 'multi', frage: 'Was gehört alles zu deinem digitalen Fussabdruck? Wähle alle passenden Antworten.', optionen: ['*Fotos, die du gepostet hast', '*Kommentare, die du geschrieben hast', '*Fotos, auf denen dich andere markiert haben', '*Likes, die du vergeben hast', 'Gedanken, die du nie aufgeschrieben hast'] }
]);
U('social', 4, 2, 'Jonas bewirbt sich', 'Profil aufräumen', [
  { typ: 'kategorie', frage: 'Jonas (15) bewirbt sich für eine Lehrstelle als Informatiker. Das sind die letzten Posts auf seinem öffentlichen Profil. Welche behält er, welche löscht er vor der Bewerbung besser?', kategorien: ['behalten', 'besser löschen'], items: [['«Mein selbst programmiertes Game ist fertig!»', 'behalten'], ['«Mit 3 Bier auf dem Parkplatz – legendär!»', 'besser löschen'], ['«Unser Team hat das Unihockey-Turnier gewonnen.»', 'behalten'], ['«Die Lehrerin ist so dumm, wir haben ihr Auto mit Ketchup beschmiert.»', 'besser löschen'], ['«Ausflug mit dem Jugendtreff in die Berge.»', 'behalten'], ['«Wer meinen Kollegen beleidigt, kriegt was auf die Nase!»', 'besser löschen']] },
  { typ: 'single', frage: 'Was sollte Jonas zusätzlich tun?', optionen: ['*Sein Profil auf privat stellen und prüfen, was andere über ihn gepostet haben.', 'Alle Posts gleichzeitig löschen, dann ist alles weg.', 'Ein zweites Profil mit falschem Namen eröffnen.', 'Nichts – Lehrbetriebe schauen nie ins Internet.'] }
]);
U('social', 4, 3, 'Ein guter Eindruck', 'Fotos auswählen', [
  { typ: 'schreiben', frage: 'Mit welchen Fotos würdest du bei deiner zukünftigen Chefin oder deinem zukünftigen Chef einen besonders guten Eindruck machen? Beschreibe vier Foto-Ideen, gib jeder einen Titel und begründe deine Auswahl.', zeilen: 12, platzhalter: 'Foto 1 – Titel: …\nBegründung: …\n\nFoto 2 – Titel: …\nBegründung: …', muster: 'Foto 1 – «Mein erstes eigenes Game»: zeigt, dass ich mich für Informatik interessiere.\nFoto 2 – «Turniersieg mit dem Team»: zeigt Teamgeist und Einsatz.\nFoto 3 – «Helfer am Dorffest»: zeigt, dass ich Verantwortung übernehme.\nFoto 4 – «Gipfel erreicht»: zeigt Ausdauer und Freude an der Natur.' }
]);
U('social', 4, 4, 'Wer sieht meinen Post?', 'Verbreitung im Netz', [
  { typ: 'netz', frage: 'Lisa postet ein peinliches Foto nur für Emma und Linh. Doch Emma teilt es weiter. Klicke alle Verbindungen an, über die das Foto die Lehrmeisterin erreichen kann – ohne über Linh zu gehen.', modus: 'weg', start: 'lisa', ziel: 'chef', gesperrt: ['linh'], w: 600, h: 340, knoten: KN_SOZIAL, kanten: KA_SOZIAL },
  { typ: 'offen', frage: 'Was lernst du daraus für deine eigenen Posts? Schreibe zwei Sätze.', zeilen: 3, muster: 'Auch wenn ich etwas nur wenigen Freunden zeige, kann es weitergeteilt werden und bei Fremden landen. Darum poste ich nur, was alle sehen dürften.', stichworte: [['weitergeteilt', 'geteilt', 'weiter', 'verbreitet'], ['nur', 'überlegen', 'vorsichtig', 'dürften', 'alle']] }
]);
})();
