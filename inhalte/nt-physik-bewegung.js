/* ZoPAmP – Natur und Technik › Physik › Bewegung
   Erklärungen (Theorie mit interaktiven Stationen) und 36 Übungen:
   Geschwindigkeit 3×3, gleichförmige Bewegung 3×3, beschleunigte und verzögerte Bewegung 6×3. */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const phy = nt.themen.find(t => t.id === 'physik');
const bew = phy.unterkapitel.find(t => t.id === 'bewegung');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const erkl = { id: 'erklaerungen', titel: 'Erklärungen', aufgaben: [] };
const gesch = { id: 'geschwindigkeit', titel: 'Geschwindigkeit', niveaus: NIV, aufgaben: [] };
const gleich = { id: 'gleichfoermig', titel: 'Gleichförmige Bewegung', niveaus: NIV, aufgaben: [] };
const beschl = { id: 'beschleunigt', titel: 'Beschleunigte und verzögerte Bewegung', niveaus: NIV, aufgaben: [] };
bew.unterkapitel = [erkl, gesch, gleich, beschl];

/* ---------- Diagramme für Aufgaben ---------- */
let uid = 0;
function diagramm({ y = 's', kurven, tMax = 10, yMax = 50, tSchritt = 1, ySchritt = 10, yEinheit = 'm', tEinheit = 's', titel = '' }) {
  const W = 420, H = 280, L = 52, R = 14, T = 28, B = 40, PW = W - L - R, PH = H - T - B, i = ++uid;
  const X = t => L + t / tMax * PW, Y = v => T + PH - v / yMax * PH;
  let g = '';
  for (let t = 0; t <= tMax + 1e-9; t += tSchritt) g += `<line x1="${X(t)}" y1="${T}" x2="${X(t)}" y2="${T + PH}" stroke="#ddd"/><text x="${X(t)}" y="${T + PH + 16}" font-size="12" text-anchor="middle" fill="#555" font-family="Arial">${+t.toFixed(2)}</text>`;
  for (let v = 0; v <= yMax + 1e-9; v += ySchritt) g += `<line x1="${L}" y1="${Y(v)}" x2="${L + PW}" y2="${Y(v)}" stroke="#ddd"/><text x="${L - 6}" y="${Y(v) + 4}" font-size="12" text-anchor="end" fill="#555" font-family="Arial">${+v.toFixed(2)}</text>`;
  const linien = kurven.map(k => { const pts = k.punkte || Array.from({ length: 81 }, (_, n) => { const t = n / 80 * tMax; return [t, k.f(t)]; }); return `<polyline points="${pts.map(([t, v]) => `${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${k.farbe || '#d42a1f'}" stroke-width="3.5" stroke-linejoin="round"/>${k.name ? `<text x="${X(pts[pts.length - 1][0]) - 4}" y="${Y(pts[pts.length - 1][1]) - 8}" font-size="15" font-weight="700" text-anchor="end" fill="${k.farbe || '#d42a1f'}" font-family="Arial">${k.name}</text>` : ''}`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${y}-t-Diagramm"><rect width="${W}" height="${H}" fill="#fff" rx="6"/>
    <text x="${L}" y="18" font-size="13" font-weight="700" fill="#111" font-family="Arial">${titel || (y === 's' ? 'Weg-Zeit-Diagramm' : 'Geschwindigkeit-Zeit-Diagramm')}</text>
    ${g}<rect x="${L}" y="${T}" width="${PW}" height="${PH}" fill="none" stroke="#111" stroke-width="1.5"/>${linien}
    <text x="${L + PW}" y="${H - 6}" font-size="12" text-anchor="end" fill="#111" font-family="Arial">Zeit t in ${tEinheit}</text>
    <text x="12" y="${T + PH / 2}" font-size="12" fill="#111" font-family="Arial" transform="rotate(-90 12 ${T + PH / 2})" text-anchor="middle">${y === 's' ? 'Weg s' : 'Geschwindigkeit v'} in ${yEinheit}</text></svg>`;
}
const drei = (bilder) => `<svg viewBox="0 0 ${bilder.length * 430} 290" role="img" aria-label="Diagramme">${bilder.map((b, k) => `<g transform="translate(${k * 430} 0)">${b.replace(/^<svg[^>]*>|<\/svg>$/g, '')}<text x="400" y="20" font-size="18" font-weight="700" text-anchor="end" fill="#d42a1f" font-family="Arial">${String.fromCharCode(65 + k)}</text></g>`).join('')}</svg>`;

/* ---------- Erklärungen ---------- */
const lg = v => Math.max(3, (Math.log10(v) + 2.4) / 6.9 * 100);
erkl.einleitung = {
  titel: 'Bewegung verstehen',
  text: 'Alles bewegt sich: du auf dem Velo, der Zug, die Erde. In diesem Überblick lernst du die drei wichtigsten Begriffe kennen: **Geschwindigkeit**, **Beschleunigung** und **Trägheit**. Probiere alle Stationen aus!',
  tabs: [
    { titel: 'Geschwindigkeit', exponate: [
      { typ: 'bloecke', titel: 'Wie schnell?', bloecke: [
        'Die **Geschwindigkeit** v sagt, welchen **Weg** s ein Körper in einer bestimmten **Zeit** t zurücklegt.',
        { tabelle: { kopf: ['Formel', 'umgestellt', 'Einheiten'], zeilen: [['**v = s : t**', 's = v · t  und  t = s : v', 'm/s (Meter pro Sekunde) oder km/h (Kilometer pro Stunde)']] } },
        { merke: 'Beispiel: Du fährst mit dem Velo **6 km** in **20 Minuten** (= ⅓ h). v = 6 km : ⅓ h = **18 km/h**.' }
      ]},
      { typ: 'umrechner', titel: 'Der Umrechner', anleitung: 'Tippe eine Zahl ein – die andere Einheit rechnet sich selbst.' },
      { typ: 'rennen', titel: 'Das 100-m-Rennen', anleitung: 'Wer ist zuerst im Ziel? Die Zeit läuft in Echtzeit.', laeufer: [
        { name: 'Fussgängerin', v: 5, symbol: '🚶' }, { name: 'Velofahrer', v: 20, symbol: '🚴' }, { name: 'Usain Bolt (Schnitt)', v: 37.6, symbol: '🏃' }, { name: 'Gepard', v: 100, symbol: '🐆' }
      ], text: 'Usain Bolt lief 2009 die 100 m in **9,58 s** – im Schnitt 10,4 m/s oder 37,6 km/h.' },
      { typ: 'skala', titel: 'Wie schnell ist …? (km/h)', stufen: [
        ['0,005', 'Gartenschnecke'], ['5', 'Fussgängerin'], ['20', 'Velo'], ['44', 'Usain Bolt in der Spitze'], ['100', 'Gepard (kurz)'], ['120', 'Auto auf der Schweizer Autobahn (Höchsttempo)'], ['200', 'Schnellzug im Gotthard-Basistunnel'], ['900', 'Verkehrsflugzeug'], ['1235', 'Schall in der Luft'], ['28 000', 'Raumstation ISS']
      ].map(([w, t], k) => ({ wert: w, text: t, breite: lg(parseFloat(w.replace(/\s/g, '').replace(',', '.'))), farbe: ['#3f9a52', '#6fae4a', '#9cbd3c', '#c6b43a', '#e0a800', '#e08a20', '#e06a20', '#d4501f', '#d42a1f', '#8e1b14'][k] })), text: 'Achtung: Die Balken sind nicht im gleichen Massstab – sonst wäre die Schnecke unsichtbar.' }
    ]},
    { titel: 'Bewegungsarten', exponate: [
      { typ: 'stroboskop', titel: 'Das Stroboskop-Foto', anleitung: 'Ein Auto wird jede Sekunde fotografiert. Vergleiche die Abstände – und die Diagramme darunter.' },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Bewegungsart', 'Was passiert?', 'Beispiel'], zeilen: [['**gleichförmig**', 'Tempo bleibt gleich: in gleichen Zeiten gleich lange Wege', 'Rolltreppe, Förderband, Zug auf gerader Strecke'], ['**beschleunigt**', 'Tempo nimmt zu', 'Auto fährt an der Ampel los, Stein fällt'], ['**verzögert**', 'Tempo nimmt ab (bremsen)', 'Velo rollt aus, Auto bremst vor dem Zebrastreifen']] } }] }
    ]},
    { titel: 'Beschleunigung', exponate: [
      { typ: 'bloecke', titel: 'Wie schnell wird etwas schneller?', bloecke: [
        'Die **Beschleunigung** a sagt, um wie viel sich die Geschwindigkeit **pro Sekunde** ändert.',
        { tabelle: { kopf: ['Formel', 'Einheit', 'Bedeutung'], zeilen: [['**a = Δv : Δt**', 'm/s² (Meter pro Sekunde pro Sekunde)', 'a = 2 m/s² heisst: Jede Sekunde wird man um 2 m/s schneller.']] } },
        { tabelle: { kopf: ['Beispiel', 'Beschleunigung (ca.)'], zeilen: [['Velo fährt an', '1 m/s²'], ['Familienauto: 0 auf 100 km/h in 10 s', '2,8 m/s²'], ['Freier Fall (ohne Luftwiderstand)', '9,81 m/s² – rund 10 m/s²'], ['Rennauto: 0 auf 100 km/h in 2,6 s', '10,7 m/s²']] } },
        { merke: 'Wird etwas **langsamer**, spricht man von **Verzögerung** (negative Beschleunigung). Beim Bremsen eines Autos sind das etwa 5 bis 8 m/s².' }
      ]},
      { typ: 'anhalteweg', titel: 'Der Anhalteweg', anleitung: 'Ein Kind läuft auf die Strasse. Wie weit fährt das Auto, bis es steht?' }
    ]},
    { titel: 'Trägheit', exponate: [
      { typ: 'traegheit', titel: 'Im Bus', anleitung: 'Was passiert mit dem Fahrgast?' },
      { typ: 'bloecke', bloecke: [{ merke: '**Trägheitsgesetz** (Isaac Newton): Ein Körper bleibt in Ruhe oder bewegt sich gleichförmig geradeaus weiter, **solange keine Kraft** auf ihn wirkt. Je grösser die **Masse**, desto grösser die Trägheit.' }] },
      { typ: 'karten', titel: 'Trägheit im Alltag', karten: [
        { symbol: '🍽', vorne: 'Der Tischtuch-Trick', hinten: 'Zieht man das Tischtuch ruckartig weg, bleiben die Teller stehen: Sie sind träge und «wollen» in Ruhe bleiben.' },
        { symbol: '🍅', vorne: 'Die Ketchupflasche', hinten: 'Man schwingt die Flasche nach unten und stoppt abrupt. Der Ketchup ist träge, bewegt sich weiter – und landet auf dem Teller.' },
        { symbol: '🚗', vorne: 'Sicherheitsgurt', hinten: 'Bei einem Unfall stoppt das Auto, dein Körper «will» weiterfliegen. Der Gurt bremst dich mit dem Auto ab.' },
        { symbol: '🔨', vorne: 'Hammerkopf festklopfen', hinten: 'Man schlägt den Stiel auf den Boden. Der Stiel stoppt, der träge Kopf rutscht weiter – fester auf den Stiel.' },
        { symbol: '🪐', vorne: 'Ein Ball im Weltall', hinten: 'Ohne Luft und Reibung bremst nichts: Ein geworfener Ball fliegt immer weiter geradeaus.' }
      ]}
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Video', quelle: 'SRF school', titel: 'Physik am Velo', text: 'Beschleunigung und Geschwindigkeit beim BMX-Rennen', url: 'https://www.srf.ch/sendungen/school/physik-chemie-biologie/physik-am-velo' },
      { art: 'Video', quelle: 'ZDF · musstewissen Physik', titel: 'Rechnen mit Geschwindigkeit und Beschleunigung', url: 'https://www.zdf.de/video/explainer/funk-collection-funk-1066-590/funk-rechnen-mit-geschwindigkeit-und-beschleunigung---physik-musstewissen-106' },
      { art: 'Video', quelle: 'ZDF · musstewissen Physik', titel: 'Gleichmässig beschleunigte Bewegung', url: 'https://www.zdf.de/video/explainer/funk-collection-funk-1066-590/funk-gleichmaessig-beschleunigte-bewegung---physik-musstewissen-100' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Gleichförmige Bewegung', url: 'https://studyflix.de/physik/gleichformige-bewegung-2558' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Das Trägheitsgesetz', text: 'Mit dem Beispiel Busfahren', url: 'https://studyflix.de/physik/tragheitsgesetz-5102' },
      { art: 'Lexikon', quelle: 'Lernhelfer', titel: 'Gleichförmige Bewegungen', url: 'https://www.lernhelfer.de/schuelerlexikon/physik/artikel/gleichfoermige-bewegungen' }
    ]}]}
  ]
};
const kurz = (tabs) => ({ titel: 'Das Wichtigste in Kürze', text: 'Alle Erklärungen und Stationen findest du im Ordner «Erklärungen».', tabs });
const T = erkl.einleitung.tabs, tab = n => T.find(t => t.titel === n);
gesch.einleitung = kurz([{ titel: 'Geschwindigkeit', exponate: [tab('Geschwindigkeit').exponate[0], tab('Geschwindigkeit').exponate[1]] }]);
gleich.einleitung = kurz([{ titel: 'Gleichförmig', exponate: [{ typ: 'bloecke', bloecke: ['Bei einer **gleichförmigen Bewegung** bleibt die Geschwindigkeit gleich. In gleichen Zeiten werden gleich lange Wege zurückgelegt.', { merke: 's = v · t. Im **s-t-Diagramm** ergibt das eine **gerade Linie** durch den Nullpunkt. Je steiler die Linie, desto schneller.' }] }, { typ: 'bild', svg: diagramm({ kurven: [{ f: t => 5 * t, farbe: '#d42a1f', name: 'Velo 5 m/s' }, { f: t => 2 * t, farbe: '#2f63c8', name: 'Fussgänger 2 m/s' }] }) }] }]);
beschl.einleitung = kurz([{ titel: 'Beschleunigung', exponate: [tab('Beschleunigung').exponate[0], tab('Trägheit').exponate[1]] }]);

/* ---------- Übungen ---------- */
const U = (kap, slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-phy-${kap}-${slug}-${niveau}`, fach: 'nt', kapitel: `physik/bewegung/${kap === 'gesch' ? 'geschwindigkeit' : kap === 'gleich' ? 'gleichfoermig' : 'beschleunigt'}`, thema, niveau, titel, art: 'Übung', fragen });

/* ===== Geschwindigkeit ===== */
const GA = 'Geschwindigkeit berechnen', GB = 'Einheiten umrechnen', GC = 'Geschwindigkeit im Alltag';
U('gesch', 'rechnen', GA, 1, 'v = s : t', [
  { typ: 'single', frage: 'Mit welcher Formel berechnest du die Geschwindigkeit?', optionen: ['*v = s : t', 'v = s · t', 'v = t : s', 'v = s + t'] },
  { typ: 'zahl', frage: 'Ein Hund rennt 100 m in 20 s. Wie schnell ist er?', antwort: 5, einheit: 'm/s' },
  { typ: 'zahl', frage: 'Eine Velofahrerin fährt 30 km in 2 Stunden. Wie schnell fährt sie im Durchschnitt?', antwort: 15, einheit: 'km/h' }
]);
U('gesch', 'rechnen', GA, 2, 'Weg, Zeit, Tempo', [
  { typ: 'zahl', frage: 'Dein Schulweg ist 2,4 km lang. Mit dem Velo brauchst du 12 Minuten. Wie schnell fährst du in km/h? (Tipp: 12 min = 0,2 h)', antwort: 12, einheit: 'km/h' },
  { typ: 'luecke', frage: 'Stelle die Formel um.', text: 'Gesucht ist der Weg: s = v {{*·|:|+}} t. Gesucht ist die Zeit: t = s {{*:|·|−}} v.' },
  { typ: 'zahl', frage: 'Ein Zug fährt 3 Stunden lang mit 120 km/h. Wie weit kommt er?', antwort: 360, einheit: 'km' }
]);
U('gesch', 'rechnen', GA, 3, 'Mit dem Zug nach Bern', [
  { typ: 'zahl', frage: 'Die Strecke Zürich–Bern ist rund 120 km lang. Ein Zug fährt im Schnitt 160 km/h. Wie viele Minuten braucht er?', antwort: 45, einheit: 'min' },
  { typ: 'zahl', frage: 'Ein Flugzeug fliegt 2 h 30 min mit 840 km/h. Wie weit fliegt es?', antwort: 2100, einheit: 'km' },
  { typ: 'zahl', frage: 'Licht legt 300 000 km pro Sekunde zurück. Der Mond ist 384 000 km entfernt. Wie viele Sekunden braucht das Licht vom Mond zur Erde? (eine Stelle nach dem Komma)', antwort: 1.3, toleranz: 0.05, einheit: 's' }
]);
U('gesch', 'einheiten', GB, 1, 'km/h und m/s', [
  { typ: 'single', frage: 'Wie rechnest du km/h in m/s um?', optionen: ['*durch 3,6 teilen', 'mal 3,6 rechnen', 'durch 1000 teilen', 'mal 60 rechnen'] },
  { typ: 'zuordnen', frage: 'Was ist gleich schnell?', paare: [['36 km/h', '10 m/s'], ['18 km/h', '5 m/s'], ['72 km/h', '20 m/s'], ['108 km/h', '30 m/s']] }
]);
U('gesch', 'einheiten', GB, 2, 'Die Umrechnungstabelle', [
  { typ: 'tabelle', frage: 'Fülle die Tabelle aus.', kopf: ['Wer?', 'km/h', 'm/s'], zeilen: [['Fussgänger', '[[3,6/3.6]]', '1'], ['Velo', '25,2', '[[7]]'], ['Auto in der Stadt', '[[50,4/50.4]]', '14'], ['Autobahn', '126', '[[35]]']] },
  { typ: 'single', frage: 'Warum ist der Umrechnungsfaktor 3,6?', optionen: ['*Weil 1 h = 3600 s und 1 km = 1000 m sind, und 3600 : 1000 = 3,6.', 'Weil ein Auto 3,6 m lang ist.', 'Das ist einfach so festgelegt.', 'Weil die Erde 3,6-mal grösser ist als der Mond.'] }
]);
U('gesch', 'einheiten', GB, 3, 'Wer ist am schnellsten?', [
  { typ: 'reihenfolge', frage: 'Ordne vom langsamsten zum schnellsten. Achtung, verschiedene Einheiten!', items: ['Schnecke: 1 mm/s', 'Fussgänger: 1,5 m/s', 'Velo: 20 km/h', 'Gepard: 28 m/s', 'Auto: 120 km/h', 'Schall: 343 m/s'] },
  { typ: 'zahl', frage: 'Ein Gepard rennt 28 m/s. Wie viele km/h sind das? (gerundet auf ganze Zahl)', antwort: 101, toleranz: 1, einheit: 'km/h' },
  { typ: 'zahl', frage: 'Ein Tennisball fliegt mit 216 km/h. Wie viele Meter fliegt er in einer Sekunde?', antwort: 60, einheit: 'm' }
]);
U('gesch', 'alltag', GC, 1, 'Schnell und langsam', [
  { typ: 'reihenfolge', frage: 'Ordne vom langsamsten zum schnellsten.', items: ['Schnecke', 'Fussgängerin', 'Velo', 'Auto in der Stadt', 'Schnellzug', 'Flugzeug'] },
  { typ: 'kategorie', frage: 'In welcher Einheit gibt man das sinnvollerweise an?', kategorien: ['km/h', 'm/s'], items: [['Tempo auf der Autobahn', 'km/h'], ['Sprint auf 100 m', 'm/s'], ['Flugzeug', 'km/h'], ['Windgeschwindigkeit beim Segeln', 'm/s'], ['Tempolimit im Dorf', 'km/h']] }
]);
U('gesch', 'alltag', GC, 2, 'Durchschnitt mit Pause', [
  { typ: 'zahl', frage: 'Eine Velotour: 40 km in 2 h, dann 1 h Pause, dann nochmals 20 km in 1 h. Wie hoch ist die Durchschnittsgeschwindigkeit für die ganze Tour (mit Pause)?', antwort: 15, einheit: 'km/h' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Der Tacho zeigt die Momentangeschwindigkeit an.', true], ['Die Durchschnittsgeschwindigkeit ist immer gleich der Höchstgeschwindigkeit.', false, 'Der Durchschnitt ist meist kleiner, weil man auch langsamer fährt oder anhält.'], ['Bei Stillstand ist die Momentangeschwindigkeit 0.', true]] }
]);
U('gesch', 'alltag', GC, 3, 'Der Weltrekord', [
  { typ: 'zahl', frage: 'Usain Bolt lief die 100 m in 9,58 s. Berechne seine Durchschnittsgeschwindigkeit in m/s (zwei Stellen nach dem Komma).', antwort: 10.44, toleranz: 0.01, einheit: 'm/s' },
  { typ: 'zahl', frage: 'Rechne Bolts Durchschnitt in km/h um (eine Stelle nach dem Komma).', antwort: 37.6, toleranz: 0.1, einheit: 'km/h' },
  { typ: 'offen', frage: 'Bolt erreichte in der Spitze etwa 44 km/h, im Durchschnitt aber nur 37,6 km/h. Erkläre den Unterschied.', muster: 'Beim Start steht Bolt still und muss zuerst beschleunigen. Am Anfang ist er also langsamer. Erst später erreicht er seine Höchstgeschwindigkeit von etwa 44 km/h. Die Durchschnittsgeschwindigkeit ist der ganze Weg geteilt durch die ganze Zeit – darum ist sie kleiner als die Spitzengeschwindigkeit.', stichworte: [['start', 'anfang', 'still'], ['beschleunig', 'schneller werden', 'langsam'], ['durchschnitt', 'ganze', 'gesamt', 'mittel'], ['spitze', 'höchst', 'maximal', 'schnellste']] }
]);

/* ===== Gleichförmige Bewegung ===== */
const FA = 'Gleichförmig erkennen', FB = 'Tabellen und Diagramme', FC = 'Rechnen mit s = v · t';
const dG = diagramm({ kurven: [{ f: t => 4 * t }], tMax: 10, yMax: 50 }), dB = diagramm({ kurven: [{ f: t => 0.5 * t * t }], tMax: 10, yMax: 50 }), dR = diagramm({ kurven: [{ f: () => 30 }], tMax: 10, yMax: 50 });
U('gleich', 'erkennen', FA, 1, 'Gleichförmig oder nicht?', [
  { typ: 'single', frage: 'Wann ist eine Bewegung gleichförmig?', optionen: ['*Wenn in gleichen Zeiten gleich lange Wege zurückgelegt werden.', 'Wenn sich etwas im Kreis bewegt.', 'Wenn etwas immer schneller wird.', 'Wenn etwas stillsteht.'] },
  { typ: 'kategorie', frage: 'Ist die Bewegung (ungefähr) gleichförmig?', kategorien: ['gleichförmig', 'nicht gleichförmig'], items: [['Koffer auf dem Förderband', 'gleichförmig'], ['Auto fährt an der Ampel los', 'nicht gleichförmig'], ['Person auf der Rolltreppe', 'gleichförmig'], ['Velo bremst vor dem Rotlicht', 'nicht gleichförmig'], ['Flugzeug in Reiseflughöhe', 'gleichförmig'], ['Ein Stein fällt vom Turm', 'nicht gleichförmig']] }
]);
U('gleich', 'erkennen', FA, 2, 'Diagramme deuten', [
  { typ: 'zuordnen', frage: 'Welches Weg-Zeit-Diagramm passt zu welcher Bewegung?', svgBreit: true, svg: drei([dG, dB, dR]), paare: [['Diagramm A', 'gleichförmige Bewegung'], ['Diagramm B', 'beschleunigte Bewegung'], ['Diagramm C', 'Stillstand']] },
  { typ: 'single', frage: 'Woran erkennst du im s-t-Diagramm eine gleichförmige Bewegung?', optionen: ['*An einer geraden, ansteigenden Linie', 'An einer waagrechten Linie', 'An einer Kurve, die immer steiler wird', 'An einer fallenden Linie'] }
]);
U('gleich', 'erkennen', FA, 3, 'Die Rolltreppe', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Bei einer gleichförmigen Bewegung ist die Beschleunigung null.', true], ['Ein Auto, das mit konstant 50 km/h durch eine Kurve fährt, bewegt sich geradlinig gleichförmig.', false, 'Die Richtung ändert sich, die Bewegung ist also nicht geradlinig.'], ['Im v-t-Diagramm ist eine gleichförmige Bewegung eine waagrechte Linie.', true]] },
  { typ: 'offen', frage: 'Du stehst auf einer Rolltreppe. Für deine Freundin, die daneben steht, bewegst du dich. Für die Person neben dir auf der Rolltreppe stehst du still. Erkläre, wie das sein kann.', muster: 'Ob sich etwas bewegt, hängt vom Beobachter (Bezugspunkt) ab. Gegenüber dem Boden bewege ich mich gleichförmig nach oben. Gegenüber der Person neben mir auf der Rolltreppe verändere ich meinen Ort nicht, also ruhe ich für sie.', stichworte: [['beobacht', 'bezug', 'sicht', 'blick', 'von wo', 'standpunkt'], ['boden', 'freundin', 'aussen', 'daneben'], ['gleich schnell', 'mit', 'ort', 'abstand', 'gleiche', 'nicht verändert']] }
]);
U('gleich', 'tabelle', FB, 1, 'Die Wertetabelle', [
  { typ: 'tabelle', frage: 'Ein Velo fährt gleichförmig mit 5 m/s. Fülle die Tabelle aus.', kopf: ['Zeit t (s)', 'Weg s (m)'], zeilen: [['0', '0'], ['1', '5'], ['2', '[[10]]'], ['4', '[[20]]'], ['10', '[[50]]']] },
  { typ: 'single', frage: 'Was passiert mit dem Weg, wenn sich die Zeit verdoppelt?', optionen: ['*Er verdoppelt sich auch.', 'Er bleibt gleich.', 'Er halbiert sich.', 'Er vervierfacht sich.'] }
]);
U('gleich', 'tabelle', FB, 2, 'Aus dem Diagramm ablesen', [
  { typ: 'zahl', frage: 'Lies ab: Welchen Weg hat der Körper nach 6 Sekunden zurückgelegt?', svg: diagramm({ kurven: [{ f: t => 4 * t }], tMax: 10, yMax: 40, ySchritt: 4 }), antwort: 24, einheit: 'm' },
  { typ: 'zahl', frage: 'Berechne die Geschwindigkeit dieses Körpers.', svg: diagramm({ kurven: [{ f: t => 4 * t }], tMax: 10, yMax: 40, ySchritt: 4 }), antwort: 4, einheit: 'm/s' }
]);
U('gleich', 'tabelle', FB, 3, 'Zwei Linien, zwei Tempi', [
  { typ: 'single', frage: 'Wer ist schneller?', svg: diagramm({ kurven: [{ f: t => 6 * t, farbe: '#d42a1f', name: 'Lea' }, { f: t => 3.5 * t, farbe: '#2f63c8', name: 'Tim' }], tMax: 8, yMax: 48, ySchritt: 6 }), optionen: ['*Lea – ihre Linie ist steiler.', 'Tim – seine Linie ist länger.', 'Beide sind gleich schnell.', 'Das kann man nicht sagen.'] },
  { typ: 'zahl', frage: 'Berechne Leas Geschwindigkeit.', svg: diagramm({ kurven: [{ f: t => 6 * t, farbe: '#d42a1f', name: 'Lea' }, { f: t => 3.5 * t, farbe: '#2f63c8', name: 'Tim' }], tMax: 8, yMax: 48, ySchritt: 6 }), antwort: 6, einheit: 'm/s' },
  { typ: 'zahl', frage: 'Wie viele Meter Vorsprung hat Lea nach 8 Sekunden? (Tim fährt 3,5 m/s)', antwort: 20, einheit: 'm' }
]);
U('gleich', 'rechnen', FC, 1, 's = v · t', [
  { typ: 'zahl', frage: 'Ein Förderband bewegt sich mit 0,5 m/s. Wie weit wird ein Koffer in 30 s transportiert?', antwort: 15, einheit: 'm' },
  { typ: 'zahl', frage: 'Ein Bus fährt 40 km/h. Wie weit kommt er in einer halben Stunde?', antwort: 20, einheit: 'km' }
]);
U('gleich', 'rechnen', FC, 2, 'Treffpunkt', [
  { typ: 'zahl', frage: 'Mia und Noah wohnen 6 km auseinander. Sie fahren gleichzeitig mit dem Velo los, aufeinander zu: Mia mit 15 km/h, Noah mit 21 km/h. Nach wie vielen Minuten treffen sie sich?', antwort: 10, einheit: 'min' },
  { typ: 'zahl', frage: 'Wie viele Kilometer ist Mia bis zum Treffpunkt gefahren? (eine Stelle nach dem Komma)', antwort: 2.5, toleranz: 0.05, einheit: 'km' }
]);
U('gleich', 'rechnen', FC, 3, 'Die Verfolgung', [
  { typ: 'zahl', frage: 'Ben fährt mit dem Velo los: 15 km/h. 20 Minuten später startet seine Schwester mit dem Mofa am gleichen Ort: 30 km/h. Wie viele Kilometer Vorsprung hat Ben, wenn sie startet?', antwort: 5, einheit: 'km' },
  { typ: 'zahl', frage: 'Nach wie vielen Minuten (ab ihrem Start) holt die Schwester Ben ein?', antwort: 20, einheit: 'min' },
  { typ: 'offen', frage: 'Erkläre deinen Lösungsweg für die Verfolgung in Worten.', muster: 'Ben hat 5 km Vorsprung. Die Schwester ist pro Stunde 15 km schneller als Ben (30 − 15). Um 5 km aufzuholen, braucht sie 5 : 15 = 1/3 Stunde, also 20 Minuten.', stichworte: [['vorsprung', '5 km'], ['15', 'schneller', 'unterschied', 'differenz'], ['20', 'drittel', '1/3', 'teilen', ':']] }
]);

/* ===== Beschleunigte und verzögerte Bewegung ===== */
const B1 = 'Was ist Beschleunigung?', B2 = 'Beschleunigung berechnen', B3 = 'Bremsen', B4 = 'v-t-Diagramme lesen', B5 = 'Der Anhalteweg', B6 = 'Fallen und Trägheit';
U('beschl', 'begriff', B1, 1, 'Schneller, langsamer, gleich', [
  { typ: 'kategorie', frage: 'Beschleunigt, verzögert oder gleichförmig?', kategorien: ['beschleunigt', 'verzögert', 'gleichförmig'], items: [['Ein Zug fährt aus dem Bahnhof.', 'beschleunigt'], ['Ein Skifahrer bremst vor dem Lift.', 'verzögert'], ['Ein Auto fährt konstant 80 km/h.', 'gleichförmig'], ['Ein Apfel fällt vom Baum.', 'beschleunigt'], ['Ein Ball rollt auf dem Rasen aus.', 'verzögert'], ['Ein Koffer auf dem Förderband.', 'gleichförmig']] },
  { typ: 'single', frage: 'Was beschreibt die Beschleunigung?', optionen: ['*Wie schnell sich die Geschwindigkeit ändert', 'Wie weit etwas fährt', 'Wie schwer etwas ist', 'Wie lange etwas dauert'] }
]);
U('beschl', 'begriff', B1, 2, 'Die Einheit m/s²', [
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die Beschleunigung a berechnet man mit a = {{*Δv : Δt|Δt : Δv|s · t}}. Ihre Einheit ist {{*m/s²|m/s|km/h}}. a = 3 m/s² heisst: Jede {{*Sekunde|Minute|Stunde}} wird der Körper um 3 m/s schneller. Wird ein Körper langsamer, spricht man von {{*Verzögerung|Trägheit|Reibung}}.' },
  { typ: 'single', frage: 'Ein Auto hat a = 2 m/s² und startet aus dem Stand. Wie schnell ist es nach 1 Sekunde?', optionen: ['*2 m/s', '1 m/s', '4 m/s', '20 m/s'] }
]);
U('beschl', 'begriff', B1, 3, 'Beschleunigung genau betrachtet', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Ein schnelles Auto hat immer eine grosse Beschleunigung.', false, 'Fährt es konstant schnell, ist die Beschleunigung null.'], ['Bremsen ist eine negative Beschleunigung.', true], ['Ein Stein, der fällt, wird jede Sekunde um etwa 10 m/s schneller.', true]] },
  { typ: 'offen', frage: 'Erkläre den Unterschied zwischen Geschwindigkeit und Beschleunigung mit einem Beispiel.', muster: 'Die Geschwindigkeit sagt, wie schnell sich etwas bewegt, z. B. 50 km/h. Die Beschleunigung sagt, wie schnell sich die Geschwindigkeit ändert. Ein Auto, das an der Ampel losfährt, beschleunigt: seine Geschwindigkeit steigt von 0 auf 50 km/h. Fährt es danach konstant 50 km/h, ist die Beschleunigung null.', stichworte: [['geschwindigkeit', 'tempo'], ['änder', 'zunehm', 'schneller werden', 'wechsel'], ['beispiel', 'z. b', 'z.b', 'auto', 'velo', 'zug', 'ampel'], ['null', 'konstant', 'gleich bleib']] }
]);
U('beschl', 'rechnen', B2, 1, 'a = Δv : Δt', [
  { typ: 'zahl', frage: 'Ein Velo wird in 5 s von 0 auf 5 m/s schneller. Wie gross ist die Beschleunigung?', antwort: 1, einheit: 'm/s²' },
  { typ: 'zahl', frage: 'Ein Motorrad beschleunigt in 4 s von 0 auf 20 m/s. Berechne a.', antwort: 5, einheit: 'm/s²' }
]);
U('beschl', 'rechnen', B2, 2, 'Von 0 auf 100', [
  { typ: 'zahl', frage: 'Ein Auto beschleunigt von 0 auf 100 km/h in 10 s. Rechne zuerst 100 km/h in m/s um (gerundet: 27,8 m/s). Wie gross ist a? (eine Stelle nach dem Komma)', antwort: 2.8, toleranz: 0.05, einheit: 'm/s²' },
  { typ: 'zahl', frage: 'Ein Elektroauto schafft 0 auf 100 km/h in 4 s. Wie gross ist seine Beschleunigung? (eine Stelle nach dem Komma)', antwort: 6.9, toleranz: 0.1, einheit: 'm/s²' },
  { typ: 'single', frage: 'Welches Auto hat die grössere Beschleunigung?', optionen: ['*Das Elektroauto, weil es die gleiche Geschwindigkeit in kürzerer Zeit erreicht.', 'Das erste Auto, weil es länger beschleunigt.', 'Beide gleich, weil beide 100 km/h erreichen.', 'Das kann man nicht vergleichen.'] }
]);
U('beschl', 'rechnen', B2, 3, 'Endgeschwindigkeit', [
  { typ: 'zahl', frage: 'Ein Zug fährt mit 10 m/s und beschleunigt 20 s lang mit 0,5 m/s². Wie schnell ist er danach?', antwort: 20, einheit: 'm/s' },
  { typ: 'zahl', frage: 'Ein Flugzeug muss 80 m/s erreichen, um abzuheben. Es beschleunigt mit 2,5 m/s². Wie viele Sekunden braucht es auf der Startbahn?', antwort: 32, einheit: 's' },
  { typ: 'offen', frage: 'Formel 1: 0 auf 100 km/h in 2,6 s. Ein Familienauto: 10 s. Nenne zwei Gründe, warum der Rennwagen so viel stärker beschleunigt.', muster: 'Der Rennwagen hat einen viel stärkeren Motor (mehr Kraft). Ausserdem ist er sehr leicht, hat also wenig Masse und Trägheit. Breite Reifen und Flügel drücken ihn auf die Strasse, damit die Räder nicht durchdrehen.', stichworte: [['motor', 'kraft', 'ps', 'leistung', 'stark'], ['leicht', 'masse', 'gewicht', 'träg'], ['reifen', 'flügel', 'haftung', 'aerodynam', 'grip']] }
]);
U('beschl', 'bremsen', B3, 1, 'Vollbremsung', [
  { typ: 'zahl', frage: 'Ein Auto fährt 20 m/s und steht nach 4 s Bremsen still. Wie gross ist die Verzögerung?', antwort: 5, einheit: 'm/s²' },
  { typ: 'single', frage: 'Was passiert bei einer Verzögerung?', optionen: ['*Die Geschwindigkeit nimmt ab.', 'Die Geschwindigkeit nimmt zu.', 'Die Geschwindigkeit bleibt gleich.', 'Die Richtung ändert sich.'] }
]);
U('beschl', 'bremsen', B3, 2, 'Wie lange bis zum Stillstand?', [
  { typ: 'zahl', frage: 'Ein Velo fährt 8 m/s und bremst mit 2 m/s². Nach wie vielen Sekunden steht es?', antwort: 4, einheit: 's' },
  { typ: 'zahl', frage: 'Ein Zug fährt 30 m/s und bremst mit 0,6 m/s². Wie lange dauert der Bremsvorgang?', antwort: 50, einheit: 's' },
  { typ: 'kategorie', frage: 'Wird der Bremsweg länger oder kürzer?', kategorien: ['länger', 'kürzer'], items: [['nasse Strasse', 'länger'], ['neue Reifen mit tiefem Profil', 'kürzer'], ['höheres Tempo', 'länger'], ['Schnee und Eis', 'länger'], ['trockener Asphalt', 'kürzer']] }
]);
U('beschl', 'bremsen', B3, 3, 'Bremsen auf Eis', [
  { typ: 'offen', frage: 'Auf vereister Strasse ist der Bremsweg viel länger. Erkläre mit den Begriffen Reibung und Trägheit.', muster: 'Das Auto ist träge und will mit seiner Geschwindigkeit weiterfahren. Gebremst wird es nur durch die Reibung zwischen Reifen und Strasse. Auf Eis ist die Reibung sehr klein, darum ist die Verzögerung klein und das Auto rutscht viel weiter, bis es steht.', stichworte: [['reibung', 'haftung', 'grip'], ['träg'], ['eis', 'glatt', 'rutsch'], ['länger', 'weiter', 'klein', 'weniger']] },
  { typ: 'zahl', frage: 'Ein Auto fährt 20 m/s. Auf trockener Strasse verzögert es mit 8 m/s², auf Eis nur mit 2 m/s². Wie viel Mal länger dauert das Bremsen auf Eis?', antwort: 4, einheit: '-mal' }
]);
const vtFahrt = diagramm({ y: 'v', kurven: [{ punkte: [[0, 0], [4, 12], [10, 12], [14, 0], [16, 0]] }], tMax: 16, yMax: 15, tSchritt: 2, ySchritt: 3, yEinheit: 'm/s' });
U('beschl', 'diagramm', B4, 1, 'Formen im v-t-Diagramm', [
  { typ: 'zuordnen', frage: 'Welches Geschwindigkeit-Zeit-Diagramm passt?', svgBreit: true, svg: drei([diagramm({ y: 'v', kurven: [{ f: t => 1.2 * t }], yMax: 15, ySchritt: 3, yEinheit: 'm/s' }), diagramm({ y: 'v', kurven: [{ f: () => 8 }], yMax: 15, ySchritt: 3, yEinheit: 'm/s' }), diagramm({ y: 'v', kurven: [{ f: t => 12 - 1.2 * t }], yMax: 15, ySchritt: 3, yEinheit: 'm/s' })]), paare: [['Diagramm A', 'beschleunigt'], ['Diagramm B', 'gleichförmig'], ['Diagramm C', 'verzögert']] }
]);
U('beschl', 'diagramm', B4, 2, 'Werte ablesen', [
  { typ: 'zahl', frage: 'Lies ab: Wie schnell ist das Fahrzeug nach 4 Sekunden?', svg: vtFahrt, antwort: 12, einheit: 'm/s' },
  { typ: 'zahl', frage: 'Berechne die Beschleunigung in den ersten 4 Sekunden.', svg: vtFahrt, antwort: 3, einheit: 'm/s²' },
  { typ: 'zahl', frage: 'Wie lange (in Sekunden) fährt das Fahrzeug gleichförmig?', svg: vtFahrt, antwort: 6, einheit: 's' }
]);
U('beschl', 'diagramm', B4, 3, 'Eine Fahrt erzählen', [
  { typ: 'reihenfolge', frage: 'Bring die Phasen dieser Fahrt in die richtige Reihenfolge.', svg: vtFahrt, items: ['Das Fahrzeug fährt an und wird schneller.', 'Es fährt mit gleichbleibendem Tempo.', 'Es bremst ab.', 'Es steht still.'] },
  { typ: 'zahl', frage: 'Berechne die Verzögerung beim Bremsen (Sekunde 10 bis 14).', svg: vtFahrt, antwort: 3, einheit: 'm/s²' },
  { typ: 'zahl', frage: 'Wie weit fährt das Fahrzeug in der gleichförmigen Phase?', svg: vtFahrt, antwort: 72, einheit: 'm' }
]);
U('beschl', 'anhalteweg', B5, 1, 'Reaktionsweg', [
  { typ: 'luecke', frage: 'Ergänze.', text: 'Der Anhalteweg besteht aus dem {{*Reaktionsweg|Rückweg|Umweg}} und dem {{*Bremsweg|Gehweg|Radweg}}. Während der Reaktionszeit fährt das Auto noch {{*ungebremst|langsamer|rückwärts}} weiter.' },
  { typ: 'zahl', frage: 'Faustregel: Reaktionsweg = (Tempo ÷ 10) × 3. Wie lang ist der Reaktionsweg bei 50 km/h?', antwort: 15, einheit: 'm' }
]);
U('beschl', 'anhalteweg', B5, 2, 'Anhalteweg berechnen', [
  { typ: 'tabelle', frage: 'Fülle die Tabelle mit den Faustregeln aus. Reaktionsweg = (Tempo ÷ 10) × 3, Bremsweg = (Tempo ÷ 10)².', kopf: ['Tempo', 'Reaktionsweg (m)', 'Bremsweg (m)', 'Anhalteweg (m)'], zeilen: [['30 km/h', '9', '[[9]]', '[[18]]'], ['50 km/h', '[[15]]', '25', '[[40]]'], ['80 km/h', '[[24]]', '[[64]]', '[[88]]']] },
  { typ: 'single', frage: 'Was passiert mit dem Bremsweg, wenn sich das Tempo verdoppelt (z. B. 40 → 80 km/h)?', optionen: ['*Er wird viermal so lang.', 'Er wird doppelt so lang.', 'Er bleibt gleich.', 'Er wird halb so lang.'] }
]);
U('beschl', 'anhalteweg', B5, 3, 'Tempo 30 im Quartier', [
  { typ: 'zahl', frage: 'Ein Kind springt 30 m vor dem Auto auf die Strasse. Mit 50 km/h ist der Anhalteweg 40 m. Wie viele Meter fehlen, um rechtzeitig zu stehen?', antwort: 10, einheit: 'm' },
  { typ: 'offen', frage: 'Viele Gemeinden führen Tempo 30 in Wohnquartieren ein. Begründe mit dem Anhalteweg, warum das Kinder schützt.', muster: 'Bei 30 km/h beträgt der Anhalteweg nur etwa 18 m, bei 50 km/h aber etwa 40 m – mehr als doppelt so viel. Weil der Bremsweg mit dem Quadrat der Geschwindigkeit wächst, kann ein Auto mit Tempo 30 viel früher anhalten. Kommt es doch zu einem Unfall, ist der Aufprall viel schwächer.', stichworte: [['18', 'kürzer', 'früher'], ['40', '50'], ['bremsweg', 'anhalteweg', 'reaktionsweg'], ['quadrat', 'vierfach', 'doppelt', 'mehr als', 'aufprall', 'schwächer']] }
]);
U('beschl', 'fall', B6, 1, 'Träge Körper', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Bremst der Bus, kippen die Fahrgäste nach vorne.', true], ['Fährt der Bus an, kippen die Fahrgäste nach vorne.', false, 'Sie kippen nach hinten, weil sie träge sind.'], ['Ein schwerer Lastwagen ist träger als ein Velo.', true]] },
  { typ: 'single', frage: 'Was besagt das Trägheitsgesetz?', optionen: ['*Ein Körper bleibt in Ruhe oder in gleichförmiger Bewegung, solange keine Kraft wirkt.', 'Schwere Körper fallen schneller.', 'Alles wird von selbst langsamer.', 'Ein Körper bewegt sich immer im Kreis.'] }
]);
U('beschl', 'fall', B6, 2, 'Der freie Fall', [
  { typ: 'zahl', frage: 'Ein Stein fällt aus dem Stand. Er wird jede Sekunde um etwa 10 m/s schneller. Wie schnell ist er nach 3 Sekunden?', antwort: 30, einheit: 'm/s' },
  { typ: 'kategorie', frage: 'Welche Situation erklärt die Trägheit?', kategorien: ['Trägheit beim Anfahren', 'Trägheit beim Bremsen'], items: [['Im startenden Flugzeug wirst du in den Sitz gedrückt.', 'Trägheit beim Anfahren'], ['Beim Aufprall fliegt der Dummy nach vorne.', 'Trägheit beim Bremsen'], ['Beim Tischtuch-Trick bleiben die Teller stehen.', 'Trägheit beim Anfahren'], ['Der Ketchup kommt aus der Flasche, wenn man sie abrupt stoppt.', 'Trägheit beim Bremsen']] },
  { typ: 'single', frage: 'Warum fällt eine Feder langsamer als ein Stein?', optionen: ['*Wegen des Luftwiderstands – im Vakuum fallen beide gleich schnell.', 'Weil die Feder leichter ist und darum immer langsamer fällt.', 'Weil Federn nicht von der Erde angezogen werden.', 'Weil der Stein eine grössere Fläche hat.'] }
]);
U('beschl', 'fall', B6, 3, 'Gurt und Airbag', [
  { typ: 'offen', frage: 'Erkläre mit dem Trägheitsgesetz, warum man im Auto einen Sicherheitsgurt tragen muss – auch auf kurzen Strecken.', muster: 'Bei einem Aufprall stoppt das Auto sehr schnell. Mein Körper ist aber träge und bewegt sich mit der alten Geschwindigkeit weiter nach vorne, bis ihn etwas stoppt, z. B. die Frontscheibe. Der Gurt bremst meinen Körper zusammen mit dem Auto ab und verteilt die Kraft. Schon bei 30 km/h ist der Aufprall gefährlich.', stichworte: [['träg'], ['weiter', 'nach vorne', 'alte geschwindigkeit'], ['stopp', 'brems', 'aufprall', 'unfall'], ['gurt', 'hält', 'zurück', 'bremst']] },
  { typ: 'offen', frage: 'Ein Astronaut wirft im Weltall einen Ball. Was passiert mit dem Ball? Begründe.', muster: 'Der Ball fliegt immer weiter geradeaus mit gleichbleibender Geschwindigkeit. Im Weltall gibt es keine Luft und keine Reibung, die ihn bremst. Nach dem Trägheitsgesetz behält er seinen Bewegungszustand bei, solange keine Kraft wirkt.', stichworte: [['weiter', 'immer', 'geradeaus'], ['gleich', 'konstant', 'gleichförmig'], ['keine luft', 'keine reibung', 'nichts bremst', 'luftwiderstand', 'vakuum', 'keine kraft'], ['träg']] }
]);
})();
