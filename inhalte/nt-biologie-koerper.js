/* ZoPAmP – Natur und Technik › Biologie › Den Körper analysieren
   Überblick (Organe, Knochen und Haut, Blutkreislauf, Schwangerschaft) und 27 Übungen:
   3 Themen × 3 Aufgaben × 3 Niveaus. Alle Grafiken sind eigene, schematische Zeichnungen. */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const bio = nt.themen.find(t => t.id === 'biologie');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const ueberblick = { id: 'ueberblick', titel: 'Überblick', aufgaben: [] };
const organe = { id: 'organe', titel: 'Organe', niveaus: NIV, aufgaben: [] };
const kreis = { id: 'blutkreislauf', titel: 'Blutkreislauf', niveaus: NIV, aufgaben: [] };
const schwanger = { id: 'schwangerschaft', titel: 'Schwangerschaft', niveaus: NIV, aufgaben: [] };
const kap = { id: 'koerper', titel: 'Den Körper analysieren', aufgaben: [], unterkapitel: [ueberblick, organe, kreis, schwanger] };
bio.unterkapitel = [...(bio.unterkapitel || []), kap];

/* ---------- Grafiken ---------- */
const P = (x, y, W, H) => [+(x / W * 100).toFixed(1), +(y / H * 100).toFixed(1)];

/* Körper von vorne mit Organen (300 × 520) */
const ORGANE = {
  Gehirn: [150, 46, 'r'], Luftröhre: [150, 122, 'r'], Lunge: [104, 190, 'l'], Herz: [166, 205, 'r'],
  Leber: [110, 250, 'l'], Gallenblase: [132, 270, 'l'], Magen: [190, 256, 'r'], Milz: [222, 246, 'r'],
  Bauchspeicheldrüse: [176, 288, 'r'], Niere: [108, 300, 'l'], Dünndarm: [150, 344, 'r'], Dickdarm: [112, 352, 'l'], Blase: [150, 394, 'r']
};
function koerper() {
  return `<svg viewBox="0 0 300 520" role="img" aria-label="Schematischer Körper mit Organen">
    <g fill="#f3dcc8" stroke="#c9a68c" stroke-width="2" stroke-linejoin="round">
      <path d="M78 124L54 140 34 300h16l16-118zM222 124l24 16 20 160h-16l-16-118z"/>
      <path d="M92 356l8 158h40l8-132zM208 356l-8 158h-40l-8-132z"/>
      <path d="M78 120q72-14 144 0l8 82-16 158q-64 22-128 0L70 202z"/>
      <rect x="135" y="86" width="30" height="36"/>
      <circle cx="150" cy="50" r="42"/>
    </g>
    <path d="M122 46c0-18 14-24 28-24s28 6 28 24-14 22-28 22-28-4-28-22z" fill="#f4a6b8" stroke="#c97489" stroke-width="1.5"/>
    <path d="M132 36q6 6 0 12M144 30q6 8 0 16M156 30q-6 8 0 16M168 36q-6 6 0 12" stroke="#c97489" fill="none" stroke-width="1.5"/>
    <rect x="146" y="96" width="8" height="56" rx="3" fill="#e8c0b0" stroke="#b9887a"/>
    <path d="M147 104h6M147 112h6M147 120h6M147 128h6M147 136h6" stroke="#b9887a"/>
    <path d="M150 150l-14 14M150 150l14 14" stroke="#e8c0b0" stroke-width="6" stroke-linecap="round"/>
    <path d="M140 156c-30-12-54 14-56 58 0 22 26 26 54 14z" fill="#f28c9b" stroke="#c45b6b" stroke-width="1.5"/>
    <path d="M160 156c30-12 54 14 56 58 0 22-24 26-44 18l-10-18z" fill="#f28c9b" stroke="#c45b6b" stroke-width="1.5"/>
    <path d="M166 222c-14-10-24-18-24-28 0-8 6-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 6 0 12 4 12 12 0 10-10 18-24 28z" fill="#c8102e" stroke="#8a0b20" stroke-width="1.5"/>
    <path d="M84 236q66-16 132 0" stroke="#b07a6a" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
    <path d="M86 242q36-12 80 0-4 22-34 28-32 4-46-8z" fill="#8b3a2b" stroke="#5e2419" stroke-width="1.5"/>
    <ellipse cx="132" cy="270" rx="6" ry="8" fill="#4caf50" stroke="#2e7d32"/>
    <path d="M170 240q36-10 42 12 2 26-24 30-18 0-22-14 12-4 10-16z" fill="#f0b3a0" stroke="#c07e6b" stroke-width="1.5"/>
    <ellipse cx="222" cy="246" rx="7" ry="13" fill="#7b3f8c" stroke="#4f2559"/>
    <path d="M142 288q30-8 60-3 2 8-30 9-26 1-30-6z" fill="#f2c46d" stroke="#b98a2c" stroke-width="1.5"/>
    <ellipse cx="108" cy="300" rx="10" ry="15" fill="#a0303a" stroke="#6e1f27"/><ellipse cx="192" cy="300" rx="10" ry="15" fill="#a0303a" stroke="#6e1f27"/>
    <path d="M112 314q14 40 32 76M188 314q-14 40-32 76" stroke="#d9b45a" stroke-width="2" fill="none"/>
    <path d="M112 380V320q0-8 8-8h60q8 0 8 8v60" stroke="#c58b5f" stroke-width="14" fill="none" stroke-linecap="round"/>
    <ellipse cx="150" cy="344" rx="28" ry="22" fill="#f7b7a3" stroke="#c98a77" stroke-width="1.5"/>
    <path d="M130 336q8-8 16 0t16 0M130 346q8 8 16 0t16 0M134 356q8-6 16 0t12 0" stroke="#c98a77" fill="none" stroke-width="1.5"/>
    <ellipse cx="150" cy="394" rx="15" ry="11" fill="#f6d55c" stroke="#b99a2a" stroke-width="1.5"/>
  </svg>`;
}
const organZiel = n => { const [x, y, s] = ORGANE[n]; const [px, py] = P(x, y, 300, 520); return { name: n, x: px, y: py, s }; };

