/* ZoPAmP – Titel und Abzeichen
   Pro Fach vier Stufen. Die Stufe richtet sich nach dem Anteil gelöster Aufgaben im Fach
   und nach dem Durchschnitt der besten Ergebnisse. Schwellen unten bei STUFEN anpassen.
   Ein einmal erreichter Titel bleibt (gespeichert als Eintrag mit subject 'titel'). */
(() => {
/* Stufe: mindestens dieser Anteil der Aufgaben im Fach (a) und mindestens dieser Durchschnitt (p, beste Versuche).
   min = Mindestanzahl Aufgaben, auch wenn ein Fach nur wenige Aufgaben hat. Stufe 1 hat jedes Kind von Anfang an. */
const STUFEN = [{ a: 0, p: 0, min: 0 }, { a: 0.15, p: 60, min: 3 }, { a: 0.35, p: 70, min: 6 }, { a: 0.60, p: 80, min: 10 }];

const TITEL = {
  deutsch: ['Buchstaben-Entdecker', 'Satzbauer', 'Wortakrobat', 'Sprachgenie'],
  english: ['Tourist', 'Traveller', 'Globetrotter', 'Native Speaker'],
  franzoesisch: ['Croissant-Kenner', 'Café-Plauderer', 'Boulevard-Flaneur', 'Maître du Français'],
  mathe: ['Zahlen-Lehrling', 'Rechenkünstler', 'Formel-Profi', 'Zahlen-Champion'],
  nt: ['Hobbyforscher', 'Laborassistent', 'Ingenieur', 'Verrückter Wissenschaftler'],
  geographie: ['Wanderer', 'Kartenleser', 'Expeditionsleiter', 'Weltentdecker'],
  geschichte: ['Spurensucher', 'Archivar', 'Zeitreise-Hauptmann', 'Historik-General'],
  informatik: ['Mausklicker', 'Code-Lehrling', 'Programmierer', 'Cyber-Genie']
};

/* ---------- Bilder: Rahmen je Stufe, Motiv je Fach und Stufe (Koordinaten 0–120) ---------- */
const RAHMEN = [
  { a: '#e3a46a', b: '#9b5a2a', name: 'Bronze' },
  { a: '#eef1f5', b: '#9aa1ab', name: 'Silber' },
  { a: '#ffe27a', b: '#c99700', name: 'Gold' },
  { a: '#f2c200', b: '#d42a1f', name: 'Legende' }
];
const S = '#111', W = '#fff', G = '#f2c200', R = '#d42a1f';
const MOTIV = {
  deutsch: [
    `<rect x="38" y="34" width="44" height="44" rx="6" fill="${W}" stroke="${S}" stroke-width="3"/><text x="60" y="70" text-anchor="middle" style="font:900 34px Georgia,serif;fill:${R}">A</text>`,
    `<path d="M24 40q18-8 36 2q18-10 36-2v40q-18-8-36 2q-18-10-36-2z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M60 42v40" stroke="${S}" stroke-width="3"/><path d="M31 52h20M31 60h20M31 68h16M69 52h20M69 60h20M69 68h14" stroke="#999" stroke-width="2.5" stroke-linecap="round"/>`,
    `<path d="M80 24c-22 6-38 26-42 52l6 2c6-14 18-30 36-54z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M44 78l-6 12" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M60 44l-10 14" stroke="#999" stroke-width="2"/><rect x="62" y="74" width="26" height="16" rx="3" fill="${S}"/><path d="M66 74v-5h18v5" fill="none" stroke="${S}" stroke-width="3"/>`,
    `<path d="M60 22a22 22 0 0 1 14 39c-3 3-4 6-4 10H50c0-4-1-7-4-10a22 22 0 0 1 14-39z" fill="${G}" stroke="${S}" stroke-width="3"/><rect x="50" y="74" width="20" height="10" rx="2" fill="#bbb" stroke="${S}" stroke-width="2.5"/><text x="60" y="54" text-anchor="middle" style="font:900 17px Georgia,serif;fill:${S}">Aa</text><path d="M30 30l-6-5M90 30l6-5M26 52h-8M94 52h8" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`
  ],
  english: [
    `<rect x="34" y="42" width="52" height="38" rx="6" fill="#8e3b1f" stroke="${S}" stroke-width="3"/><path d="M50 42v-8h20v8" fill="none" stroke="${S}" stroke-width="3"/><path d="M34 58h52" stroke="${S}" stroke-width="2.5"/><circle cx="48" cy="69" r="5" fill="${G}"/><rect x="62" y="64" width="16" height="9" rx="2" fill="${W}"/>`,
    `<g transform="rotate(-30 60 60)"><path d="M22 60q0-6 9-6h48q16 0 20 6q-4 6-20 6H31q-9 0-9-6z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M58 55L44 26h11l24 29zM58 65L44 94h11l24-29z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M32 55l-9-15h8l12 15zM32 65l-9 15h8l12-15z" fill="${R}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>${[66, 74, 82].map(x => `<circle cx="${x}" cy="60" r="2.2" fill="#3d7fc4"/>`).join('')}</g>`,
    `<circle cx="56" cy="62" r="24" fill="#3d7fc4" stroke="${S}" stroke-width="3"/><path d="M42 50c6-4 12 0 10 6s-8 6-6 12-6 6-8 2 0-10 4-20zM60 66c6-2 12 2 10 8s-8 4-10 0z" fill="#3f9a52"/><path d="M66 26h30a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H80l-8 8v-8h-6a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z" fill="${W}" stroke="${S}" stroke-width="3"/><text x="81" y="43" text-anchor="middle" style="font:800 12px Archivo,sans-serif;fill:${S}">Hi!</text>`,
    `<path d="M26 40h68a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H58l-14 12v-12H26a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8z" fill="${W}" stroke="${S}" stroke-width="3"/><text x="60" y="67" text-anchor="middle" style="font:900 15px Archivo,sans-serif;fill:${R}">ENGLISH</text><path d="M40 36l6-14 8 10 6-14 6 14 8-10 6 14z" fill="${G}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`
  ],
  franzoesisch: [
    `${[[26, 76, 6, 9, -55], [94, 76, 6, 9, 55], [40, 64, 10, 13, -35], [80, 64, 10, 13, 35], [60, 58, 14, 18, 0]].map(([x, y, rx, ry, w]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${w} ${x} ${y})" fill="#e3a04a" stroke="${S}" stroke-width="3"/>`).join('')}<path d="M54 48q6-4 12 0M35 58q4-3 8-1M77 57q4-2 8 1" fill="none" stroke="#fff2d6" stroke-width="2.5" stroke-linecap="round"/>`,
    `<path d="M28 58h44v14a18 18 0 0 1-18 18h-8a18 18 0 0 1-18-18z" fill="${W}" stroke="${S}" stroke-width="3"/><path d="M72 62h4a8 8 0 0 1 0 16h-5" fill="none" stroke="${S}" stroke-width="3"/><path d="M20 92h60" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M40 52q-4-6 0-10M52 52q-4-6 0-10" fill="none" stroke="#999" stroke-width="2.5" stroke-linecap="round"/><path d="M62 18h34a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H80l-8 8v-8h-10a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z" fill="${W}" stroke="${S}" stroke-width="3"/><text x="79" y="35" text-anchor="middle" style="font:800 11px Archivo,sans-serif;fill:${R}">Salut!</text>`,
    `<g transform="rotate(-35 60 60)"><rect x="20" y="66" width="80" height="14" rx="7" fill="#d9a35a" stroke="${S}" stroke-width="3"/><path d="M34 69l6 8M50 69l6 8M66 69l6 8M82 69l6 8" stroke="#9b5a2a" stroke-width="2.5" stroke-linecap="round"/></g><path d="M28 52q2-20 32-22q30 2 32 22q-32 8-64 0z" fill="#1d1d1d" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M60 30v-6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M30 52q30 6 60 0" fill="none" stroke="${R}" stroke-width="3"/>`,
    `<path d="M36 96L52 58h16l16 38H74q-14-22-28 0z" fill="${G}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 58l4-20h8l4 20z" fill="${G}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 38l3-18h2l3 18z" fill="${G}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><rect x="46" y="55" width="28" height="6" rx="1" fill="${G}" stroke="${S}" stroke-width="2.5"/><rect x="53" y="35" width="14" height="5" rx="1" fill="${G}" stroke="${S}" stroke-width="2.5"/><path d="M50 64l20 14M70 64L50 78M56 42l8 12M64 42l-8 12" stroke="${S}" stroke-width="1.5"/><path d="M60 8l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="${R}" stroke="${G}" stroke-width="1.5"/><path d="M28 40l3-6 3 6M86 40l3-6 3 6" fill="none" stroke="${G}" stroke-width="2.5" stroke-linejoin="round"/>`
  ],
  mathe: [
    `<rect x="30" y="36" width="60" height="44" rx="8" fill="${W}" stroke="${S}" stroke-width="3"/><text x="60" y="68" text-anchor="middle" style="font:900 24px Archivo,sans-serif;fill:${S}">1+1</text>`,
    `<rect x="38" y="24" width="44" height="66" rx="7" fill="#2b2b2b" stroke="${S}" stroke-width="3"/><rect x="44" y="30" width="32" height="14" rx="2" fill="#cfe3c4"/><text x="73" y="41" text-anchor="end" style="font:700 10px monospace;fill:${S}">314</text>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${45 + c * 11}" y="${50 + r * 12}" width="8" height="8" rx="2" fill="${c === 2 && r === 2 ? G : '#ddd'}"/>`).join('')).join('')}`,
    `<path d="M60 22L88 88H32z" fill="#fff6cf" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M60 22V88" stroke="${R}" stroke-width="2" stroke-dasharray="4 3"/><path d="M60 82h6v6" fill="none" stroke="${R}" stroke-width="2"/><path d="M41 52l6 3M73 55l6-3" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M40 88a9 9 0 0 0-3-8M80 88a9 9 0 0 1 3-8" fill="none" stroke="#3d7fc4" stroke-width="2.5"/>`,
    `<text x="60" y="68" text-anchor="middle" style="font:italic 700 30px Georgia,serif;fill:${G}">E=mc²</text><path d="M28 78q32 10 64 0" fill="none" stroke="${G}" stroke-width="2.5" stroke-linecap="round"/><path d="M36 38l4-8 4 8M56 32l4-8 4 8M76 38l4-8 4 8" fill="none" stroke="${G}" stroke-width="2.5" stroke-linejoin="round"/>`
  ],
  nt: [
    `<circle cx="54" cy="54" r="20" fill="#cfe8ff" stroke="${S}" stroke-width="4"/><path d="M68 68l18 18" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M46 46a10 10 0 0 1 10-4" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<path d="M50 24h20v4h-3v20l18 30a6 6 0 0 1-5 9H40a6 6 0 0 1-5-9l18-30V28h-3z" fill="${W}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M40 70h40l5 8a6 6 0 0 1-5 9H40a6 6 0 0 1-5-9z" fill="#3f9a52"/><circle cx="52" cy="62" r="3" fill="#3f9a52"/><circle cx="62" cy="54" r="2.5" fill="#3f9a52"/>`,
    `<circle cx="52" cy="62" r="18" fill="#bbb" stroke="${S}" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<rect x="48" y="38" width="8" height="10" rx="1" fill="#bbb" stroke="${S}" stroke-width="2.5" transform="rotate(${k * 45} 52 62)"/>`).join('')}<circle cx="52" cy="62" r="7" fill="${W}" stroke="${S}" stroke-width="3"/><path d="M70 82l18-18a8 8 0 1 1 6 6L76 88z" fill="${G}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
    `<path d="M30 46c-8-6-4-18 4-14-2-10 10-14 14-6 2-10 16-10 18-2 6-8 18-2 14 8 10-2 12 12 2 14 8 4 2 14-6 10z" fill="#e8e8e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 50c0-8 10-14 22-14s22 6 22 14v14c0 14-10 24-22 24S38 78 38 64z" fill="#f0d2b4" stroke="${S}" stroke-width="3"/><circle cx="50" cy="58" r="8" fill="#9fe0ff" stroke="${S}" stroke-width="3"/><circle cx="70" cy="58" r="8" fill="#9fe0ff" stroke="${S}" stroke-width="3"/><path d="M58 58h4M36 56h6M78 56h6" stroke="${S}" stroke-width="3"/><circle cx="50" cy="58" r="2.5" fill="${S}"/><circle cx="70" cy="58" r="2.5" fill="${S}"/><path d="M50 74q10 8 20 0" fill="${W}" stroke="${S}" stroke-width="2.5"/><path d="M86 32l4-8M92 40l8-2M28 30l-6-6" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`
  ],
  geographie: [
    `<path d="M20 86l26-36 14 16 14-22 26 42z" fill="#58705a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M68 50l6-6 6 10" fill="${W}"/><path d="M40 86q8-12 20-10t16-12" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="4 4"/>`,
    `<path d="M24 34l24 8 24-8 24 8v48l-24-8-24 8-24-8z" fill="#f4ead2" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M48 42v48M72 34v48" stroke="${S}" stroke-width="2"/><path d="M32 70q10-14 22-6t20-10" fill="none" stroke="#3d7fc4" stroke-width="3"/><path d="M78 42a8 8 0 0 1 16 0c0 8-8 14-8 14s-8-6-8-14z" fill="${R}" stroke="${S}" stroke-width="2.5"/><circle cx="86" cy="42" r="3" fill="${W}"/>`,
    `<circle cx="60" cy="58" r="30" fill="#f4ead2" stroke="${S}" stroke-width="4"/><circle cx="60" cy="58" r="24" fill="none" stroke="#999" stroke-width="1.5"/><path d="M60 34l7 24-7 24-7-24z" fill="${R}" stroke="${S}" stroke-width="2"/><path d="M60 58l7 0-7 24-7-24z" fill="${W}"/><text x="60" y="30" text-anchor="middle" style="font:800 9px Archivo,sans-serif;fill:${S}">N</text><circle cx="60" cy="58" r="3" fill="${S}"/>`,
    `<circle cx="56" cy="62" r="26" fill="#3d7fc4" stroke="${S}" stroke-width="3"/><path d="M40 50c8-6 14 0 12 8s-10 8-8 16-8 6-10 2 0-14 6-26zM62 70c8-4 16 2 12 10s-10 4-12-2zM60 42c6-2 12 2 10 6s-8 2-10-6z" fill="#3f9a52"/><path d="M76 40V16" stroke="${S}" stroke-width="3"/><path d="M76 16h20l-5 6 5 6H76z" fill="${R}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`
  ],
  geschichte: [
    `${[[40, 80], [54, 66], [44, 50], [58, 36]].map(([x, y], k) => `<g transform="translate(${x + (k % 2) * 10} ${y}) rotate(${k % 2 ? 20 : -10})"><ellipse cx="0" cy="0" rx="6" ry="9" fill="#8e3b1f"/><circle cx="-4" cy="-12" r="2" fill="#8e3b1f"/><circle cx="0" cy="-13" r="2" fill="#8e3b1f"/><circle cx="4" cy="-12" r="2" fill="#8e3b1f"/></g>`).join('')}<circle cx="80" cy="44" r="12" fill="#cfe8ff" stroke="${S}" stroke-width="3"/><path d="M88 52l10 10" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M34 30h44a8 8 0 0 1 0 16H42v38a8 8 0 0 1-8 8 8 8 0 0 1 0-16h44V46" fill="#f4ead2" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M34 30a8 8 0 0 0 0 16h8" fill="none" stroke="${S}" stroke-width="3"/><path d="M50 54h22M50 62h22M50 70h16" stroke="#8e3b1f" stroke-width="2.5" stroke-linecap="round"/>`,
    `<path d="M32 70c0-24 12-38 28-38s28 14 28 38v8H74V66H46v12H32z" fill="#c9a227" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M46 66h28v16H46z" fill="#f0d2b4" stroke="${S}" stroke-width="3"/><path d="M60 32c0-10 4-14 14-14-2 4-2 8 0 10-6 0-10 2-14 4z" fill="${R}" stroke="${S}" stroke-width="2.5"/><path d="M60 32V18" stroke="${R}" stroke-width="5"/>`,
    `<path d="M60 22c10-2 16 6 12 14" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M12 66q48-56 96 0q-12 10-48 10t-48-10z" fill="#3a3a3a" stroke="${G}" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 64q38-30 76 0" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="60" cy="52" r="9" fill="${R}" stroke="${G}" stroke-width="3"/><circle cx="60" cy="52" r="3.5" fill="${W}"/><path d="M60 80l4 8h9l-7 5 3 9-9-6-9 6 3-9-7-5h9z" fill="${G}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`
  ],
  informatik: [
    `<path d="M60 26c14 0 22 10 22 24v18c0 14-10 24-22 24S38 82 38 68V50c0-14 8-24 22-24z" fill="${W}" stroke="${S}" stroke-width="3"/><path d="M60 26v22M38 48h44" stroke="${S}" stroke-width="2.5"/><path d="M60 26q0-10 10-14" fill="none" stroke="${S}" stroke-width="2.5"/>`,
    `<text x="60" y="72" text-anchor="middle" style="font:900 38px ui-monospace,monospace;fill:${S}">&lt;/&gt;</text>`,
    `<rect x="30" y="32" width="60" height="38" rx="4" fill="#2b2b2b" stroke="${S}" stroke-width="3"/><rect x="35" y="37" width="50" height="28" fill="#0c1a12"/><path d="M40 46l6 4-6 4M50 56h12" stroke="#5ff08a" stroke-width="2.5" fill="none"/><path d="M22 74h76l-6 10H28z" fill="#bbb" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
    `<rect x="36" y="38" width="48" height="40" rx="10" fill="#bbb" stroke="${S}" stroke-width="3"/><circle cx="50" cy="56" r="6" fill="${G}" stroke="${S}" stroke-width="2.5"/><circle cx="70" cy="56" r="6" fill="${G}" stroke="${S}" stroke-width="2.5"/><path d="M50 68h20" stroke="${S}" stroke-width="3"/><path d="M60 38V26" stroke="${S}" stroke-width="3"/><circle cx="60" cy="24" r="4" fill="${R}"/><path d="M36 54h-6M84 54h6" stroke="${S}" stroke-width="3"/><path d="M84 86l-8 12 10-2-6 12" fill="none" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>`
  ]
};
function bild(fach, stufe, gross = 96) {
  const id = `tb${fach}${stufe}${Math.random().toString(36).slice(2, 6)}`;
  if (!stufe) return `<svg viewBox="0 0 120 120" width="${gross}" height="${gross}" class="titel-bild" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#ece8df" stroke="#cfc8b8" stroke-width="4" stroke-dasharray="6 6"/><g opacity=".22" transform="translate(12 10) scale(.8)">${MOTIV[fach][0]}</g><text x="60" y="70" text-anchor="middle" style="font:800 30px Archivo,sans-serif;fill:#b5ad9c">?</text></svg>`;
  const r = RAHMEN[stufe - 1], leg = stufe === 4;
  const strahlen = leg ? Array.from({ length: 16 }, (_, k) => `<path d="M60 60L${60 + 64 * Math.cos(k * Math.PI / 8 - .1)} ${60 + 64 * Math.sin(k * Math.PI / 8 - .1)}L${60 + 64 * Math.cos(k * Math.PI / 8 + .1)} ${60 + 64 * Math.sin(k * Math.PI / 8 + .1)}z" fill="${G}" opacity=".35"/>`).join('') : '';
  return `<svg viewBox="0 0 120 120" width="${gross}" height="${gross}" class="titel-bild" aria-hidden="true">
    <defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${r.a}"/><stop offset="1" stop-color="${r.b}"/></radialGradient></defs>
    ${strahlen}<circle cx="60" cy="58" r="52" fill="url(#${id})" stroke="${S}" stroke-width="3"/>
    <circle cx="60" cy="58" r="43" fill="${leg ? '#111' : '#fbfaf6'}" stroke="${S}" stroke-width="2"/>
    <g transform="translate(13 9) scale(.78)">${MOTIV[fach][stufe - 1]}</g>
    <path d="M30 98h60l-6 8 6 8H30l6-8z" fill="${leg ? R : S}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>
    <text x="60" y="110" text-anchor="middle" style="font:800 11px Archivo,sans-serif;fill:${G};letter-spacing:1px">${'★'.repeat(stufe)}</text></svg>`;
}

