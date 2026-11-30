/* ZoPAmP – Geographie › Alles rund um die Erde
   Eine Weltreise mit 6 Posten auf 6 Kontinenten, je 4 Übungen (Niveaus 1–4).
   Grundlage: Themenheft «Die Erde – unser einzigartiger Planet» (Praktisch & Praxis), Bilder daraus.
   Weltkarte: mapchart.net (Robinson-Projektion), farbige Karte: Robinson-Projektion mit 15°-Gradnetz. */
(() => {
const geo = window.ZOPAMP_FAECHER.find(f => f.id === 'geographie');
const kap = { id: 'rund-um-die-erde', titel: 'Alles rund um die Erde', niveaus: ['Entdecken', 'Forschen', 'Meistern', 'Profi'], aufgaben: [] };
geo.themen.push(kap);

/* ---------- Robinson-Projektion (für Punkte auf den Weltkarten) ---------- */
const RX = [1, .9986, .9954, .99, .9822, .973, .96, .9427, .9216, .8962, .8679, .835, .7986, .7597, .7186, .6732, .6213, .5722, .5322];
const RY = [0, .062, .124, .186, .248, .31, .372, .434, .4958, .5571, .6176, .6769, .7346, .7903, .8435, .8936, .9394, .9761, 1];
const ip = (tab, a) => { const i = Math.min(17, Math.floor(a / 5)), f = a / 5 - i; return tab[i] + (tab[i + 1] - tab[i]) * f; };
const rob = (lat, lon) => [0.8487 * ip(RX, Math.abs(lat)) * lon * Math.PI / 180, 1.3523 * ip(RY, Math.abs(lat)) * Math.sign(lat)];
/* Umkehrung: aus Robinson-Koordinaten wieder Breite und Länge */
const robInv = (x, y) => { const Y = Math.min(1, Math.abs(y) / 1.3523); let i = 0; while (i < 17 && RY[i + 1] < Y) i++;
  const lat = 5 * (i + (Y - RY[i]) / (RY[i + 1] - RY[i])); return [lat * Math.sign(y), x / (0.8487 * ip(RX, lat)) * 180 / Math.PI]; };
/* Leere Weltkarte (mapchart, 3487 × 1756 Pixel im Original) */
const WK = { b: 3487, h: 1756, cx: 1744, cy: 910.5, rx: 610.3, ry: 610.9 };
const wk = (lat, lon) => { const [x, y] = rob(lat, lon); return { x: +((WK.cx + WK.rx * x) / WK.b * 100).toFixed(2), y: +((WK.cy - WK.ry * y) / WK.h * 100).toFixed(2) }; };
/* Farbige Weltkarte (2058 × 1050 Pixel im Original) */
const wf = (lat, lon) => { const [x, y] = rob(lat, lon); return { x: +((1028.5 + 384 * x) / 2058 * 100).toFixed(2), y: +((524.5 - 384 * y) / 1050 * 100).toFixed(2) }; };
window.ZoPAmPRobinson = { rob, robInv, WK };

const BILD = (f, alt, max) => `<img src="assets/erde/${f}" alt="${alt}" loading="lazy"${max ? ` style="max-width:${max}px;margin:0 auto"` : ''}>`;
const WELT = '<img src="assets/erde/weltkarte.png" alt="Weltkarte mit Gradnetz">';
const WELTF = '<img src="assets/erde/welt-farbig.jpg" alt="Farbige Weltkarte">';
const yt = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const wiki = t => `https://de.wikipedia.org/wiki/${t}`;
const F = { rot: '#d42a1f', gold: '#e0a800', tinte: '#111', grau: '#6b6b6b', hell: '#f6f3ec' };
const T = (x, y, t, st = '', a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;

/* ---------- Grafik: Schichten der Atmosphäre ---------- */
function atmoSvg(namen = true) {
  const S = [ // [Name, von km, bis km, y oben, y unten, Farbe]
    ['Exosphäre', '600–10 000 km', 'Übergang zum Weltraum', 20, 96, '#06080f'],
    ['Thermosphäre', '85–600 km', 'Polarlichter, ISS', 96, 196, '#0d1630'],
    ['Mesosphäre', '50–85 km', 'Meteore verglühen', 196, 292, '#18305a'],
    ['Stratosphäre', '12–50 km', 'Ozonschicht', 292, 392, '#2f5f9a'],
    ['Troposphäre', '0–12 km', 'Wetter und Wolken', 392, 492, '#7fb3e0']
  ];
  const sterne = Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 97) % 380 + 70}" cy="${(k * 53) % 150 + 26}" r="${k % 3 ? .8 : 1.4}" fill="#fff" opacity="${k % 2 ? .5 : .9}"/>`).join('');
  return `<svg viewBox="0 0 640 520" role="img" aria-label="Schichten der Atmosphäre">
    <defs><linearGradient id="at-boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b8f3a"/><stop offset="1" stop-color="#4a3a22"/></linearGradient></defs>
    ${S.map(([n, km, info, y1, y2, c]) => `<rect x="60" y="${y1}" width="560" height="${y2 - y1}" fill="${c}"/>`).join('')}${sterne}
    ${S.map(([n, km, info, y1]) => `<line x1="52" y1="${y1}" x2="620" y2="${y1}" stroke="#fff" stroke-opacity=".25"/>`).join('')}
    ${[['10 000 km', 24], ['600 km', 100], ['85 km', 200], ['50 km', 296], ['12 km', 396], ['0 km', 496]].map(([t, y]) => T(56, y, t, 'font-size:10.5px;fill:#444', 'end')).join('')}
    <!-- Exosphäre: Satellit -->
    <g transform="translate(160 56)"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="#c9c9c9"/><rect x="-42" y="-6" width="28" height="12" fill="#2b5aa8" stroke="#8fb0e8"/><rect x="14" y="-6" width="28" height="12" fill="#2b5aa8" stroke="#8fb0e8"/></g>
    <!-- Thermosphäre: ISS und Polarlicht -->
    <path d="M90 175c40-30 70 20 110-6s70-24 110 4" stroke="#3fe08a" stroke-width="9" fill="none" opacity=".55"/><path d="M96 160c40-30 70 20 110-6s70-24 110 4" stroke="#b86fe0" stroke-width="5" fill="none" opacity=".45"/>
    <g transform="translate(250 126)"><rect x="-6" y="-5" width="12" height="10" fill="#ddd"/><path d="M-6 0h-12M6 0h12" stroke="#ddd" stroke-width="2"/><rect x="-38" y="-10" width="20" height="20" fill="#2b5aa8" stroke="#8fb0e8"/><rect x="18" y="-10" width="20" height="20" fill="#2b5aa8" stroke="#8fb0e8"/></g>
    <!-- Mesosphäre: Sternschnuppen -->
    ${[[120, 220], [200, 236], [300, 214]].map(([x, y]) => `<path d="M${x} ${y}l46 34" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/><circle cx="${x + 46}" cy="${y + 34}" r="3" fill="#ffd36b"/>`).join('')}
    <!-- Stratosphäre: Ozonschicht und Wetterballon -->
    <path d="M60 318H620" stroke="#f2c200" stroke-width="4" stroke-dasharray="12 8"/>
    <circle cx="180" cy="350" r="16" fill="#f4a3a3"/><path d="M180 366v14" stroke="#ddd"/><rect x="174" y="380" width="12" height="9" fill="#8e1b14"/>
    <!-- Troposphäre: Wolke, Flugzeug, Berg -->
    <g fill="#fff"><circle cx="120" cy="420" r="14"/><circle cx="138" cy="412" r="18"/><circle cx="158" cy="422" r="13"/><rect x="108" y="420" width="62" height="14" rx="7"/></g>
    <path d="M286 430l34-6 22-18h8l-10 20 24-4 8-8h6l-4 12 4 12h-6l-8-8-24-4 10 20h-8l-22-18-34-6z" fill="#2a3346"/>
    <path d="M70 492l60-74 26 26 40-46 70 94z" fill="#58705a"/><path d="M196 398l16 20-8-2-8 10-6-12z" fill="#fff"/>
    <rect x="60" y="492" width="560" height="18" fill="url(#at-boden)"/>
    ${namen ? S.map(([n, km, info, y1, y2]) => `${T(440, (y1 + y2) / 2 - 6, n, 'font-size:17px;font-weight:700;fill:#fff')}${T(440, (y1 + y2) / 2 + 13, `${km} · ${info}`, 'font-size:11.5px;fill:#e8edf5')}`).join('') : ''}
  </svg>`;
}
/* Zielpunkte der Schichten (in Prozent der Grafik) */
const ATMO = { 'Exosphäre': 11.3, 'Thermosphäre': 28, 'Mesosphäre': 47, 'Stratosphäre': 66, 'Troposphäre': 84.6 };

/* ---------- Grafik: Gezeiten ---------- */
function gezeitenSvg(beschrift = true) {
  return `<svg viewBox="0 0 640 320" role="img" aria-label="Gezeiten: Erde, Wasserhülle und Mond">
    <rect width="640" height="320" rx="10" fill="#05070d"/>
    ${Array.from({ length: 50 }, (_, k) => `<circle cx="${(k * 131) % 630 + 5}" cy="${(k * 71) % 310 + 5}" r="${k % 4 ? .7 : 1.3}" fill="#fff" opacity=".7"/>`).join('')}
    <ellipse cx="230" cy="160" rx="150" ry="104" fill="#3d7fc4" opacity=".55"/>
    <clipPath id="gz-e"><circle cx="230" cy="160" r="92"/></clipPath>
    <image href="assets/erde/erde-all.jpg" x="134" y="64" width="192" height="192" clip-path="url(#gz-e)" preserveAspectRatio="xMidYMid slice"/>
    <circle cx="230" cy="160" r="92" fill="none" stroke="#fff" stroke-opacity=".3"/>
    <image href="assets/erde/mond-voll.jpg" x="530" y="122" width="76" height="76"/>
    <path d="M520 160H396" stroke="#f2c200" stroke-width="3" stroke-dasharray="8 6"/><path d="M396 160l14-8v16z" fill="#f2c200"/>
    ${T(458, 150, 'Anziehungskraft', 'font-size:12px;fill:#f2c200', 'middle')}
    ${beschrift ? `${T(400, 112, 'Flut', 'font-size:16px;font-weight:700;fill:#fff', 'middle')}${T(60, 112, 'Flut', 'font-size:16px;font-weight:700;fill:#fff', 'middle')}${T(230, 40, 'Ebbe', 'font-size:16px;font-weight:700;fill:#fff', 'middle')}${T(230, 296, 'Ebbe', 'font-size:16px;font-weight:700;fill:#fff', 'middle')}${T(568, 222, 'Mond', 'font-size:14px;fill:#ddd', 'middle')}` : ''}
  </svg>`;
}

/* ---------- Grafik: Gradnetz auf der Kugel ---------- */
function kugelSvg(beschrift = true) {
  const cx = 260, cy = 210, r = 170, lat0 = 20 * Math.PI / 180;
  const pt = (la, lo) => { const p = la * Math.PI / 180, l = lo * Math.PI / 180; return [cx + r * Math.cos(p) * Math.sin(l), cy - r * (Math.cos(lat0) * Math.sin(p) - Math.sin(lat0) * Math.cos(p) * Math.cos(l)), Math.sin(lat0) * Math.sin(p) + Math.cos(lat0) * Math.cos(p) * Math.cos(l)]; };
  const linie = (pts, st) => { let d = '', auf = false; pts.forEach(([x, y, v]) => { if (v > 0) { d += `${auf ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; auf = true; } else auf = false; }); return `<path d="${d}" fill="none" ${st}/>`; };
  const breite = la => linie(Array.from({ length: 73 }, (_, k) => pt(la, -180 + k * 5)), la === 0 ? `stroke="${F.rot}" stroke-width="3.5"` : 'stroke="#fff" stroke-opacity=".55" stroke-width="1.3"');
  const laenge = lo => linie(Array.from({ length: 37 }, (_, k) => pt(-90 + k * 5, lo)), lo === 0 ? `stroke="${F.gold}" stroke-width="3.5"` : 'stroke="#fff" stroke-opacity=".55" stroke-width="1.3"');
  const np = pt(90, 0), sp = pt(-90, 0);
  return `<svg viewBox="0 0 640 420" role="img" aria-label="Erdkugel mit Gradnetz">
    <defs><radialGradient id="kg-l" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#4f8fd0"/><stop offset="1" stop-color="#173a63"/></radialGradient></defs>
    <rect width="640" height="420" rx="10" fill="#f6f3ec"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#kg-l)"/>
    ${[-60, -30, 30, 60].map(breite).join('')}${[-90, -60, -30, 30, 60, 90].map(laenge).join('')}${breite(0)}${laenge(0)}
    <circle cx="${np[0]}" cy="${np[1]}" r="6" fill="#fff" stroke="#111" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="2"/>
    ${beschrift ? `${T(np[0] + 14, np[1] + 4, 'Nordpol 90° N', 'font-size:14px;font-weight:700;fill:#111')}${T(cx + r + 12, pt(0, 90)[1] + 5, 'Äquator 0°', `font-size:14px;font-weight:700;fill:${F.rot}`)}${T(cx + 14, cy + r + 30, 'Nullmeridian 0°', 'font-size:14px;font-weight:700;fill:#8a6a00')}` : ''}
  </svg>`;
}
const KUGEL = (() => { const cx = 260, cy = 210, r = 170, lat0 = 20 * Math.PI / 180; const pt = (la, lo) => { const p = la * Math.PI / 180, l = lo * Math.PI / 180; return [(cx + r * Math.cos(p) * Math.sin(l)) / 6.4, (cy - r * (Math.cos(lat0) * Math.sin(p) - Math.sin(lat0) * Math.cos(p) * Math.cos(l))) / 4.2]; }; return { np: pt(90, 0), sp: pt(-90, 0), aeq: pt(0, 55), null: pt(-35, 0), breite: pt(30, -60), laenge: pt(-12, -60) }; })();

/* ---------- Grafik: Keeling-Kurve (CO₂ am Mauna Loa, Jahresmittel, NOAA) ---------- */
const CO2 = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2024, 425]];
function keelingSvg() {
  const X = j => 70 + (j - 1960) / 64 * 520, Y = v => 270 - (v - 300) / 140 * 230;
  return `<svg viewBox="0 0 640 320" role="img" aria-label="CO2-Gehalt der Luft am Mauna Loa 1960 bis 2024">
    <rect width="640" height="320" rx="10" fill="#fbfaf6"/>
    ${[300, 340, 380, 420].map(v => `<line x1="70" y1="${Y(v)}" x2="600" y2="${Y(v)}" stroke="#ddd"/>${T(62, Y(v) + 4, v, 'font-size:12px;fill:#555', 'end')}`).join('')}
    ${[1960, 1980, 2000, 2020].map(j => `${T(X(j), 292, j, 'font-size:12px;fill:#555', 'middle')}`).join('')}
    <path d="M70 270H600M70 270V30" stroke="#111" stroke-width="1.5"/>
    <polyline points="${CO2.map(([j, v]) => `${X(j)},${Y(v)}`).join(' ')}" fill="none" stroke="${F.rot}" stroke-width="3.5"/>
    ${CO2.map(([j, v]) => `<circle cx="${X(j)}" cy="${Y(v)}" r="5" fill="${F.rot}"/>${T(X(j), Y(v) - 11, v, 'font-size:12px;font-weight:700;fill:#111', 'middle')}`).join('')}
    ${T(74, 22, 'CO₂ in ppm (Teilchen pro Million Luftteilchen)', 'font-size:12px;fill:#111')}
    ${T(600, 312, 'Jahresmittel, gerundet · Quelle: NOAA', 'font-size:10.5px;fill:#777', 'end')}
  </svg>`;
}

/* ---------- Bildstreifen ---------- */
const MOND = { neu: 'mond-neu.jpg', zu: 'mond-zu.jpg', voll: 'mond-voll.jpg', ab: 'mond-ab.jpg' };
const mondStreifen = reihe => `<svg viewBox="0 0 800 250" role="img" aria-label="Vier Mondphasen"><rect width="800" height="250" rx="10" fill="#05070d"/>${reihe.map((k, i) => `<image href="assets/erde/${MOND[k]}" x="${20 + i * 200}" y="12" width="160" height="160"/><text x="${24 + i * 200}" y="30" style="font:700 18px Archivo,sans-serif;fill:#f2c200">${String.fromCharCode(65 + i)}</text>`).join('')}</svg>`;
const plattenStreifen = reihe => `<svg viewBox="0 0 900 290" role="img" aria-label="Drei Plattenbewegungen"><rect width="900" height="290" rx="10" fill="#fff"/>${reihe.map((k, i) => `<image href="assets/erde/${k}.jpg" x="${12 + i * 296}" y="8" width="280" height="230"/><text x="${20 + i * 296}" y="30" style="font:700 20px Archivo,sans-serif;fill:#111">${String.fromCharCode(65 + i)}</text>`).join('')}</svg>`;

/* ---------- Die Reise ---------- */
kap.ausstellung = {
  plan: 'globus', textur: 'assets/erde/textur.jpg',
  titel: 'Alles rund um die Erde', vonText: 'Eine Weltreise mit Prof. Dr. Ignaz Isobar',
  untertitel: 'Sechs Posten auf sechs Kontinenten – vom Sonnensystem bis zum Gradnetz.',
  professor: 'Prof. Dr. Ignaz Isobar', raumWort: 'Posten', halleWort: 'Zurück zum Globus', passTitel: 'Dein Reisepass', tippTitel: 'Reisetipp des Professors', auftragTitel: 'Aufträge für unterwegs', uebungenTitel: 'Übungen an diesem Posten',
  begruessung: 'Koffer gepackt? Wir reisen einmal um die **ganze Erde**: von der Wüste in Chile bis zum Punkt **0° / 0°** vor Afrika. An jedem Posten warten **vier Übungen** – von ★ bis ★★★★. Drehe den Globus und wähle dein erstes Ziel.',
  niveauText: '★ Entdecken · ★★ Forschen · ★★★ Meistern · ★★★★ Profi.',
  raeume: [
  /* ===== Posten 1: Sonnensystem ===== */
  { id: 'erde-sonnensystem', nr: 1, kurz: 'Sternwarte', symbol: 'sonne', farbe: '#e0a800', lat: -24.6, lon: -70.4, ort: 'Atacama-Wüste, Chile', kontinent: 'Südamerika',
    titel: 'Das Sonnensystem', untertitel: 'In der trockensten Wüste der Welt ist der Nachthimmel besonders klar.',
    intro: 'Willkommen in der **Atacama-Wüste**! Hier stehen die grössten Teleskope der Welt. Heute schauen wir nach oben: Wo im Weltall liegt eigentlich unsere Erde?',
    exponate: [
      { typ: 'bild', titel: 'Unsere Nachbarn', svg: BILD('sonnensystem.jpg', 'Die Sonne und die acht Planeten'), text: 'Links die **Sonne**, dann **Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus** und **Neptun**. Die Grössen stimmen ungefähr – die Abstände sind in Wirklichkeit viel grösser.' },
      { typ: 'bloecke', titel: 'Kurz erklärt', bloecke: [
        { liste: ['Die **Sonne** ist ein Stern. Sie leuchtet selbst und erzeugt Licht und Wärme durch **Kernfusion**.', '**Acht Planeten** kreisen auf Umlaufbahnen um die Sonne. Merkur bis Mars sind **Gesteinsplaneten**, Jupiter bis Neptun **Gasplaneten**.', 'Zum Sonnensystem gehören auch **Monde, Asteroiden, Kometen** und **Zwergplaneten** wie Pluto.', 'Die Erde liegt in der **habitablen Zone**: Hier kann Wasser **flüssig** sein.'] },
        { merke: 'Merksatz: **M**ein **V**ater **e**rklärt **m**ir **j**eden **S**onntag **u**nseren **N**achthimmel.' }
      ] },
      { typ: 'skala', titel: 'Wie weit weg von der Sonne?', anleitung: 'Mittlere Entfernung in Millionen Kilometern (gerundet).', stufen: [
        ['Merkur', 58], ['Venus', 108], ['Erde', 150], ['Mars', 228], ['Jupiter', 778], ['Saturn', 1430], ['Uranus', 2870], ['Neptun', 4500]
      ].map(([n, d]) => ({ wert: n, breite: Math.max(1.5, d / 45), farbe: d < 300 ? '#b07a4a' : '#e0a800', text: `${d.toLocaleString('de-CH')} Mio. km` })) },
      { typ: 'karten', titel: 'Rekorde im Sonnensystem', anleitung: 'Klicke auf eine Karte, um sie umzudrehen.', karten: [
        { symbol: '☀', vorne: 'Wie alt ist die Sonne?', hinten: 'Rund **4,6 Milliarden Jahre**.' },
        { symbol: '♃', vorne: 'Welcher Planet ist der grösste?', hinten: '**Jupiter** – über 1300 Erden hätten in ihm Platz.' },
        { symbol: '♆', vorne: 'Wie lange braucht Neptun für eine Runde um die Sonne?', hinten: 'Rund **165 Erdjahre**.' },
        { symbol: '☄', vorne: 'Warum haben Kometen einen Schweif?', hinten: 'Kommen sie der Sonne nahe, verdampft **Eis** – Gas und Staub bilden einen leuchtenden Schweif.' }
      ] }
    ],
    tipp: 'In der Atacama regnet es an manchen Orten jahrelang nicht. Keine Wolken, kaum Licht von Städten – darum sieht man hier so viele Sterne.',
    links: [
      { art: 'Video', quelle: 'SRF Kids', titel: 'Sonnensystem: Wie ist es aufgebaut?', text: 'Öffnet die Suche auf YouTube.', url: yt('Sonnensystem Wie ist es aufgebaut SRF Kids') },
      { art: 'Video', quelle: 'ZDF goes Schule', titel: 'Unsere Erde: einzigartige Lebensbedingungen', text: 'Öffnet die Suche auf YouTube.', url: yt('Unsere Erde einzigartige Lebensbedingungen ZDF goes Schule') },
      { art: 'Interaktiv', quelle: 'NASA (Englisch)', titel: 'Eyes on the Solar System', text: 'Fliege selbst durch das Sonnensystem.', url: 'https://eyes.nasa.gov/apps/solar-system/' },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Habitable Zone', url: wiki('Habitable_Zone') }
    ] },
  /* ===== Posten 2: Mond ===== */
  { id: 'erde-mond', nr: 2, kurz: 'Startrampe', symbol: 'planet', farbe: '#6b6b6b', lat: 28.5, lon: -80.6, ort: 'Cape Canaveral, USA', kontinent: 'Nordamerika',
    titel: 'Der Mond', untertitel: 'Von hier startete 1969 die Rakete von Apollo 11.',
    intro: 'Wir stehen in **Cape Canaveral** in Florida. Von hier flogen 1969 die ersten Menschen zum Mond. Neil Armstrong betrat ihn als Erster.',
    exponate: [
      { typ: 'mondphasen', titel: 'Der Mondkalender', anleitung: 'Schiebe den Regler: So sieht der Mond an jedem Tag aus. Links siehst du die Lage von oben.' },
      { typ: 'zahlen', titel: 'Der Mond in Zahlen', zahlen: [
        { zahl: '384 400 km', text: 'beträgt der mittlere Abstand zur Erde.' },
        { zahl: '29,5 Tage', text: 'dauert es von Neumond zu Neumond.' },
        { zahl: '+120 / −150 °C', text: 'Ohne **Atmosphäre** wird es tagsüber heiss und nachts eiskalt.' },
        { zahl: '1969', text: 'landete **Apollo 11**: der erste Mensch auf dem Mond.' }
      ] },
      { typ: 'bild', titel: 'Wie der Mond entstand', svg: BILD('theia.jpg', 'Riesenimpakt: Theia prallt auf die Erde'), text: '**Riesenimpakt-Hypothese:** Vor rund 4,5 Milliarden Jahren prallte ein marsgrosser Himmelskörper (**Theia**) auf die junge Erde. Aus den Trümmern bildete sich der Mond.' },
      { typ: 'bild', titel: 'Ebbe und Flut', svg: gezeitenSvg(), text: 'Der Mond zieht mit seiner **Schwerkraft** am Wasser der Ozeane. Auf der Seite zum Mond und auf der gegenüberliegenden Seite steigt das Wasser: **Flut**. Dazwischen sinkt es: **Ebbe**. (Grafik stark vereinfacht)' }
    ],
    tipp: 'Der Mond zeigt uns immer **dieselbe Seite**. Er dreht sich genau einmal um sich selbst, während er einmal um die Erde kreist. Man nennt das **gebundene Rotation**.',
    links: [
      { art: 'Video', quelle: 'logo!', titel: 'Der Mond und seine Wirkung', text: 'Öffnet die Suche auf YouTube.', url: yt('Der Mond und seine Wirkung logo') },
      { art: 'Video', quelle: 'Terra X', titel: 'So ist der Mond wirklich entstanden!', text: 'Öffnet die Suche auf YouTube.', url: yt('So ist der Mond wirklich entstanden Terra X') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Apollo 11', text: 'Die erste Mondlandung 1969.', url: wiki('Apollo_11') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Mondphase', url: wiki('Mondphase') }
    ] },
  /* ===== Posten 3: Aufbau der Erde und Plattentektonik ===== */
  { id: 'erde-aufbau', nr: 3, kurz: 'Grabenbruch', symbol: 'berge', farbe: '#d42a1f', lat: 64.3, lon: -21.1, ort: 'Þingvellir, Island', kontinent: 'Europa',
    titel: 'Der Aufbau der Erde und die Plattentektonik', untertitel: 'In Island kannst du zwischen zwei Erdplatten hindurchspazieren.',
    intro: 'Willkommen in **Island**! Hier driften die Nordamerikanische und die Eurasische Platte auseinander – jedes Jahr um rund **2 cm**. Doch was liegt unter unseren Füssen?',
    exponate: [
      { typ: 'bildanalyse', titel: 'Eine Reise ins Erdinnere', anleitung: 'Klicke auf die Nummern im Bild.', svg: BILD('erdaufbau.jpg', 'Schnitt durch die Erde'), punkte: [
        { x: 22, y: 36, titel: 'Erdkruste', text: 'Die dünnste Schicht – darauf leben wir. Die **kontinentale Kruste** besteht vor allem aus Granit, die **ozeanische Kruste** aus Basalt.' },
        { x: 89, y: 30, titel: 'Oberer Erdmantel', text: 'Zähflüssiges Gestein, **1000–1400 °C**. Hier bewegt sich das Gestein ganz langsam (**Mantelkonvektion**) – der Motor der Plattentektonik.' },
        { x: 78, y: 62, titel: 'Unterer Erdmantel', text: 'Fester, aber rund **2000 °C** heiss. Der ganze Mantel macht rund **84 %** des Erdvolumens aus.' },
        { x: 67, y: 50, titel: 'Äusserer Kern', text: '**Flüssig**, 3000–5000 °C, aus Eisen und Nickel. Seine Bewegung erzeugt das **Magnetfeld** der Erde.' },
        { x: 56, y: 50, titel: 'Innerer Kern', text: 'Rund **5000–6000 °C** heiss und trotzdem **fest** – wegen des riesigen Drucks.' }
      ] },
      { typ: 'umschalter', titel: 'Drei Plattenbewegungen', anleitung: 'Schalte zwischen den Bewegungen um.', optionen: [
        { knopf: 'aufeinander zu', svg: BILD('konvergent.jpg', 'Konvergierende Platten', 460), text: '**Konvergierend:** Die Platten stossen zusammen. Es entstehen **Gebirge** (z. B. die Alpen), **Vulkane** und Erdbeben.' },
        { knopf: 'voneinander weg', svg: BILD('divergent.jpg', 'Divergierende Platten', 460), text: '**Divergierend:** Die Platten entfernen sich. Magma steigt auf, es bildet sich neuer Meeresboden – oft mit **Unterwasservulkanen** und Grabenbrüchen, z. B. in **Island**.' },
        { knopf: 'aneinander vorbei', svg: BILD('transform.jpg', 'Transformierende Platten', 460), text: '**Transformierend:** Die Platten gleiten seitlich aneinander vorbei. Dort gibt es oft **starke Erdbeben**, z. B. an der San-Andreas-Verwerfung in Kalifornien.' }
      ] },
      { typ: 'bild', titel: 'Die grossen Platten', svg: BILD('platten.jpg', 'Karte der Erdplatten'), text: 'Die Erdkruste ist in grosse **Platten** zerbrochen. Sie treiben auf dem zähflüssigen Mantel – nur wenige **Zentimeter pro Jahr**.' },
      { typ: 'bild', titel: 'Das Magnetfeld als Schutzschild', svg: BILD('magnetfeld.jpg', 'Magnetfeld der Erde lenkt den Sonnenwind ab'), text: 'Das Magnetfeld lenkt den **Sonnenwind** um die Erde herum und schützt so die Atmosphäre. Dem Mars fehlt dieser Schutz.' }
    ],
    tipp: 'Niemand kann bis zum Erdkern bohren: Das tiefste Bohrloch der Welt (Kola-Bohrung, Russland) ist nur gut **12 km** tief – der Erdkern beginnt erst in rund **2900 km** Tiefe.',
    links: [
      { art: 'Video', quelle: 'Quarks', titel: 'Erdbeben-Gebiete: Wo die Erde häufig bebt', text: 'Öffnet die Suche auf YouTube.', url: yt('Erdbeben-Gebiete Wo die Erde häufig bebt Quarks') },
      { art: 'Daten', quelle: 'Schweizerischer Erdbebendienst', titel: 'Aktuelle Erdbeben in der Schweiz', url: 'https://www.seismo.ethz.ch' },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Kola-Bohrung', text: 'Das tiefste Loch der Welt.', url: wiki('Kola-Bohrung') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Þingvellir', url: wiki('%C3%9Eingvellir') }
    ] },
  /* ===== Posten 4: Kontinente ===== */
  { id: 'erde-kontinente', nr: 4, kurz: 'Grenzstein', symbol: 'flagge', farbe: '#3f9a52', lat: 56.8, lon: 60.6, ort: 'Ural bei Jekaterinburg, Russland', kontinent: 'Asien',
    titel: 'Die Kontinente', untertitel: 'Am Ural kannst du mit einem Bein in Europa und mit dem anderen in Asien stehen.',
    intro: 'Hier im **Ural** steht ein Grenzstein zwischen **Europa und Asien**. Wie viele Kontinente gibt es – und warum bewegen sie sich?',
    exponate: [
      { typ: 'bildanalyse', breit: true, titel: 'Sieben Kontinente', anleitung: 'Klicke auf die Nummern auf der Karte.', svg: WELTF, punkte: [
        ['Asien', 50, 95, 'Der **grösste** und **bevölkerungsreichste** Kontinent: rund 44 Mio. km² und fast 60 % aller Menschen.'],
        ['Afrika', 5, 20, 'Der **zweitgrösste** Kontinent. Der Äquator verläuft mitten hindurch.'],
        ['Nordamerika', 45, -100, 'Mit Südamerika durch eine schmale **Landbrücke** (Mittelamerika) verbunden.'],
        ['Südamerika', -12, -58, 'Hier liegt der grösste Regenwald der Erde, der Amazonas-Regenwald.'],
        ['Antarktis', -80, 30, 'Fast ganz mit **Eis** bedeckt. Hier leben keine Menschen dauerhaft.'],
        ['Europa', 50, 15, 'Klein, aber mit **sehr vielen Ländern**. Geologisch bildet Europa mit Asien eine Landmasse: **Eurasien**.'],
        ['Ozeanien', -25, 134, 'Der **kleinste** Kontinent: Australien und viele Inseln im Pazifik.']
      ].map(([titel, la, lo, text]) => ({ ...wf(la, lo), titel, text })) },
      { typ: 'skala', titel: 'Wie gross sind die Kontinente?', anleitung: 'Fläche in Millionen km² (gerundet).', stufen: [['Asien', 44.6], ['Afrika', 30.3], ['Nordamerika', 24.7], ['Südamerika', 17.8], ['Antarktis', 14.2], ['Europa', 10.2], ['Ozeanien', 8.5]].map(([n, a]) => ({ wert: n, breite: a / 44.6 * 100, farbe: '#3f9a52', text: `${String(a).replace('.', ',')} Mio. km²` })) },
      { typ: 'bloecke', titel: 'Die Kontinente wandern', bloecke: [
        'Vor rund **300 Millionen Jahren** hingen alle Kontinente zusammen: der Superkontinent **Pangaea**. Er zerbrach, und die Teile drifteten auseinander.',
        'Der Forscher **Alfred Wegener** stellte 1912 die Theorie der **Kontinentalverschiebung** auf. Ein Hinweis: Die Küsten von Südamerika und Afrika passen wie Puzzleteile zusammen.',
        { merke: 'Die Kontinente bewegen sich heute noch – etwa **2 bis 5 cm pro Jahr**. Das ist ungefähr so schnell, wie deine Fingernägel wachsen.' }
      ] }
    ],
    tipp: 'Die Ozeane trennen die Kontinente. Der **Pazifik** ist der grösste und tiefste Ozean – grösser als alle Landflächen zusammen.',
    links: [
      { art: 'Video', quelle: 'YouTube', titel: 'Kontinentaldrift einfach erklärt', text: 'Öffnet die Suche auf YouTube.', url: yt('Kontinentaldrift Pangaea einfach erklärt') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Pangaea', url: wiki('Pangaea') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Alfred Wegener', url: wiki('Alfred_Wegener') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Kontinent', url: wiki('Kontinent') }
    ] },
  /* ===== Posten 5: Atmosphäre ===== */
  { id: 'erde-atmosphaere', nr: 5, kurz: 'Messstation', symbol: 'wolke', farbe: '#2f5f9a', lat: 19.5, lon: -155.6, ort: 'Mauna Loa, Hawaii', kontinent: 'Ozeanien',
    titel: 'Die Atmosphäre', untertitel: 'Auf dem Vulkan Mauna Loa wird seit 1958 gemessen, wie viel CO₂ in der Luft ist.',
    intro: 'Aloha aus **Hawaii**! Auf 3400 m über Meer misst diese Station die Luft der ganzen Erde. Die Lufthülle ist dünn – aber ohne sie gäbe es kein Leben.',
    exponate: [
      { typ: 'bildanalyse', titel: 'Fünf Schichten', anleitung: 'Klicke auf die Nummern. (Höhen vereinfacht und nicht massstabsgetreu)', svg: atmoSvg(true), punkte: [
        { x: 30, y: 84, titel: 'Wetter', text: 'In der **Troposphäre** (0–12 km) gibt es Wolken, Regen und Wind. Hier fliegen auch die Flugzeuge.' },
        { x: 50, y: 61.2, titel: 'Ozonschicht', text: 'Die **Ozonschicht** in der Stratosphäre filtert die gefährliche **UV-Strahlung** der Sonne.' },
        { x: 36, y: 49, titel: 'Sternschnuppen', text: 'In der **Mesosphäre** verglühen die meisten Meteore – wir sehen Sternschnuppen.' },
        { x: 42, y: 24, titel: 'Raumstation ISS', text: 'Die ISS kreist in rund 400 km Höhe in der **Thermosphäre**. Hier entstehen auch die **Polarlichter**.' },
        { x: 25, y: 11, titel: 'Satellit', text: 'In der **Exosphäre** gibt es fast keine Luft mehr. Sie geht in den Weltraum über.' }
      ] },
      { typ: 'zahlen', titel: 'Woraus besteht Luft?', zahlen: [
        { zahl: '78 %', text: '**Stickstoff**' }, { zahl: '21 %', text: '**Sauerstoff** – den brauchen wir zum Atmen.' }, { zahl: '1 %', text: 'andere Gase, z. B. Argon und **Kohlendioxid (CO₂)**.' }, { zahl: '−18 °C', text: 'wäre es im Durchschnitt auf der Erde ohne Treibhauseffekt.' }
      ] },
      { typ: 'bild', titel: 'Der Treibhauseffekt', svg: BILD('treibhaus.jpg', 'Treibhauseffekt: Sonnenstrahlen und Wärmestrahlung', 520), text: 'Gase wie **CO₂** und Methan lassen das Sonnenlicht durch, halten aber einen Teil der Wärme zurück. Der **natürliche** Treibhauseffekt macht die Erde bewohnbar. Durch das Verbrennen von Kohle, Erdöl und Erdgas wird er **verstärkt** – die Erde erwärmt sich.' },
      { typ: 'bild', titel: 'Die Messkurve vom Mauna Loa', svg: keelingSvg(), text: 'Diese Kurve heisst **Keeling-Kurve**, nach dem Forscher Charles David Keeling. Vor der Industrialisierung lag der Wert bei rund **280 ppm**.' }
    ],
    tipp: 'Je höher du steigst, desto **dünner** wird die Luft. Auf dem Mount Everest (8849 m) brauchen viele Bergsteigerinnen und Bergsteiger zusätzlichen Sauerstoff.',
    links: [
      { art: 'Video', quelle: 'Studyflix', titel: 'Atmosphäre: das Wichtigste einfach erklärt', text: 'Öffnet die Suche auf YouTube.', url: yt('Atmosphäre das Wichtigste einfach erklärt Studyflix') },
      { art: 'Daten', quelle: 'NOAA (Englisch)', titel: 'Aktuelle CO₂-Werte vom Mauna Loa', url: 'https://gml.noaa.gov/ccgg/trends/' },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Erdatmosphäre', url: wiki('Erdatmosph%C3%A4re') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Keeling-Kurve', url: wiki('Keeling-Kurve') }
    ] },
  /* ===== Posten 6: Gradnetz ===== */
  { id: 'erde-gradnetz', nr: 6, kurz: 'Null Island', symbol: 'achse', farbe: '#111', lat: 0, lon: 0, ort: 'Golf von Guinea, 0° / 0°', kontinent: 'Afrika',
    titel: 'Das Gradnetz der Erde', untertitel: 'Hier kreuzen sich Äquator und Nullmeridian – mitten im Meer vor Afrika.',
    intro: 'Letzter Posten! Wir schaukeln auf einem Boot bei **0° Nord und 0° Ost**. Hier schneiden sich die zwei wichtigsten Linien des Gradnetzes.',
    exponate: [
      { typ: 'bild', titel: 'Das Netz um die Kugel', svg: kugelSvg(true), text: '**Breitengrade** verlaufen waagrecht, parallel zum **Äquator** (0°). Man zählt bis 90° Nord und 90° Süd. **Längengrade** (Meridiane) verlaufen von Pol zu Pol. Man zählt vom **Nullmeridian** (0°, durch Greenwich in London) bis 180° Ost und 180° West.' },
      { typ: 'bloecke', titel: 'Koordinaten lesen', bloecke: [
        { liste: ['Zuerst den **Breitengrad** mit N oder S, dann den **Längengrad** mit E (Ost) oder W.', 'Beispiel: **Bern** liegt auf ungefähr **47° N / 7° E**.', 'Ein Breitengrad entspricht rund **111 km**. Für genauere Angaben teilt man einen Grad in 60 Minuten.'] },
        { merke: 'Himmelsrichtungen im Uhrzeigersinn: **N**ie **o**hne **S**eife **w**aschen – Norden, Osten, Süden, Westen.' }
      ] },
      { typ: 'koordinatenfinder', titel: 'Der Koordinatenfinder', anleitung: 'Klicke irgendwo auf die Karte: Du siehst die Koordinaten. Im Suchspiel suchst du eine Stadt nur mit ihren Koordinaten.', orte: [
        ['Bern', 47, 7], ['Madrid', 40, -4], ['Dakar', 15, -17], ['Brasília', -16, -48], ['Neu-Delhi', 29, 77], ['Jakarta', -6, 107], ['Mexiko-Stadt', 19, -99], ['Buenos Aires', -35, -58], ['Teheran', 36, 51], ['Reykjavík', 64, -22], ['Canberra', -35, 149], ['Ottawa', 45, -76], ['Tokio', 36, 140], ['Kapstadt', -34, 18], ['Nairobi', -1, 37], ['Lima', -12, -77]
      ] },
      { typ: 'bild', titel: 'Orientierung ohne GPS', svg: BILD('kompass.jpg', 'Kompass', 280), text: 'Früher halfen die **Sonne** (Aufgang im Osten, mittags im Süden, Untergang im Westen), der **Polarstern** im Norden und der **Kompass**.' }
    ],
    tipp: 'Der Äquator ergibt sich aus der Drehung der Erde. Der Nullmeridian dagegen wurde **1884** von Menschen festgelegt – genauso gut hätte er durch Paris laufen können.',
    links: [
      { art: 'Video', quelle: 'Studyflix', titel: 'Gradnetz der Erde: Koordinaten und mehr!', text: 'Öffnet die Suche auf YouTube.', url: yt('Gradnetz der Erde Koordinaten und mehr Studyflix') },
      { art: 'Karte', quelle: 'swisstopo', titel: 'map.geo.admin.ch', text: 'Finde die Koordinaten deines Wohnorts (Rechtsklick auf die Karte).', url: 'https://map.geo.admin.ch' },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Geographische Koordinaten', url: wiki('Geographische_Koordinaten') },
      { art: 'Lexikon', quelle: 'Wikipedia', titel: 'Null Island', url: wiki('Null_Island') }
    ] }
  ]
};

/* ====================== Übungen ====================== */
const U = (raum, niveau, titel, kurz, fragen) => window.ZOPAMP_AUFGABE({
  id: `geo-erde-${raum}-${niveau}`, fach: 'geographie', kapitel: 'rund-um-die-erde', raum: `erde-${raum}`,
  thema: kap.ausstellung.raeume.find(r => r.id === `erde-${raum}`).titel, niveau, titel, kurz, art: 'Posten-Übung', fragen
});

/* ----- Posten 1: Sonnensystem ----- */
U('sonnensystem', 1, 'Planetenparade', 'Planeten benennen und ordnen', [
  { typ: 'platzieren', frage: 'Setze die Namen der Planeten an die richtige Stelle. Achtung: Drei Begriffe bleiben übrig!', breit: true, gross: true, bild: BILD('sonnensystem.jpg', 'Sonnensystem ohne Beschriftung'),
    ziele: [{ name: 'Merkur', x: 9.5, y: 50 }, { name: 'Erde', x: 19.1, y: 50 }, { name: 'Jupiter', x: 39.6, y: 50 }, { name: 'Saturn', x: 64.3, y: 50 }, { name: 'Neptun', x: 94.1, y: 50, s: 'l' }], extra: ['Venus', 'Mars', 'Pluto'] },
  { typ: 'kategorie', frage: 'Ordne die Himmelskörper zu.', kategorien: ['Gesteinsplanet', 'Gasplanet', 'kein Planet'], items: [
    ['Merkur', 'Gesteinsplanet'], ['Jupiter', 'Gasplanet'], ['Sonne', 'kein Planet'], ['Erde', 'Gesteinsplanet'], ['Saturn', 'Gasplanet'], ['Mond', 'kein Planet'], ['Mars', 'Gesteinsplanet'], ['Uranus', 'Gasplanet'], ['Asteroid', 'kein Planet']] }
]);
U('sonnensystem', 2, 'Der Merksatz', 'Reihenfolge und Merksatz', [
  { typ: 'reihenfolge', frage: 'Ordne die Planeten von der Sonne aus nach aussen.', items: ['Merkur', 'Venus', 'Erde', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'] },
  { typ: 'luecke', frage: 'Ergänze den Merksatz mit den richtigen Planeten.', text: 'Mein ({{*Merkur|Mars|Mond}}) Vater ({{*Venus|Uranus}}) erklärt (Erde) mir ({{*Mars|Merkur}}) jeden ({{*Jupiter|Saturn}}) Sonntag ({{*Saturn|Sonne}}) unseren ({{*Uranus|Venus}}) Nachthimmel ({{*Neptun|Nordstern}}).' },
  { typ: 'multi', frage: 'Was gehört zum Sonnensystem? Wähle alle richtigen Antworten.', optionen: ['*Planeten', '*Monde', '*Kometen', '*Asteroiden', '*der Zwergplanet Pluto', 'andere Galaxien', 'alle Sterne am Nachthimmel'] }
]);
U('sonnensystem', 3, 'Mit Lichtgeschwindigkeit', 'Rechnen mit Licht und Entfernungen', [
  { typ: 'zahl', frage: 'Licht legt rund 300 000 km pro Sekunde zurück. Die Sonne ist 150 000 000 km von der Erde entfernt. Wie viele **Minuten** braucht das Sonnenlicht bis zu uns? (eine Stelle nach dem Komma)', antwort: 8.3, toleranz: 0.1, einheit: 'min' },
  { typ: 'zahl', frage: 'Neptun ist rund 4 500 000 000 km von der Sonne entfernt. Wie viele **Minuten** braucht das Licht bis zu ihm?', antwort: 250, toleranz: 1, einheit: 'min' },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Je weiter ein Planet von der Sonne entfernt ist, desto länger dauert seine Reise um die Sonne.', true],
    ['Die Erde braucht einen Tag, um einmal die Sonne zu umkreisen.', false, 'Für eine Runde um die Sonne braucht die Erde ein Jahr. In einem Tag dreht sie sich einmal um sich selbst.'],
    ['Die Sonne ist ein Stern.', true],
    ['Der Mond leuchtet selbst.', false, 'Der Mond wirft nur das Licht der Sonne zurück.']] }
]);
U('sonnensystem', 4, 'Leben nur bei uns?', 'Fehlertext und Diskussion', [
  { typ: 'fehlersuche', frage: 'In diesem Text über die Erde stecken 6 Fehler. Klicke sie an.', text: 'Die Erde ist der [[vierte>dritte]] Planet des Sonnensystems. Sie liegt in der [[heissen>habitablen]] Zone, in der Wasser [[gefroren>flüssig]] vorkommen kann. Als [[Gasplanet>Gesteinsplanet]] hat sie eine feste Oberfläche. Ein [[Wasserfeld>Magnetfeld]] schützt sie vor gefährlicher Strahlung. Zwischen Mars und [[Saturn>Jupiter]] liegt der Asteroidengürtel.' },
  { typ: 'offen', frage: 'Mars liegt am äusseren Rand der habitablen Zone, die Venus knapp innerhalb davon. Trotzdem gibt es dort kein Leben, wie wir es kennen. Nenne mögliche Gründe.', zeilen: 4,
    muster: 'Auf dem Mars ist es sehr kalt, Wasser gibt es fast nur als Eis. Seine Atmosphäre ist sehr dünn und ihm fehlt ein Magnetfeld, das vor Strahlung schützt. Die Venus hat eine sehr dichte Atmosphäre aus Kohlendioxid. Der starke Treibhauseffekt macht sie über 400 °C heiss.',
    stichworte: [['kalt', 'eis', 'gefroren'], ['atmosphäre', 'lufthülle', 'luft'], ['magnetfeld', 'strahlung'], ['heiss', 'treibhaus', 'kohlendioxid', 'co2']] }
]);

/* ----- Posten 2: Mond ----- */
U('mond', 1, 'Mondgesichter', 'Mondphasen erkennen', [
  { typ: 'platzieren', frage: 'Wie heissen die Mondphasen? Setze die Namen unter die Bilder.', breit: true, bild: mondStreifen(['voll', 'neu', 'zu', 'ab']),
    ziele: [0, 1, 2, 3].map(i => ({ name: ['Vollmond', 'Neumond', 'zunehmender Mond', 'abnehmender Mond'][i], x: 3.5 + 25 * i, y: 84 })) },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Der Mond ist ein Trabant der Erde.', true],
    ['Auf dem Mond gibt es eine Atmosphäre wie auf der Erde.', false, 'Der Mond hat keine Atmosphäre.'],
    ['Neil Armstrong betrat 1969 als erster Mensch den Mond.', true],
    ['Bei Neumond leuchtet der Mond besonders hell.', false, 'Bei Neumond sieht man den Mond kaum. Am hellsten ist er bei Vollmond.']] }
]);
U('mond', 2, 'Ein Monat am Himmel', 'Lückentext und Reihenfolge', [
  { typ: 'luecke', frage: 'Ergänze den Text.', text: 'Der Mond leuchtet nicht selbst, sondern {{*reflektiert|erzeugt|verschluckt}} das Licht der Sonne. Er umkreist die Erde in rund {{*384 000|38 400|3 840 000}} km Entfernung. Von Neumond zu Neumond dauert es etwa {{*29,5|7|365}} Tage. Weil der Mond keine {{*Atmosphäre|Schwerkraft|Oberfläche}} hat, schlagen viele Meteoriten ein.' },
  { typ: 'reihenfolge', frage: 'Bring die Mondphasen in die richtige Reihenfolge. Beginne mit dem Neumond.', items: ['Neumond', 'zunehmende Sichel', 'zunehmender Halbmond', 'Vollmond', 'abnehmender Halbmond', 'abnehmende Sichel'] }
]);
U('mond', 3, 'Ebbe und Flut', 'Gezeiten beschriften und rechnen', [
  { typ: 'beschriften', frage: 'Beschrifte die Grafik. Schreibe «Flut», «Ebbe» oder «Mond».', breit: true, bild: gezeitenSvg(false), ziele: [
    { name: 'Flut', x: 59.4, y: 50 }, { name: 'Ebbe', x: 36, y: 17.5 }, { name: 'Flut', x: 12.5, y: 50 }, { name: 'Mond', x: 88.8, y: 50 }, { name: 'Ebbe', x: 36, y: 82.5 }] },
  { typ: 'zahl', frage: 'Ein Jahr hat 365 Tage, ein Mondzyklus dauert 29,5 Tage. Wie viele Vollmonde gibt es ungefähr in einem Jahr? (eine Stelle nach dem Komma)', antwort: 12.4, toleranz: 0.1, einheit: 'Vollmonde' },
  { typ: 'single', frage: 'Warum gibt es auch auf der Seite der Erde Flut, die vom Mond abgewandt ist?', optionen: ['*Durch die Bewegung von Erde und Mond entstehen Trägheitskräfte, die das Wasser nach aussen drücken.', 'Weil die Sonne dort das Wasser anzieht.', 'Weil es dort mehr regnet.', 'Dort gibt es keine Flut.'] }
]);
U('mond', 4, 'Mondbasis – ja oder nein?', 'Entstehung, Krater, Mondbasis', [
  { typ: 'kategorie', frage: 'Sollen Menschen dauerhaft auf dem Mond leben? Ordne die Argumente zu.', kategorien: ['dafür', 'dagegen'], items: [
    ['Vom Mond aus kann man leichter zu anderen Planeten starten.', 'dafür'], ['Es gibt keine Luft zum Atmen.', 'dagegen'], ['Forschende können das Weltall ungestört beobachten.', 'dafür'],
    ['Ohne Atmosphäre trifft gefährliche Strahlung auf die Haut.', 'dagegen'], ['Auf dem Mond gibt es seltene Rohstoffe.', 'dafür'], ['Alles muss teuer von der Erde hingebracht werden.', 'dagegen']] },
  { typ: 'offen', frage: 'Warum hat es auf dem Mond viel mehr Krater als auf der Erde? Erkläre.', zeilen: 4,
    muster: 'Die Erde hat eine Atmosphäre. Kleinere Meteoriten verglühen darin. Auf der Erde verwittern Krater ausserdem durch Wind, Wasser und Pflanzen oder verschwinden durch die Plattentektonik. Der Mond hat keine Atmosphäre und kein Wetter – darum treffen alle Meteoriten auf und die Krater bleiben erhalten.',
    stichworte: [['atmosphäre', 'lufthülle'], ['verglüh'], ['wind', 'wasser', 'wetter', 'verwitter', 'erosion', 'platten'], ['bleiben', 'erhalten', 'kein wetter']] },
  { typ: 'offen', frage: 'Erkläre die Riesenimpakt-Hypothese in zwei bis drei Sätzen.', muster: 'Vor rund 4,5 Milliarden Jahren prallte ein marsgrosser Himmelskörper namens Theia auf die junge Erde. Dabei wurden viele Trümmer ins All geschleudert. Daraus bildete sich der Mond. Das erklärt, warum Mond- und Erdgestein chemisch sehr ähnlich sind.',
    stichworte: [['theia', 'himmelskörper', 'planet'], ['mars'], ['prall', 'zusammenstoss', 'kollision', 'einschlag'], ['trümmer', 'gestein', 'brocken']] }
]);

/* ----- Posten 3: Aufbau der Erde ----- */
U('aufbau', 1, 'Eine Reise ins Erdinnere', 'Schichten der Erde', [
  { typ: 'beschriften', frage: 'Beschrifte die Schichten der Erde.', bild: BILD('erdaufbau.jpg', 'Schnitt durch die Erde'), ziele: [
    { name: 'Erdkruste/Kruste', x: 22, y: 36 }, { name: 'Erdmantel/Mantel/oberer Erdmantel/unterer Erdmantel', x: 80, y: 50 }, { name: 'äusserer Kern/äusserer Erdkern', x: 67, y: 50 }, { name: 'innerer Kern/innerer Erdkern', x: 56, y: 50 }] },
  { typ: 'zuordnen', frage: 'Welche Beschreibung passt?', paare: [
    ['Dünnste Schicht, darauf leben wir.', 'Erdkruste'], ['Heisses, zähflüssiges Gestein.', 'Erdmantel'], ['Flüssig, erzeugt das Magnetfeld.', 'äusserer Kern'], ['Fest trotz grosser Hitze, wegen hohem Druck.', 'innerer Kern']] }
]);
U('aufbau', 2, 'Platten in Bewegung', 'Plattenbewegungen erkennen', [
  { typ: 'platzieren', frage: 'Welche Plattenbewegung zeigt welches Bild?', breit: true, bild: plattenStreifen(['divergent', 'transform', 'konvergent']),
    ziele: [{ name: 'divergierend', x: 4, y: 92 }, { name: 'transformierend', x: 37, y: 92 }, { name: 'konvergierend', x: 70, y: 92 }] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die Erdkruste ist in {{*Platten|Kugeln|Würfel}} zerbrochen. Sie treiben auf dem zähflüssigen {{*Erdmantel|Erdkern|Meer}}. Stossen zwei Platten zusammen, entstehen {{*Gebirge|Ozeane|Wüsten}} wie die Alpen. Gleiten sie aneinander vorbei, gibt es oft starke {{*Erdbeben|Gewitter|Ebbe}}.' }
]);
U('aufbau', 3, 'Der Erd-Detektiv', 'Tabelle und Fehlertext', [
  { typ: 'tabelle', frage: 'Fest oder flüssig? Ergänze die Tabelle.', kopf: ['Schicht', 'Zustand', 'Besonderheit'], zeilen: [
    ['Erdkruste', '[[fest]]', 'darauf leben wir'], ['Oberer Erdmantel', '[[zähflüssig/flüssig]]', 'Motor der Plattentektonik'], ['Äusserer Kern', '[[flüssig]]', 'erzeugt das Magnetfeld'], ['Innerer Kern', '[[fest]]', 'riesiger Druck']] },
  { typ: 'fehlersuche', frage: 'Im Text haben sich 5 Fehler versteckt. Klicke sie an.', text: 'Die dünnste Schicht der Erde, die [[Atmosphäre>Erdkruste]], umfasst die ozeanische und die kontinentale Kruste. Darunter liegt der Mantel. Der Erdkern besteht vor allem aus Eisen und [[Titan>Nickel]]. Bewegungen im [[inneren>äusseren]] Kern erzeugen das Magnetfeld. Das Magnetfeld ist wichtig, weil es den [[Sauerstoff>Sonnenwind]] ablenkt. Der Mars hat [[ein>kein]] solches Magnetfeld.' }
]);
U('aufbau', 4, 'Die Schweiz in Bewegung', 'Rechnen und begründen', [
  { typ: 'zahl', frage: 'Ein Kontinent bewegt sich um 3 cm pro Jahr. Wie viele **Meter** weit bewegt er sich in 1000 Jahren?', antwort: 30, einheit: 'm' },
  { typ: 'zahl', frage: 'Und wie viele **Kilometer** in 10 Millionen Jahren?', antwort: 300, einheit: 'km' },
  { typ: 'kategorie', frage: 'Welche Plattenbewegung passt zum Ort?', kategorien: ['konvergierend', 'divergierend', 'transformierend'], items: [
    ['Island: Die Insel wird jedes Jahr etwas breiter.', 'divergierend'], ['Alpen: Afrika drückt gegen Europa.', 'konvergierend'], ['Himalaya: Indien schiebt sich unter Asien.', 'konvergierend'],
    ['San-Andreas-Verwerfung (Kalifornien): Platten gleiten seitlich.', 'transformierend'], ['Mittelatlantischer Rücken: neuer Meeresboden entsteht.', 'divergierend']] },
  { typ: 'offen', frage: 'Die Schweiz liegt dort, wo die Afrikanische und die Eurasische Platte zusammenstossen. Woran erkennt man das, und warum gibt es hier keine aktiven Vulkane?', zeilen: 4,
    muster: 'Man erkennt es an den Alpen: Sie sind durch das Zusammenstossen der Platten aufgefaltet worden. Auch die vielen kleinen Erdbeben zeigen es. Hier stossen zwei Kontinentalplatten zusammen, keine Platte taucht tief ab und schmilzt. Darum steigt kein Magma auf und es gibt keine aktiven Vulkane.',
    stichworte: [['alpen', 'gebirge', 'berge'], ['erdbeben', 'beben'], ['magma', 'schmilzt', 'schmelz', 'abtauch', 'taucht']] }
]);

/* ----- Posten 4: Kontinente ----- */
const KONT = [['Nordamerika', 45, -100], ['Südamerika', -12, -60], ['Europa', 50, 18], ['Afrika', 8, 20], ['Asien', 52, 95], ['Ozeanien', -25, 134], ['Antarktis', -80, 40]];
U('kontinente', 1, 'Sieben auf einen Blick', 'Kontinente auf der Karte', [
  { typ: 'platzieren', frage: 'Setze die Namen der sieben Kontinente auf die Weltkarte.', breit: true, gross: true, bild: WELT, ziele: KONT.map(([name, la, lo]) => ({ name, ...wk(la, lo), s: lo > 100 ? 'l' : 'r' })) },
  { typ: 'zuordnen', frage: 'Welche Beschreibung passt?', paare: [['Asien', 'grösster und bevölkerungsreichster Kontinent'], ['Ozeanien', 'kleinster Kontinent'], ['Antarktis', 'fast vollständig mit Eis bedeckt'], ['Europa', 'klein, aber mit sehr vielen Ländern'], ['Nordamerika', 'durch eine Landbrücke mit Südamerika verbunden']] }
]);
U('kontinente', 2, 'Land und Meer', 'Ozeane und Begriffe', [
  { typ: 'platzieren', frage: 'Wo liegen die Ozeane? Setze die Namen auf die Karte.', breit: true, gross: true, bild: WELT, ziele: [
    { name: 'Pazifik', ...wk(5, -140) }, { name: 'Atlantik', ...wk(15, -40) }, { name: 'Indischer Ozean', ...wk(-20, 78) }, { name: 'Nordpolarmeer', ...wk(80, 10) }, { name: 'Südpolarmeer', ...wk(-60, -40) }] },
  { typ: 'single', frage: 'Was bedeutet «Eurasien»?', optionen: ['*Europa und Asien bilden zusammen eine einzige Landmasse.', 'ein Land zwischen Europa und Asien', 'der alte Name für Europa', 'ein Ozean zwischen Europa und Asien'] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Der grösste und tiefste Ozean ist der {{*Pazifik|Atlantik|Indische Ozean}}. Asien ist rund {{*44|4,4|440}} Millionen km² gross. Dort lebt fast {{*60|6|90}} Prozent der Weltbevölkerung.' }
]);
U('kontinente', 3, 'Rangliste der Kontinente', 'Flächen vergleichen', [
  { typ: 'reihenfolge', frage: 'Ordne die Kontinente nach ihrer Fläche: vom grössten zum kleinsten.', items: ['Asien', 'Afrika', 'Nordamerika', 'Südamerika', 'Antarktis', 'Europa', 'Ozeanien'] },
  { typ: 'zahl', frage: 'Asien ist rund 44,6 Mio. km² gross, Europa rund 10,2 Mio. km². Wie viel Mal grösser ist Asien? (eine Stelle nach dem Komma)', antwort: 4.4, toleranz: 0.1, einheit: '-mal' },
  { typ: 'zahl', frage: 'Auf der Erde leben rund 8,1 Milliarden Menschen, in Asien rund 4,8 Milliarden. Wie viel Prozent sind das? (auf ganze Prozent gerundet)', antwort: 59, toleranz: 1, einheit: '%' }
]);
U('kontinente', 4, 'Auf Wegeners Spuren', 'Pangaea und Kontinentaldrift', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Vor rund 300 Millionen Jahren bildeten alle Kontinente den Superkontinent Pangaea.', true],
    ['Alfred Wegener stellte die Theorie der Kontinentalverschiebung auf.', true],
    ['Die Kontinente bewegen sich heute nicht mehr.', false, 'Sie bewegen sich weiterhin, etwa 2 bis 5 cm pro Jahr.'],
    ['Die Kontinentalplatten schwimmen auf dem flüssigen Erdkern.', false, 'Sie treiben auf dem zähflüssigen Erdmantel.']] },
  { typ: 'offen', frage: 'Schau dir die Weltkarte an. Welche Hinweise sprechen dafür, dass Südamerika und Afrika früher zusammenhingen? Nenne mindestens zwei.', zeilen: 4,
    muster: 'Die Küstenlinien von Südamerika und Afrika passen wie Puzzleteile zusammen. Auf beiden Kontinenten findet man die gleichen Fossilien von Tieren und Pflanzen, zum Beispiel vom Mesosaurus. Auch die Gesteine und Gebirge an den Küsten sind ähnlich.',
    stichworte: [['küste', 'puzzle', 'passen', 'form'], ['fossil', 'tiere', 'pflanzen', 'versteinerung'], ['gestein', 'gebirge', 'ähnlich']] }
]);

/* ----- Posten 5: Atmosphäre ----- */
U('atmosphaere', 1, 'Fünf Stockwerke Luft', 'Schichten benennen', [
  { typ: 'platzieren', frage: 'Setze die Namen der Schichten an die richtige Stelle.', breit: true, bild: atmoSvg(false), ziele: Object.entries(ATMO).map(([name, y]) => ({ name, x: 78, y, s: 'l' })) },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Die Atmosphäre schützt die Erde vor Meteoriten.', true],
    ['Sternschnuppen sind Sterne, die explodieren.', false, 'Sternschnuppen sind kleine Meteore, die in der Mesosphäre verglühen.'],
    ['Auf einem Berg ist die Luft dünner als im Tal.', true],
    ['Wolken und Regen entstehen in der Troposphäre.', true]] }
]);
U('atmosphaere', 2, 'Was passiert wo?', 'Begriffe den Schichten zuordnen', [
  { typ: 'kategorie', frage: 'In welcher Schicht findest du das?', kategorien: ['Troposphäre', 'Stratosphäre', 'Mesosphäre', 'Thermosphäre', 'Exosphäre'], items: [
    ['Wetter und Wolken', 'Troposphäre'], ['Flugzeuge', 'Troposphäre'], ['Ozonschicht', 'Stratosphäre'], ['filtert UV-Strahlung', 'Stratosphäre'], ['Sternschnuppen', 'Mesosphäre'], ['Polarlichter', 'Thermosphäre'], ['Raumstation ISS', 'Thermosphäre'], ['Übergang zum Weltraum', 'Exosphäre']] },
  { typ: 'luecke', frage: 'Ergänze die Zusammensetzung der Luft.', text: 'Luft besteht zu rund {{*78|21|50}} % aus Stickstoff und zu rund {{*21|78|1}} % aus Sauerstoff. Den Rest bilden andere Gase wie Argon und {{*Kohlendioxid|Helium|Wasserstoff}}.' }
]);
U('atmosphaere', 3, 'Die Messkurve', 'Diagramm lesen und rechnen', [
  { typ: 'zahl', frage: 'Lies aus der Keeling-Kurve ab: Um wie viele ppm ist der CO₂-Gehalt von 1960 bis 2024 gestiegen?', svg: keelingSvg(), antwort: 108, toleranz: 2, einheit: 'ppm' },
  { typ: 'zahl', frage: 'Vor der Industrialisierung lag der Wert bei rund 280 ppm. Um wie viel Prozent höher war er 2024 (425 ppm)? (auf ganze Prozent gerundet)', antwort: 52, toleranz: 1, einheit: '%' },
  { typ: 'zahl', frage: 'Du zeichnest ein Kreisdiagramm zur Luft. Ein ganzer Kreis hat 360°. Wie viele Grad ist das Kreisstück für Stickstoff (78 %)? (eine Stelle nach dem Komma)', antwort: 280.8, toleranz: 0.1, einheit: '°' }
]);
U('atmosphaere', 4, 'Das Treibhaus Erde', 'Treibhauseffekt erklären', [
  { typ: 'kategorie', frage: 'Natürlich oder vom Menschen verstärkt?', kategorien: ['natürlicher Treibhauseffekt', 'vom Menschen verstärkt'], items: [
    ['Wasserdampf in der Luft hält Wärme zurück.', 'natürlicher Treibhauseffekt'], ['Kohle, Erdöl und Erdgas werden verbrannt.', 'vom Menschen verstärkt'], ['Ohne ihn wäre es auf der Erde rund −18 °C kalt.', 'natürlicher Treibhauseffekt'],
    ['Wälder werden abgeholzt.', 'vom Menschen verstärkt'], ['Viele Kühe stossen Methan aus.', 'vom Menschen verstärkt'], ['Er macht die Erde bewohnbar.', 'natürlicher Treibhauseffekt']] },
  { typ: 'offen', frage: 'Erkläre den Treibhauseffekt in eigenen Worten. Verwende die Begriffe Sonnenstrahlung, Wärme und CO₂.', zeilen: 4,
    muster: 'Die Sonnenstrahlung gelangt durch die Atmosphäre auf die Erde und erwärmt den Boden. Die Erde gibt Wärme wieder ab. Gase wie CO₂ und Methan halten einen Teil dieser Wärme in der Atmosphäre zurück – wie das Glas eines Treibhauses. Gibt es mehr CO₂ in der Luft, wird mehr Wärme zurückgehalten und die Erde erwärmt sich.',
    stichworte: [['sonne', 'strahlung', 'licht'], ['wärme', 'warm'], ['co2', 'co₂', 'kohlendioxid', 'methan', 'gase'], ['zurück', 'halten', 'festhalten']] }
]);

/* ----- Posten 6: Gradnetz ----- */
const KP = (name, la, lo, s) => ({ name, ...wk(la, lo), s: s || (lo > 100 ? 'l' : 'r') });
U('gradnetz', 1, 'Das Netz um die Erde', 'Grundbegriffe des Gradnetzes', [
  { typ: 'beschriften', frage: 'Beschrifte die Kugel.', breit: true, bild: kugelSvg(false), ziele: [
    { name: 'Nordpol', x: KUGEL.np[0], y: KUGEL.np[1] }, { name: 'Äquator', x: KUGEL.aeq[0], y: KUGEL.aeq[1] }, { name: 'Nullmeridian/Null-Meridian', x: KUGEL.null[0], y: KUGEL.null[1] }, { name: 'Breitengrad/Breitenkreis', x: KUGEL.breite[0], y: KUGEL.breite[1] }] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Der Äquator ist der Breitengrad {{*0°|90°|180°}}. Die Breitengrade zählt man bis {{*90°|180°|360°}} Nord oder Süd. Die Längengrade zählt man bis {{*180°|90°|360°}} Ost oder West. Der Nullmeridian verläuft durch {{*Greenwich (London)|Bern|Paris}}.' }
]);
U('gradnetz', 2, 'Koordinaten-Puzzle', 'Koordinaten auf der Weltkarte', [
  { typ: 'platzieren', frage: 'Setze die Koordinaten an den richtigen Punkt auf der Karte.', breit: true, gross: true, bild: WELT, ziele: [
    KP('47° N / 7° E', 47, 7), KP('35° S / 58° W', -35, -58), KP('36° N / 140° E', 36, 140), KP('19° N / 99° W', 19, -99), KP('1° S / 37° E', -1, 37)] },
  { typ: 'multi', frage: 'Ein Ort hat die Koordinaten 27° S / 145° E. Was stimmt? Wähle alle richtigen Antworten.', optionen: ['*Er liegt südlich des Äquators.', '*Er liegt östlich des Nullmeridians.', 'Er liegt in Nordamerika.', '*Er liegt auf der Südhalbkugel.', 'Er liegt auf dem Nullmeridian.'] }
]);
U('gradnetz', 3, 'Vier Viertel der Welt', 'Halbkugeln und Entfernungen', [
  { typ: 'kategorie', frage: 'In welchem Viertel der Erde liegt die Stadt?', kategorien: ['Nordost (N / E)', 'Nordwest (N / W)', 'Südost (S / E)', 'Südwest (S / W)'], items: [
    ['Bern: 47° N / 7° E', 'Nordost (N / E)'], ['Lima: 12° S / 77° W', 'Südwest (S / W)'], ['Ottawa: 45° N / 76° W', 'Nordwest (N / W)'], ['Canberra: 35° S / 149° E', 'Südost (S / E)'], ['Tokio: 36° N / 140° E', 'Nordost (N / E)'], ['Buenos Aires: 35° S / 58° W', 'Südwest (S / W)']] },
  { typ: 'zahl', frage: 'Ein Breitengrad entspricht rund 111 km. Zürich liegt auf 47° N. Wie weit ist Zürich ungefähr vom Äquator entfernt?', antwort: 5217, toleranz: 60, einheit: 'km' },
  { typ: 'zahl', frage: 'Oslo liegt auf 60° N, Kapstadt auf 34° S (beide ungefähr auf 10–18° E). Wie viele Breitengrade liegen dazwischen?', antwort: 94, einheit: 'Breitengrade' }
]);
U('gradnetz', 4, 'Der Navigator', 'Flugrouten und Begründungen', [
  { typ: 'kategorie', frage: 'Du fliegst von Koordinate zu Koordinate. In welche Himmelsrichtung fliegst du?', kategorien: ['Norden', 'Osten', 'Süden', 'Westen'], items: [
    ['von 60° N / 155° W nach 60° N / 165° W', 'Westen'], ['von 21° S / 40° W nach 17° S / 40° W', 'Norden'], ['von 35° S / 20° E nach 35° S / 30° E', 'Osten'], ['von 10° N / 5° E nach 30° S / 5° E', 'Süden'], ['von 0° / 10° W nach 0° / 10° E', 'Osten']] },
  { typ: 'single', frage: 'Welche Koordinate gibt es **nicht**?', optionen: ['*98° N / 135° E', '0° / 0°', '90° S / 0°', '45° N / 179° W'] },
  { typ: 'offen', frage: 'Die meisten Hauptstädte der Welt liegen auf der Nordhalbkugel. Erkläre, warum.', zeilen: 3,
    muster: 'Auf der Nordhalbkugel liegt viel mehr Land als auf der Südhalbkugel. Dort liegen die grossen Kontinente Asien, Europa und Nordamerika. Darum gibt es dort auch mehr Länder und Hauptstädte. Die Südhalbkugel besteht zum grössten Teil aus Ozean.',
    stichworte: [['land', 'landfläche', 'kontinent'], ['mehr', 'grösser', 'meiste'], ['ozean', 'meer', 'wasser', 'länder']] }
]);
})();