/* Herz und Kreislauf, schematisch (360 × 440); rechte Herzhälfte liegt im Bild links */
const KREIS = {
  'rechter Vorhof': [149, 184, 'l'], 'linker Vorhof': [211, 184, 'r'], 'rechte Kammer': [149, 244, 'l'], 'linke Kammer': [211, 244, 'r'],
  Lunge: [180, 48, 'r'], Körper: [180, 392, 'r'], Lungenarterie: [100, 120, 'l'], Lungenvene: [260, 120, 'r'], Aorta: [292, 320, 'r'], Hohlvene: [68, 300, 'l']
};
function kreislauf() {
  const blau = '#3b5b9a', rot = '#c8102e';
  return `<svg viewBox="0 0 360 440" role="img" aria-label="Schema von Herz und Blutkreislauf">
    <defs><marker id="kr-pf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#111"/></marker></defs>
    <rect x="90" y="18" width="180" height="60" rx="26" fill="#f7c6cf" stroke="#c45b6b" stroke-width="2"/>
    <path d="M110 48h140M120 32q20 32 40 0t40 0 40 0M120 64q20-32 40 0t40 0 40 0" stroke="#c45b6b" fill="none" opacity=".6"/>
    <rect x="90" y="362" width="180" height="60" rx="14" fill="#efe3d4" stroke="#a08a6e" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${112 + k * 27}" cy="392" r="9" fill="#f6d8c4" stroke="#a08a6e"/>`).join('')}
    <path d="M100 392H68V184h54" stroke="${blau}" stroke-width="10" fill="none"/>
    <path d="M122 250H100V48h-10" stroke="${blau}" stroke-width="10" fill="none"/>
    <path d="M270 48h-10v136h-22" stroke="${rot}" stroke-width="10" fill="none"/>
    <path d="M238 250h54v142h-22" stroke="${rot}" stroke-width="10" fill="none"/>
    <path d="M68 300v-20M100 150v-20M260 110v20M292 300v20" stroke="#fff" stroke-width="3" marker-end="url(#kr-pf)"/>
    <path d="M114 150q66-22 132 0l4 130q-66 30-140 0z" fill="#f3d0d0" stroke="#8a0b20" stroke-width="3"/>
    <rect x="122" y="160" width="54" height="48" rx="8" fill="#6e8cc9"/><rect x="184" y="160" width="54" height="48" rx="8" fill="#e06666"/>
    <rect x="122" y="214" width="54" height="60" rx="8" fill="${blau}"/><rect x="184" y="214" width="54" height="60" rx="8" fill="${rot}"/>
    <path d="M180 156v122" stroke="#8a0b20" stroke-width="5"/>
  </svg>`;
}
const kreisZiel = n => { const [x, y, s] = KREIS[n]; const [px, py] = P(x, y, 360, 440); return { name: n, x: px, y: py, s }; };

/* Weibliche Geschlechtsorgane von vorne (360 × 260) */
const WEIBLICH = { Eierstock: [62, 108, 'l'], Eileiter: [112, 55, 'l'], Gebärmutter: [180, 112, 'r'], Gebärmutterhals: [180, 176, 'r'], Scheide: [180, 226, 'r'] };
function weiblich() {
  return `<svg viewBox="0 0 360 260" role="img" aria-label="Schema der weiblichen Geschlechtsorgane">
    <path d="M150 70q-40-30-82-8-14 10-8 26M210 70q40-30 82-8 14 10 8 26" stroke="#e39aa5" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M58 92q-10 4-6 10M302 92q10 4 6 10" stroke="#e39aa5" stroke-width="5" fill="none"/>
    <ellipse cx="62" cy="112" rx="18" ry="12" fill="#f5c26b" stroke="#c29133" stroke-width="2"/><ellipse cx="298" cy="112" rx="18" ry="12" fill="#f5c26b" stroke="#c29133" stroke-width="2"/>
    <circle cx="58" cy="110" r="3" fill="#fff"/><circle cx="66" cy="116" r="2.5" fill="#fff"/>
    <path d="M140 64q40-12 80 0 10 50-14 92l-4 6h-44l-4-6q-24-42-14-92z" fill="#e9a3a8" stroke="#b5656c" stroke-width="4"/>
    <path d="M160 82q20-6 40 0-4 34-20 64-16-30-20-64z" fill="#fbe3e5"/>
    <rect x="166" y="162" width="28" height="26" rx="6" fill="#d98a94" stroke="#b5656c" stroke-width="3"/>
    <path d="M168 188h24l4 62h-32z" fill="#f2c0c5" stroke="#b5656c" stroke-width="3"/>
  </svg>`;
}
const wZiel = n => { const [x, y, s] = WEIBLICH[n]; const [px, py] = P(x, y, 360, 260); return { name: n, x: px, y: py, s }; };

/* Kind in der Gebärmutter (300 × 380) */
const BAUCH = { Gebärmutter: [52, 190, 'l'], Fruchtblase: [96, 108, 'l'], Plazenta: [228, 92, 'r'], Nabelschnur: [206, 150, 'r'], Fötus: [150, 250, 'r'], Gebärmutterhals: [150, 318, 'r'], Scheide: [150, 362, 'r'] };
function bauch() {
  return `<svg viewBox="0 0 300 380" role="img" aria-label="Schema: Kind in der Gebärmutter">
    <path d="M150 26c104 0 124 124 94 204-20 50-52 70-74 80v30h-40v-30c-22-10-54-30-74-80C26 150 46 26 150 26z" fill="#e9a3a8" stroke="#b5656c" stroke-width="4"/>
    <path d="M150 44c86 0 104 110 78 180-20 46-50 64-78 64s-58-18-78-64C46 154 64 44 150 44z" fill="#d6ecf5" stroke="#8fc0d8" stroke-width="2"/>
    <path d="M190 50q52 16 54 86-20-26-60-74z" fill="#9e2a3a" stroke="#6e1a28" stroke-width="2"/>
    <ellipse cx="168" cy="168" rx="46" ry="62" transform="rotate(-18 168 168)" fill="#f3cdb5" stroke="#c99a7e" stroke-width="2"/>
    <path d="M196 132q24 18 10 52" stroke="#f3cdb5" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M130 200q-14 20 4 40" stroke="#f3cdb5" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="250" r="34" fill="#f3cdb5" stroke="#c99a7e" stroke-width="2"/>
    <path d="M140 258q10 6 20 0" stroke="#c99a7e" fill="none" stroke-width="2"/>
    <path d="M214 92q-20 20 0 34t-6 32q-16 14-28 30" stroke="#d98a9a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M134 340h32l6 40h-44z" fill="#f2c0c5" stroke="#b5656c" stroke-width="3"/>
  </svg>`;
}
const bZiel = n => { const [x, y, s] = BAUCH[n]; const [px, py] = P(x, y, 300, 380); return { name: n, x: px, y: py, s }; };

/* ---------- Überblick (Einleitung) ---------- */
const FUNKTION = {
  Gehirn: 'Steuerzentrale: denkt, fühlt, steuert alle Organe über die Nerven.', Luftröhre: 'Leitet die Atemluft in die Lunge.',
  Lunge: 'Nimmt Sauerstoff aus der Luft ins Blut auf und gibt Kohlenstoffdioxid ab.', Herz: 'Pumpe des Körpers: treibt das Blut durch die Adern. Liegt in der Brustmitte, leicht nach links.',
  Leber: 'Grösstes inneres Organ: entgiftet das Blut, speichert Nährstoffe, bildet Galle.', Gallenblase: 'Speichert die Galle, die bei der Fettverdauung hilft.',
  Magen: 'Knetet die Nahrung und zersetzt sie mit Magensäure.', Milz: 'Hilft bei der Abwehr von Krankheiten und baut alte Blutkörperchen ab.',
  Bauchspeicheldrüse: 'Bildet Verdauungssaft und das Hormon Insulin, das den Blutzucker regelt.', Niere: 'Zwei Nieren filtern das Blut und bilden Urin.',
  Dünndarm: 'Rund 5 Meter lang: Hier gelangen die Nährstoffe ins Blut.', Dickdarm: 'Entzieht dem Nahrungsbrei Wasser.', Blase: 'Speichert den Urin.'
};
ueberblick.einleitung = {
  titel: 'Den Körper analysieren – das Wichtigste',
  text: 'Hier findest du alles Wichtige zu Organen, Knochen und Haut, Blutkreislauf und Schwangerschaft. Klicke dich durch die Bereiche und auf die Nummern in den Bildern. Die Übungen findest du in den Ordnern «Organe», «Blutkreislauf» und «Schwangerschaft».',
  tabs: [
    { titel: 'Organe', exponate: [{ typ: 'bildanalyse', anleitung: 'Klicke auf die Nummern: Wo liegt welches Organ, und was tut es?', svg: koerper(), punkte: Object.keys(ORGANE).map(n => { const z = organZiel(n); return { x: z.x, y: z.y, titel: n, text: FUNKTION[n] }; }) }] },
    { titel: 'Knochen und Haut', exponate: [
      { typ: 'zahlen', titel: 'Das Skelett', zahlen: [{ zahl: '206', text: 'Knochen hat ein Erwachsener' }, { zahl: 'ca. 300', text: 'Knochen hat ein Baby – viele wachsen später zusammen' }, { zahl: 'Oberschenkel', text: 'ist der längste Knochen' }] },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Aufgabe der Knochen', 'Beispiel'], zeilen: [['**Stützen**', 'Die Wirbelsäule hält uns aufrecht.'], ['**Schützen**', 'Der Schädel schützt das Gehirn, die Rippen schützen Herz und Lunge.'], ['**Bewegen**', 'Muskeln ziehen an den Knochen, Gelenke machen sie beweglich.'], ['**Blut bilden**', 'Im Knochenmark entstehen neue Blutkörperchen.']] } }] },
      { typ: 'bloecke', titel: 'Die Haut – unser grösstes Organ', bloecke: ['Die Haut eines Erwachsenen ist etwa **2 m²** gross. Sie hat drei Schichten: **Oberhaut**, **Lederhaut** und **Unterhaut**.', { liste: ['**Schutz** vor Keimen, Verletzungen und UV-Strahlen', '**Temperatur regeln**: Schweiss kühlt beim Verdunsten', '**Fühlen**: Tastsinn, Druck, Wärme, Kälte, Schmerz'] }] }
    ]},
    { titel: 'Blutkreislauf', exponate: [
      { typ: 'bildanalyse', anleitung: 'Rot: sauerstoffreiches Blut. Blau: sauerstoffarmes Blut. Achtung: Die rechte Herzhälfte ist im Bild links – du schaust die Person von vorne an.', svg: kreislauf(), punkte: [
        ['Lunge', 'Hier nimmt das Blut Sauerstoff auf und gibt Kohlenstoffdioxid ab.'], ['Körper', 'Die Körperzellen holen sich Sauerstoff und Nährstoffe aus dem Blut.'],
        ['Hohlvene', 'Bringt sauerstoffarmes Blut aus dem Körper zum Herzen.'], ['rechter Vorhof', 'Sammelt das Blut aus dem Körper.'], ['rechte Kammer', 'Pumpt das Blut in die Lunge.'],
        ['Lungenarterie', 'Führt sauerstoffarmes Blut vom Herzen zur Lunge.'], ['Lungenvene', 'Bringt sauerstoffreiches Blut von der Lunge zurück zum Herzen.'],
        ['linker Vorhof', 'Sammelt das Blut aus der Lunge.'], ['linke Kammer', 'Die stärkste Kammer: pumpt das Blut in den ganzen Körper.'], ['Aorta', 'Die Hauptschlagader: dickstes Blutgefäss.']
      ].map(([n, t]) => { const z = kreisZiel(n); return { x: z.x, y: z.y, titel: n, text: t }; }) },
      { typ: 'bloecke', bloecke: [{ merke: '**Arterien** führen vom Herzen weg, **Venen** führen zum Herzen hin. Dazwischen liegen feine **Kapillaren**. Das Herz schlägt in Ruhe etwa **70-mal pro Minute**, ein Erwachsener hat etwa **5 bis 6 Liter** Blut.' }] }
    ]},
    { titel: 'Schwangerschaft', exponate: [
      { typ: 'zeitleiste', anleitung: 'Eine Schwangerschaft dauert rund **40 Wochen**. Gezählt wird ab dem ersten Tag der letzten Periode.', ereignisse: [
        { jahr: 'Woche 2–3', titel: 'Befruchtung', text: 'Im **Eileiter** verschmelzen eine Eizelle und ein Spermium. Die befruchtete Eizelle beginnt sich zu teilen.' },
        { jahr: 'Woche 4', titel: 'Einnistung', text: 'Der Zellhaufen nistet sich in der Schleimhaut der **Gebärmutter** ein.' },
        { jahr: 'Woche 6', titel: 'Das Herz schlägt', text: 'Der **Embryo** ist erst wenige Millimeter gross, aber sein Herz schlägt schon.' },
        { jahr: 'Woche 10', titel: 'Vom Embryo zum Fötus', text: 'Alle Organe sind angelegt. Ab jetzt heisst das Kind **Fötus**.' },
        { jahr: 'Woche 12', titel: 'So gross wie eine Zitrone', text: 'Etwa 6 cm lang. Es bewegt Arme und Beine.' },
        { jahr: 'Woche 20', titel: 'Erste Tritte', text: 'Etwa 25 cm lang. Die Mutter spürt die Bewegungen des Kindes.' },
        { jahr: 'Woche 28', titel: 'Augen auf', text: 'Etwa 1 kg schwer. Das Kind öffnet die Augen und reagiert auf Geräusche.' },
        { jahr: 'Woche 40', titel: 'Geburt', text: 'Etwa 50 cm lang und 3,3 kg schwer. Wehen öffnen den Muttermund, das Kind kommt meist mit dem Kopf voran zur Welt.' }
      ]},
      { typ: 'bloecke', bloecke: [{ merke: 'Über die **Plazenta** und die **Nabelschnur** bekommt das Kind Sauerstoff und Nährstoffe aus dem Blut der Mutter. Auch Alkohol und Nikotin gelangen so zum Kind.' }] }
    ]}
  ]
};

/* ---------- Übungen ---------- */
const T = ueberblick.einleitung.tabs, tab = n => T.find(t => t.titel === n);
organe.einleitung = { titel: 'Organe, Knochen und Haut', text: 'Das Wichtigste in Kürze. Den ganzen Überblick findest du im Ordner «Überblick».', tabs: [tab('Organe'), tab('Knochen und Haut')] };
kreis.einleitung = { titel: 'Der Blutkreislauf', text: 'Das Wichtigste in Kürze.', tabs: [tab('Blutkreislauf')] };
schwanger.einleitung = { titel: 'Die Schwangerschaft', text: 'Das Wichtigste in Kürze.', tabs: [tab('Schwangerschaft')] };
const ORDNER = { 'Der menschliche Körper': 'organe', 'Der Blutkreislauf': 'blutkreislauf', 'Die Schwangerschaft': 'schwangerschaft' };
const U = (slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-bio-koerper-${slug}-${niveau}`, fach: 'nt', kapitel: `biologie/koerper/${ORDNER[thema]}`, thema: { 'Der menschliche Körper': ({ 'organe-ort': 'Organe verorten', 'organe-funktion': 'Was Organe tun', 'knochen-haut': 'Knochen und Haut' })[slug], 'Der Blutkreislauf': ({ 'herz-schema': 'Herz und Kreislauf beschriften', 'blut-weg': 'Der Weg des Blutes', 'blut-puls': 'Blut, Puls und Gefässe' })[slug], 'Die Schwangerschaft': ({ befruchtung: 'Befruchtung', 'im-bauch': 'Das Kind im Bauch', 'neun-monate': 'Neun Monate und Geburt' })[slug] }[thema], niveau, titel, art: 'Übung', fragen });
const T1 = 'Der menschliche Körper', T2 = 'Der Blutkreislauf', T3 = 'Die Schwangerschaft';