/* Auswertung pro Fach: verschiedene Aufgaben, Durchschnitt der besten Ergebnisse */
/* anzahl: { fach: Anzahl Aufgaben im Fach } – hat ein Fach weniger Aufgaben als verlangt, genügen alle */
const DIKTAT = /^(de|en)-diktat-\d$/, DK_PRO = fach => fach === 'deutsch' ? 10 : 5;   /* richtige Sätze pro gelöste Aufgabe */
const dkRichtig = r => r.max_score > 0 && r.score >= r.max_score && !r.details?.tipps;
function auswerten(prog, pct, anzahl = {}) {
  const proFach = {};
  /* Für Titel zählen nur Versuche, bei denen die Lösungen noch nicht sichtbar waren (details.zaehlt !== false) */
  const dk = {}, gesichert = {};
  for (const r of prog) {
    if (r.subject === 'titel') { const f = String(r.activity_id).slice(6); gesichert[f] = Math.max(gesichert[f] || 0, +r.score || 0); continue; }
    if (/^sprint-/.test(r.activity_id || '')) continue;   /* Sprints sind reines Training */
    if (DIKTAT.test(r.activity_id)) { if (dkRichtig(r)) dk[r.subject] = (dk[r.subject] || 0) + 1; continue; }
    const p = pct(r); if (p == null || r.details?.zaehlt === false) continue; const f = proFach[r.subject] ||= {}; f[r.activity_id] = Math.max(f[r.activity_id] ?? 0, p); }
  /* Diktat: in Deutsch je 10, in English je 5 richtig geschriebene Sätze (ohne Tipp) = 1 richtig gelöste Aufgabe */
  for (const [fach, n] of Object.entries(dk)) for (let k = 0; k < Math.floor(n / DK_PRO(fach)); k++) (proFach[fach] ||= {})['diktat#' + k] = 100;
  return Object.fromEntries(Object.keys(TITEL).map(fach => {
    const werte = Object.values(proFach[fach] || {}), n = werte.length, schnitt = n ? Math.round(werte.reduce((a, b) => a + b, 0) / n) : 0;
    const noetig = st => { const tot = anzahl[fach] || 0; return Math.min(tot || Infinity, Math.max(st.min, Math.ceil(st.a * tot))); };
    let erreicht = 0; STUFEN.forEach((s, i) => { if (n >= noetig(s) && schnitt >= s.p) erreicht = i + 1; });
    const stufe = Math.max(erreicht, gesichert[fach] || 0);
    const naechste = STUFEN[stufe] && { n: noetig(STUFEN[stufe]), p: STUFEN[stufe].p };
    let ziel = '';
    if (naechste) { const fehlt = Math.max(0, naechste.n - n), teile = [];
      if (fehlt) teile.push(`noch ${fehlt} ${fehlt === 1 ? 'Aufgabe' : 'Aufgaben'}`); if (schnitt < naechste.p) teile.push(`Schnitt auf ${naechste.p} %`);
      ziel = `Nächster Titel «${TITEL[fach][stufe]}»: ${teile.join(' und ')}`; }
    const anteil = !naechste ? 1 : Math.min(1, (Math.min(n, naechste.n) / naechste.n + (naechste.p ? Math.min(schnitt, naechste.p) / naechste.p : 1)) / 2);
    return [fach, { stufe, erreicht, gesichert: gesichert[fach] || 0, n, schnitt, naechste, titel: stufe ? TITEL[fach][stufe - 1] : null, ziel, anteil }];
  }));
}
window.ZoPAmPTitel = { TITEL, STUFEN, bild, auswerten, DIKTAT, dkRichtig, DK_PRO };
})();