/* 1a Organe verorten */
U('organe-ort', T1, 1, 'Organe an den richtigen Ort', [
  { typ: 'platzieren', frage: 'Setze die sechs Organe an die richtige Stelle.', bild: koerper(), ziele: ['Gehirn', 'Lunge', 'Herz', 'Leber', 'Magen', 'Dünndarm'].map(organZiel) },
  { typ: 'single', frage: 'Wo liegt das Herz?', optionen: ['*In der Brust, zwischen den Lungenflügeln, leicht nach links', 'Ganz links unter dem Arm', 'Im Bauch neben dem Magen', 'Genau unter dem Hals'] }
]);
U('organe-ort', T1, 2, 'Organe an den richtigen Ort', [
  { typ: 'platzieren', frage: 'Setze die Organe an die richtige Stelle. Zwei Begriffe bleiben übrig.', bild: koerper(), extra: ['Kehlkopf', 'Blinddarm'], ziele: ['Gehirn', 'Luftröhre', 'Lunge', 'Herz', 'Leber', 'Magen', 'Niere', 'Dünndarm', 'Dickdarm', 'Blase'].map(organZiel) },
  { typ: 'kategorie', frage: 'Liegt das Organ im Brustkorb oder im Bauchraum?', kategorien: ['Brustkorb', 'Bauchraum'], items: [['Herz', 'Brustkorb'], ['Magen', 'Bauchraum'], ['Lunge', 'Brustkorb'], ['Leber', 'Bauchraum'], ['Dünndarm', 'Bauchraum'], ['Niere', 'Bauchraum']] }
]);
U('organe-ort', T1, 3, 'Organe an den richtigen Ort', [
  { typ: 'beschriften', frage: 'Beschrifte alle 13 Organe – ohne Hilfe.', bild: koerper(), ziele: [['Gehirn'], ['Luftröhre/Trachea'], ['Lunge/Lungenflügel'], ['Herz'], ['Leber'], ['Gallenblase'], ['Magen'], ['Milz'], ['Bauchspeicheldrüse/Pankreas'], ['Niere/Nieren'], ['Dünndarm'], ['Dickdarm'], ['Blase/Harnblase']].map(([n]) => ({ ...organZiel(n.split('/')[0]), name: n })) },
  { typ: 'single', frage: 'Welche Trennlinie trennt den Brustkorb vom Bauchraum? (gestrichelte Linie im Bild)', optionen: ['*Das Zwerchfell', 'Die Wirbelsäule', 'Das Brustbein', 'Die Bauchdecke'] }
]);

/* 1b Funktionen */
U('organe-funktion', T1, 1, 'Was macht welches Organ?', [
  { typ: 'zuordnen', frage: 'Was ist die Aufgabe des Organs?', paare: [['Herz', 'pumpt das Blut durch den Körper'], ['Lunge', 'nimmt Sauerstoff auf'], ['Gehirn', 'steuert den Körper'], ['Magen', 'zersetzt die Nahrung mit Säure'], ['Niere', 'filtert das Blut und bildet Urin'], ['Blase', 'speichert den Urin']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wir haben zwei Nieren.', true], ['Die Leber ist das kleinste Organ im Bauch.', false, 'Sie ist das grösste innere Organ.'], ['Im Dünndarm gelangen die Nährstoffe ins Blut.', true]] }
]);
U('organe-funktion', T1, 2, 'Organe arbeiten im Team', [
  { typ: 'kategorie', frage: 'Zu welchem Organsystem gehört das Organ?', kategorien: ['Atmung', 'Verdauung', 'Kreislauf', 'Ausscheidung', 'Steuerung'], items: [
    ['Lunge', 'Atmung'], ['Luftröhre', 'Atmung'], ['Magen', 'Verdauung'], ['Dünndarm', 'Verdauung'], ['Leber', 'Verdauung'], ['Herz', 'Kreislauf'], ['Blutgefässe', 'Kreislauf'], ['Niere', 'Ausscheidung'], ['Blase', 'Ausscheidung'], ['Gehirn', 'Steuerung'], ['Rückenmark', 'Steuerung']
  ]},
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die {{*Bauchspeicheldrüse|Milz|Blase}} bildet das Hormon Insulin. Die {{*Gallenblase|Niere|Lunge}} speichert die Galle für die Fettverdauung. Der {{*Dickdarm|Magen|Dünndarm}} entzieht dem Nahrungsbrei Wasser.' }
]);
U('organe-funktion', T1, 3, 'Die Reise eines Apfels', [
  { typ: 'reihenfolge', frage: 'Ein Stück Apfel reist durch deinen Körper. Bring die Stationen in die richtige Reihenfolge.', items: ['Mund', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm', 'After'] },
  { typ: 'fehlersuche', frage: 'In diesem Text über die Verdauung stecken vier Fehler.', text: 'Im Mund wird der Apfel zerkaut und mit [[Magensaft>Speichel]] vermischt. Durch die Speiseröhre gelangt er in den Magen. Dort wird er mit [[Galle>Magensäure]] zersetzt. Im [[Dickdarm>Dünndarm]] gelangen die Nährstoffe ins Blut. Der Dickdarm entzieht dem Rest [[Zucker>Wasser]].' },
  { typ: 'offen', frage: 'Ohne Nieren kann ein Mensch nicht lange leben. Erkläre, warum.', muster: 'Die Nieren filtern das Blut und entfernen Abfallstoffe und überschüssiges Wasser als Urin. Ohne Nieren würden sich diese Giftstoffe im Blut ansammeln und den Körper vergiften. Dann braucht man eine Dialyse (Blutwäsche) oder eine Spenderniere.', stichworte: [['filter', 'reinig', 'säuber', 'wasch'], ['blut'], ['gift', 'abfall', 'schadstoff', 'urin'], ['sammeln', 'vergift', 'dialyse', 'blutwäsche', 'spender']] }
]);

/* 1c Knochen und Haut */
U('knochen-haut', T1, 1, 'Knochen und Haut', [
  { typ: 'multi', frage: 'Welche Aufgaben haben die Knochen? Wähle alle richtigen.', optionen: ['*stützen', '*schützen', '*Bewegung ermöglichen', '*Blut bilden', 'Nahrung verdauen', 'Sauerstoff aufnehmen'] },
  { typ: 'zahl', frage: 'Wie viele Knochen hat ein erwachsener Mensch?', antwort: 206, einheit: 'Knochen' },
  { typ: 'multi', frage: 'Was leistet die Haut? Wähle alle richtigen.', optionen: ['*schützt vor Keimen', '*kühlt mit Schweiss', '*spürt Wärme, Kälte und Druck', 'pumpt Blut', 'bildet Urin'] }
]);
U('knochen-haut', T1, 2, 'Schutzschilde des Körpers', [
  { typ: 'zuordnen', frage: 'Welcher Knochen schützt welches Organ?', paare: [['Schädel', 'Gehirn'], ['Rippen', 'Herz und Lunge'], ['Wirbelsäule', 'Rückenmark'], ['Becken', 'Blase und Darm']] },
  { typ: 'kategorie', frage: 'In welcher Hautschicht befindet sich das?', kategorien: ['Oberhaut', 'Lederhaut', 'Unterhaut'], items: [['Hornschicht aus abgestorbenen Zellen', 'Oberhaut'], ['Schweissdrüsen', 'Lederhaut'], ['Haarwurzeln', 'Lederhaut'], ['Fettgewebe als Wärmeschutz', 'Unterhaut'], ['Pigmente, die bräunen', 'Oberhaut'], ['Tastkörperchen und Nerven', 'Lederhaut']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Die Haut ist das grösste Organ des Menschen.', true], ['Knochen sind tot und wachsen nicht.', false, 'Knochen leben: Sie wachsen und heilen nach einem Bruch.']] }
]);
U('knochen-haut', T1, 3, 'Knochen und Haut erklären', [
  { typ: 'offen', frage: 'Ein Baby hat rund 300 Knochen, ein Erwachsener nur 206. Erkläre, wie das möglich ist.', muster: 'Beim Wachsen verbinden sich viele kleine Knochen zu grösseren Knochen. Zum Beispiel wachsen die Knochen des Schädels zusammen (die Fontanellen schliessen sich). So werden es weniger Knochen.', stichworte: [['wachsen', 'verwachsen', 'zusammen'], ['verbind', 'verschmelz', 'zusammenwachs', 'zusammen'], ['schädel', 'fontanelle', 'becken', 'kreuzbein', 'beispiel']] },
  { typ: 'offen', frage: 'Du rennst an einem heissen Tag. Erkläre, wie dich deine Haut vor Überhitzung schützt.', muster: 'Die Schweissdrüsen in der Haut geben Schweiss ab. Wenn der Schweiss verdunstet, entzieht er der Haut Wärme und kühlt den Körper. Ausserdem werden die Blutgefässe in der Haut weiter, so wird mehr Wärme nach aussen abgegeben – man wird rot.', stichworte: [['schweiss', 'schwitz'], ['verdunst'], ['kühl', 'wärme ab', 'abkühl'], ['blutgefäss', 'blut', 'rot', 'weit']] },
  { typ: 'single', frage: 'Warum zählt man die Haut zu den Organen?', optionen: ['*Sie besteht aus verschiedenen Geweben und erfüllt wichtige Aufgaben für den Körper.', 'Weil sie innen im Körper liegt.', 'Weil sie Blut pumpt.', 'Weil sie aus Knochen besteht.'] }
]);

/* 2a Herz und Kreislauf beschriften */
U('herz-schema', T2, 1, 'Das Kreislauf-Schema', [
  { typ: 'platzieren', frage: 'Setze die vier Begriffe an die richtige Stelle.', bild: kreislauf(), ziele: [{ ...kreisZiel('Lunge') }, { ...kreisZiel('Körper') }, { ...kreisZiel('rechte Kammer'), name: 'rechte Herzhälfte' }, { ...kreisZiel('linke Kammer'), name: 'linke Herzhälfte' }] },
  { typ: 'single', frage: 'Welche Farbe hat im Schema das sauerstoffreiche Blut?', optionen: ['*Rot', 'Blau', 'Gelb', 'Grün'] },
  { typ: 'single', frage: 'Warum ist die rechte Herzhälfte im Bild links?', optionen: ['*Weil wir die Person von vorne anschauen.', 'Weil das Herz rechts liegt.', 'Weil das Bild gespiegelt gedruckt wurde.', 'Weil die Lunge links liegt.'] }
]);
U('herz-schema', T2, 2, 'Kammern und Gefässe', [
  { typ: 'platzieren', frage: 'Setze die vier Herzräume und die vier grossen Blutgefässe an die richtige Stelle.', bild: kreislauf(), ziele: ['rechter Vorhof', 'linker Vorhof', 'rechte Kammer', 'linke Kammer', 'Hohlvene', 'Lungenarterie', 'Lungenvene', 'Aorta'].map(kreisZiel) },
  { typ: 'zuordnen', frage: 'Was ist die Aufgabe?', paare: [['rechte Kammer', 'pumpt Blut in die Lunge'], ['linke Kammer', 'pumpt Blut in den Körper'], ['Vorhöfe', 'sammeln das ankommende Blut']] }
]);
U('herz-schema', T2, 3, 'Das Herz ohne Hilfe beschriften', [
  { typ: 'beschriften', frage: 'Beschrifte das Schema vollständig.', bild: kreislauf(), ziele: [['Lunge/Lungen'], ['Körper/Körperzellen/Organe'], ['rechter Vorhof'], ['linker Vorhof'], ['rechte Kammer/rechte Herzkammer'], ['linke Kammer/linke Herzkammer'], ['Hohlvene/Hohlvenen'], ['Lungenarterie'], ['Lungenvene/Lungenvenen'], ['Aorta/Hauptschlagader']].map(([n]) => ({ ...kreisZiel(n.split('/')[0]), name: n })) },
  { typ: 'offen', frage: 'Die Wand der linken Kammer ist viel dicker als die der rechten. Erkläre, warum.', muster: 'Die linke Kammer muss das Blut durch den ganzen Körper bis in die Füsse und den Kopf pumpen. Dafür braucht sie viel mehr Kraft und Druck als die rechte Kammer, die das Blut nur in die nahe Lunge pumpt. Mehr Kraft braucht mehr Muskel.', stichworte: [['ganz', 'körper'], ['kraft', 'druck', 'stark', 'stärker'], ['lunge', 'nah', 'kurz'], ['muskel']] }
]);

/* 2b Weg des Blutes */
U('blut-weg', T2, 1, 'Der Weg des Blutes', [
  { typ: 'reihenfolge', frage: 'Bring den Weg des Blutes in die richtige Reihenfolge.', items: ['Sauerstoffarmes Blut kommt aus dem Körper zum Herzen.', 'Das Herz pumpt es in die Lunge.', 'In der Lunge nimmt es Sauerstoff auf.', 'Es fliesst zurück zum Herzen.', 'Das Herz pumpt es in den Körper.'] },
  { typ: 'single', frage: 'Wie viele Kreisläufe hat unser Blutkreislauf?', optionen: ['*Zwei: Lungenkreislauf und Körperkreislauf', 'Einen', 'Drei', 'Vier, für jede Herzkammer einen'] }
]);
U('blut-weg', T2, 2, 'Station für Station', [
  { typ: 'reihenfolge', frage: 'Verfolge ein rotes Blutkörperchen. Beginne in der Hohlvene.', items: ['Hohlvene', 'rechter Vorhof', 'rechte Kammer', 'Lungenarterie', 'Lunge', 'Lungenvene', 'linker Vorhof', 'linke Kammer', 'Aorta', 'Körperzellen'] },
  { typ: 'kategorie', frage: 'Gehört das zum Lungenkreislauf oder zum Körperkreislauf?', kategorien: ['Lungenkreislauf', 'Körperkreislauf'], items: [['Lungenarterie', 'Lungenkreislauf'], ['Aorta', 'Körperkreislauf'], ['Lungenvene', 'Lungenkreislauf'], ['Hohlvene', 'Körperkreislauf'], ['Kapillaren im Bein', 'Körperkreislauf'], ['Lungenbläschen', 'Lungenkreislauf']] }
]);
U('blut-weg', T2, 3, 'Die Arterien-Falle', [
  { typ: 'kategorie', frage: 'Fliesst hier sauerstoffreiches oder sauerstoffarmes Blut? Achtung, Falle!', kategorien: ['sauerstoffreich', 'sauerstoffarm'], items: [['Aorta', 'sauerstoffreich'], ['Hohlvene', 'sauerstoffarm'], ['Lungenarterie', 'sauerstoffarm'], ['Lungenvene', 'sauerstoffreich'], ['linke Kammer', 'sauerstoffreich'], ['rechter Vorhof', 'sauerstoffarm']] },
  { typ: 'offen', frage: 'In der Lungenarterie fliesst sauerstoffarmes Blut. Warum heisst sie trotzdem Arterie?', muster: 'Arterien heissen alle Blutgefässe, die vom Herzen wegführen – egal, ob das Blut viel oder wenig Sauerstoff enthält. Die Lungenarterie führt das Blut vom Herzen weg zur Lunge.', stichworte: [['weg', 'vom herz'], ['herz'], ['egal', 'nicht', 'unabhängig', 'richtung']] },
  { typ: 'offen', frage: 'Ein Loch in der Wand zwischen linker und rechter Herzkammer ist gefährlich. Erkläre, was dann passiert.', muster: 'Dann vermischt sich sauerstoffreiches mit sauerstoffarmem Blut. Das Blut, das in den Körper gepumpt wird, enthält weniger Sauerstoff. Die Organe bekommen zu wenig Sauerstoff, und das Herz muss mehr arbeiten.', stichworte: [['vermisch', 'mischt', 'gemischt'], ['sauerstoff'], ['weniger', 'zu wenig', 'mangel'], ['körper', 'organ', 'herz', 'müde', 'arbeit']] }
]);

/* 2c Blut, Puls, Gefässe */
U('blut-puls', T2, 1, 'Blut und Puls', [
  { typ: 'zuordnen', frage: 'Was macht welcher Teil des Blutes?', paare: [['rote Blutkörperchen', 'transportieren Sauerstoff'], ['weisse Blutkörperchen', 'bekämpfen Krankheitserreger'], ['Blutplättchen', 'verschliessen Wunden'], ['Blutplasma', 'transportiert Nährstoffe und Wasser']] },
  { typ: 'zahl', frage: 'Wie viele Liter Blut hat ein erwachsener Mensch ungefähr?', antwort: 5, toleranz: 1, einheit: 'Liter' },
  { typ: 'single', frage: 'Was spürst du, wenn du am Handgelenk den Puls fühlst?', optionen: ['*Die Druckwelle des Blutes bei jedem Herzschlag', 'Die Atmung', 'Einen Muskel, der zuckt', 'Die Knochen'] }
]);
U('blut-puls', T2, 2, 'Rechnen mit dem Herzen', [
  { typ: 'zahl', frage: 'Ein Herz schlägt 70-mal pro Minute. Wie oft schlägt es in einer Stunde?', antwort: 4200, einheit: 'Schläge' },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Venen führen das Blut zum Herzen hin.', true],
    ['Arterien haben dünnere Wände als Venen.', false, 'Arterien haben dickere, elastische Wände, weil der Druck dort höher ist.'],
    ['In den Kapillaren geben das Blut und die Zellen Stoffe aus.', true],
    ['Venenklappen verhindern, dass das Blut zurückfliesst.', true]
  ]},
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die feinsten Blutgefässe heissen {{*Kapillaren|Arterien|Venen}}. Ihre Wände sind so dünn, dass {{*Sauerstoff|Knochen|Haut}} hindurch zu den Zellen gelangen kann. Alle Blutgefässe zusammen sind rund {{*100 000|100|10}} km lang.' }
]);
U('blut-puls', T2, 3, 'Das Herz beim Sport', [
  { typ: 'zahl', frage: 'Bei jedem Schlag pumpt das Herz etwa 70 ml Blut. Wie viele Liter pumpt es in einer Minute bei 70 Schlägen? (eine Stelle nach dem Komma)', antwort: 4.9, toleranz: 0.1, einheit: 'Liter' },
  { typ: 'offen', frage: 'Beim Sport schlägt dein Herz viel schneller. Erkläre, warum.', muster: 'Die Muskeln arbeiten mehr und brauchen mehr Sauerstoff und Energie. Das Blut bringt den Sauerstoff zu den Muskeln. Damit mehr Blut in kurzer Zeit dorthin kommt, schlägt das Herz schneller. Auch die Atmung wird schneller.', stichworte: [['muskel'], ['sauerstoff', 'energie'], ['mehr blut', 'blut', 'transport'], ['schneller', 'öfter', 'häufiger']] },
  { typ: 'offen', frage: 'Miss deinen Puls in Ruhe (15 Sekunden zählen, mal 4). Mach dann 30 Kniebeugen und miss nochmals. Notiere beide Werte und beschreibe, was du feststellst.', muster: 'In Ruhe: 72 Schläge pro Minute. Nach den Kniebeugen: 120 Schläge pro Minute. Der Puls ist nach der Anstrengung deutlich höher, weil die Muskeln mehr Sauerstoff brauchen. Nach einer Weile sinkt er wieder.', stichworte: [['ruhe'], ['kniebeuge', 'nachher', 'danach', 'anstreng'], ['höher', 'schneller', 'mehr', 'gestiegen', 'steigt']] }
]);

/* 3a Befruchtung */
U('befruchtung', T3, 1, 'Wie ein Kind entsteht', [
  { typ: 'reihenfolge', frage: 'Bring die Schritte in die richtige Reihenfolge.', items: ['Eine Eizelle reift im Eierstock und springt.', 'Im Eileiter verschmilzt sie mit einem Spermium (Befruchtung).', 'Die befruchtete Eizelle teilt sich.', 'Sie nistet sich in der Gebärmutter ein.', 'Ein Embryo wächst heran.'] },
  { typ: 'single', frage: 'Wo findet die Befruchtung normalerweise statt?', optionen: ['*Im Eileiter', 'In der Gebärmutter', 'Im Eierstock', 'In der Scheide'] }
]);
U('befruchtung', T3, 2, 'Die weiblichen Geschlechtsorgane', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', bild: weiblich(), ziele: Object.keys(WEIBLICH).map(wZiel) },
  { typ: 'zuordnen', frage: 'Was geschieht wo?', paare: [['Eierstock', 'Hier reifen die Eizellen.'], ['Eileiter', 'Hier findet die Befruchtung statt.'], ['Gebärmutter', 'Hier wächst das Kind heran.'], ['Gebärmutterhals', 'Er öffnet sich bei der Geburt.']] }
]);
U('befruchtung', T3, 3, 'Befruchtung erklären', [
  { typ: 'beschriften', frage: 'Beschrifte die Organe ohne Hilfe.', bild: weiblich(), ziele: [['Eierstock/Eierstöcke'], ['Eileiter'], ['Gebärmutter/Uterus'], ['Gebärmutterhals/Muttermund'], ['Scheide/Vagina']].map(([n]) => ({ ...wZiel(n.split('/')[0]), name: n })) },
  { typ: 'offen', frage: 'Was passiert, wenn die Eizelle nicht befruchtet wird?', muster: 'Die Eizelle stirbt nach etwa einem Tag ab. Die Schleimhaut der Gebärmutter, die sich für eine Einnistung vorbereitet hat, wird nicht gebraucht. Sie löst sich und wird mit etwas Blut ausgeschieden: Das ist die Menstruation (Periode). Danach beginnt ein neuer Zyklus.', stichworte: [['stirbt', 'abgebaut', 'zerfällt', 'geht zugrunde'], ['schleimhaut'], ['menstruation', 'periode', 'regel', 'blutung'], ['zyklus', 'neu', 'wieder']] }
]);

/* 3b Kind im Bauch */
U('im-bauch', T3, 1, 'Das Kind im Bauch', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', bild: bauch(), ziele: ['Gebärmutter', 'Fruchtblase', 'Plazenta', 'Nabelschnur', 'Fötus'].map(bZiel) },
  { typ: 'single', frage: 'Worin schwimmt das Kind in der Gebärmutter?', optionen: ['*Im Fruchtwasser', 'Im Blut der Mutter', 'In der Luft', 'Im Magensaft'] }
]);
U('im-bauch', T3, 2, 'Versorgt und geschützt', [
  { typ: 'platzieren', frage: 'Setze alle sieben Begriffe an die richtige Stelle.', bild: bauch(), ziele: Object.keys(BAUCH).map(bZiel) },
  { typ: 'zuordnen', frage: 'Welche Aufgabe hat …?', paare: [['die Plazenta', 'versorgt das Kind mit Sauerstoff und Nährstoffen'], ['die Nabelschnur', 'verbindet das Kind mit der Plazenta'], ['das Fruchtwasser', 'schützt das Kind vor Stössen'], ['die Gebärmutter', 'dehnt sich mit dem wachsenden Kind']] }
]);
U('im-bauch', T3, 3, 'Alles, was die Mutter isst …', [
  { typ: 'beschriften', frage: 'Beschrifte ohne Hilfe.', bild: bauch(), ziele: [['Gebärmutter/Uterus'], ['Fruchtblase/Fruchtwasser'], ['Plazenta/Mutterkuchen'], ['Nabelschnur'], ['Fötus/Kind/Baby/Embryo'], ['Gebärmutterhals/Muttermund'], ['Scheide/Vagina']].map(([n]) => ({ ...bZiel(n.split('/')[0]), name: n })) },
  { typ: 'offen', frage: 'Warum sollen schwangere Frauen keinen Alkohol trinken und nicht rauchen?', muster: 'Alkohol und die Giftstoffe aus dem Rauch gelangen über das Blut der Mutter in die Plazenta und über die Nabelschnur zum Kind. Das Kind kann sie noch nicht abbauen. Sie können seine Organe und vor allem das Gehirn schädigen, das Kind kann zu klein oder zu früh geboren werden.', stichworte: [['blut'], ['plazenta', 'nabelschnur'], ['kind', 'baby', 'fötus', 'ungeboren'], ['schad', 'schäd', 'behindert', 'krank', 'gehirn', 'zu früh', 'zu klein']] }
]);

/* 3c Neun Monate */
U('neun-monate', T3, 1, 'Neun Monate', [
  { typ: 'zuordnen', frage: 'Was geschieht wann?', paare: [['Woche 6', 'Das Herz beginnt zu schlagen.'], ['Woche 12', 'Das Kind ist etwa 6 cm gross.'], ['Woche 20', 'Die Mutter spürt erste Tritte.'], ['Woche 40', 'Das Kind wird geboren.']] },
  { typ: 'zahl', frage: 'Wie viele Wochen dauert eine Schwangerschaft ungefähr?', antwort: 40, toleranz: 1, einheit: 'Wochen' },
  { typ: 'single', frage: 'Wie gross ist ein Neugeborenes ungefähr?', optionen: ['*etwa 50 cm', 'etwa 20 cm', 'etwa 1 m', 'etwa 5 cm'] }
]);
U('neun-monate', T3, 2, 'Embryo oder Fötus?', [
  { typ: 'kategorie', frage: 'Embryo oder Fötus? (Embryo bis etwa Woche 10, danach Fötus)', kategorien: ['Embryo', 'Fötus'], items: [['Das Herz beginnt zu schlagen (Woche 6).', 'Embryo'], ['Die Mutter spürt Tritte (Woche 20).', 'Fötus'], ['Der Zellhaufen nistet sich ein (Woche 4).', 'Embryo'], ['Das Kind öffnet die Augen (Woche 28).', 'Fötus'], ['Das Kind ist 6 cm gross (Woche 12).', 'Fötus']] },
  { typ: 'reihenfolge', frage: 'Bring die Entwicklung in die richtige Reihenfolge.', items: ['Befruchtung im Eileiter', 'Einnistung in der Gebärmutter', 'Das Herz schlägt.', 'Alle Organe sind angelegt.', 'Die Mutter spürt Bewegungen.', 'Geburt'] },
  { typ: 'kategorie', frage: 'Gut oder schädlich für das ungeborene Kind?', kategorien: ['gut', 'schädlich'], items: [['ausgewogene Ernährung', 'gut'], ['Rauchen', 'schädlich'], ['Alkohol', 'schädlich'], ['regelmässige Kontrollen bei der Ärztin', 'gut'], ['leichte Bewegung, z. B. Spazieren', 'gut'], ['Medikamente ohne ärztlichen Rat', 'schädlich']] }
]);
U('neun-monate', T3, 3, 'Die Geburt', [
  { typ: 'reihenfolge', frage: 'Bring den Ablauf der Geburt in die richtige Reihenfolge.', items: ['Die Wehen setzen ein.', 'Der Muttermund öffnet sich.', 'Die Fruchtblase platzt.', 'Das Kind wird geboren, meist mit dem Kopf voran.', 'Die Nabelschnur wird durchtrennt.', 'Die Plazenta wird ausgestossen (Nachgeburt).'] },
  { typ: 'zahl', frage: 'In Woche 12 ist das Kind etwa 6 cm gross, bei der Geburt (Woche 40) etwa 50 cm. Um wie viele Zentimeter wächst es durchschnittlich pro Woche? (eine Stelle nach dem Komma)', antwort: 1.6, toleranz: 0.1, einheit: 'cm' },
  { typ: 'offen', frage: 'Warum kann ein Baby im Bauch nicht ertrinken, obwohl es im Fruchtwasser schwimmt?', muster: 'Das Kind atmet im Bauch noch nicht mit der Lunge. Es bekommt den Sauerstoff über die Nabelschnur aus dem Blut der Mutter (über die Plazenta). Erst nach der Geburt beginnt es mit dem ersten Schrei selbst zu atmen.', stichworte: [['atmet nicht', 'nicht atm', 'lunge', 'kein atm'], ['nabelschnur', 'plazenta'], ['sauerstoff'], ['mutter', 'blut']] }
]);
})();
