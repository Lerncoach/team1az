/*
  ZoPAmP – Museum (virtuelle Ausstellung)
  ---------------------------------------
  Ein Kapitel mit "ausstellung" wird als Museum dargestellt: Eingangshalle mit Grundriss und
  Museumspass, dazu Räume mit Ausstellungsstücken, Links und Übungen.
*/
{
const A = () => window.ZoPAmPAufgaben;
const linkKarte = l => { const id = window.ZoPAmPAufgaben?.YT_ID(l.url);
  if (id) return `<details class="yt-det"><summary class="link-k"><span class="small">${esc(l.art)} · ${esc(l.quelle)}</span><b>▶ ${esc(l.titel)}</b><span class="small">Hier abspielen</span></summary>${window.ZoPAmPAufgaben.ytEmbed(id, { titel: l.titel })}</details>`;
  return null; };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = v => A().fmt(v);

/* ---------- Der Professor ---------- */
function prof(gross = 110, variante) {
  if (variante === 'graf') return graf(gross);
  if (variante === 'bit') return bitFuehrer(gross);
  return `<svg class="prof" viewBox="0 0 120 120" width="${gross}" height="${gross}" aria-hidden="true">
    <defs><clipPath id="prof-c"><circle cx="60" cy="60" r="57"/></clipPath>
      <linearGradient id="prof-licht" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0d9c4"/><stop offset=".7" stop-color="#e2c3a7"/><stop offset="1" stop-color="#c9a487"/></linearGradient></defs>
    <circle cx="60" cy="60" r="58" fill="#111"/>
    <g clip-path="url(#prof-c)">
      <circle cx="60" cy="60" r="40" fill="#d42a1f" opacity=".18"/>
      <path d="M8 122C12 94 34 86 60 86s48 8 52 36z" fill="#1c1c1c"/>
      <path d="M38 90l9-21 12 20zM82 90l-9-21-12 20z" fill="#2b2b2b" stroke="#000"/>
      <path d="M51 87l9 14 9-14z" fill="#eee"/>
      <path d="M58 89h4l1.5 12-3.5 5-3.5-5z" fill="#d42a1f"/>
      <rect x="53" y="70" width="14" height="17" fill="#d2b196"/>
      <ellipse cx="41.5" cy="56" rx="3.2" ry="5.5" fill="#d9b89c"/><ellipse cx="78.5" cy="56" rx="3.2" ry="5.5" fill="#c9a487"/>
      <path d="M41 49C40 34 48 26 60 26s20 8 19 23l-2 13c-2 12-11 18-17 18s-15-6-17-18z" fill="url(#prof-licht)"/>
      <ellipse cx="52" cy="32" rx="5.5" ry="2.6" fill="#fff" opacity=".4" transform="rotate(-20 52 32)"/>
      <path d="M51 40q9-2.5 18 0" stroke="#c9a487" stroke-width="1" fill="none" opacity=".6"/>
      <path d="M48 31.5L66 42" stroke="#a5573f" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <path d="M51 30.5l-1.4 3.4M54.5 32.6l-1.4 3.4M58 34.6l-1.4 3.4M61.5 36.7l-1.4 3.4M65 38.8l-1.4 3.4" stroke="#a5573f" stroke-width="1" stroke-linecap="round"/>
      <path d="M45 63c2 6 5 9 8 11M75 63c-2 6-5 9-8 11" stroke="#b8927a" stroke-width="1.2" fill="none"/>
      <path d="M45 46l12 4v2.5l-12-2.8zM75 46l-12 4v2.5l12-2.8z" fill="#2b2b2b"/>
      <ellipse cx="51" cy="55" rx="4" ry="1.7" fill="#111"/><ellipse cx="69" cy="55" rx="4" ry="1.7" fill="#111"/>
      <circle cx="69" cy="55" r="7" fill="#fff" fill-opacity=".12" stroke="#f2c200" stroke-width="2"/>
      <path d="M75.5 58c4 10 4 20 1 30" stroke="#f2c200" stroke-width="1" stroke-dasharray="2 2" fill="none"/>
      <path d="M60 53l-2 10 3 1" stroke="#a8836a" stroke-width="1.4" fill="none"/>
      <path d="M51 68c5-2.5 13-2.5 18 0-5 1.6-13 1.6-18 0z" fill="#6e6e6e"/>
      <path d="M54 71.5q7 2 13-1.5" stroke="#6b3a2e" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M56.5 73.5h7L60 83z" fill="#7a7a7a"/>
    </g>
    <circle cx="60" cy="60" r="57" fill="none" stroke="#f2c200" stroke-width="2.5"/>
  </svg>`;
}

/* ---------- Raumsymbole (64 × 64) ---------- */
let symZaehler = 0;
const SYMBOLE = {
  netz: f => `<circle cx="32" cy="32" r="22" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M10 32h44M32 10c-9 7-9 37 0 44M32 10c9 7 9 37 0 44M14 21h36M14 43h36" fill="none" stroke="currentColor" stroke-width="1.6"/>${[[12, 14], [52, 16], [54, 50], [10, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${f}" stroke="currentColor" stroke-width="1.6"/>`).join('')}`,
  bewertung: f => `<rect x="6" y="12" width="52" height="34" rx="6" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M18 46l-4 10 12-10" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${15 + k * 9} 23l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="${k < 4 ? f : '#fff'}" stroke="currentColor" stroke-width="1"/>`).join('')}<path d="M14 39h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  netzplan: f => `<path d="M32 14L12 46M32 14l20 32M12 46h40M32 14v18M12 46l20-14 20 14" stroke="currentColor" stroke-width="2" fill="none"/><rect x="24" y="6" width="16" height="14" rx="3" fill="${f}" stroke="currentColor" stroke-width="2"/>${[[12, 46], [52, 46], [32, 32]].map(([x, y]) => `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2" fill="#fff" stroke="currentColor" stroke-width="2"/>`).join('')}<path d="M24 56h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  social: f => `<path d="M8 12h34a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H24l-9 8v-8H8a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M25 32s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z" fill="${f}" stroke="currentColor" stroke-width="1.4"/><circle cx="50" cy="44" r="10" fill="${f}" stroke="currentColor" stroke-width="2"/><path d="M45 44h10M50 39v10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
  planet: f => `<ellipse cx="32" cy="34" rx="28" ry="9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" transform="rotate(-18 32 34)"/>
    <circle cx="28" cy="35" r="15" fill="#4f8fe8" stroke="currentColor" stroke-width="2"/>
    <path d="M19 30c4-4 9-3 10 1s-3 5-1 9-4 4-6 1-1-6-3-11zM31 41c3-1 6 0 5 3s-4 3-6 1z" fill="#3f9a52"/>
    <circle cx="53" cy="17" r="6" fill="#ddd" stroke="currentColor" stroke-width="2"/><circle cx="51" cy="16" r="1.3" fill="#999"/>`,
  achse: f => `<circle cx="12" cy="12" r="7" fill="#f2c200"/>
    <path d="M10 50a26 10 0 0 0 46-6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><path d="M53 39l4 5-6 2" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="34" cy="34" r="15" fill="#4f8fe8" stroke="currentColor" stroke-width="2"/>
    <path d="M34 34m-15 0a15 15 0 0 0 30 0" fill="#0b1f3a" opacity=".5"/>
    <line x1="27" y1="12" x2="41" y2="56" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`,
  zonen: () => { const id = 'sy-z' + (++symZaehler); return `<clipPath id="${id}"><circle cx="32" cy="32" r="22"/></clipPath>
    <g clip-path="url(#${id})"><rect x="0" y="0" width="64" height="64" fill="#e8f1ff"/><rect y="17" width="64" height="7" fill="#2e8b57"/><rect y="24" width="64" height="5" fill="#f2c200"/><rect y="29" width="64" height="6" fill="#d42a1f"/><rect y="35" width="64" height="5" fill="#f2c200"/><rect y="40" width="64" height="7" fill="#2e8b57"/></g>
    <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M32 10v44" stroke="currentColor" stroke-width="1" opacity=".5"/>`; },
  wolke: () => `<circle cx="42" cy="18" r="9" fill="#f2c200"/>
    <path d="M14 40a9 9 0 0 1 4-17 12 12 0 0 1 23-2 9 9 0 0 1 9 19z" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 46l-3 8M30 46l-3 8M40 46l-3 8" stroke="#4f8fe8" stroke-width="3" stroke-linecap="round"/>`,
  berge: f => `<path d="M4 54l18-28 9 12 10-20 19 36z" fill="#9aa5b1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M36 26l5-8 5 9-5-2z M17 34l5-8 4 6-4-1z" fill="#fff"/>
    <path d="M6 14h22M10 20h14" stroke="${f}" stroke-width="3" stroke-linecap="round"/><path d="M26 10l5 4-5 4" fill="none" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`,
  diagramm: () => `<path d="M8 6v50h50" fill="none" stroke="currentColor" stroke-width="2"/>
    ${[22, 26, 30, 40, 44, 34].map((h, i) => `<rect x="${12 + i * 7.5}" y="${54 - h}" width="5.5" height="${h}" fill="#4f8fe8"/>`).join('')}
    <polyline points="15,46 22,40 30,30 37,24 45,27 52,38" fill="none" stroke="#d42a1f" stroke-width="2.5"/>
    ${[[15, 46], [22, 40], [30, 30], [37, 24], [45, 27], [52, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#d42a1f"/>`).join('')}`
};
Object.assign(SYMBOLE, {
  sonne: () => `${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8; return `<line x1="${32 + 15 * Math.cos(a)}" y1="${34 + 15 * Math.sin(a)}" x2="${32 + (k % 2 ? 24 : 29) * Math.cos(a)}" y2="${34 + (k % 2 ? 24 : 29) * Math.sin(a)}" stroke="#f2c200" stroke-width="${k % 2 ? 2 : 3}" stroke-linecap="round"/>`; }).join('')}
    <circle cx="32" cy="34" r="13" fill="#f2c200" stroke="currentColor" stroke-width="1.5"/>
    <path d="M26 33q1.5-2 3 0M35 33q1.5-2 3 0M27 39q5 3.5 10 0" stroke="#8a5a00" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M23 18l3-8 4 5 2-7 2 7 4-5 3 8z" fill="#f2c200" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  schloss: () => `<path d="M4 54h56" stroke="currentColor" stroke-width="2"/>
    <rect x="6" y="30" width="18" height="24" fill="#efe6d2" stroke="currentColor" stroke-width="1.5"/><rect x="40" y="30" width="18" height="24" fill="#efe6d2" stroke="currentColor" stroke-width="1.5"/>
    <rect x="22" y="24" width="20" height="30" fill="#efe6d2" stroke="currentColor" stroke-width="1.5"/><path d="M20 24l12-10 12 10z" fill="#f2c200" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    ${[9, 14, 19, 43, 48, 53].map(x => `<rect x="${x - 1.5}" y="36" width="3" height="7" fill="#7a6a4a"/>`).join('')}${[27, 32, 37].map(x => `<rect x="${x - 1.5}" y="32" width="3" height="8" fill="#7a6a4a"/>`).join('')}
    <path d="M29 54v-8h6v8" fill="#5a4a2a"/><circle cx="32" cy="20" r="1.8" fill="#d42a1f"/>`,
  pyramide: () => `<path d="M32 8L58 56H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 8l6 11H26z" fill="#f2c200"/><path d="M26 19h12l5 9H21z" fill="#d42a1f" opacity=".75"/><path d="M21 28h22l5 9H16z" fill="#d42a1f"/><path d="M16 37h32l10 19H6z" fill="#3a3a3a"/>
    <path d="M32 8L58 56H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  licht: () => `${[-60, -30, 0, 30, 60].map(a => { const r = (a - 90) * Math.PI / 180; return `<line x1="${32 + 12 * Math.cos(r)}" y1="${30 + 12 * Math.sin(r)}" x2="${32 + 24 * Math.cos(r)}" y2="${30 + 24 * Math.sin(r)}" stroke="#f2c200" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
    <path d="M6 34q13-5 26 4q13-9 26-4v20q-13-5-26 4q-13-9-26-4z" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 38v20" stroke="currentColor" stroke-width="1.5"/><path d="M11 41q8-2 16 2M11 46q8-2 16 2M37 43q8-4 16-2M37 48q8-4 16-2" stroke="#999" stroke-width="1.2" fill="none"/>`,
  flagge: () => `<path d="M10 8v52" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    ${Array.from({ length: 13 }, (_, k) => `<rect x="11" y="${10 + k * 2.6}" width="46" height="2.6" fill="${k % 2 ? '#fff' : '#d42a1f'}"/>`).join('')}
    <rect x="11" y="10" width="20" height="18.2" fill="#1f2a5a"/>${Array.from({ length: 13 }, (_, k) => { const a = k * 2 * Math.PI / 13; return `<circle cx="${21 + 6 * Math.cos(a)}" cy="${19 + 6 * Math.sin(a)}" r="1" fill="#fff"/>`; }).join('')}
    <rect x="11" y="10" width="46" height="33.8" fill="none" stroke="currentColor" stroke-width="1.5"/>`,
  kokarde: () => `<path d="M14 50c-4-16 4-36 22-40 10-2 18 6 14 14-3 6-10 6-12 12l10 14z" fill="#d42a1f" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M10 50h44v6H10z" fill="#8e1b14" stroke="currentColor" stroke-width="2"/>
    <circle cx="44" cy="44" r="9" fill="#1f2a5a" stroke="currentColor" stroke-width="1.5"/><circle cx="44" cy="44" r="6" fill="#fff"/><circle cx="44" cy="44" r="3" fill="#d42a1f"/>`,
  zweispitz: () => `<path d="M4 42q28-34 56 0q-6 6-28 6t-28-6z" fill="#111" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M8 42q24 8 48 0" stroke="#f2c200" stroke-width="2" fill="none"/>
    <circle cx="32" cy="30" r="7" fill="#1f2a5a"/><circle cx="32" cy="30" r="4.6" fill="#fff"/><circle cx="32" cy="30" r="2.3" fill="#d42a1f"/>`
});
const symbol = (r, gross = 56) => `<svg class="raum-sym" viewBox="0 0 64 64" width="${gross}" height="${gross}" aria-hidden="true">${(SYMBOLE[r.symbol] || (() => ''))(r.farbe)}</svg>`;
const sprech = (text, gross, variante) => `<div class="prof-sprech">${prof(gross, variante)}<div class="blase">${text}</div></div>`;

/* Der Zeremonienmeister von Versailles (Allongeperücke, roter Rock) */
/* Reiseführer im Computer: «Bit», ein kleines Datenpaket */
function bitFuehrer(gross = 110) {
  return `<svg class="prof" viewBox="0 0 120 120" width="${gross}" height="${gross}" aria-hidden="true">
    <circle cx="60" cy="60" r="58" fill="#0d2a1e"/>
    <path d="M10 92h30v-10h20M110 30H86v12H70M12 36h18v14" stroke="#c99700" stroke-width="2" fill="none" opacity=".55"/>
    <circle cx="40" cy="92" r="2.5" fill="#c99700"/><circle cx="86" cy="42" r="2.5" fill="#c99700"/><circle cx="30" cy="50" r="2.5" fill="#c99700"/>
    <path d="M60 30V20" stroke="#111" stroke-width="3"/><circle cx="60" cy="17" r="5" fill="#d42a1f" stroke="#111" stroke-width="2"/>
    <rect x="33" y="30" width="54" height="50" rx="12" fill="#f2c200" stroke="#111" stroke-width="3"/>
    <rect x="40" y="38" width="40" height="22" rx="7" fill="#111"/>
    <circle cx="51" cy="49" r="5" fill="#fff"/><circle cx="69" cy="49" r="5" fill="#fff"/><circle cx="52" cy="50" r="2.4" fill="#111"/><circle cx="70" cy="50" r="2.4" fill="#111"/>
    <path d="M51 67q9 7 18 0" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>
    <text x="60" y="77.5" text-anchor="middle" style="font:800 7px ui-monospace,monospace;fill:#7a5c00">0101</text>
    <path d="M33 58l-11-6M87 58l11-8" stroke="#111" stroke-width="3.5" stroke-linecap="round"/><circle cx="21" cy="51" r="4" fill="#f2c200" stroke="#111" stroke-width="2"/><circle cx="99" cy="49" r="4" fill="#f2c200" stroke="#111" stroke-width="2"/>
    <path d="M47 80v10M73 80v10" stroke="#111" stroke-width="3.5" stroke-linecap="round"/><path d="M42 91h10M68 91h10" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="57" fill="none" stroke="#f2c200" stroke-width="2.5"/>
  </svg>`;
}

function graf(gross = 110) {
  const locken = [];
  for (let k = 0; k < 9; k++) { const a = Math.PI * (1.05 + k * 0.1125); locken.push([60 + 25 * Math.cos(a), 46 + 22 * Math.sin(a), 8]); }
  for (let k = 0; k < 6; k++) { locken.push([37 - (k % 2) * 3, 52 + k * 10, 8.5]); locken.push([83 + (k % 2) * 3, 52 + k * 10, 8.5]); }
  const wig = locken.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#e9e4da" stroke="#b8b0a2" stroke-width="1"/><path d="M${(x - r / 2).toFixed(1)} ${y.toFixed(1)}q${r / 2} ${-r / 2} ${r} 0" stroke="#b8b0a2" fill="none" stroke-width="1"/>`).join('');
  return `<svg class="prof" viewBox="0 0 120 120" width="${gross}" height="${gross}" aria-hidden="true">
    <defs><clipPath id="graf-c"><circle cx="60" cy="60" r="57"/></clipPath>
      <linearGradient id="graf-licht" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3e2d2"/><stop offset=".7" stop-color="#e6cbb3"/><stop offset="1" stop-color="#cfae94"/></linearGradient></defs>
    <circle cx="60" cy="60" r="58" fill="#111"/>
    <g clip-path="url(#graf-c)">
      <circle cx="60" cy="58" r="42" fill="#f2c200" opacity=".12"/>
      <path d="M6 122c4-28 26-36 54-36s50 8 54 36z" fill="#8e1b14"/>
      <path d="M44 88l16 34 16-34" fill="none" stroke="#f2c200" stroke-width="2.5"/>
      <circle cx="54" cy="104" r="1.8" fill="#f2c200"/><circle cx="66" cy="104" r="1.8" fill="#f2c200"/><circle cx="57" cy="114" r="1.8" fill="#f2c200"/><circle cx="63" cy="114" r="1.8" fill="#f2c200"/>
      ${wig}
      <rect x="54" y="72" width="12" height="12" fill="#d8b89d"/>
      <path d="M46 84q14 8 28 0l-3 6q-11 7-22 0z M48 89q12 9 24 0l-2 7q-10 7-20 0z" fill="#fff" stroke="#ccc" stroke-width=".8"/>
      <path d="M44 48C44 35 51 30 60 30s16 5 16 18l-1 13c-2 11-9 17-15 17s-13-6-15-17z" fill="url(#graf-licht)"/>
      <path d="M44 42c4-10 28-10 32 0-6-4-26-4-32 0z" fill="#e9e4da" stroke="#b8b0a2" stroke-width=".8"/>
      <path d="M47 47.5l10.5 3.5M73 47.5l-10.5 3.5" stroke="#3a2b22" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M48 54.5q4-2 8 0q-4 1.2-8 0zM64 54.5q4-2 8 0q-4 1.2-8 0z" fill="#111"/>
      <path d="M60 54l-1.8 9 2.6.8" stroke="#a8836a" stroke-width="1.3" fill="none"/>
      <path d="M53 68.5q7-2.2 14 0" stroke="#4a362c" stroke-width="1.3" fill="none"/>
      <path d="M54 72q4 .8 8 0t6-2.5" stroke="#7a3a2e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <circle cx="69" cy="65" r="1.2" fill="#111"/>
    </g>
    <circle cx="60" cy="60" r="57" fill="none" stroke="#f2c200" stroke-width="2.5"/>
  </svg>`;
}

/* ---------- Ausstellungsstücke ---------- */
const EXPONATE = {
  bloecke: e => A().bloecke(e.bloecke),
  zahlen: e => `<div class="m-zahlen">${e.zahlen.map(z => `<div><b>${esc(z.zahl)}</b><span>${fmt(z.text)}</span></div>`).join('')}</div>${e.text ? `<p>${fmt(e.text)}</p>` : ''}`,
  klimadiagramm: e => `<div class="m-kd">${A().klimaSvg(e.daten)}</div>${e.bloecke ? A().bloecke(e.bloecke) : ''}`,

  zeitmaschine: e => `<div class="m-zm" data-k="0">
      <div class="m-zm-bild"></div>
      <div class="m-zm-text"><span class="small m-zm-zeit"></span><h3></h3><p></p></div>
      <div class="m-zm-leiste">${e.schritte.map((_, k) => `<button type="button" class="m-zm-punkt" data-k="${k}" aria-label="Schritt ${k + 1}"></button>`).join('')}</div>
      <div class="row"><button type="button" class="btn ghost sm" data-d="-1">◀ Zurück</button><button type="button" class="btn sm" data-d="1">Weiter ▶</button></div>
    </div>`,
  jahreslauf: () => `<div class="m-jl">
      <div class="row m-jl-tage">${JL.map((d, k) => `<button type="button" class="btn ${k ? 'ghost' : ''} sm" data-k="${k}">${d.datum}</button>`).join('')}</div>
      <div class="m-jl-grid"><div class="m-jl-bild"></div><dl class="m-jl-info"></dl></div>
    </div>`,
  zeitzonen: () => `<div class="m-zz">
      <div class="row"><label class="m-zz-l">Uhrzeit in Zürich <select class="m-zz-h">${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === 12 ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('')}</select></label>
      <label class="m-zz-l">Jahreszeit <select class="m-zz-s"><option value="w">Dezember (Winterzeit)</option><option value="s">Juli (Sommerzeit)</option></select></label></div>
      <div class="m-zz-staedte"></div>
      <p class="small">Reist du nach Osten, stellst du die Uhr pro Zeitzone eine Stunde vor, nach Westen eine Stunde zurück. Weil nicht alle Länder gleichzeitig auf Sommerzeit umstellen, ändert sich der Unterschied im Lauf des Jahres.</p>
    </div>`,
  taschenlampe: () => `<div class="m-tl">
      <label class="m-tl-l">Breitengrad: <b class="m-tl-lat">0°</b><input type="range" min="0" max="85" value="0" step="1" class="m-tl-r" aria-label="Breitengrad"></label>
      <div class="m-tl-bild"></div>
      <p class="m-tl-text"></p>
    </div>`,
  wolkenhaus: () => `<div class="m-wh">${wolkenhaus()}</div>`,
  hochtief: () => `<div class="m-ht">${hochtief()}</div>`,
  wetterlagen: e => `<div class="m-wl">${e.lagen.map(l => `<article class="m-wl-k"><div class="m-wl-kopf">${kompass(l.wind)}<div><h3>${esc(l.name)}</h3><span class="small">${esc(l.windtext)}</span></div></div>
      <dl>${l.punkte.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${fmt(v)}</dd>`).join('')}</dl></article>`).join('')}</div>`,
  klimawerkstatt: e => `<div class="m-kw">
      <div class="row m-kw-preset">${e.orte.map((o, k) => `<button type="button" class="btn ${k ? 'ghost' : ''} sm" data-k="${k}">${esc(o.ort)}</button>`).join('')}</div>
      <div class="m-kw-grid"><div class="m-kw-bild"></div>
      <div class="scroll"><table class="tab-ueb m-kw-tab"><thead><tr><th>Monat</th><th>°C</th><th>mm</th></tr></thead><tbody>
        ${['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'].map((m, i) => `<tr><th>${m}</th><td><input inputmode="decimal" data-t="${i}" aria-label="${m} Temperatur"></td><td><input inputmode="decimal" data-n="${i}" aria-label="${m} Niederschlag"></td></tr>`).join('')}
      </tbody></table></div></div>
      <p class="m-kw-auswertung"></p>
      ${e.hinweis ? `<p class="small">${fmt(e.hinweis)}</p>` : ''}
    </div>`
};

Object.assign(EXPONATE, {
  zeitleiste: e => `<div class="m-zl"><div class="m-zl-achse" role="tablist">${e.ereignisse.map((x, k) => `<button type="button" class="m-zl-p" data-k="${k}" role="tab"><span>${esc(x.jahr)}</span></button>`).join('')}</div>
    <div class="m-zl-info"><span class="m-zl-jahr"></span><h3></h3><p></p></div>
    <div class="row"><button type="button" class="btn ghost sm" data-d="-1">◀ Früher</button><button type="button" class="btn sm" data-d="1">Später ▶</button></div></div>`,
  bildanalyse: e => `<div class="m-ba ${e.breit ? 'breit' : ''}"><div class="m-ba-bild ${e.gross ? 'gross' : ''}">${e.svg}${e.punkte.map((p, k) => `<button type="button" class="m-ba-pt" style="left:${p.x}%;top:${p.y}%" data-k="${k}" aria-label="${esc(p.titel)}">${k + 1}</button>`).join('')}</div>
    <div class="m-ba-info"><p class="m-ba-zaehler small">0 von ${e.punkte.length} Details entdeckt</p><h3>Klicke auf eine Nummer im Bild.</h3><p></p></div></div>`,
  pyramide: e => `<div class="m-py"><div class="m-py-bild">${pyramideSvg(e.stufen)}</div><dl class="m-py-info"></dl></div>`,
  mengenbild: e => `<div class="m-mb ${e.knopf ? '' : 'fest'}"><div class="m-mb-gitter">${Array.from({ length: e.anzahl }, (_, k) => `<span class="m-mb-f ${k < e.markiert ? 'mark' : ''}">${FIGUR[e.figur || 'mensch']}</span>`).join('')}</div>
    <div class="m-mb-leg"><span><i class="mark"></i>${fmt(e.legende[0])}</span><span><i></i>${fmt(e.legende[1])}</span></div>
    ${e.knopf ? `<button type="button" class="btn sm m-mb-k">${esc(e.knopf)}</button>` : ''}<p class="m-mb-t">${fmt(e.text || '')}</p></div>`,
  generalstaende: () => `<div class="m-gs">
    <div class="row m-gs-modus"><button type="button" class="btn sm" data-m="s">Abstimmung nach Ständen</button><button type="button" class="btn ghost sm" data-m="k">Abstimmung nach Köpfen</button></div>
    <div class="m-gs-balken"></div>
    <label class="m-gs-l hidden">Wie viele Pfarrer aus dem Klerus wechseln zum 3. Stand? <b class="m-gs-z">0</b><input type="range" min="0" max="200" step="10" value="0" class="m-gs-r"></label>
    <p class="m-gs-erg"></p></div>`,
  gewalten: () => `<div class="m-gw"><div class="row m-gw-modus"><button type="button" class="btn sm" data-m="a">Absolutismus</button><button type="button" class="btn ghost sm" data-m="g">Gewaltenteilung</button><button type="button" class="btn ghost sm" data-m="s">Schweiz heute</button></div><div class="m-gw-bild"></div><p class="m-gw-t small"></p></div>`,
  karten: e => `<div class="m-ka">${e.karten.map(k => `<button type="button" class="m-k" aria-pressed="false"><span class="m-k-v">${k.symbol ? `<span class="m-k-sym">${esc(k.symbol)}</span>` : ''}${fmt(k.vorne)}<span class="small">umdrehen ↻</span></span><span class="m-k-h">${fmt(k.hinten)}</span></button>`).join('')}</div>`,
  quelle: e => `<figure class="m-q"><blockquote>${fmt(e.zitat)}</blockquote><figcaption>${fmt(e.herkunft)}</figcaption></figure>${e.frage ? `<p class="m-q-frage"><b>Denk nach:</b> ${fmt(e.frage)}</p>` : ''}`,
  video: e => `<div class="m-vid-e">${window.ZoPAmPAufgaben.ytEmbed(e.youtube, { titel: e.videotitel })}<p class="small yt-info"><b>${esc(e.videotitel)}</b>${[e.kanal, e.dauer].filter(Boolean).map(x => ' · ' + esc(x)).join('')}</p></div>`
});
Object.assign(EXPONATE, {
  bild: e => { const m = /viewBox="0 0 ([\d.]+)/.exec(e.svg || ''), w = m ? +m[1] : 0; return `<figure class="m-bild"${w && w < 560 ? ` style="max-width:${Math.round(w * 1.25)}px"` : ''}>${e.svg}${e.text ? `<figcaption class="small">${fmt(e.text)}</figcaption>` : ''}</figure>`; },
  links: e => `<div class="weiter-k">${e.links.map(l => linkKarte(l) || `<a class="link-k" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="small">${esc(l.art)} · ${esc(l.quelle)}</span><b>${esc(l.titel)}</b>${l.text ? `<span class="small">${esc(l.text)}</span>` : ''}</a>`).join('')}</div>`,
  kette: e => `<ol class="m-kette">${e.glieder.map(g => `<li><span class="m-kette-sym">${esc(g.symbol || '')}</span><b>${esc(g.titel)}</b><span class="small">${fmt(g.text)}</span></li>`).join('')}</ol>${e.text ? `<p>${fmt(e.text)}</p>` : ''}`,
  skala: e => `<div class="m-skala">${e.stufen.map(s => `<div class="m-sk-z"><span class="m-sk-w">${esc(s.wert)}</span><span class="m-sk-b" style="width:${s.breite}%;background:${s.farbe}"></span><span class="m-sk-t">${fmt(s.text)}</span></div>`).join('')}</div>${e.text ? `<p class="small">${fmt(e.text)}</p>` : ''}`,
  ton: () => `<div class="m-ton"><div class="m-ton-bild"></div>
    <div class="m-ton-reg"><label>Tonhöhe (Frequenz): <b class="m-ton-f"></b><input type="range" class="m-ton-fr" min="0" max="100" value="40"></label>
    <label>Lautstärke (Amplitude): <b class="m-ton-a"></b><input type="range" class="m-ton-ar" min="5" max="100" value="50"></label></div>
    <div class="row"><button type="button" class="btn sm m-ton-play">▶ Ton abspielen</button><span class="small">Achtung: Kopfhörer leise stellen.</span></div><p class="m-ton-info small"></p></div>`,
  linse: () => `<div class="m-li"><div class="m-li-bild"></div><label class="m-li-l">Abstand der Kerze zur Linse: <b class="m-li-g"></b><input type="range" class="m-li-r" min="110" max="300" value="220"></label><p class="m-li-t"></p></div>`,
  sehfehler: () => `<div class="m-sf"><div class="row m-sf-modus"><button type="button" class="btn sm" data-m="n">Normalsichtig</button><button type="button" class="btn ghost sm" data-m="k">Kurzsichtig</button><button type="button" class="btn ghost sm" data-m="w">Weitsichtig</button>
    <label class="m-sf-br"><input type="checkbox"> Brille aufsetzen</label></div><div class="m-sf-bild"></div><p class="m-sf-t"></p></div>`,
  blindfleck: () => `<div class="m-bf"><div class="m-bf-feld"><span class="m-bf-x">✚</span><span class="m-bf-p"></span></div>
    <ol class="small"><li>Schliesse dein <b>linkes</b> Auge.</li><li>Schau mit dem rechten Auge auf das Kreuz – nur auf das Kreuz!</li><li>Bewege den Kopf langsam zum Bildschirm hin und wieder weg (ca. 20–50 cm).</li><li>Bei einem bestimmten Abstand verschwindet der rote Punkt: Sein Bild fällt auf deinen <b>blinden Fleck</b>.</li></ol></div>`,
  reaktionstest: () => `<div class="m-rt"><button type="button" class="m-rt-feld" data-z="start">Klicke hier, um zu starten</button>
    <p class="m-rt-erg small">Warte, bis das Feld <b>grün</b> wird, und klicke dann so schnell du kannst. Fünf Versuche.</p><ol class="m-rt-liste"></ol></div>`
});
/* Fahrzeuge und Figuren für Bewegungs-Stationen */
function autoSvg(x, y, k = 1, farbe = '#d42a1f', id = 'a') {
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <defs><linearGradient id="au-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="${farbe}" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
    <ellipse cx="0" cy="2" rx="46" ry="5" fill="#000" opacity=".18"/>
    <path d="M-46 -6c0-8 4-12 12-13l14-3 14-12c4-3 9-4 14-4h18c6 0 10 2 14 6l10 10 12 2c8 1 12 6 12 12v6h-100z" fill="${farbe}"/>
    <path d="M-46 -6c0-8 4-12 12-13l14-3 14-12c4-3 9-4 14-4h18c6 0 10 2 14 6l10 10 12 2c8 1 12 6 12 12v6h-100z" fill="url(#au-${id})"/>
    <path d="M-14 -24l10-9c3-2 6-3 9-3h6v12zM14 -36h10c4 0 7 2 9 5l7 7h-26z" fill="#bfe0f0" stroke="#333" stroke-width=".8"/>
    <rect x="40" y="-14" width="7" height="4" rx="1" fill="#ffe08a"/><rect x="-47" y="-14" width="5" height="4" rx="1" fill="#e04a3a"/>
    ${[-26, 30].map(cx => `<g transform="translate(${cx} 0)"><circle r="10" fill="#1a1a1a"/><circle r="5.5" fill="#bfc4c9"/><circle r="2" fill="#666"/></g>`).join('')}
  </g>`;
}
function personSvg(neigung = 0, farbe = '#2f63c8') {
  return `<g transform="rotate(${neigung} 0 0)"><rect x="-6" y="-60" width="12" height="34" rx="5" fill="${farbe}"/><circle cx="0" cy="-70" r="9" fill="#f3cdb5" stroke="#c99a7e"/><path d="M-4 -26l-3 26M4 -26l3 26" stroke="#333" stroke-width="5" stroke-linecap="round"/><path d="M-6 -54l-12 18M6 -54l12 18" stroke="${farbe}" stroke-width="4" stroke-linecap="round"/></g>`;
}

Object.assign(EXPONATE, {
  rennen: e => `<div class="m-rn"><div class="m-rn-bahn"></div><div class="row"><button type="button" class="btn sm m-rn-start">▶ Start</button><button type="button" class="btn ghost sm m-rn-reset">Zurück</button><span class="small m-rn-zeit">0,0 s</span></div><p class="small">${fmt(e.text || '')}</p></div>`,
  stroboskop: () => `<div class="m-st"><div class="row m-st-modus"><button type="button" class="btn sm" data-m="g">gleichförmig</button><button type="button" class="btn ghost sm" data-m="b">beschleunigt</button><button type="button" class="btn ghost sm" data-m="v">verzögert (bremsen)</button><button type="button" class="btn ghost sm" data-m="r">Stillstand</button></div>
    <div class="m-st-strasse"></div><div class="m-st-dia"></div><p class="m-st-t"></p></div>`,
  traegheit: () => `<div class="m-tr"><div class="row"><button type="button" class="btn sm" data-m="an">Bus fährt an</button><button type="button" class="btn sm" data-m="br">Bus bremst</button><button type="button" class="btn sm" data-m="kurve">Bus fährt in eine Linkskurve</button></div><div class="m-tr-bild"></div><p class="m-tr-t">Wähle eine Situation.</p></div>`,
  umrechner: () => `<div class="m-ur"><label>km/h <input type="number" class="m-ur-k" value="36" inputmode="decimal"></label><span class="m-ur-p">⇄</span><label>m/s <input type="number" class="m-ur-m" value="10" inputmode="decimal"></label><p class="small">Merke: <b>km/h ÷ 3,6 = m/s</b> und <b>m/s × 3,6 = km/h</b> (weil 1 km = 1000 m und 1 h = 3600 s).</p></div>`,
  anhalteweg: () => `<div class="m-aw"><label class="m-li-l">Geschwindigkeit: <b class="m-aw-v"></b><input type="range" class="m-aw-r" min="10" max="120" step="10" value="50"></label><div class="m-aw-bild"></div><p class="m-aw-t"></p></div>`
});
const FIGUR = {
  mensch: '<svg viewBox="0 0 20 30" aria-hidden="true"><circle cx="10" cy="6" r="5"/><path d="M3 30v-12q0-6 7-6t7 6v12z"/></svg>',
  soldat: '<svg viewBox="0 0 20 30" aria-hidden="true"><path d="M3 5q7-7 14 0z"/><circle cx="10" cy="9" r="4.5"/><path d="M3 30v-12q0-5 7-5t7 5v12z"/><path d="M17 4v20" stroke-width="1.5"/></svg>'
};
function pyramideSvg(st) {
  const n = st.length, H = 300, W = 420, h = H / n;
  return `<svg viewBox="0 0 ${W} ${H + 10}" class="py-svg" role="img" aria-label="Ständepyramide">${st.map((s, k) => {
    const y1 = k * h, y2 = (k + 1) * h, b = y => (y / H) * (W / 2);
    const pts = `${W / 2 - b(y1)},${y1} ${W / 2 + b(y1)},${y1} ${W / 2 + b(y2)},${y2 - 3} ${W / 2 - b(y2)},${y2 - 3}`;
    return `<g class="py-st" data-k="${k}" tabindex="0" role="button" aria-label="${esc(s.name)}"><polygon points="${pts}" style="fill:${s.farbe}"/><text x="${W / 2}" y="${y1 + h / 2 + (k ? 5 : 14)}" class="py-t" style="fill:${s.schrift || '#fff'}">${esc(s.name)}</text></g>`;
  }).join('')}</svg>`;
}

/* Jahreslauf-Daten (Dossier S. 6) */
const JL = [
  { datum: '21. März', neigung: 0, jz: 'Frühlingsanfang (Nordhalbkugel)', sonne: 'Die Sonne steht senkrecht über dem Äquator.', aeq: 'Tag und Nacht sind gleich lang.', np: 'erstmals 24 Stunden hell', sp: 'letztmals 24 Stunden hell', ch: 'Tag und Nacht sind gleich lang.' },
  { datum: '21. Juni', neigung: 23.5, jz: 'Sommeranfang (Nordhalbkugel)', sonne: 'Die Sonne steht senkrecht über dem nördlichen Wendekreis.', aeq: 'Tag und Nacht sind gleich lang (am Äquator immer etwa 12 Stunden).', np: '24 Stunden hell (Polartag)', sp: '24 Stunden dunkel (Polarnacht)', ch: 'lange Tage, kurze Nächte' },
  { datum: '23. September', neigung: 0, jz: 'Herbstanfang (Nordhalbkugel)', sonne: 'Die Sonne steht senkrecht über dem Äquator.', aeq: 'Tag und Nacht sind gleich lang.', np: 'letztmals 24 Stunden hell', sp: 'erstmals 24 Stunden hell', ch: 'Tag und Nacht sind gleich lang.' },
  { datum: '21. Dezember', neigung: -23.5, jz: 'Winteranfang (Nordhalbkugel)', sonne: 'Die Sonne steht senkrecht über dem südlichen Wendekreis.', aeq: 'Tag und Nacht sind gleich lang (am Äquator immer etwa 12 Stunden).', np: '24 Stunden dunkel (Polarnacht)', sp: '24 Stunden hell (Polartag)', ch: 'kurze Tage, lange Nächte' }
];
function erdeSvg(alpha) {
  const cx = 330, cy = 140, R = 100, rad = alpha * Math.PI / 180;
  const rot = (x, y) => [cx + x * Math.cos(rad) + y * Math.sin(rad), cy - x * Math.sin(rad) + y * Math.cos(rad)];
  const breiten = [[66.5, 'nördl. Polarkreis'], [23.5, 'nördl. Wendekreis'], [0, 'Äquator'], [-23.5, 'südl. Wendekreis'], [-66.5, 'südl. Polarkreis']];
  const linien = breiten.map(([phi, n]) => {
    const p = phi * Math.PI / 180, x = R * Math.cos(p), y = -R * Math.sin(p);
    const [x1, y1] = rot(-x, y), [x2, y2] = rot(x, y);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${phi === 0 ? 'jl-aeq' : Math.abs(phi) === 23.5 ? 'jl-wk' : 'jl-pk'}"/><text x="${Math.max(x1, x2) + 8}" y="${(x1 > x2 ? y1 : y2) + 4}" class="jl-lab">${n}</text>`;
  }).join('');
  const [nx, ny] = rot(0, -R - 22), [sx, sy] = rot(0, R + 22), [npx, npy] = rot(0, -R - 34);
  const strahlen = [-60, -30, 0, 30, 60].map(dy => `<line x1="80" y1="${cy + dy}" x2="${cx - Math.sqrt(R * R - dy * dy) - 4}" y2="${cy + dy}" class="jl-strahl"/>`).join('');
  return `<svg viewBox="0 0 560 280" class="jl-svg" role="img" aria-label="Stellung der Erde zur Sonne">
    <defs><clipPath id="jl-c"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><radialGradient id="jl-s"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="#f2c200"/></radialGradient></defs>
    <circle cx="20" cy="${cy}" r="70" fill="url(#jl-s)"/><text x="20" y="${cy + 5}" class="jl-sonne">Sonne</text>
    ${strahlen}
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#4f8fe8"/>
    <g clip-path="url(#jl-c)"><rect x="${cx}" y="${cy - R}" width="${R}" height="${2 * R}" fill="#0b1f3a" opacity=".78"/></g>
    ${linien}
    <line x1="${nx}" y1="${ny}" x2="${sx}" y2="${sy}" class="jl-achse"/><text x="${npx}" y="${npy}" class="jl-n">N</text>
    <circle cx="${cx - R}" cy="${cy}" r="5" fill="#d42a1f"/>
    <text x="${cx - R - 8}" y="${cy + R + 30}" class="jl-lab">roter Punkt: Hier steht die Sonne mittags senkrecht.</text>
  </svg>`;
}

/* Zeitzonen */
const STAEDTE = [
  ['Zürich', 0, 0], ['London', -1, -1], ['New York', -6, -6], ['Rio de Janeiro', -4, -5], ['Tokio', 8, 7], ['Sydney', 10, 8]
];
const uhr = h => { const a = (h % 12) * 30 * Math.PI / 180; return `<svg viewBox="0 0 40 40" class="zz-uhr" aria-hidden="true"><circle cx="20" cy="20" r="18"/><line x1="20" y1="20" x2="${20 + 10 * Math.sin(a)}" y2="${20 - 10 * Math.cos(a)}" class="zz-h"/><line x1="20" y1="20" x2="20" y2="5" class="zz-m"/></svg>`; };

/* Taschenlampe */
function lampeSvg(lat) {
  const e = Math.max(5, 90 - lat) * Math.PI / 180, w = 70, L = w / Math.sin(e), yG = 210, x0 = 150;
  const dx = -Math.cos(e) * 400, dy = -Math.sin(e) * 400;
  const fl = Math.min(L, 380);
  return `<svg viewBox="0 0 560 240" class="tl-svg" role="img" aria-label="Sonnenstrahlen treffen auf den Boden">
    <rect x="0" y="${yG}" width="560" height="30" class="tl-boden"/>
    <polygon points="${x0},${yG} ${x0 + fl},${yG} ${x0 + fl + dx},${yG + dy} ${x0 + dx},${yG + dy}" class="tl-strahl"/>
    <line x1="${x0}" y1="${yG + 9}" x2="${x0 + fl}" y2="${yG + 9}" class="tl-mass"/>
    <line x1="${x0}" y1="${yG + 21}" x2="${x0 + w}" y2="${yG + 21}" class="tl-ref"/>
    <text x="${x0 + fl + 8}" y="${yG + 13}" class="tl-t" text-anchor="start">beleuchtete Fläche hier</text>
    <text x="${x0 + Math.max(fl, w) + 8}" y="${yG + 26}" class="tl-t tl-t3" text-anchor="start">zum Vergleich: Fläche am Äquator</text>
    <text x="20" y="24" class="tl-t2">Einfallswinkel: ${Math.round(Math.max(5, 90 - lat))}°</text>
  </svg>`;
}
const zoneVon = lat => lat <= 23.5 ? 'Tropenzone' : lat <= 40 ? 'Subtropenzone' : lat <= 60 ? 'Gemässigte Zone' : 'Kalte Zone';

/* Wolkenstockwerke */
function wolke(x, y, s, art) {
  if (art === 'cirrus') return `<path d="M${x} ${y}c${20 * s} -${10 * s} ${50 * s} -${12 * s} ${80 * s} -${4 * s}M${x + 10 * s} ${y + 8 * s}c${25 * s} -${8 * s} ${50 * s} -${8 * s} ${70 * s} 0" class="wh-cirrus"/>`;
  if (art === 'stratus') return `<rect x="${x}" y="${y}" width="${150 * s}" height="${14 * s}" rx="${7 * s}" class="wh-w"/>`;
  return `<g class="wh-w"><circle cx="${x}" cy="${y}" r="${14 * s}"/><circle cx="${x + 16 * s}" cy="${y - 10 * s}" r="${18 * s}"/><circle cx="${x + 36 * s}" cy="${y}" r="${14 * s}"/><rect x="${x}" y="${y}" width="${36 * s}" height="${14 * s}"/></g>`;
}
function wolkenhaus() {
  return `<svg viewBox="0 0 600 340" class="wh-svg" role="img" aria-label="Wolkenstockwerke">
    <rect x="0" y="0" width="600" height="340" class="wh-himmel"/>
    <line x1="0" y1="110" x2="600" y2="110" class="wh-grenze"/><line x1="0" y1="215" x2="600" y2="215" class="wh-grenze"/>
    <text x="590" y="24" class="wh-st">oberes Stockwerk · ca. 5–13 km · Eiskörnchen</text>
    <text x="590" y="130" class="wh-st">mittleres Stockwerk · ca. 2–7 km</text>
    <text x="590" y="235" class="wh-st">unteres Stockwerk · bis ca. 2 km · Wassertröpfchen</text>
    ${wolke(40, 60, 1, 'cirrus')}<text x="40" y="88" class="wh-n">Cirrus</text>
    ${wolke(180, 62, 0.8, 'stratus')}<text x="180" y="88" class="wh-n">Cirrostratus</text>
    ${wolke(40, 165, 0.9, 'stratus')}<text x="40" y="195" class="wh-n">Altostratus</text>
    ${wolke(220, 165, 0.8, 'cumulus')}<text x="210" y="195" class="wh-n">Altocumulus</text>
    ${wolke(40, 270, 1, 'stratus')}<text x="40" y="300" class="wh-n">Stratus</text>
    ${wolke(230, 268, 1, 'cumulus')}<text x="225" y="300" class="wh-n">Cumulus</text>
    <path d="M420 300c-10-40 0-80 20-110 10-40 30-90 50-130 20 0 50 0 80 6-30 10-40 20-40 30 20 40 30 80 20 110 10 30 0 70-10 94z" class="wh-cb"/>
    <text x="470" y="322" class="wh-n">Cumulonimbus</text><text x="470" y="336" class="wh-n2">über alle Stockwerke – Gewitter!</text>
    <rect x="0" y="312" width="410" height="28" class="wh-boden"/>
  </svg>`;
}
function hochtief() {
  return `<svg viewBox="0 0 600 300" class="ht-svg" role="img" aria-label="Hoch- und Tiefdruckgebiet">
    <rect x="0" y="250" width="600" height="50" class="ht-boden"/>
    <text x="150" y="40" class="ht-t">Hochdruckgebiet</text><text x="450" y="40" class="ht-t">Tiefdruckgebiet</text>
    <circle cx="150" cy="210" r="26" class="ht-h"/><text x="150" y="219" class="ht-b">H</text>
    <circle cx="450" cy="210" r="26" class="ht-tief"/><text x="450" y="219" class="ht-b">T</text>
    ${[110, 150, 190].map(x => `<line x1="${x}" y1="70" x2="${x}" y2="170" class="ht-ab"/>`).join('')}
    ${[410, 450, 490].map(x => `<line x1="${x}" y1="170" x2="${x}" y2="70" class="ht-auf"/>`).join('')}
    <text x="150" y="62" class="ht-k">kalte Luft sinkt ab</text><text x="450" y="62" class="ht-k">warme Luft steigt auf</text>
    <circle cx="70" cy="90" r="16" class="ht-sonne"/>
    <g class="ht-wolke"><circle cx="430" cy="92" r="16"/><circle cx="452" cy="82" r="20"/><circle cx="476" cy="94" r="14"/></g>
    <line x1="185" y1="238" x2="415" y2="238" class="ht-wind"/><text x="300" y="232" class="ht-k">Wind: vom Hoch ins Tief</text>
    <text x="150" y="285" class="ht-k">schönes, trockenes Wetter</text><text x="450" y="285" class="ht-k">Wolken und Regen</text>
    <defs><marker id="ht-pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
  </svg>`;
}
function kompass(grad) {
  const r = (grad + 180) * Math.PI / 180, x = 30 + 20 * Math.sin(r), y = 30 - 20 * Math.cos(r), x2 = 30 - 18 * Math.sin(r), y2 = 30 + 18 * Math.cos(r);
  return `<svg viewBox="0 0 60 60" class="m-kompass" aria-hidden="true"><circle cx="30" cy="30" r="27"/><text x="30" y="11">N</text><text x="30" y="56">S</text><text x="6" y="34">W</text><text x="54" y="34">O</text>
    ${grad == null ? '<circle cx="30" cy="30" r="4" class="k-still"/>' : `<line x1="${x2}" y1="${y2}" x2="${x}" y2="${y}" class="k-pfeil" marker-end="url(#k-pf)"/>`}
    <defs><marker id="k-pf" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d42a1f"/></marker></defs></svg>`;
}

/* Interaktivität binden */
function binden(root, raum) {
  const von = typ => raum.exponate.filter(x => x.typ === typ);
  bindenEnergie(root, von);
  bindenChemie(root, von);
  bindenMathe(root, von);
  bindenErde(root, von);
  bindenVoci(root, von);
  root.querySelectorAll('.m-rn').forEach((m, mi) => {
    const e = von("rennen")[mi], L = 100, W = 640, x0 = 150, x1 = W - 30, H = 46 * e.laeufer.length + 20; let t = 0, raf = null, last = 0;
    const zeichnen = () => {
      m.querySelector('.m-rn-bahn').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="rn-svg" role="img" aria-label="Wettrennen über 100 m"><rect width="${W}" height="${H}" rx="8" fill="#2f6b3a"/>
        ${e.laeufer.map((l, k) => { const y = 10 + k * 46, s = Math.min(L, l.v / 3.6 * t), x = x0 + (x1 - x0) * s / L, z = s >= L ? (L / (l.v / 3.6)).toFixed(1).replace('.', ',') + ' s' : ''; return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" fill="${k % 2 ? '#c8603a' : '#d06a42'}"/><text x="8" y="${y + 18}" class="rn-n">${esc(l.name)}</text><text x="8" y="${y + 33}" class="rn-v">${l.v} km/h</text><text x="${x}" y="${y + 30}" class="rn-e" text-anchor="middle">${l.symbol}</text><text x="${x1 + 4}" y="${y + 25}" class="rn-z">${z}</text>`; }).join('')}
        <line x1="${x1}" y1="4" x2="${x1}" y2="${H - 4}" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/><text x="${x0}" y="${H - 2}" class="rn-v">Start</text><text x="${x1 - 4}" y="${H - 2}" class="rn-v" text-anchor="end">100 m</text></svg>`;
      m.querySelector('.m-rn-zeit').textContent = `${t.toFixed(1).replace('.', ',')} s`;
    };
    const schritt = ts => { if (!last) last = ts; t += (ts - last) / 1000 * (e.zeitraffer || 1); last = ts; zeichnen(); if (e.laeufer.some(l => l.v / 3.6 * t < L) && t < 600) raf = requestAnimationFrame(schritt); else raf = null; };
    m.querySelector('.m-rn-start').onclick = () => { if (raf) return; last = 0; raf = requestAnimationFrame(schritt); };
    m.querySelector('.m-rn-reset').onclick = () => { cancelAnimationFrame(raf); raf = null; t = 0; zeichnen(); };
    zeichnen();
  });
  root.querySelectorAll('.m-st').forEach(m => {
    let modus = 'g';
    const D = { g: { s: t => 6 * t, v: () => 6, t: '<b>Gleichförmig:</b> In jeder Sekunde legt das Auto <b>gleich viel Weg</b> zurück. Die Abstände sind gleich gross. Im s-t-Diagramm: eine <b>gerade, ansteigende Linie</b>. Im v-t-Diagramm: eine <b>waagrechte Linie</b>.' },
      b: { s: t => 0.75 * t * t, v: t => 1.5 * t, t: '<b>Beschleunigt:</b> Das Auto wird schneller. Die Abstände werden <b>von Sekunde zu Sekunde grösser</b>. s-t-Diagramm: eine Kurve, die <b>immer steiler</b> wird. v-t-Diagramm: eine <b>ansteigende Linie</b>.' },
      v: { s: t => 12 * t - 0.75 * t * t, v: t => 12 - 1.5 * t, t: '<b>Verzögert (bremsen):</b> Das Auto wird langsamer. Die Abstände werden <b>immer kleiner</b>, bis es steht. s-t-Diagramm: eine Kurve, die <b>immer flacher</b> wird. v-t-Diagramm: eine <b>fallende Linie</b>.' },
      r: { s: () => 20, v: () => 0, t: '<b>Stillstand:</b> Das Auto bewegt sich nicht. s-t-Diagramm: eine <b>waagrechte Linie</b> (der Ort bleibt gleich). v-t-Diagramm: die Linie liegt auf <b>null</b>.' } };
    const dia = (f, yMax, yl, farbe) => { const W = 300, H = 170, L = 40, B = 26, T = 10, PW = W - L - 10, PH = H - T - B; let d = ''; for (let k = 0; k <= 80; k++) { const t = k / 10; d += `${k ? 'L' : 'M'}${(L + t / 8 * PW).toFixed(1)} ${(T + PH - f(t) / yMax * PH).toFixed(1)}`; }
      return `<svg viewBox="0 0 ${W} ${H}" class="st-dia" role="img" aria-label="${yl}-t-Diagramm"><rect x="${L}" y="${T}" width="${PW}" height="${PH}" class="st-feld"/>${[1, 2, 3, 4, 5, 6, 7].map(k => `<line x1="${L + k * PW / 8}" y1="${T}" x2="${L + k * PW / 8}" y2="${T + PH}" class="st-g"/>`).join('')}${[1, 2, 3].map(k => `<line x1="${L}" y1="${T + k * PH / 4}" x2="${L + PW}" y2="${T + k * PH / 4}" class="st-g"/>`).join('')}
        <path d="${d}" fill="none" stroke="${farbe}" stroke-width="3.5"/><text x="${L + PW}" y="${H - 6}" class="st-ax" text-anchor="end">Zeit t (s)</text><text x="6" y="${T + 10}" class="st-ax">${yl}</text><text x="${L - 4}" y="${T + PH + 14}" class="st-ax">0</text><text x="${L + PW / 2}" y="${H - 6}" class="st-ax">4</text></svg>`; };
    const zeigen = () => {
      const f = D[modus], W = 640, H = 120, x0 = 40, sk = 560 / 50;
      const autos = Array.from({ length: 9 }, (_, t) => { const x = x0 + Math.min(f.s(t), 50) * sk; return `<g opacity="${t === 8 ? 1 : 0.18 + t * 0.07}">${autoSvg(x, 86, 0.55, '#d42a1f', 'st' + t)}</g><line x1="${x}" y1="96" x2="${x}" y2="108" stroke="#f2c200" stroke-width="2"/><text x="${x}" y="118" class="st-ax" text-anchor="middle" fill="#ddd">${t} s</text>`; }).join('');
      m.querySelector('.m-st-strasse').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Auto jede Sekunde fotografiert"><rect width="${W}" height="${H}" rx="8" fill="#3a3f44"/><rect y="94" width="${W}" height="26" fill="#2a2e32"/><line x1="0" y1="100" x2="${W}" y2="100" stroke="#ddd" stroke-dasharray="18 14" stroke-width="2"/>${modus === 'r' ? `${autoSvg(x0 + 20 * sk, 86, 0.55, '#d42a1f', 'str')}<text x="${x0 + 20 * sk}" y="118" class="st-ax" text-anchor="middle" fill="#ddd">0–8 s</text>` : autos}<text x="12" y="20" class="st-ax" fill="#ddd">Jede Sekunde ein Foto:</text></svg>`;
      m.querySelector('.m-st-dia').innerHTML = dia(t => Math.min(f.s(t), 50), 50, 'Weg s', '#d42a1f') + dia(t => Math.max(0, f.v(t)), 14, 'Tempo v', '#2f63c8');
      m.querySelector('.m-st-t').innerHTML = f.t;
      m.querySelectorAll('.m-st-modus button').forEach(b => b.classList.toggle('ghost', b.dataset.m !== modus));
    };
    m.querySelectorAll('.m-st-modus button').forEach(b => b.onclick = () => { modus = b.dataset.m; zeigen(); });
    zeigen();
  });
  root.querySelectorAll('.m-tr').forEach(m => {
    const T = { an: ['Der Bus fährt an – du kippst nach <b>hinten</b>. Dein Körper ist träge und «will» an seinem Ort bleiben, während der Bus unter dir nach vorne fährt.', -16, 1], br: ['Der Bus bremst – du kippst nach <b>vorne</b>. Dein Körper ist träge und «will» mit der alten Geschwindigkeit weiterfahren. Darum gibt es Gurte und Haltestangen!', 18, -1], kurve: ['Der Bus fährt nach links – du wirst nach <b>rechts</b> gedrückt. Dein Körper «will» geradeaus weiter. Von oben gesehen fährt der Bus unter dir weg.', 0, 0] };
    const bild = (neig, pfeil, kurve) => `<svg viewBox="0 0 640 200" class="tr-svg" role="img" aria-label="Bus mit Fahrgast"><defs><linearGradient id="tr-bus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c200"/><stop offset="1" stop-color="#c99a00"/></linearGradient></defs>
      <rect width="640" height="200" rx="8" fill="#eef2f5"/><rect y="170" width="640" height="30" fill="#5a6066"/>
      ${kurve ? `<g transform="translate(320 100)"><rect x="-120" y="-60" width="240" height="120" rx="20" fill="url(#tr-bus)" stroke="#8a6d00" stroke-width="3"/><text x="0" y="-70" text-anchor="middle" class="st-ax" fill="#333">von oben</text><circle cx="${40}" cy="0" r="16" fill="#2f63c8"/><circle cx="${40}" cy="0" r="8" fill="#f3cdb5"/><path d="M-60 0h-40" stroke="#333" stroke-width="3"/><path d="M-140 0l18 -10v20z" fill="#333"/><path d="M60 0h40" stroke="#d42a1f" stroke-width="4"/><path d="M110 0l-14 -9v18z" fill="#d42a1f"/><path d="M-110 -40q-40 40 0 80" stroke="#333" stroke-width="3" fill="none" stroke-dasharray="6 4"/><text x="-150" y="-30" class="st-ax" fill="#333">Fahrtrichtung</text></g>` :
      `<g transform="translate(${pfeil > 0 ? 330 : pfeil < 0 ? 310 : 320} 0)"><rect x="-250" y="40" width="500" height="118" rx="18" fill="url(#tr-bus)" stroke="#8a6d00" stroke-width="3"/>${[-210, -130, -50, 30, 110].map(x => `<rect x="${x}" y="54" width="64" height="44" rx="6" fill="#bfe0f0" stroke="#8a6d00"/>`).join('')}<rect x="190" y="54" width="44" height="90" rx="6" fill="#bfe0f0" stroke="#8a6d00"/>${[-170, 170].map(x => `<g transform="translate(${x} 166)"><circle r="20" fill="#1a1a1a"/><circle r="9" fill="#bfc4c9"/></g>`).join('')}
      <g transform="translate(0 150)">${personSvg(neig)}</g><line x1="-40" y1="58" x2="-40" y2="150" stroke="#888" stroke-width="4"/>
      ${pfeil ? `<path d="M${pfeil > 0 ? 140 : -140} 30h${pfeil > 0 ? 60 : -60}" stroke="#d42a1f" stroke-width="5"/><path d="M${pfeil > 0 ? 214 : -214} 30l${pfeil > 0 ? -16 : 16} -10v20z" fill="#d42a1f"/><text x="${pfeil > 0 ? 170 : -170}" y="22" text-anchor="middle" class="st-ax" fill="#d42a1f">${pfeil > 0 ? 'Bus wird schneller' : 'Bus bremst'}</text>` : ''}</g>`}</svg>`;
    const zeigen = k => { const [t, neig, pf] = k ? T[k] : ['Wähle eine Situation.', 0, 0]; m.querySelector('.m-tr-bild').innerHTML = bild(neig, k === 'an' ? 1 : k === 'br' ? -1 : 0, k === 'kurve'); m.querySelector('.m-tr-t').innerHTML = t; };
    m.querySelectorAll('[data-m]').forEach(b => b.onclick = () => zeigen(b.dataset.m));
    zeigen(null);
  });
  root.querySelectorAll('.m-ur').forEach(m => {
    const k = m.querySelector('.m-ur-k'), s = m.querySelector('.m-ur-m'), r = v => Math.round(v * 100) / 100;
    k.oninput = () => { s.value = k.value === '' ? '' : r(k.value / 3.6); };
    s.oninput = () => { k.value = s.value === '' ? '' : r(s.value * 3.6); };
  });
  root.querySelectorAll('.m-aw').forEach(m => {
    const zeigen = () => {
      const v = +m.querySelector('.m-aw-r').value, rw = v / 10 * 3, bw = (v / 10) ** 2, gw = rw + bw, sk = 520 / 252;
      m.querySelector('.m-aw-v').textContent = `${v} km/h`;
      m.querySelector('.m-aw-bild').innerHTML = `<svg viewBox="0 0 640 150" class="aw-svg" role="img" aria-label="Anhalteweg"><rect width="640" height="150" rx="8" fill="#3a3f44"/><rect y="80" width="640" height="40" fill="#2a2e32"/><line x1="0" y1="100" x2="640" y2="100" stroke="#ddd" stroke-dasharray="18 14" stroke-width="2"/>
        ${autoSvg(60, 92, 0.6, '#2f63c8', 'aw')}<rect x="90" y="126" width="${rw * sk}" height="12" fill="#f2c200"/><rect x="${90 + rw * sk}" y="126" width="${bw * sk}" height="12" fill="#d42a1f"/>
        <text x="90" y="146" class="st-ax" fill="#ddd">Reaktionsweg ${rw} m</text><text x="${Math.max(220, 90 + rw * sk)}" y="146" class="st-ax" fill="#ddd">+ Bremsweg ${bw} m</text>
        <g transform="translate(${90 + gw * sk} 0)"><line x1="0" y1="20" x2="0" y2="120" stroke="#fff" stroke-width="2"/><text x="0" y="16" text-anchor="middle" class="st-ax" fill="#fff">steht nach ${gw} m</text></g>
        <g transform="translate(600 96)"><circle cx="0" cy="-30" r="7" fill="#f3cdb5"/><rect x="-5" y="-23" width="10" height="20" fill="#d42a1f"/></g></svg>`;
      m.querySelector('.m-aw-t').innerHTML = `Faustregeln: <b>Reaktionsweg</b> = (Tempo ÷ 10) × 3 = ${rw} m · <b>Bremsweg</b> = (Tempo ÷ 10)² = ${bw} m · <b>Anhalteweg</b> = ${gw} m. ${v >= 60 ? 'Doppeltes Tempo bedeutet <b>vierfacher</b> Bremsweg!' : ''}`;
    };
    m.querySelector('.m-aw-r').oninput = zeigen; zeigen();
  });
  root.querySelectorAll('.m-ton').forEach(m => {
    let ctx = null, osz = null, gain = null;
    const frq = () => Math.round(100 * Math.pow(20, m.querySelector('.m-ton-fr').value / 100)), amp = () => +m.querySelector('.m-ton-ar').value / 100;
    const zeigen = () => {
      const f = frq(), a = amp(), W = 560, H = 160, perioden = f / 100 * 2.2;
      let d = ''; for (let x = 0; x <= W; x += 2) d += `${x ? 'L' : 'M'}${x} ${(H / 2 - a * 62 * Math.sin(x / W * perioden * 2 * Math.PI)).toFixed(1)}`;
      m.querySelector('.m-ton-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="ton-svg" role="img" aria-label="Schallwelle"><defs><linearGradient id="ton-g" x1="0" x2="1"><stop offset="0" stop-color="#f2c200"/><stop offset="1" stop-color="#d42a1f"/></linearGradient></defs>
        <rect width="${W}" height="${H}" rx="8" class="ton-bg"/><line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" class="ton-achse"/><path d="${d}" fill="none" stroke="url(#ton-g)" stroke-width="3.5"/></svg>`;
      m.querySelector('.m-ton-f').textContent = `${f} Hz (${f < 250 ? 'tief' : f < 1000 ? 'mittel' : 'hoch'})`;
      m.querySelector('.m-ton-a').textContent = a < .35 ? 'leise' : a < .7 ? 'mittel' : 'laut';
      m.querySelector('.m-ton-info').innerHTML = `Die Luft schwingt <b>${f}-mal pro Sekunde</b>. Eine Welle ist etwa <b>${(343 / f).toFixed(2).replace('.', ',')} m</b> lang (Schall legt 343 m pro Sekunde zurück). Je höher die Welle, desto lauter; je enger die Wellen, desto höher der Ton.`;
      if (osz) { osz.frequency.value = f; gain.gain.value = a * 0.15; }
    };
    m.querySelectorAll('input').forEach(i => i.oninput = zeigen);
    m.querySelector('.m-ton-play').onclick = ev => {
      const b = ev.currentTarget;
      if (osz) { osz.stop(); osz = null; b.textContent = '▶ Ton abspielen'; return; }
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); osz = ctx.createOscillator(); gain = ctx.createGain(); osz.connect(gain).connect(ctx.destination); osz.frequency.value = frq(); gain.gain.value = amp() * 0.15; osz.start(); b.textContent = '■ Ton stoppen'; } catch (e) { b.textContent = 'Ton nicht möglich'; }
    };
    zeigen();
  });
  root.querySelectorAll('.m-li').forEach(m => {
    const zeigen = () => {
      const W = 640, H = 260, X = 320, Y = 130, f = 80, g = +m.querySelector('.m-li-r').value, G = 50, b = f * g / (g - f), B = G * b / g;
      const ox = X - g, ix = X + b, sicht = ix < W - 10, clip = x => Math.min(x, W - 4);
      const yAt = (x1, y1, x2, y2, x) => y1 + (y2 - y1) * (x - x1) / (x2 - x1);
      const r1 = `M${ox} ${Y - G}L${X} ${Y - G}L${clip(ix)} ${yAt(X, Y - G, ix, Y + B, clip(ix))}`;
      const r2 = `M${ox} ${Y - G}L${clip(ix)} ${yAt(ox, Y - G, ix, Y + B, clip(ix))}`;
      m.querySelector('.m-li-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="li-svg" role="img" aria-label="Sammellinse"><defs><linearGradient id="li-g" x1="0" x2="1"><stop offset="0" stop-color="#d8eef7"/><stop offset=".5" stop-color="#f4fbfe"/><stop offset="1" stop-color="#cfe6f2"/></linearGradient></defs>
        <rect width="${W}" height="${H}" rx="8" class="li-bg"/><line x1="0" y1="${Y}" x2="${W}" y2="${Y}" class="li-achse"/>
        <path d="M${X} ${Y - 95}q22 95 0 190q-22-95 0-190z" fill="url(#li-g)" stroke="#7fb3cc" stroke-width="2"/>
        <circle cx="${X - f}" cy="${Y}" r="4" class="li-f"/><circle cx="${X + f}" cy="${Y}" r="4" class="li-f"/><text x="${X + f}" y="${Y - 10}" class="li-t" text-anchor="middle">Brennpunkt</text>
        <g transform="translate(${ox} ${Y})"><rect x="-7" y="-${G - 10}" width="14" height="${G - 10}" rx="2" fill="#f3ead2" stroke="#b8a27a"/><path d="M0 -${G}q-7 -8 0 -18q7 10 0 18z" fill="#f2a900"/><path d="M0 -${G - 2}q-3 -5 0 -10q3 6 0 10z" fill="#fff3b0"/></g>
        <path d="${r1}" class="li-strahl"/><path d="${r2}" class="li-strahl"/>
        ${sicht ? `<g transform="translate(${ix} ${Y})" opacity=".9"><rect x="-6" y="0" width="12" height="${B * 0.8}" rx="2" fill="#f3ead2" stroke="#b8a27a"/><path d="M0 ${B * 0.8}q-6 ${B * 0.1} 0 ${B * 0.2}q6 -${B * 0.1} 0 -${B * 0.2}z" fill="#f2a900"/></g><line x1="${ix}" y1="${Y - 100}" x2="${ix}" y2="${Y + 100}" class="li-schirm"/><text x="${ix}" y="${Y - 106}" class="li-t" text-anchor="middle">Schirm</text>` : `<text x="${W - 12}" y="${Y - 10}" class="li-t" text-anchor="end">Bild liegt ausserhalb →</text>`}
      </svg>`;
      m.querySelector('.m-li-g').textContent = `${Math.round(g / 10)} cm`;
      m.querySelector('.m-li-t').innerHTML = `Das Bild steht <b>auf dem Kopf</b> und ist <b>${B > G * 1.05 ? 'vergrössert' : B < G * 0.95 ? 'verkleinert' : 'gleich gross'}</b>. ${g < 140 ? 'Die Kerze ist nah am Brennpunkt: Das Bild entsteht weit hinter der Linse.' : 'Je weiter die Kerze weg ist, desto näher am Brennpunkt entsteht das Bild.'} Genau so entsteht auch im Auge ein umgekehrtes, verkleinertes Bild auf der Netzhaut.`;
    };
    m.querySelector('.m-li-r').oninput = zeigen; zeigen();
  });
  root.querySelectorAll('.m-sf').forEach(m => {
    let modus = 'n';
    const zeigen = () => {
      const brille = m.querySelector('input').checked && modus !== 'n';
      const W = 640, H = 240, Y = 120, LX = 300, R = { n: 520, k: 560, w: 480 }[modus], F = brille ? R : 520;
      const eyeL = LX - 30, eyeR = R + 6, cx = (eyeL + eyeR) / 2, rx = (eyeR - eyeL) / 2;
      const ys = [-40, -20, 20, 40], gx = 150;
      const strahl = y0 => {
        let d = `M10 ${Y + y0}`, yL = y0;
        if (brille) { d += `L${gx} ${Y + y0}`; yL = y0 * (modus === 'k' ? 1.18 : 0.85); d += `L${LX} ${Y + yL}`; } else d += `L${LX} ${Y + y0}`;
        const end = Math.max(F, R) + 30, yEnd = yL + (0 - yL) * (end - LX) / (F - LX);
        const yR = yL + (0 - yL) * (R - LX) / (F - LX);
        return `<path d="${d}L${R} ${Y + yR}" class="sf-strahl"/>${F < R ? '' : `<path d="M${R} ${Y + yR}L${F} ${Y}" class="sf-strahl gestr"/>`}`;
      };
      m.querySelector('.m-sf-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="sf-svg" role="img" aria-label="Strahlengang im Auge"><defs><radialGradient id="sf-g" cx=".45" cy=".45"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef1ee"/></radialGradient></defs>
        <rect width="${W}" height="${H}" rx="8" class="li-bg"/>
        <ellipse cx="${cx}" cy="${Y}" rx="${rx}" ry="92" fill="url(#sf-g)" stroke="#c9c3b8" stroke-width="6"/>
        <clipPath id="sf-c"><rect x="${cx + rx * 0.35}" y="0" width="${W}" height="${H}"/></clipPath><ellipse cx="${cx}" cy="${Y}" rx="${rx - 5}" ry="87" fill="none" stroke="#e8916a" stroke-width="6" clip-path="url(#sf-c)"/>
        <path d="M${eyeL + 4} ${Y - 40}q-26 40 0 80" fill="#d6ecf5" stroke="#8fc0d8" stroke-width="2"/>
        <rect x="${LX - 26}" y="${Y - 56}" width="8" height="34" rx="3" fill="#6b4a2b"/><rect x="${LX - 26}" y="${Y + 22}" width="8" height="34" rx="3" fill="#6b4a2b"/>
        <ellipse cx="${LX}" cy="${Y}" rx="12" ry="38" fill="#f1e6c4" fill-opacity=".9" stroke="#c8b880" stroke-width="1.5"/>
        <rect x="${R + 6}" y="${Y + 8}" width="${W - R - 6}" height="18" fill="#f2d16b" stroke="#c9a83a"/>
        ${brille ? `<path d="${modus === 'k' ? `M${gx - 12} ${Y - 58}q10 58 0 116h24q-10-58 0-116z` : `M${gx} ${Y - 58}q16 58 0 116q-16-58 0-116z`}" fill="#e3f3fa" stroke="#6aa6c4" stroke-width="2"/><text x="${gx}" y="${Y + 78}" class="li-t" text-anchor="middle">${modus === 'k' ? 'Zerstreuungslinse' : 'Sammellinse'}</text>` : ''}
        ${ys.map(strahl).join('')}
        <circle cx="${F}" cy="${Y}" r="5" class="sf-fokus"/>
        <text x="${R - 4}" y="${Y - 96}" class="li-t" text-anchor="middle">Netzhaut</text></svg>`;
      const T = { n: 'Die Lichtstrahlen treffen sich genau auf der <b>Netzhaut</b>: Das Bild ist scharf.', k: 'Kurzsichtig: Der Augapfel ist zu lang. Die Strahlen treffen sich <b>vor</b> der Netzhaut, Fernes ist unscharf.', w: 'Weitsichtig: Der Augapfel ist zu kurz. Die Strahlen würden sich <b>hinter</b> der Netzhaut treffen, Nahes ist unscharf.' };
      m.querySelector('.m-sf-t').innerHTML = T[modus] + (brille ? (modus === 'k' ? ' Eine <b>Zerstreuungslinse</b> (in der Mitte dünn) streut die Strahlen etwas auseinander – jetzt treffen sie sich auf der Netzhaut.' : ' Eine <b>Sammellinse</b> (in der Mitte dick) bündelt die Strahlen zusätzlich – jetzt treffen sie sich auf der Netzhaut.') : (modus !== 'n' ? ' Setz die Brille auf!' : ''));
      m.querySelectorAll('.m-sf-modus button').forEach(b => b.classList.toggle('ghost', b.dataset.m !== modus));
    };
    m.querySelectorAll('.m-sf-modus button').forEach(b => b.onclick = () => { modus = b.dataset.m; zeigen(); });
    m.querySelector('input').onchange = zeigen; zeigen();
  });
  root.querySelectorAll('.m-rt').forEach(m => {
    const feld = m.querySelector('.m-rt-feld'), liste = m.querySelector('.m-rt-liste'); let t0 = 0, timer = null, zeiten = [];
    const setz = (z, txt) => { feld.dataset.z = z; feld.textContent = txt; };
    feld.onclick = () => {
      const z = feld.dataset.z;
      if (z === 'start' || z === 'fertig') { if (z === 'fertig') { zeiten = []; liste.innerHTML = ''; } setz('warten', 'Warte auf Grün …'); timer = setTimeout(() => { setz('los', 'JETZT KLICKEN!'); t0 = performance.now(); }, 1200 + Math.random() * 2800); }
      else if (z === 'warten') { clearTimeout(timer); setz('start', 'Zu früh! Nochmals klicken.'); }
      else if (z === 'los') {
        const ms = Math.round(performance.now() - t0); zeiten.push(ms); liste.insertAdjacentHTML('beforeend', `<li>${ms} ms</li>`);
        if (zeiten.length >= 5) { const sch = Math.round(zeiten.reduce((a, b) => a + b, 0) / zeiten.length); setz('fertig', `Durchschnitt: ${sch} ms – nochmals?`); m.querySelector('.m-rt-erg').innerHTML = `Deine Reaktionszeit: <b>${sch} Millisekunden</b> (${(sch / 1000).toFixed(2).replace('.', ',')} s). Typisch sind 200–300 ms. Der Kniesehnenreflex braucht nur rund 30 ms!`; }
        else setz('start', `${ms} ms – klicke für den nächsten Versuch`);
      }
    };
  });
  root.querySelectorAll('.m-zl').forEach((z, zi) => {
    const e = von('zeitleiste')[zi];
    const zeigen = k => {
      k = Math.max(0, Math.min(e.ereignisse.length - 1, k)); z.dataset.k = k; const x = e.ereignisse[k];
      z.querySelector('.m-zl-jahr').textContent = x.jahr; z.querySelector('h3').textContent = x.titel; z.querySelector('.m-zl-info p').innerHTML = fmt(x.text);
      z.querySelectorAll('.m-zl-p').forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('vorbei', i < k); });
      const ach = z.querySelector('.m-zl-achse'), pb = z.querySelectorAll('.m-zl-p')[k]; ach.scrollLeft = pb.offsetLeft - ach.clientWidth / 2 + pb.offsetWidth / 2;
    };
    z.querySelectorAll('.m-zl-p').forEach(b => b.onclick = () => zeigen(+b.dataset.k));
    z.querySelectorAll('[data-d]').forEach(b => b.onclick = () => zeigen(+z.dataset.k + +b.dataset.d));
    zeigen(0);
  });
  root.querySelectorAll('.m-ba').forEach((m, mi) => {
    const e = von('bildanalyse')[mi], gesehen = new Set();
    m.querySelectorAll('.m-ba-pt').forEach(b => b.onclick = () => {
      const p = e.punkte[+b.dataset.k]; gesehen.add(+b.dataset.k);
      m.querySelectorAll('.m-ba-pt').forEach(x => x.classList.toggle('on', x === b)); b.classList.add('gesehen');
      m.querySelector('h3').textContent = `${+b.dataset.k + 1} · ${p.titel}`; m.querySelector('.m-ba-info p:last-child').innerHTML = fmt(p.text);
      m.querySelector('.m-ba-zaehler').textContent = `${gesehen.size} von ${e.punkte.length} Details entdeckt${gesehen.size === e.punkte.length ? ' – vollständig!' : ''}`;
    });
  });
  root.querySelectorAll('.m-py').forEach((m, mi) => {
    const e = von('pyramide')[mi];
    const zeigen = k => {
      const s = e.stufen[k];
      m.querySelectorAll('.py-st').forEach((g, i) => g.classList.toggle('on', i === k));
      m.querySelector('.m-py-info').innerHTML = `<dt class="m-py-name">${esc(s.name)}</dt><dd>${fmt(s.wer)}</dd>` + (s.felder || []).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${fmt(b)}</dd>`).join('');
    };
    m.querySelectorAll('.py-st').forEach(g => { g.onclick = () => zeigen(+g.dataset.k); g.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); zeigen(+g.dataset.k); } }; });
    zeigen(e.start ?? 0);
  });
  root.querySelectorAll('.m-mb-k').forEach(b => b.onclick = () => { const m = b.closest('.m-mb'); m.classList.toggle('weg'); b.textContent = m.classList.contains('weg') ? 'Zurücksetzen' : von('mengenbild').find(x => x.knopf)?.knopf || b.textContent; });
  root.querySelectorAll('.m-gs').forEach(m => {
    let modus = 's';
    const zeigen = () => {
      const w = modus === 'k' ? +m.querySelector('.m-gs-r').value : 0;
      m.querySelector('.m-gs-z').textContent = w;
      m.querySelector('.m-gs-l').classList.toggle('hidden', modus !== 'k');
      const gruppen = [['1. Stand (Klerus)', 300 - w, '#7a5a9a'], ['2. Stand (Adel)', 300, '#d42a1f'], ['3. Stand (Bürger, Bauern)', 600 + w, '#3a3a3a']];
      if (modus === 's') {
        m.querySelector('.m-gs-balken').innerHTML = gruppen.map(([n, z, f]) => `<div class="gs-z"><span>${n}<small>${z} Abgeordnete</small></span><span class="gs-stimme" style="background:${f}">1 Stimme</span></div>`).join('');
        m.querySelector('.m-gs-erg').innerHTML = 'Klerus und Adel stimmen gemeinsam: **2 : 1**. Der 3. Stand verliert – obwohl er die Hälfte der Abgeordneten stellt.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      } else {
        const ja = 600 + w, nein = 600 - w;
        m.querySelector('.m-gs-balken').innerHTML = gruppen.map(([n, z, f]) => `<div class="gs-z"><span>${n}<small>${z} Stimmen</small></span><span class="gs-bar" style="width:${z / 9}%;background:${f}"></span></div>`).join('');
        m.querySelector('.m-gs-erg').innerHTML = ja === nein ? 'Gleichstand: <b>600 : 600</b>. Jetzt kommt es auf jede einzelne Stimme an. Schiebe den Regler!' : `Für den 3. Stand: <b>${ja}</b> · dagegen: <b>${nein}</b>. Nach Köpfen gezählt, kann der 3. Stand gewinnen – darum forderten seine Abgeordneten genau das.`;
      }
      m.querySelectorAll('.m-gs-modus button').forEach(b => b.classList.toggle('ghost', b.dataset.m !== modus));
    };
    m.querySelectorAll('.m-gs-modus button').forEach(b => b.onclick = () => { modus = b.dataset.m; zeigen(); });
    m.querySelector('.m-gs-r').oninput = zeigen;
    zeigen();
  });
  root.querySelectorAll('.m-gw').forEach(m => {
    const G = {
      a: { t: 'Im Absolutismus hält der König alle drei Gewalten in seiner Hand. Niemand kontrolliert ihn.', b: `<div class="gw-koenig">👑 Der König<small>«Der Staat bin ich»</small></div><div class="gw-reihe">${['Gesetze machen', 'Gesetze ausführen', 'Recht sprechen'].map(x => `<div class="gw-box gw-k"><b>${x}</b><span>macht der König</span></div>`).join('')}</div>` },
      g: { t: 'Montesquieu (1748): Die Macht wird auf drei Gewalten verteilt, die sich gegenseitig kontrollieren.', b: `<div class="gw-reihe">${[['Legislative', 'Parlament', 'macht die Gesetze'], ['Exekutive', 'Regierung (oder König)', 'führt die Gesetze aus'], ['Judikative', 'Gericht', 'spricht Recht, wenn gestritten wird']].map(([a, b, c]) => `<div class="gw-box"><b>${a}</b><span>${b}</span><small>${c}</small></div>`).join('')}</div><div class="gw-kontrolle">⇄ gegenseitige Kontrolle ⇄</div>` },
      s: { t: 'So ist es in der Schweiz heute: Das Volk wählt das Parlament und kann mit Initiativen und Referenden mitbestimmen.', b: `<div class="gw-reihe">${[['Legislative', 'Bundesversammlung', 'Nationalrat und Ständerat'], ['Exekutive', 'Bundesrat', '7 Mitglieder'], ['Judikative', 'Bundesgericht', 'in Lausanne']].map(([a, b, c]) => `<div class="gw-box"><b>${a}</b><span>${b}</span><small>${c}</small></div>`).join('')}</div><div class="gw-kontrolle">Volk: Wahlen · Initiativen · Referenden</div>` }
    };
    const zeigen = k => { m.querySelector('.m-gw-bild').innerHTML = G[k].b; m.querySelector('.m-gw-t').textContent = G[k].t; m.querySelectorAll('.m-gw-modus button').forEach(b => b.classList.toggle('ghost', b.dataset.m !== k)); };
    m.querySelectorAll('.m-gw-modus button').forEach(b => b.onclick = () => zeigen(b.dataset.m));
    zeigen('a');
  });
  root.querySelectorAll('.m-k').forEach(k => k.onclick = () => k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'));
  root.querySelectorAll('.m-zm').forEach((z, zi) => {
    const e = raum.exponate.filter(x => x.typ === 'zeitmaschine')[zi];
    const zeigen = k => {
      k = Math.max(0, Math.min(e.schritte.length - 1, k)); z.dataset.k = k;
      const s = e.schritte[k];
      z.querySelector('.m-zm-bild').innerHTML = szene(s.szene);
      z.querySelector('.m-zm-zeit').textContent = `Schritt ${k + 1} von ${e.schritte.length} · ${s.zeit}`;
      z.querySelector('h3').textContent = s.titel;
      z.querySelector('p').innerHTML = fmt(s.text);
      z.querySelectorAll('.m-zm-punkt').forEach((p, i) => p.classList.toggle('on', i === k));
    };
    z.querySelectorAll('[data-d]').forEach(b => b.onclick = () => zeigen(+z.dataset.k + +b.dataset.d));
    z.querySelectorAll('.m-zm-punkt').forEach(b => b.onclick = () => zeigen(+b.dataset.k));
    zeigen(0);
  });
  root.querySelectorAll('.m-jl').forEach(j => {
    const zeigen = k => {
      const d = JL[k];
      j.querySelector('.m-jl-bild').innerHTML = erdeSvg(d.neigung);
      j.querySelector('.m-jl-info').innerHTML = [['Datum', `${d.datum} – ${d.jz}`], ['Sonnenstand', d.sonne], ['Äquator', d.aeq], ['Nordpol', d.np], ['Südpol', d.sp], ['Schweiz', d.ch]].map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')
        + (d.neigung === 0 ? '<dd class="small">Die Erdachse ist auch jetzt um 23,5° geneigt – aber seitlich, also weder zur Sonne hin noch von ihr weg.</dd>' : '');
      j.querySelectorAll('.m-jl-tage button').forEach((b, i) => { b.classList.toggle('ghost', i !== k); });
    };
    j.querySelectorAll('.m-jl-tage button').forEach(b => b.onclick = () => zeigen(+b.dataset.k));
    zeigen(0);
  });
  root.querySelectorAll('.m-zz').forEach(z => {
    const zeigen = () => {
      const h = +z.querySelector('.m-zz-h').value, s = z.querySelector('.m-zz-s').value === 's';
      z.querySelector('.m-zz-staedte').innerHTML = STAEDTE.map(([n, w, so]) => {
        const off = s ? so : w, t = h + off, tag = t < 0 ? ' (Vortag)' : t >= 24 ? ' (nächster Tag)' : '', hh = ((t % 24) + 24) % 24;
        return `<div class="zz-stadt${n === 'Zürich' ? ' ich' : ''}">${uhr(hh)}<div><b>${esc(n)}</b><span>${String(hh).padStart(2, '0')}:00${tag}</span><span class="small">${off === 0 ? 'Ausgangspunkt' : (off > 0 ? '+' : '') + off + ' h'}</span></div></div>`;
      }).join('');
    };
    z.querySelectorAll('select').forEach(s => s.onchange = zeigen);
    zeigen();
  });
  root.querySelectorAll('.m-tl').forEach(t => {
    const zeigen = () => {
      const lat = +t.querySelector('.m-tl-r').value, e = Math.max(5, 90 - lat), f = 1 / Math.sin(e * Math.PI / 180);
      t.querySelector('.m-tl-lat').textContent = `${lat}° (${zoneVon(lat)})`;
      t.querySelector('.m-tl-bild').innerHTML = lampeSvg(lat);
      t.querySelector('.m-tl-text').innerHTML = `Gleich viel Sonnenenergie verteilt sich hier auf eine <b>${f.toFixed(1).replace('.', ',')}-mal so grosse Fläche</b> wie am Äquator. ${f < 1.3 ? 'Jeder Quadratmeter bekommt viel Energie – es wird heiss!' : f < 2 ? 'Die Energie ist schon spürbar verdünnt.' : 'Die Strahlen kommen sehr flach – jeder Quadratmeter bleibt kühl.'}`;
    };
    t.querySelector('.m-tl-r').oninput = zeigen;
    zeigen();
  });
  root.querySelectorAll('.m-kw').forEach((k, ki) => {
    const e = raum.exponate.filter(x => x.typ === 'klimawerkstatt')[ki];
    const lesen = () => ({ t: [...k.querySelectorAll('[data-t]')].map(i => i.value.trim() === '' ? null : parseFloat(i.value.replace(',', '.'))), n: [...k.querySelectorAll('[data-n]')].map(i => i.value.trim() === '' ? null : parseFloat(i.value.replace(',', '.'))) });
    let ort = e.orte[0];
    const zeichnen = () => {
      const w = lesen(), d = { ort: ort.ort, hoehe: ort.hoehe, t: w.t.map(v => isNaN(v) ? null : v), n: w.n.map(v => isNaN(v) ? null : v) };
      k.querySelector('.m-kw-bild').innerHTML = A().klimaSvg(d);
      const ok = d.t.every(v => v != null) && d.n.every(v => v != null);
      if (!ok) { k.querySelector('.m-kw-auswertung').textContent = 'Fülle alle Felder aus, dann rechnet die Werkstatt.'; return; }
      const warm = d.t.indexOf(Math.max(...d.t)), kalt = d.t.indexOf(Math.min(...d.t)), nass = d.n.indexOf(Math.max(...d.n));
      const trocken = d.t.filter((t, i) => d.n[i] < 2 * t).length, MN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
      k.querySelector('.m-kw-auswertung').innerHTML = `Wärmster Monat: <b>${MN[warm]}</b> · kältester Monat: <b>${MN[kalt]}</b> · meister Niederschlag: <b>${MN[nass]}</b> · trockene Monate (Balken unter der roten Linie): <b>${trocken}</b>`;
    };
    const laden = i => {
      ort = e.orte[i];
      k.querySelectorAll('[data-t]').forEach((x, m) => x.value = ort.t[m]); k.querySelectorAll('[data-n]').forEach((x, m) => x.value = ort.n[m]);
      k.querySelectorAll('.m-kw-preset button').forEach((b, j) => b.classList.toggle('ghost', j !== i));
      zeichnen();
    };
    k.querySelectorAll('.m-kw-preset button').forEach(b => b.onclick = () => laden(+b.dataset.k));
    k.querySelectorAll('input').forEach(x => x.oninput = () => { ort = { ...ort, ort: ort.ort.includes('eigene') ? ort.ort : ort.ort + ' (verändert)' }; zeichnen(); });
    laden(0);
  });
}

/* Szenen der Zeitmaschine */
function szene(n) {
  const sterne = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 220}" r="${i % 3 ? 0.8 : 1.4}" fill="#fff" opacity=".7"/>`).join('');
  const defs = `<defs><radialGradient id="g-gluehen"><stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#ff9a2e"/><stop offset="1" stop-color="#d42a1f"/></radialGradient>
    <radialGradient id="g-erde"><stop offset="0" stop-color="#7fb2ff"/><stop offset="1" stop-color="#1f4fa8"/></radialGradient>
    <radialGradient id="g-mond"><stop offset="0" stop-color="#eee"/><stop offset="1" stop-color="#999"/></radialGradient></defs>`;
  const inhalte = {
    nebel: `<circle cx="200" cy="110" r="26" fill="url(#g-gluehen)"/>${Array.from({ length: 160 }, (_, i) => { const a = i * 0.39, r = 40 + (i * 7) % 90; return `<circle cx="${200 + r * Math.cos(a)}" cy="${110 + r * 0.45 * Math.sin(a)}" r="${1 + (i % 3)}" fill="#c9b38a" opacity=".7"/>`; }).join('')}`,
    gluehend: `<circle cx="200" cy="110" r="70" fill="url(#g-gluehen)"/>`,
    kruste: `<circle cx="200" cy="110" r="70" fill="#5a4636"/><path d="M150 80l30 20 20-15 25 25 30-10M160 140l25-15 30 10 20 20M190 60l10 25" stroke="#ff7a1e" stroke-width="3" fill="none"/>`,
    einschlag: `<circle cx="230" cy="115" r="70" fill="#5a4636"/><circle cx="105" cy="60" r="36" fill="#8a6f58"/><path d="M60 40l-40-20M70 70l-50 0M80 30l-30-28" stroke="#fff" stroke-width="2" opacity=".6"/>`,
    truemmer: `<circle cx="200" cy="110" r="66" fill="#6b5545"/><ellipse cx="200" cy="110" rx="140" ry="34" fill="none" stroke="#b9a58f" stroke-width="10" stroke-dasharray="3 6" opacity=".9"/>`,
    mond: `<circle cx="170" cy="110" r="66" fill="#5f6f7a"/><ellipse cx="170" cy="110" rx="150" ry="50" fill="none" stroke="#fff" stroke-dasharray="4 6" opacity=".5"/><circle cx="318" cy="96" r="18" fill="url(#g-mond)"/>`,
    heute: `<circle cx="170" cy="110" r="70" fill="url(#g-erde)"/><path d="M130 70c20-10 40 0 45 15s-15 25-5 40-25 15-35 0 0-30-5-55zM190 120c15-5 30 5 25 20s-20 15-30 5z" fill="#3f9a52"/><circle cx="170" cy="110" r="76" fill="none" stroke="#9cc8ff" stroke-width="6" opacity=".5"/><circle cx="330" cy="70" r="18" fill="url(#g-mond)"/>`
  };
  return `<svg viewBox="0 0 400 220" class="zm-svg" role="img" aria-label="Szene">${defs}<rect width="400" height="220" fill="#05070d"/>${sterne}${inhalte[n] || ''}</svg>`;
}

/* ---------- Ansichten ---------- */
function stempel(ctx, raum) {
  return Array.from({ length: raum._n || 3 }, (_, i) => i + 1).map(n => {
    const as = raum._aufgaben.filter(x => x.niveau === n), gel = as.filter(a => ctx.best(a.id) != null), b = gel.length ? gel.length : null;
    return `<span class="stempel ${b == null ? '' : 'voll'}" title="Niveau ${n}${b == null ? ': offen' : `: ${gel.length} von ${as.length} gelöst`}">${b == null ? n : '★'}</span>`;
  }).join('');
}
function grundriss(ctx, M) {
  const pos = [[30, 20], [330, 20], [630, 20], [630, 320], [330, 320], [30, 320]];
  const raeume = M.raeume.map((r, i) => {
    const [x, y] = pos[i];
    const fertig = r._aufgaben.filter(a => ctx.best(a.id) != null).length;
    return `<a href="#raum-${r.id}" class="gr-raum" aria-label="Raum ${r.nr}: ${esc(r.titel)}">
      <rect x="${x}" y="${y}" width="240" height="180" rx="8"/>
      <rect x="${x + 1}" y="${y + 1}" width="238" height="78" rx="7" style="fill:${r.farbe}" class="gr-band"/>
      <g transform="translate(${x + 160} ${y + 6}) scale(1.12)" class="gr-sym">${symbol(r, 64).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <circle cx="${x + 30}" cy="${y + 30}" r="16" class="gr-nr"/><text x="${x + 30}" y="${y + 36}" class="gr-nrt">${r.nr}</text>
      <text x="${x + 18}" y="${y + 68}" class="gr-kurz">${esc(r.kurz)}</text>
      <foreignObject x="${x + 16}" y="${y + 86}" width="214" height="64"><div xmlns="http://www.w3.org/1999/xhtml" class="gr-titel">${esc(r.titel)}</div></foreignObject>
      <text x="${x + 16}" y="${y + 168}" class="gr-st">${'★'.repeat(fertig)}${'☆'.repeat((r._n || 3) - fertig)}</text>
    </a>`;
  }).join('');
  return `<svg viewBox="0 0 900 520" class="grundriss" role="img" aria-label="Grundriss des Museums">
    <rect x="10" y="215" width="880" height="90" rx="6" class="gr-gang"/>
    <path d="M10 262 H750 M150 200 V320 M450 200 V320 M750 200 V320" class="gr-weg"/>
    <g transform="translate(24 236)"><rect width="104" height="28" rx="4" class="gr-schild"/><text x="52" y="19" class="gr-eingang">EINGANG ▸</text></g>
    ${raeume}
  </svg>`;
}

function versaillesPlan(ctx, M) {
  const bilder = M.raeume.map(r => {
    const [x, y] = r.pos, fertig = r._aufgaben.filter(a => ctx.best(a.id) != null).length;
    return `<a href="#raum-${r.id}" class="vs-bild" aria-label="${esc(M.raumWort || 'Raum')} ${r.nr}: ${esc(r.titel)}">
      <g transform="translate(${x} ${y})"><g class="vs-zoom"><g transform="scale(.8)">
        <rect x="-58" y="-46" width="116" height="92" rx="3" class="vs-rahmen"/>
        <rect x="-50" y="-38" width="100" height="76" class="vs-lw" style="--rf:${r.farbe}"/>
        <g transform="translate(-26 -34) scale(.81)">${symbol(r, 64).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
        <circle cx="-50" cy="-38" r="12" class="gr-nr"/><text x="-50" y="-33.5" class="vs-nr">${r.nr}</text>
        <text x="0" y="32" class="vs-st">${'★'.repeat(fertig)}${'☆'.repeat((r._n || 3) - fertig)}</text>
        <rect x="-62" y="50" width="124" height="22" rx="2" class="vs-schild"/><text x="0" y="65" class="vs-name">${esc(r.kurz)}</text>
      </g></g></g></a>`;
  }).join('');
  const route = M.raeume.map(r => r.pos.join(',')).join(' ');
  const baeume = (x0, y0, w, h) => { let t = ''; for (let i = 0; i < w; i += 22) for (let j = 0; j < h; j += 22) t += `<circle cx="${x0 + i + 11}" cy="${y0 + j + 11}" r="6.5" class="vs-baum"/>`; return t; };
  return `<svg viewBox="0 0 1000 620" class="grundriss vs-plan" role="img" aria-label="Schloss Versailles von oben">
    <rect x="10" y="20" width="460" height="580" rx="10" class="vs-garten"/>
    ${baeume(196, 60, 132, 200)}${baeume(196, 360, 132, 200)}${baeume(40, 60, 88, 110)}${baeume(40, 450, 88, 110)}
    <path d="M196 60h132v200H196zM196 360h132v200H196z" class="vs-allee"/>
    <rect x="30" y="296" width="290" height="28" rx="4" class="vs-wasser"/><rect x="146" y="140" width="28" height="340" rx="4" class="vs-wasser"/>
    <ellipse cx="338" cy="310" rx="24" ry="16" class="vs-wasser"/><rect x="362" y="302" width="60" height="16" class="vs-rasen"/>
    <ellipse cx="438" cy="310" rx="13" ry="10" class="vs-wasser"/><rect x="448" y="262" width="26" height="30" class="vs-wasser"/><rect x="448" y="328" width="26" height="30" class="vs-wasser"/>
    <text x="40" y="288" class="vs-lab">Grand Canal</text><text x="40" y="44" class="vs-lab">Gärten und Wäldchen</text>
    <path d="M500 40h56v190h-56zM490 230h86v160h-86zM500 390h56v190h-56zM576 230h190v32H576zM576 358h190v32H576zM576 262h70v18h-70zM576 340h70v18h-70z" class="vs-schloss"/>
    <rect x="646" y="262" width="120" height="96" class="vs-hof"/><rect x="576" y="280" width="70" height="60" class="vs-hof"/>
    <path d="M800 226v168" class="vs-gitter"/>
    <path d="M800 230L990 110M800 310H990M800 390L990 510" class="vs-strasse"/>
    <text x="984" y="300" class="vs-lab" text-anchor="end">nach Paris ▸</text>
    <text x="528" y="34" class="vs-lab" text-anchor="middle">Nordflügel</text><text x="528" y="598" class="vs-lab" text-anchor="middle">Südflügel</text>
    <polyline points="${route}" class="vs-route"/>
    ${bilder}
  </svg>`;
}

function halle(ctx) {
  const M = ctx.museum, globus = M.plan === 'globus', computer = M.plan === 'computer';
  /* Sterne: pro Niveau ein Stern, sobald dort mindestens eine Übung gelöst ist */
  const sterne = r => { const n = r._n || 3, f = Array.from({ length: n }, (_, i) => r._aufgaben.some(a => a.niveau === i + 1 && ctx.best(a.id) != null)).filter(Boolean).length; return `${'★'.repeat(f)}${'☆'.repeat(n - f)}`; };
  ctx.app.innerHTML = `<nav class="pfad"><a href="#fach-${ctx.f.id}">${esc(ctx.f.name)}</a> <span>›</span> <b>${esc(ctx.t.titel)}</b></nav>
    <section class="mus-kopf"><div><p class="small">${esc(M.vonText || 'Eine Ausstellung von ' + M.professor)}</p><h1>${esc(M.titel)}</h1><p>${fmt(M.untertitel)}</p></div></section>
    ${sprech(fmt(M.begruessung), 120, M.fuehrer)}
    <section class="mus-plan">${computer ? computerPlan(ctx, M, sterne) : globus ? globusPlan(ctx, M, sterne) : `${M.plan === 'versailles' ? versaillesPlan(ctx, M) : grundriss(ctx, M)}<div class="gr-mobil">${M.raeume.map(r => `<a href="#raum-${r.id}" class="grm" style="--rf:${r.farbe}">${symbol(r, 48)}<span><span class="grm-k">${esc(M.raumWort || 'Raum')} ${r.nr} · ${esc(r.kurz)}</span><b>${esc(r.titel)}</b><span class="grm-s">${sterne(r)}</span></span></a>`).join('')}</div>`}</section>
    <section class="mus-pass card"><h2>${esc(M.passTitel || 'Dein Museumspass')}</h2><p class="small">${esc(M.passText || 'Ein Stempel pro gelöster Übung')} · ${M.niveauText}</p>
      <ol class="pass-liste">${M.raeume.map(r => `<li><a href="#raum-${r.id}">${symbol(r, 34)}<span>${esc(r.titel)}</span></a><span class="pass-st">${stempel(ctx, r)}</span></li>`).join('')}</ol>
    </section>`;
  ctx.app.querySelectorAll('.vs-bild').forEach(a => { const nachVorn = () => a.parentNode.appendChild(a); a.addEventListener('mouseenter', nachVorn); a.addEventListener('focus', nachVorn); });
  if (globus) globusStart(ctx.app.querySelector('.glb'), M);
  if (computer) computerStart(ctx.app.querySelector('.pc'), M);
}

/* ---------- Reise ins Innere des Computers: Hauptplatine mit Stationen ---------- */
function computerPlan(ctx, M, sterne) {
  const W = 1000, H = 620, st = M.raeume;
  const route = 'M' + [[40, 560], ...st.map(r => [r.x, r.y])].map(p => p.join(' ')).join(' L');
  const bahnen = [  /* Leiterbahnen als Dekoration */
    'M40 120h160v60h120', 'M40 200h90v120h60', 'M960 90h-140v70h-90', 'M960 260h-60v110h-70', 'M300 600v-60h140v-40', 'M640 600v-50h90v-60', 'M520 40v70h-80', 'M700 40v50h60', 'M150 420h120v-40', 'M860 520h-110v-40'];
  const chip = (x, y, w, h, beschr, farbe = '#1b1b1b') => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${farbe}" stroke="#000" stroke-width="2"/>${Array.from({ length: Math.floor(w / 14) }, (_, k) => `<rect x="${x + 8 + k * 14}" y="${y - 6}" width="6" height="6" fill="#c99700"/><rect x="${x + 8 + k * 14}" y="${y + h}" width="6" height="6" fill="#c99700"/>`).join('')}<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" class="pc-beschr">${beschr}</text></g>`;
  return `<div class="glb pc"><div class="glb-buehne">
    <svg class="pc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hauptplatine eines Computers mit ${st.length} Stationen">
      <defs><pattern id="pc-raster" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#1d5a3f" stroke-width="1"/></pattern></defs>
      <rect width="${W}" height="${H}" rx="18" fill="#0f3d2a"/><rect width="${W}" height="${H}" rx="18" fill="url(#pc-raster)" opacity=".6"/>
      ${bahnen.map(d => `<path d="${d}" stroke="#c99700" stroke-width="3" fill="none" opacity=".5"/>`).join('')}
      ${[[30, 30], [970, 30], [30, 590], [970, 590]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#0a2a1d" stroke="#c99700" stroke-width="3"/>`).join('')}
      <rect x="0" y="520" width="70" height="80" rx="6" fill="#bbb" stroke="#000" stroke-width="2"/><rect x="12" y="540" width="40" height="34" rx="3" fill="#333"/><text x="35" y="512" text-anchor="middle" class="pc-beschr klein">LAN</text>
      ${chip(120, 470, 150, 70, '')}
      ${chip(410, 240, 180, 150, '', '#262626')}<text x="500" y="380" text-anchor="middle" class="pc-beschr klein">CPU</text><rect x="430" y="260" width="140" height="110" rx="8" fill="none" stroke="#c99700" stroke-width="1.5" opacity=".6"/>
      ${[0, 1, 2, 3].map(k => `<rect x="${660 + k * 32}" y="70" width="20" height="230" rx="3" fill="#1b4d8c" stroke="#000" stroke-width="2"/>${Array.from({ length: 6 }, (_, j) => `<rect x="${663 + k * 32}" y="${86 + j * 34}" width="14" height="22" fill="#111"/>`).join('')}`).join('')}<text x="724" y="56" text-anchor="middle" class="pc-beschr">Arbeitsspeicher</text>
      ${chip(720, 450, 200, 80, '', '#2a2a2a')}<text x="905" y="522" text-anchor="end" class="pc-beschr klein">SSD</text>
      <rect x="160" y="80" width="190" height="120" rx="10" fill="#222" stroke="#000" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<rect x="${172 + k * 19}" y="92" width="10" height="96" fill="#555"/>`).join('')}<text x="255" y="222" text-anchor="middle" class="pc-beschr">Kühler</text>
      <path class="pc-route" d="${route}" fill="none" stroke="#f2c200" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round"/>
      ${[0, 1, 2].map(k => `<g class="pc-paket" opacity="0"><set attributeName="opacity" to="1" begin="${k * 3}s"/><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#fff" stroke="#111" stroke-width="2"/><text y="4" text-anchor="middle" style="font:800 8px ui-monospace,monospace">01</text><animateMotion dur="9s" begin="${k * 3}s" repeatCount="indefinite" path="${route}" rotate="0"/></g>`).join('')}
      ${st.map(r => `<a href="#raum-${r.id}" class="pc-st" data-id="${esc(r.id)}" aria-label="Station ${r.nr}: ${esc(r.titel)}"><circle cx="${r.x}" cy="${r.y}" r="34" fill="${r.farbe}" opacity=".25" class="pc-puls"/><circle cx="${r.x}" cy="${r.y}" r="24" fill="#f2c200" stroke="#111" stroke-width="4"/><text x="${r.x}" y="${r.y + 9}" text-anchor="middle" class="pc-nr">${r.nr}</text>
        <rect x="${r.x + r.lx}" y="${r.y + r.ly - 22}" width="${r.kurz.length * 10.5 + 28}" height="34" rx="17" fill="#111" stroke="#f2c200" stroke-width="2"/><text x="${r.x + r.lx + 14}" y="${r.y + r.ly + 1}" class="pc-label">${esc(r.kurz)}</text></a>`).join('')}
    </svg>
    <p class="glb-hilfe small">Folge den Datenpaketen · Klicke auf eine Station, um einzusteigen.</p></div>
    <ol class="glb-route">${st.map(r => `<li><a href="#raum-${r.id}" class="glb-st" data-id="${esc(r.id)}" style="--rf:${r.farbe}">
      <span class="glb-nr">${r.nr}</span><span class="glb-txt"><span class="glb-ort">${esc(r.bauteil)}</span><b>${esc(r.titel)}</b><span class="glb-s">${r._aufgaben.length ? sterne(r) : 'Übungen folgen'}</span></span></a></li>`).join('')}</ol></div>`;
}
function computerStart(el, M) {
  if (!el) return;
  const an = id => el.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach(x => x.classList.add('an')), aus = () => el.querySelectorAll('.an').forEach(x => x.classList.remove('an'));
  el.querySelectorAll('[data-id]').forEach(a => { a.addEventListener('mouseenter', () => an(a.dataset.id)); a.addEventListener('focus', () => an(a.dataset.id)); a.addEventListener('mouseleave', aus); a.addEventListener('blur', aus); });
}

/* ---------- Der Globus: Reise mit Posten auf verschiedenen Kontinenten ---------- */
function globusPlan(ctx, M, sterne) {
  return `<div class="glb"><div class="glb-buehne"><canvas class="glb-c" role="img" aria-label="Drehbarer Globus mit ${M.raeume.length} Posten"></canvas>
      <p class="glb-hilfe small">Ziehe am Globus, um ihn zu drehen · Klicke auf eine Nummer, um zum Posten zu reisen.</p><div class="glb-tipp" hidden></div></div>
    <ol class="glb-route">${M.raeume.map(r => `<li><a href="#raum-${r.id}" class="glb-st" data-id="${esc(r.id)}" style="--rf:${r.farbe}">
      <span class="glb-nr">${r.nr}</span><span class="glb-txt"><span class="glb-ort">${esc(r.kontinent)} · ${esc(r.ort)}</span><b>${esc(r.titel)}</b><span class="glb-s">${sterne(r)}</span></span></a></li>`).join('')}</ol></div>`;
}
function globusStart(el, M) {
  if (!el) return;
  const cv = el.querySelector('canvas'), g = cv.getContext('2d'), tipp = el.querySelector('.glb-tipp');
  const R2 = Math.PI / 180, ruhig = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const N = Math.round(Math.min(620, Math.max(300, el.querySelector('.glb-buehne').clientWidth) * Math.min(1.6, window.devicePixelRatio || 1)));
  cv.width = cv.height = N;
  const rad = N / 2 * 0.9, cx = N / 2, cy = N / 2;
  let lon0 = M.raeume[0].lon, lat0 = 12, zielLon = null, zielLat = null, tex = null, TW = 0, TH = 0, aktiv = null, t0 = performance.now(), zug = null, bewegt = false, lauf = true;
  /* Kugelkoordinaten der Pixel einmal vorberechnen */
  const n = N * N, PX = new Float32Array(n), PY = new Float32Array(n), PZ = new Float32Array(n), AL = new Uint8ClampedArray(n);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + .5 - cx) / rad, y = (cy - j - .5) / rad, d = x * x + y * y, k = j * N + i;
    if (d < 1.02) { const dd = Math.min(1, d); PX[k] = x; PY[k] = y; PZ[k] = Math.sqrt(1 - dd); AL[k] = Math.max(0, Math.min(255, (1 - Math.sqrt(d)) * rad * 255 + 255)); }
  }
  const bild = g.createImageData(N, N), D = bild.data;
  const L = [-0.45, 0.5, 0.74];
  const proj = (lat, lon) => { const p = lat * R2, l = (lon - lon0) * R2, p0 = lat0 * R2;
    const c = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    return { x: cx + rad * Math.cos(p) * Math.sin(l), y: cy - rad * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)), v: c }; };
  const bogen = (a, b, t) => { /* Grosskreis zwischen zwei Orten */
    const v = (la, lo) => [Math.cos(la * R2) * Math.cos(lo * R2), Math.cos(la * R2) * Math.sin(lo * R2), Math.sin(la * R2)];
    const A = v(a.lat, a.lon), B = v(b.lat, b.lon), w = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))) || 1e-6;
    const s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w), P = [0, 1, 2].map(k => s1 * A[k] + s2 * B[k]);
    return { lat: Math.asin(P[2]) / R2, lon: Math.atan2(P[1], P[0]) / R2 }; };
  function zeichne(jetzt) {
    if (!tex) return;
    const sp = Math.sin(lat0 * R2), cp = Math.cos(lat0 * R2), l0 = lon0 * R2;
    if (tex === 'kacheln') { lat0 = 0; g.clearRect(0, 0, N, N); g.save(); g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.clip();
      const K = 60; for (let i = 0; i < K; i++) for (let j = 0; j < K / 2; j++) {
        const x0 = -1 + 2 * i / K, y0 = 1 - 4 * j / K, x1 = x0 + 2 / K, y1 = y0 - 4 / K, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2; if (xm * xm + ym * ym > 1.05) continue;
        const la = Math.asin(Math.max(-1, Math.min(1, ym))), lo = l0 + Math.asin(Math.max(-1, Math.min(1, xm / Math.cos(la))));
        const dl = 2 / K / Math.max(.15, Math.cos(la)) / Math.max(.15, Math.sqrt(Math.max(0, 1 - xm * xm / Math.cos(la) ** 2))), dp = 4 / K / Math.max(.15, Math.cos(la));
        const u = ((((lo / (2 * Math.PI) + 0.5) % 1) + 1) % 1) * TW, v = (0.5 - la / Math.PI) * TH;
        const sw = Math.min(TW / 4, dl / (2 * Math.PI) * TW), shh = Math.min(TH / 4, dp / Math.PI * TH), sx = Math.max(0, Math.min(TW - sw, u - sw / 2)), sy = Math.max(0, Math.min(TH - shh, v - shh / 2));
        g.drawImage(img, sx, sy, sw, shh, cx + x0 * rad - .5, cy - y0 * rad - .5, 2 / K * rad + 1.5, 4 / K * rad + 1.5); }
      const sh = g.createRadialGradient(cx - rad * .4, cy - rad * .45, rad * .1, cx, cy, rad); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = sh; g.fillRect(0, 0, N, N); g.restore();
    } else {
    for (let k = 0; k < n; k++) {
      const a = AL[k], o = k * 4;
      if (!a) { D[o + 3] = 0; continue; }
      const x = PX[k], y = PY[k], z = PZ[k];
      const phi = Math.asin(z * sp + y * cp), lam = l0 + Math.atan2(x, z * cp - y * sp);
      let u = ((lam / (2 * Math.PI) + 0.5) % 1 + 1) % 1, v = 0.5 - phi / Math.PI;
      const q = (Math.min(TH - 1, (v * TH) | 0) * TW + ((u * TW) | 0)) * 4;
      const licht = 0.42 + 0.68 * Math.max(0, x * L[0] + y * L[1] + z * L[2]);
      D[o] = tex[q] * licht; D[o + 1] = tex[q + 1] * licht; D[o + 2] = tex[q + 2] * licht; D[o + 3] = a;
    }
    g.clearRect(0, 0, N, N);
    g.putImageData(bild, 0, 0);
    }
    /* Lufthülle */
    const hal = g.createRadialGradient(cx, cy, rad * 0.96, cx, cy, rad * 1.08);
    hal.addColorStop(0, 'rgba(160,200,255,.35)'); hal.addColorStop(1, 'rgba(160,200,255,0)');
    g.fillStyle = hal; g.beginPath(); g.arc(cx, cy, rad * 1.08, 0, 2 * Math.PI); g.arc(cx, cy, rad * 0.96, 2 * Math.PI, 0, true); g.fill();
    /* Reiseroute */
    const P = M.raeume;
    g.lineWidth = Math.max(2, N / 220); g.setLineDash([N / 90, N / 120]); g.strokeStyle = '#f2c200';
    for (let k = 0; k < P.length - 1; k++) {
      g.beginPath(); let auf = false;
      for (let s = 0; s <= 48; s++) { const q = bogen(P[k], P[k + 1], s / 48), pr = proj(q.lat, q.lon); if (pr.v > 0.02) { auf ? g.lineTo(pr.x, pr.y) : g.moveTo(pr.x, pr.y); auf = true; } else auf = false; }
      g.stroke();
    }
    g.setLineDash([]);
    /* Das Reiseflugzeug */
    const T = ((jetzt - t0) / 2600) % (P.length - 1), seg = Math.floor(T), fl = bogen(P[seg], P[seg + 1], T - seg), fp = proj(fl.lat, fl.lon);
    if (fp.v > 0.05) { g.fillStyle = '#fff'; g.shadowColor = '#f2c200'; g.shadowBlur = N / 40; g.beginPath(); g.arc(fp.x, fp.y, N / 110, 0, 7); g.fill(); g.shadowBlur = 0; }
    /* Posten */
    P.forEach(r => {
      const pr = proj(r.lat, r.lon); r._p = pr;
      if (pr.v <= 0.04) return;
      const gross = (aktiv === r ? 1.35 : 1) * N / 34;
      g.globalAlpha = Math.min(1, pr.v * 4);
      g.fillStyle = '#111'; g.beginPath(); g.arc(pr.x, pr.y, gross + N / 160, 0, 7); g.fill();
      g.fillStyle = aktiv === r ? '#d42a1f' : '#f2c200'; g.beginPath(); g.arc(pr.x, pr.y, gross, 0, 7); g.fill();
      g.fillStyle = aktiv === r ? '#fff' : '#111'; g.font = `800 ${Math.round(gross * 1.1)}px Archivo, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r.nr, pr.x, pr.y + 1);
      g.globalAlpha = 1;
    });
  }
  const img = new Image();
  img.onload = () => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const cg = c.getContext('2d'); cg.drawImage(img, 0, 0); TW = c.width; TH = c.height;
    try { tex = cg.getImageData(0, 0, c.width, c.height).data; } catch (e) { tex = 'kacheln'; lat0 = 0; } /* lokal geöffnet (file://): Kacheln statt Pixel */
    zeichne(performance.now()); };
  img.src = M.textur;
  let letzt = 0;
  function takt(jetzt) {
    if (!lauf || !document.body.contains(cv)) return;
    if (jetzt - letzt > 33) {
      letzt = jetzt;
      if (zielLon != null) {
        let d = ((zielLon - lon0 + 540) % 360) - 180; lon0 += d * 0.09; lat0 += (zielLat - lat0) * 0.09;
        if (Math.abs(d) < 0.2 && Math.abs(zielLat - lat0) < 0.2) zielLon = zielLat = null;
      } else if (!zug && !aktiv && !ruhig) lon0 += 0.25;
      zeichne(jetzt);
    }
    requestAnimationFrame(takt);
  }
  requestAnimationFrame(takt);
  const fliege = r => { zielLon = r.lon; zielLat = Math.max(-45, Math.min(55, r.lat)); aktiv = r; zeigeTipp(r); };
  const zeigeTipp = r => { if (!r) { tipp.hidden = true; return; } tipp.hidden = false; tipp.innerHTML = `<b>Posten ${r.nr} · ${esc(r.kurz)}</b><span>${esc(r.ort)}, ${esc(r.kontinent)}</span>`; };
  const treffer = ev => { const b = cv.getBoundingClientRect(), x = (ev.clientX - b.left) * N / b.width, y = (ev.clientY - b.top) * N / b.height;
    return M.raeume.find(r => r._p && r._p.v > 0.04 && Math.hypot(r._p.x - x, r._p.y - y) < N / 26); };
  cv.addEventListener('pointerdown', ev => { zug = { x: ev.clientX, y: ev.clientY, lon: lon0, lat: lat0 }; bewegt = false; zielLon = zielLat = null; cv.setPointerCapture(ev.pointerId); });
  cv.addEventListener('pointermove', ev => {
    if (zug) { const b = cv.getBoundingClientRect(), dx = ev.clientX - zug.x, dy = ev.clientY - zug.y; if (Math.hypot(dx, dy) > 4) bewegt = true;
      lon0 = zug.lon - dx / (b.width * 0.45) * 57; lat0 = Math.max(-70, Math.min(70, zug.lat + dy / (b.width * 0.45) * 57)); return; }
    const r = treffer(ev); cv.style.cursor = r ? 'pointer' : 'grab'; if (r !== aktiv) { aktiv = r || null; zeigeTipp(aktiv); }
  });
  cv.addEventListener('pointerup', ev => { const war = bewegt; zug = null; if (!war) { const r = treffer(ev); if (r) location.hash = 'raum-' + r.id; } });
  cv.addEventListener('pointerleave', () => { if (!zug) { aktiv = null; zeigeTipp(null); } });
  el.querySelectorAll('.glb-st').forEach(a => { const r = M.raeume.find(x => x.id === a.dataset.id);
    a.addEventListener('mouseenter', () => fliege(r)); a.addEventListener('focus', () => fliege(r));
    a.addEventListener('mouseleave', () => { aktiv = null; zeigeTipp(null); }); });
}

function raum(ctx, id) {
  const M = ctx.museum, i = M.raeume.findIndex(r => r.id === id), r = M.raeume[i];
  const vor = M.raeume[i - 1], nach = M.raeume[i + 1], RW = M.raumWort || 'Raum';
  ctx.app.innerHTML = `<nav class="pfad"><a href="#fach-${ctx.f.id}">${esc(ctx.f.name)}</a> <span>›</span> <a href="#kapitel-${ctx.kapitelKey}">${esc(M.titel)}</a> <span>›</span> <b>${esc(RW)} ${r.nr}</b></nav>
    <a class="back" href="#kapitel-${ctx.kapitelKey}">← ${esc(M.halleWort || 'Zur Eingangshalle')}</a>
    <header class="raum-kopf" style="--rf:${r.farbe}"><div><span class="raum-nr">${esc(RW)} ${r.nr} · ${esc(r.kurz)}</span><h1>${esc(r.titel)}</h1><p>${fmt(r.untertitel || '')}</p></div>${symbol(r, 88)}</header>
    ${sprech(fmt(r.intro), undefined, M.fuehrer)}
    ${r.exponate.map((e, k) => `<section class="vitrine"><div class="vitrine-kopf"><span class="small">Ausstellungsstück ${r.nr}.${k + 1}</span><h2>${esc(e.titel)}</h2>${e.anleitung ? `<p class="small">${fmt(e.anleitung)}</p>` : ''}</div>${EXPONATE[e.typ](e)}${e.quelle ? `<p class="small quelle-hinweis">${fmt(e.quelle)}</p>` : ''}</section>`).join('')}
    ${r.tipp ? `<aside class="geheimtipp"><b>${esc(M.tippTitel || 'Geheimtipp des Professors')}</b><p>${fmt(r.tipp)}</p></aside>` : ''}
    ${r.auftraege?.length ? `<section class="auftraege"><h2>${esc(M.auftragTitel || 'Weiterführende Aufträge')}</h2><div class="auftrag-k">${r.auftraege.map(a => `<article class="auftrag"><span class="small">${esc(a.art)}</span><b>${esc(a.titel)}</b><p>${fmt(a.text)}</p></article>`).join('')}</div></section>` : ''}
    ${r.links?.length ? `<section class="weiter"><h2>Weiterforschen</h2><div class="weiter-k">${r.links.map(l => linkKarte(l) || `<a class="link-k" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="small">${esc(l.art)} · ${esc(l.quelle)}</span><b>${esc(l.titel)}</b>${l.text ? `<span class="small">${esc(l.text)}</span>` : ''}</a>`).join('')}</div></section>` : ''}
    <section class="uebungen"><h2>${esc(M.uebungenTitel || (M.raumWort ? 'Übungen zu diesem Bild' : 'Übungen in diesem Raum'))}</h2>${(() => {
      const karte = a => { const b = ctx.best(a.id), sp = ctx.sperre?.(a), lsp = ctx.lehrerSperre?.(a);
        if (sp) return `<div class="ak ak-zu" aria-disabled="true" title="${esc(sp.text)}">${ctx.niveauBadge(a.niveau, ctx.t)}<b>${esc(a.titel)}</b><span class="small">${esc(a.kurz || '')}</span>
          <span class="ak-st ak-schloss">${ctx.SCHLOSS} Gesperrt</span><span class="small">${esc(sp.text)}</span></div>`;
        return `
      <a class="ak" href="#aufgabe-${esc(a.id)}">${lsp ? `<span class="ak-lsp">${ctx.SCHLOSS} Für Schüler gesperrt bis Niveau ${lsp.vor} ≥ 70 %</span>` : ''}${ctx.niveauBadge(a.niveau, ctx.t)}<b>${esc(a.titel)}</b><span class="small">${esc(a.kurz || '')}</span>
      <span class="ak-st ${b == null || b === 'abgegeben' ? '' : ctx.tone(b)}">${b == null ? 'offen' : b === 'abgegeben' ? '✓ abgegeben' : `✓ bestes Ergebnis ${b} %`}</span></a>`; };
      if (!r._aufgaben.length) return '<p class="small">Die Übungen folgen bald.</p>';
      const proNiv = r._aufgaben.length > r._n;
      if (!proNiv) return `<div class="akarten">${r._aufgaben.map(karte).join('')}</div>`;
      const namen = ctx.t.niveaus || [];
      return Array.from({ length: r._n }, (_, i) => i + 1).map(n => { const l = r._aufgaben.filter(a => a.niveau === n); return l.length ? `<h3 class="niv-titel">${'★'.repeat(n)} ${esc(namen[n - 1] || 'Niveau ' + n)}</h3><div class="akarten">${l.map(karte).join('')}</div>` : ''; }).join('');
    })()}</section>
    <nav class="raum-nav">${vor ? `<a class="btn ghost" href="#raum-${vor.id}">◀ ${esc(RW)} ${vor.nr}: ${esc(vor.kurz)}</a>` : '<span></span>'}${nach ? `<a class="btn" href="#raum-${nach.id}">${esc(RW)} ${nach.nr}: ${esc(nach.kurz)} ▶</a>` : `<a class="btn" href="#kapitel-${ctx.kapitelKey}">${esc(M.halleWort || 'Zurück zur Eingangshalle')}</a>`}</nav>`;
  binden(ctx.app, r);
}


/* ---------- Energie: Umschalter, Halfpipe, Teilchenmodell ---------- */
Object.assign(EXPONATE, {
  umschalter: e => `<div class="m-us"><div class="row m-us-modus">${e.optionen.map((o, k) => `<button type="button" class="btn ${k ? 'ghost ' : ''}sm" data-k="${k}">${esc(o.knopf)}</button>`).join('')}</div><div class="m-us-bild"></div><p class="m-us-t"></p></div>`,
  halfpipe: () => `<div class="m-hp"><div class="m-hp-bild"></div>
    <div class="row"><button type="button" class="btn sm m-hp-start">▶ Start</button><button type="button" class="btn ghost sm m-hp-reib" aria-pressed="false">Reibung: aus</button><button type="button" class="btn ghost sm m-hp-neu">↺ Neu</button></div>
    <p class="m-leg small"><span><i style="background:#7a4fa0"></i>Lageenergie</span><span><i style="background:#3f9a52"></i>Bewegungsenergie</span><span><i style="background:#d42a1f"></i>Wärme (durch Reibung)</span></p><p class="m-hp-t"></p></div>`,
  teilchen: () => `<div class="m-tc"><div class="row m-tc-modus"><button type="button" class="btn sm" data-m="1">Ein Stoff</button><button type="button" class="btn ghost sm" data-m="2">Warm trifft kalt</button></div><div class="m-tc-bild"></div>
    <label class="m-li-l m-tc-l">Temperatur: <b class="m-tc-g"></b><input type="range" class="m-tc-r" min="-273" max="300" value="20"></label><button type="button" class="btn ghost sm m-tc-neu" hidden>↺ Neu starten</button><p class="m-tc-t"></p></div>`
});
function mischFarbe(t) {
  const st = [[-10, [59, 111, 216]], [45, [224, 168, 0]], [100, [212, 42, 31]]];
  if (t <= st[0][0]) return 'rgb(59,111,216)'; if (t >= st[2][0]) return 'rgb(212,42,31)';
  const [a, b] = t < st[1][0] ? [st[0], st[1]] : [st[1], st[2]], x = (t - a[0]) / (b[0] - a[0]);
  return `rgb(${a[1].map((c, i) => Math.round(c + (b[1][i] - c) * x)).join(',')})`;
}
function bindenEnergie(root, von) {
  root.querySelectorAll('.m-us').forEach((m, mi) => {
    const e = von('umschalter')[mi], kn = m.querySelectorAll('.m-us-modus button');
    const zeigen = k => { kn.forEach((b, i) => { b.className = `btn ${i === k ? '' : 'ghost '}sm`; }); m.querySelector('.m-us-bild').innerHTML = e.optionen[k].svg; m.querySelector('.m-us-t').innerHTML = [].concat(e.optionen[k].text || []).map(t => fmt(t)).join('<br>'); };
    kn.forEach(b => b.onclick = () => zeigen(+b.dataset.k)); zeigen(0);
  });
  root.querySelectorAll('.m-hp').forEach(m => {
    const g = 9.81, R = 4, th0 = 1.2, CX = 220, CY = 18, RP = 200, E0 = g * R * (1 - Math.cos(th0));
    let th = th0, om = 0, laeuft = false, reib = false, last = 0;
    const P = (a, r = RP) => [CX + r * Math.sin(a), CY + r * Math.cos(a)];
    let bahn = ''; for (let a = -1.35; a <= 1.3501; a += 0.05) { const [x, y] = P(a); bahn += `${bahn ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }
    const yStart = P(th0)[1];
    const zeichnen = () => {
      const lage = g * R * (1 - Math.cos(th)), bew = 0.5 * (R * om) ** 2, waerme = Math.max(0, E0 - lage - bew);
      const pr = x => Math.round(x / E0 * 100), [px, py] = P(th, RP - 5), hb = x => x / E0 * 180;
      const balken = [[438, lage, '#7a4fa0', 'Lage'], [488, bew, '#3f9a52', 'Bewegung'], [538, waerme, '#d42a1f', 'Wärme']].map(([x, w, f, n]) => `<rect x="${x}" y="${250 - hb(w)}" width="34" height="${hb(w)}" fill="${f}"/><text x="${x + 17}" y="${244 - hb(w)}" text-anchor="middle" class="hp-z">${pr(w)} %</text><text x="${x + 17}" y="266" text-anchor="middle" class="hp-n">${n}</text>`).join('');
      let y = 250; const summe = [[lage, '#7a4fa0'], [bew, '#3f9a52'], [waerme, '#d42a1f']].map(([w, f]) => { y -= hb(w); return `<rect x="592" y="${y}" width="40" height="${hb(w)}" fill="${f}"/>`; }).join('');
      m.querySelector('.m-hp-bild').innerHTML = `<svg viewBox="0 0 640 272" class="hp-svg" role="img" aria-label="Skater in der Halfpipe mit Energiebalken"><defs><linearGradient id="hp-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d3c7"/><stop offset="1" stop-color="#a9a294"/></linearGradient></defs>
        <rect width="640" height="272" rx="8" fill="#f6f3ec"/><path d="${bahn} L415 250 L25 250Z" fill="url(#hp-b)"/><path d="${bahn}" fill="none" stroke="#6f695e" stroke-width="5"/><rect x="0" y="250" width="430" height="22" fill="#7c766b"/>
        <line x1="14" y1="${yStart}" x2="426" y2="${yStart}" stroke="#d42a1f" stroke-dasharray="6 5" stroke-width="1.5"/><text x="220" y="${yStart - 6}" class="hp-n" text-anchor="middle">Starthöhe</text>
        <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(-th * 180 / Math.PI).toFixed(1)})"><rect x="-15" y="-5" width="30" height="4" rx="2" fill="#222"/><circle cx="-9" cy="0" r="2.6" fill="#e0a800"/><circle cx="9" cy="0" r="2.6" fill="#e0a800"/>
          <path d="M-6 -5L-2 -18M6 -5L2 -18" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/><path d="M0 -18V-33" stroke="#d42a1f" stroke-width="7" stroke-linecap="round"/><path d="M0 -30L-11 -24M0 -30L11 -25" stroke="#d42a1f" stroke-width="3.5" stroke-linecap="round"/><circle cx="0" cy="-39" r="5.5" fill="#f0c8a8"/><path d="M-6 -40a6 6 0 0 1 12 0z" fill="#e0a800"/></g>
        <line x1="440" y1="250" x2="636" y2="250" stroke="#111"/>${balken}${summe}<text x="612" y="${244 - 180}" text-anchor="middle" class="hp-z">100 %</text><text x="612" y="266" text-anchor="middle" class="hp-n">Summe</text></svg>`;
      m.querySelector('.m-hp-t').innerHTML = `Lageenergie <b>${pr(lage)} %</b> + Bewegungsenergie <b>${pr(bew)} %</b> + Wärme <b>${pr(waerme)} %</b> = <b>100 %</b>. ${reib ? 'Mit Reibung wird bei jeder Fahrt ein Teil zu Wärme – der Skater kommt immer weniger hoch.' : 'Ohne Reibung erreicht der Skater immer wieder genau die Starthöhe.'}`;
    };
    const frame = t => {
      if (!m.isConnected || !laeuft) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const n = Math.ceil(dt / 0.002), h = dt / n;
      for (let i = 0; i < n; i++) { om += (-(g / R) * Math.sin(th) - (reib ? 0.25 : 0) * om) * h; th += om * h; }
      zeichnen(); requestAnimationFrame(frame);
    };
    const st = m.querySelector('.m-hp-start'), rb = m.querySelector('.m-hp-reib');
    st.onclick = () => { laeuft = !laeuft; st.textContent = laeuft ? '⏸ Pause' : '▶ Weiter'; if (laeuft) { last = performance.now(); requestAnimationFrame(frame); } };
    rb.onclick = () => { reib = !reib; rb.textContent = `Reibung: ${reib ? 'an' : 'aus'}`; rb.setAttribute('aria-pressed', reib); rb.className = `btn ${reib ? '' : 'ghost '}sm m-hp-reib`; zeichnen(); };
    m.querySelector('.m-hp-neu').onclick = () => { th = th0; om = 0; laeuft = false; st.textContent = '▶ Start'; zeichnen(); };
    zeichnen();
  });
  root.querySelectorAll('.m-tc').forEach(m => {
    const W = 560, H = 250, OB = 34, r = 7, NS = 'http://www.w3.org/2000/svg';
    let modus = 1, T = 20, TL = 90, TR = 0, teile = [], last = 0, svg = null;
    const tempo = t => 0.42 * (t + 273);
    const grenzen = s => s === 0 ? [r, W - r] : s === 1 ? [r, W / 2 - 4 - r] : [W / 2 + 4 + r, W - r];
    const bauen = () => {
      const n = modus === 1 ? 36 : 22; teile = [];
      (modus === 1 ? [0] : [1, 2]).forEach(s => { const [a, b] = grenzen(s); for (let i = 0; i < n; i++) { const w = Math.random() * 2 * Math.PI; teile.push({ x: a + Math.random() * (b - a), y: OB + r + Math.random() * (H - OB - 2 * r), dx: Math.cos(w), dy: Math.sin(w), f: 0.65 + Math.random() * 0.7, s }); } });
      m.querySelector('.m-tc-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="tc-svg" role="img" aria-label="Teilchenmodell"><rect width="${W}" height="${H}" rx="8" fill="#1d1d1f"/><rect x="2" y="${OB}" width="${W - 4}" height="${H - OB - 2}" rx="6" fill="#2a2a2d" stroke="#555"/>
        ${modus === 2 ? `<rect x="${W / 2 - 4}" y="${OB}" width="8" height="${H - OB}" fill="#a7a7a7"/><text x="${W / 4}" y="23" text-anchor="middle" class="tc-l" data-s="1"></text><text x="${W * 3 / 4}" y="23" text-anchor="middle" class="tc-l" data-s="2"></text>` : `<text x="${W / 2}" y="23" text-anchor="middle" class="tc-l" data-s="0"></text>`}<g class="tc-t"></g></svg>`;
      svg = m.querySelector('svg'); const gr = svg.querySelector('.tc-t');
      teile.forEach(p => { p.el = document.createElementNS(NS, 'circle'); p.el.setAttribute('r', r); gr.appendChild(p.el); });
      m.querySelector('.m-tc-l').hidden = modus === 2; m.querySelector('.m-tc-neu').hidden = modus === 1;
      if (modus === 2) { TL = 90; TR = 0; }
    };
    const temp = s => s === 0 ? T : s === 1 ? TL : TR;
    const zeichnen = () => {
      teile.forEach(p => { p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1)); p.el.setAttribute('fill', mischFarbe(temp(p.s))); });
      svg.querySelectorAll('.tc-l').forEach(t => { const s = +t.dataset.s, w = temp(s); t.textContent = `${s === 1 ? 'warm: ' : s === 2 ? 'kalt: ' : ''}${w.toFixed(modus === 1 ? 0 : 1).replace('.', ',')} °C`; t.setAttribute('fill', mischFarbe(w)); });
      if (modus === 1) {
        m.querySelector('.m-tc-g').textContent = `${T} °C`;
        m.querySelector('.m-tc-t').innerHTML = T <= -273 ? '<b>Absoluter Nullpunkt (−273 °C):</b> Die Teilchen stehen still. Kälter geht es nicht.' : 'Alle Stoffe bestehen aus winzigen Teilchen, die sich ständig bewegen. <b>Je wärmer</b> der Stoff, <b>desto schneller</b> bewegen sich die Teilchen. Ihre Bewegungsenergie nennt man <b>thermische Energie</b>.';
      } else m.querySelector('.m-tc-t').innerHTML = Math.abs(TL - TR) < 0.6 ? `<b>Gleichgewicht:</b> Beide Seiten sind jetzt gleich warm (${((TL + TR) / 2).toFixed(0)} °C). Es fliesst keine Wärme mehr.` : 'Die schnellen Teilchen links stossen gegen die Wand und geben Energie an die langsamen Teilchen rechts ab. <b>Wärme fliesst immer von warm nach kalt</b> – bis beide gleich warm sind.';
    };
    const frame = t => {
      if (!m.isConnected) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (m.offsetParent !== null) {
        if (modus === 2) { const d = (TL - TR) * 0.12 * dt; TL -= d; TR += d; }
        teile.forEach(p => { const v = tempo(temp(p.s)) * p.f * dt, [a, b] = grenzen(p.s); p.x += p.dx * v; p.y += p.dy * v;
          if (p.x < a) { p.x = a; p.dx = Math.abs(p.dx); } if (p.x > b) { p.x = b; p.dx = -Math.abs(p.dx); }
          if (p.y < OB + r) { p.y = OB + r; p.dy = Math.abs(p.dy); } if (p.y > H - r) { p.y = H - r; p.dy = -Math.abs(p.dy); } });
        zeichnen();
      }
      requestAnimationFrame(frame);
    };
    m.querySelectorAll('.m-tc-modus button').forEach(b => b.onclick = () => { modus = +b.dataset.m; m.querySelectorAll('.m-tc-modus button').forEach(x => { x.className = `btn ${x === b ? '' : 'ghost '}sm`; }); bauen(); zeichnen(); });
    m.querySelector('.m-tc-r').oninput = e => { T = +e.target.value; zeichnen(); };
    m.querySelector('.m-tc-neu').onclick = () => { bauen(); zeichnen(); };
    bauen(); zeichnen(); last = performance.now(); requestAnimationFrame(frame);
  });
}


/* ---------- Chemie: Galerie, Memory, Aggregatzustände, Diffusion ---------- */
Object.assign(EXPONATE, {
  galerie: e => `<div class="m-gal ${e.klein ? 'klein' : ''}">${e.items.map(i => `<figure class="m-gal-k"><div class="m-gal-b">${i.svg}</div><figcaption><b>${esc(i.titel)}</b>${[].concat(i.text || []).map(t => `<span>${fmt(t)}</span>`).join('')}</figcaption></figure>`).join('')}</div>`,
  memory: () => `<div class="m-mem"><div class="row m-mem-modus"><button type="button" class="btn sm" data-n="6">6 Paare</button><button type="button" class="btn ghost sm" data-n="12">Alle 12 Paare</button><button type="button" class="btn ghost sm m-mem-neu">↺ Neu mischen</button></div>
    <p class="m-mem-st small"></p><div class="m-mem-feld"></div><p class="m-mem-t"></p></div>`,
  aggregat: () => `<div class="m-ag"><div class="row m-ag-k"><button type="button" class="btn ghost sm" data-t="-15">Eis (−15 °C)</button><button type="button" class="btn ghost sm" data-t="20">Wasser (20 °C)</button><button type="button" class="btn ghost sm" data-t="110">Wasserdampf (110 °C)</button></div>
    <div class="m-ag-bild"></div><label class="m-li-l">Temperatur: <b class="m-ag-g"></b><input type="range" class="m-ag-r" min="-30" max="130" value="20"></label><div class="m-ag-t"></div></div>`,
  diffusion: () => `<div class="m-df"><div class="row"><button type="button" class="btn sm m-df-w">Trennwand entfernen</button><button type="button" class="btn ghost sm m-df-temp" aria-pressed="false">Temperatur: kalt</button><button type="button" class="btn ghost sm m-df-neu">↺ Neu</button></div>
    <div class="m-df-bild"></div><p class="m-df-t"></p></div>`
});
function bindenChemie(root, von) {
  const NS = 'http://www.w3.org/2000/svg';
  root.querySelectorAll('.m-mem').forEach((m, mi) => {
    const e = von('memory')[mi]; let wahl = [], n = 6, offen = [], zuege = 0, paare = 0, sperre = false;
    const misch = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const status = () => { m.querySelector('.m-mem-st').textContent = `Züge: ${zuege} · Paare: ${paare} von ${n}`; };
    const start = () => {
      wahl = misch(e.paare).slice(0, n); const karten = misch(wahl.flatMap((p, k) => [{ k, html: `<span class="m-mem-svg">${p.svg}</span>` }, { k, html: `<span class="m-mem-w">${esc(p.name)}</span>` }]));
      offen = []; zuege = 0; paare = 0; sperre = false;
      const f = m.querySelector('.m-mem-feld'); f.className = `m-mem-feld n${n}`;
      f.innerHTML = karten.map(c => `<button type="button" class="m-mem-k" data-k="${c.k}" aria-label="Karte"><span class="m-mem-in"><span class="m-mem-r"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M16 6h8M17 6v10L8 32q-2 4 3 4h18q5 0 3-4L23 16V6" fill="none" stroke="#e0a800" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 28h16" stroke="#d42a1f" stroke-width="2.2"/></svg></span><span class="m-mem-v">${c.html}</span></span></button>`).join('');
      m.querySelector('.m-mem-t').textContent = 'Finde immer ein Bild und den passenden Namen.'; status();
      f.querySelectorAll('.m-mem-k').forEach(b => b.onclick = () => {
        if (sperre || b.classList.contains('offen') || b.classList.contains('paar')) return;
        b.classList.add('offen'); offen.push(b);
        if (offen.length < 2) return;
        zuege++; const [a, c] = offen;
        if (a.dataset.k === c.dataset.k) {
          a.classList.add('paar'); c.classList.add('paar'); offen = []; paare++;
          { const p = wahl[+a.dataset.k]; m.querySelector('.m-mem-t').innerHTML = `<b>Paar gefunden: ${esc(p.name)}.</b> ${p.text ? fmt(p.text) : ''}`; }
          if (paare === n) m.querySelector('.m-mem-t').innerHTML = `<b>Geschafft!</b> Alle ${n} Paare in ${zuege} Zügen gefunden. ${zuege <= n + 3 ? 'Ein Super-Gedächtnis!' : 'Schaffst du es mit weniger Zügen?'}`;
        } else { sperre = true; setTimeout(() => { a.classList.remove('offen'); c.classList.remove('offen'); offen = []; sperre = false; }, 1000); }
        status();
      });
    };
    m.querySelectorAll('.m-mem-modus [data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; m.querySelectorAll('.m-mem-modus [data-n]').forEach(x => { x.className = `btn ${x === b ? '' : 'ghost '}sm`; }); start(); });
    m.querySelector('.m-mem-neu').onclick = start; start();
  });
  root.querySelectorAll('.m-ag').forEach(m => {
    const W = 560, H = 300, r = 10, N = 40, L = 150, R = 410, U = H - 14, O = 40, gap = 2 * r + 2;
    let T = 20, last = 0, zustand = '';
    const gitter = Array.from({ length: N }, (_, k) => [W / 2 - 3.5 * gap + (k % 8) * gap, U - r - Math.floor(k / 8) * gap]);
    const t0 = Array.from({ length: N }, (_, k) => { const w = Math.random() * 6.28; return { x: gitter[k][0], y: gitter[k][1], dx: Math.cos(w), dy: Math.sin(w), ph: Math.random() * 6.28 }; });
    m.querySelector('.m-ag-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="ag-svg" role="img" aria-label="Wasserteilchen im Teilchenmodell"><defs><radialGradient id="ag-p" cx=".35" cy=".35"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#2d7fa6"/></radialGradient></defs>
      <rect width="${W}" height="${H}" rx="8" fill="#1d1d1f"/><path d="M${L - 4} ${O - 10}V${U + 4}H${R + 4}V${O - 10}" fill="rgba(255,255,255,.04)" stroke="#9fb3bc" stroke-width="3"/><text x="20" y="28" class="ag-l"></text><g class="ag-t"></g></svg>`;
    const g = m.querySelector('.ag-t'); t0.forEach(p => { p.el = document.createElementNS(NS, 'circle'); p.el.setAttribute('r', r); p.el.setAttribute('fill', 'url(#ag-p)'); g.appendChild(p.el); });
    const art = () => T < 0 ? 'fest' : T < 100 ? 'flüssig' : 'gasförmig';
    const TXT = {
      fest: '<b>Fest (Eis):</b> Die Teilchen sitzen dicht an <b>festen Plätzen</b> in einer regelmässigen Ordnung. Sie <b>schwingen</b> nur hin und her – je wärmer, desto stärker. Feste Stoffe haben eine feste <b>Form</b> und ein festes <b>Volumen</b>.',
      flüssig: '<b>Flüssig (Wasser):</b> Die Teilchen sind immer noch <b>nahe beieinander</b>, aber nicht mehr an feste Plätze gebunden. Sie <b>gleiten aneinander vorbei</b>. Flüssigkeiten haben ein festes Volumen, nehmen aber die Form des Gefässes an.',
      gasförmig: '<b>Gasförmig (Wasserdampf):</b> Die Teilchen sind <b>weit voneinander entfernt</b> und fliegen <b>schnell und kreuz und quer</b> durch den Raum. Gase füllen jedes Gefäss ganz aus und lassen sich zusammendrücken.'
    };
    const anzeigen = () => { m.querySelector('.m-ag-g').textContent = `${T} °C`; const a = art(); m.querySelector('.ag-l').textContent = `${T} °C · ${a}`; if (a !== zustand) { zustand = a; m.querySelector('.m-ag-t').innerHTML = `<p>${TXT[a]}</p><p class="small">Modell, vereinfacht: In Wirklichkeit verdunstet Wasser auch unter 100 °C langsam.</p>`; } };
    const frame = t => {
      if (!m.isConnected) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (m.offsetParent !== null) {
        const a = art();
        if (a === 'fest') { const amp = 1 + (T + 30) / 30 * 2.2; t0.forEach((p, k) => { const zx = gitter[k][0] + Math.sin(t / 90 + p.ph) * amp, zy = gitter[k][1] + Math.cos(t / 110 + p.ph * 1.3) * amp; p.x += (zx - p.x) * Math.min(1, dt * 6); p.y += (zy - p.y) * Math.min(1, dt * 6); }); }
        else {
          const v = a === 'flüssig' ? 40 + T * 0.9 : 230 + (T - 100) * 3, top = a === 'flüssig' ? U - 6 * gap : O;
          t0.forEach(p => { const w = Math.atan2(p.dy, p.dx) + (Math.random() - 0.5) * (a === 'flüssig' ? 1.2 : 0.2); p.dx = Math.cos(w); p.dy = Math.sin(w); p.x += p.dx * v * dt; p.y += p.dy * v * dt;
            if (a === 'flüssig' && p.y < top + r) p.dy = Math.abs(p.dy) + 0.2;
            if (p.x < L + r) { p.x = L + r; p.dx = Math.abs(p.dx); } if (p.x > R - r) { p.x = R - r; p.dx = -Math.abs(p.dx); }
            if (p.y < O + r) { p.y = O + r; p.dy = Math.abs(p.dy); } if (p.y > U - r) { p.y = U - r; p.dy = -Math.abs(p.dy); } });
          for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a1 = t0[i], b1 = t0[j], ddx = b1.x - a1.x, ddy = b1.y - a1.y, d = Math.hypot(ddx, ddy); if (d > 0 && d < 2 * r) { const k = (2 * r - d) / 2 / d; a1.x -= ddx * k; a1.y -= ddy * k; b1.x += ddx * k; b1.y += ddy * k; } }
        }
        t0.forEach(p => { p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1)); });
      }
      requestAnimationFrame(frame);
    };
    const setze = v => { T = v; m.querySelector('.m-ag-r').value = v; anzeigen(); };
    m.querySelector('.m-ag-r').oninput = ev => setze(+ev.target.value);
    m.querySelectorAll('.m-ag-k button').forEach(b => b.onclick = () => setze(+b.dataset.t));
    t0.forEach(p => { p.el.setAttribute('cx', p.x); p.el.setAttribute('cy', p.y); });
    anzeigen(); last = performance.now(); requestAnimationFrame(frame);
  });
  root.querySelectorAll('.m-df').forEach(m => {
    const W = 560, H = 240, r = 6, N = 45; let wand = true, warm = false, teile = [], last = 0;
    m.querySelector('.m-df-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="df-svg" role="img" aria-label="Diffusion im Teilchenmodell"><rect width="${W}" height="${H}" rx="8" fill="#1d1d1f"/><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="7" fill="#26262a" stroke="#555"/><rect class="df-w" x="${W / 2 - 3}" y="2" width="6" height="${H - 4}" fill="#a7a7a7"/><g class="df-t"></g></svg>`;
    const g = m.querySelector('.df-t');
    const neu = () => { g.innerHTML = ''; teile = []; wand = true; m.querySelector('.df-w').style.display = ''; m.querySelector('.m-df-w').disabled = false;
      [['#d42a1f', 0], ['#9fc3d1', 1]].forEach(([f, s]) => { for (let i = 0; i < N; i++) { const w = Math.random() * 6.28, p = { x: s ? W / 2 + 10 + Math.random() * (W / 2 - 20) : 10 + Math.random() * (W / 2 - 20), y: 10 + Math.random() * (H - 20), dx: Math.cos(w), dy: Math.sin(w), s }; p.el = document.createElementNS(NS, 'circle'); p.el.setAttribute('r', r); p.el.setAttribute('fill', f); g.appendChild(p.el); teile.push(p); } }); };
    const frame = t => {
      if (!m.isConnected) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (m.offsetParent !== null) {
        const v = warm ? 120 : 40;
        teile.forEach(p => { const w = Math.atan2(p.dy, p.dx) + (Math.random() - 0.5) * 0.8; p.dx = Math.cos(w); p.dy = Math.sin(w); p.x += p.dx * v * dt; p.y += p.dy * v * dt;
          let a = r + 2, b = W - r - 2; if (wand) { if (p.s === 0) b = W / 2 - 3 - r; else a = W / 2 + 3 + r; }
          if (p.x < a) { p.x = a; p.dx = Math.abs(p.dx); } if (p.x > b) { p.x = b; p.dx = -Math.abs(p.dx); }
          if (p.y < r + 2) { p.y = r + 2; p.dy = Math.abs(p.dy); } if (p.y > H - r - 2) { p.y = H - r - 2; p.dy = -Math.abs(p.dy); }
          p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1)); });
        const rechts = teile.filter(p => p.s === 0 && p.x > W / 2).length;
        m.querySelector('.m-df-t').innerHTML = wand ? 'Links: rote Tintenteilchen. Rechts: Wasserteilchen. Entferne die Trennwand!' : `<b>${rechts} von ${N}</b> roten Teilchen sind schon in der rechten Hälfte. Niemand rührt um – die Teilchen verteilen sich durch ihre <b>eigene Bewegung</b>. Das nennt man <b>Diffusion</b>. ${warm ? 'Bei Wärme bewegen sich die Teilchen schneller: Die Diffusion geht schneller.' : 'Tipp: Schalte auf «warm».'}`;
      }
      requestAnimationFrame(frame);
    };
    m.querySelector('.m-df-w').onclick = ev => { wand = false; m.querySelector('.df-w').style.display = 'none'; ev.target.disabled = true; };
    const tb = m.querySelector('.m-df-temp'); tb.onclick = () => { warm = !warm; tb.textContent = `Temperatur: ${warm ? 'warm' : 'kalt'}`; tb.className = `btn ${warm ? '' : 'ghost '}sm m-df-temp`; };
    m.querySelector('.m-df-neu').onclick = neu;
    neu(); last = performance.now(); requestAnimationFrame(frame);
  });
}


/* ---------- Mathe: Würfel-Simulator ---------- */
Object.assign(EXPONATE, {
  zufall: () => `<div class="m-zf"><div class="row"><button type="button" class="btn sm" data-n="1">1× würfeln</button><button type="button" class="btn sm" data-n="10">10×</button><button type="button" class="btn sm" data-n="100">100×</button><button type="button" class="btn sm" data-n="1000">1000×</button><button type="button" class="btn ghost sm m-zf-neu">↺ Neu</button></div>
    <div class="m-zf-bild"></div><p class="m-zf-t"></p></div>`
});
function bindenMathe(root) {
  root.querySelectorAll('.m-zf').forEach(m => {
    let h = [0, 0, 0, 0, 0, 0], n = 0, letzte = [];
    const auge = (z, x, y, g) => { const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[z]; return `<rect x="${x}" y="${y}" width="${g}" height="${g}" rx="5" fill="#fff" stroke="#111" stroke-width="2"/>${P.map(([a, b]) => `<circle cx="${x + a * g}" cy="${y + b * g}" r="${g * .09}" fill="#111"/>`).join('')}`; };
    const zeichnen = () => {
      const W = 600, H = 300, L = 50, B = 250, PH = 190, max = 0.5;
      let o = `<rect width="${W}" height="${H}" rx="8" fill="#fbfaf6"/>`;
      [0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach(v => { const y = B - v / max * PH; o += `<path d="M${L} ${y}H${W - 20}" stroke="#e2ddd2"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-family="Arial" font-size="12" fill="#555">${Math.round(v * 100)} %</text>`; });
      h.forEach((c, k) => { const r = n ? c / n : 0, x = L + 20 + k * 85, hh = Math.min(r, max) / max * PH; o += `<rect x="${x}" y="${B - hh}" width="50" height="${hh}" fill="#3b6fd8"/><text x="${x + 25}" y="${B - hh - 6}" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">${n ? (r * 100).toFixed(1).replace('.', ',') + ' %' : ''}</text>${auge(k + 1, x + 10, B + 10, 30)}`; });
      const y6 = B - (1 / 6) / max * PH; o += `<path d="M${L} ${y6}H${W - 20}" stroke="#d42a1f" stroke-width="2" stroke-dasharray="8 5"/><text x="${W - 22}" y="24" text-anchor="end" font-family="Arial" font-size="13" fill="#d42a1f">- - - rote Linie: 1/6 ≈ 16,7 %</text>`;
      m.querySelector('.m-zf-bild').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="zf-svg" role="img" aria-label="Relative Häufigkeiten beim Würfeln">${o}</svg>`;
      m.querySelector('.m-zf-t').innerHTML = n ? `<b>${n.toLocaleString('de-CH')}</b> Würfe. Letzte Würfe: ${letzte.join(', ')}. ${n < 50 ? 'Bei wenigen Würfen schwanken die Anteile stark.' : n < 1000 ? 'Würfle weiter – die Balken nähern sich der roten Linie.' : 'Bei sehr vielen Würfen liegt jede Augenzahl nahe bei 1/6 (Gesetz der grossen Zahlen).'}` : 'Klicke auf «würfeln».';
    };
    m.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { for (let i = 0; i < +b.dataset.n; i++) { const z = 1 + Math.floor(Math.random() * 6); h[z - 1]++; n++; letzte.push(z); } letzte = letzte.slice(-8); zeichnen(); });
    m.querySelector('.m-zf-neu').onclick = () => { h = [0, 0, 0, 0, 0, 0]; n = 0; letzte = []; zeichnen(); };
    zeichnen();
  });
}


/* ---------- Erde: Mondkalender und Koordinatenfinder ---------- */
Object.assign(EXPONATE, {
  mondphasen: () => `<div class="m-mp"><div class="m-mp-bilder"><div class="m-mp-bahn"></div><div class="m-mp-sicht"></div></div>
    <label class="m-li-l">Tag im Mondzyklus: <b class="m-mp-tag"></b><input type="range" class="m-mp-r" min="0" max="29.5" step="0.5" value="7.5"></label><p class="m-mp-t"></p></div>`,
  koordinatenfinder: () => `<div class="m-kf"><div class="row m-kf-modus"><button type="button" class="btn sm" data-m="e">Erkunden</button><button type="button" class="btn ghost sm" data-m="s">Suchspiel</button></div>
    <p class="m-kf-auftrag"></p><div class="m-kf-karte"><img src="assets/erde/weltkarte.png" alt="Weltkarte mit Gradnetz" draggable="false"><span class="m-kf-punkt" hidden></span><span class="m-kf-ziel" hidden></span></div><p class="m-kf-t small"></p></div>`
});
const MP_NAMEN = [[1, 'Neumond'], [6.5, 'zunehmende Sichel'], [8.5, 'zunehmender Halbmond'], [14, 'zunehmender Mond'], [15.5, 'Vollmond'], [21, 'abnehmender Mond'], [23, 'abnehmender Halbmond'], [28.5, 'abnehmende Sichel'], [30, 'Neumond']];
function mondBilder(tag) {
  const a = tag / 29.53 * 2 * Math.PI, c = Math.cos(a), k = (1 - c) / 2, zu = a <= Math.PI, R = 70, cx = 90, cy = 90;
  /* beleuchteter Teil, von der Erde aus gesehen (Nordhalbkugel) */
  const rx = Math.abs(c) * R, top = `${cx} ${cy - R}`, bot = `${cx} ${cy + R}`;
  const pfad = zu ? `M${top}A${R} ${R} 0 0 1 ${bot}A${rx.toFixed(1)} ${R} 0 0 ${c > 0 ? 0 : 1} ${top}Z` : `M${top}A${R} ${R} 0 0 0 ${bot}A${rx.toFixed(1)} ${R} 0 0 ${c > 0 ? 1 : 0} ${top}Z`;
  const sicht = `<svg viewBox="0 0 180 200" class="mp-svg" role="img" aria-label="Mond von der Erde aus"><rect width="180" height="200" rx="10" fill="#05070d"/>
    <clipPath id="mp-l"><path d="${pfad}"/></clipPath>
    <image href="assets/erde/mond-voll.jpg" x="${cx - R - 4}" y="${cy - R - 4}" width="${2 * R + 8}" height="${2 * R + 8}" opacity=".13"/>
    <image href="assets/erde/mond-voll.jpg" x="${cx - R - 4}" y="${cy - R - 4}" width="${2 * R + 8}" height="${2 * R + 8}" clip-path="url(#mp-l)"/>
    <text x="90" y="186" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#ccc">${Math.round(k * 100)} % beleuchtet</text></svg>`;
  /* Lage von oben: Sonne links, Mond umkreist die Erde gegen den Uhrzeigersinn */
  const E = [200, 150], B = 105, mx = E[0] - B * Math.cos(a), my = E[1] + B * Math.sin(a);
  const bahn = `<svg viewBox="0 0 360 300" class="mp-svg" role="img" aria-label="Sonne, Erde und Mond von oben"><rect width="360" height="300" rx="10" fill="#05070d"/>
    ${[60, 110, 160, 210, 260].map(y => `<path d="M8 ${y}h44" stroke="#f2c200" stroke-width="2" opacity=".7"/><path d="M52 ${y}l-8-4v8z" fill="#f2c200" opacity=".7"/>`).join('')}
    <text x="42" y="290" text-anchor="middle" style="font:600 11px Inter,sans-serif;fill:#f2c200">Sonnenlicht</text>
    <circle cx="${E[0]}" cy="${E[1]}" r="${B}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="4 5"/>
    <clipPath id="mp-e"><circle cx="${E[0]}" cy="${E[1]}" r="26"/></clipPath>
    <image href="assets/erde/erde-all.jpg" x="${E[0] - 28}" y="${E[1] - 28}" width="56" height="56" clip-path="url(#mp-e)"/>
    <path d="M${E[0]} ${E[1] - 26}A26 26 0 0 1 ${E[0]} ${E[1] + 26}Z" fill="#000" opacity=".55"/>
    <circle cx="${mx}" cy="${my}" r="13" fill="#3a3a3a"/><path d="M${mx} ${my - 13}A13 13 0 0 0 ${mx} ${my + 13}Z" fill="#e8e8e8"/>
    <text x="${E[0]}" y="${E[1] + 46}" text-anchor="middle" style="font:600 11px Inter,sans-serif;fill:#ddd">Erde</text></svg>`;
  return { bahn, sicht, name: MP_NAMEN.find(([g]) => tag < g)[1] };
}
function bindenErde(root, von) {
  root.querySelectorAll('.m-mp').forEach(m => {
    const r = m.querySelector('.m-mp-r');
    const zeigen = () => { const t = +r.value, b = mondBilder(t); m.querySelector('.m-mp-bahn').innerHTML = b.bahn; m.querySelector('.m-mp-sicht').innerHTML = b.sicht;
      m.querySelector('.m-mp-tag').textContent = `${String(t).replace('.', ',')} – ${b.name}`;
      m.querySelector('.m-mp-t').innerHTML = fmt(t < 1 || t >= 28.5 ? 'Der Mond steht zwischen Erde und Sonne. Seine beleuchtete Seite zeigt von uns weg: **Neumond**.' : Math.abs(t - 14.75) < 0.8 ? 'Die Erde steht zwischen Sonne und Mond. Wir sehen die ganze beleuchtete Seite: **Vollmond**.' : t < 14.75 ? 'Jeden Tag sehen wir mehr von der beleuchteten Seite: Der Mond **nimmt zu** (rechts hell).' : 'Jeden Tag sehen wir weniger von der beleuchteten Seite: Der Mond **nimmt ab** (links hell).'); };
    r.oninput = zeigen; zeigen();
  });
  root.querySelectorAll('.m-kf').forEach((m, mi) => {
    const e = von('koordinatenfinder')[mi], RB = window.ZoPAmPRobinson, W = RB.WK;
    const karte = m.querySelector('.m-kf-karte'), pkt = m.querySelector('.m-kf-punkt'), zielP = m.querySelector('.m-kf-ziel'), info = m.querySelector('.m-kf-t'), auftrag = m.querySelector('.m-kf-auftrag');
    let modus = 'e', ziel = null, punkte = 0, runden = 0;
    const gr = (v, p, n) => { const r = Math.round(v); return r === 0 ? '0°' : `${Math.abs(r)}° ${r > 0 ? p : n}`; }, txt = (la, lo) => `${gr(la, 'N', 'S')} / ${gr(lo, 'E', 'W')}`;
    const pos = (la, lo) => { const [x, y] = RB.rob(la, lo); return [(W.cx + W.rx * x) / W.b * 100, (W.cy - W.ry * y) / W.h * 100]; };
    const neu = () => { ziel = e.orte[Math.floor(Math.random() * e.orte.length)]; zielP.hidden = true; pkt.hidden = true; auftrag.innerHTML = fmt(`Suche die Stadt bei **${txt(ziel[1], ziel[2])}** und klicke auf die Karte.`); info.textContent = runden ? `${punkte} von ${runden} gefunden` : ''; };
    const setze = (el, [x, y]) => { el.style.left = x + '%'; el.style.top = y + '%'; el.hidden = false; };
    m.querySelectorAll('.m-kf-modus button').forEach(b => b.onclick = () => { modus = b.dataset.m; m.querySelectorAll('.m-kf-modus button').forEach(x => x.className = `btn ${x === b ? '' : 'ghost '}sm`);
      punkte = runden = 0; pkt.hidden = zielP.hidden = true; info.textContent = ''; if (modus === 's') neu(); else auftrag.textContent = 'Klicke irgendwo auf die Karte.'; });
    auftrag.textContent = 'Klicke irgendwo auf die Karte.';
    karte.onclick = ev => {
      const b = karte.getBoundingClientRect(), xp = (ev.clientX - b.left) / b.width, yp = (ev.clientY - b.top) / b.height;
      const [la, lo] = RB.robInv((xp * W.b - W.cx) / W.rx, (W.cy - yp * W.h) / W.ry);
      if (Math.abs(lo) > 180 || Math.abs(la) > 90) { info.textContent = 'Hier ist keine Erde mehr – klicke auf die Karte.'; return; }
      setze(pkt, [xp * 100, yp * 100]);
      if (modus === 'e') { info.innerHTML = `Du hast geklickt bei <b>${txt(la, lo)}</b> – ${la >= 0 ? 'Nord' : 'Süd'}halbkugel, ${lo >= 0 ? 'östlich' : 'westlich'} des Nullmeridians.`; return; }
      if (!ziel) return;
      const d = Math.hypot(la - ziel[1], (lo - ziel[2]) * Math.cos(ziel[1] * Math.PI / 180)), ok = d < 6;
      runden++; if (ok) punkte++;
      setze(zielP, pos(ziel[1], ziel[2]));
      info.innerHTML = `${ok ? '✓ Volltreffer!' : d < 14 ? 'Knapp daneben.' : 'Leider daneben.'} Gesucht war <b>${esc(ziel[0])}</b> (${txt(ziel[1], ziel[2])}). Du warst bei ${txt(la, lo)}. · ${punkte} von ${runden} gefunden`;
      ziel = null; setTimeout(() => { if (modus === 's') { const alt = info.innerHTML; neu(); info.innerHTML = alt; } }, 2600);
    };
  });
}


/* ---------- Vocitrainer: Lernkärtchen mit Umdrehen, Sortieren und Vorlesen ---------- */
const VT_SPRACHE = { en: { name: 'English', hoer: 'Englisches Wort', lang: 'en-GB', re: [/en-GB/i, /^en/i] }, fr: { name: 'Français', hoer: 'Französisches Wort', lang: 'fr-FR', re: [/fr-(CH|FR)/i, /^fr/i] } };
Object.assign(EXPONATE, {
  vocitrainer: e => { const L = VT_SPRACHE[e.sprache || 'en']; return `<div class="m-vt"><div class="row m-vt-modus"><button type="button" class="btn sm" data-r="en">${L.name} → Deutsch</button><button type="button" class="btn ghost sm" data-r="de">Deutsch → ${L.name}</button>
      <label class="small m-vt-teil">Wörter: <select>${['alle', ...[...new Set(e.woerter.map(w => w[3]).filter(Boolean))]].map(t => `<option value="${esc(t)}">${t === 'alle' ? `alle (${e.woerter.length})` : esc(t)}</option>`).join('')}</select></label></div>
    <div class="m-vt-stand small"></div><div class="m-vt-balken"><i></i></div>
    <button type="button" class="m-vt-karte" aria-live="polite"><span class="m-vt-vorne"></span><span class="m-vt-hinten"></span><span class="m-vt-tipp small">Klicke auf die Karte zum Umdrehen</span></button>
    <div class="row m-vt-knoepfe"><button type="button" class="btn ghost m-vt-nein">✗ Nochmals üben</button><button type="button" class="btn m-vt-ja">✓ Gewusst</button><button type="button" class="btn ghost sm m-vt-hoer" title="${L.hoer} anhören">🔊 Anhören</button></div>
    <p class="m-vt-ende" hidden></p></div>`; }
});
function bindenVoci(root, von) {
  root.querySelectorAll('.m-vt').forEach((m, mi) => {
    const e = von('vocitrainer')[mi]; let richtung = 'en', stapel = [], gewusst = 0, total = 0, offen = false, teil = 'alle';
    const mischen = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const karte = m.querySelector('.m-vt-karte');
    const neu = () => { stapel = mischen(e.woerter.filter(w => teil === 'alle' || w[3] === teil)); total = stapel.length; gewusst = 0; m.querySelector('.m-vt-ende').hidden = true; m.querySelector('.m-vt-knoepfe').hidden = false; karte.hidden = false; zeige(); };
    const zeige = () => {
      offen = false; karte.classList.remove('offen');
      m.querySelector('.m-vt-stand').textContent = `${gewusst} von ${total} gewusst · noch ${stapel.length} Karten im Stapel`;
      m.querySelector('.m-vt-balken i').style.width = `${total ? Math.round(gewusst / total * 100) : 0}%`;
      if (!stapel.length) { karte.hidden = true; m.querySelector('.m-vt-knoepfe').hidden = true; const z = m.querySelector('.m-vt-ende'); z.hidden = false; z.innerHTML = `<b>Super – alle ${total} Wörter gewusst!</b> <button type="button" class="btn sm">Nochmals von vorne</button>`; z.querySelector('button').onclick = neu; return; }
      const [en, de, bsp] = stapel[0], beispiel = bsp ? `<span class="m-vt-bsp">${esc(bsp)}</span>` : '';
      m.querySelector('.m-vt-vorne').innerHTML = richtung === 'en' ? `<b>${esc(en)}</b>${beispiel}` : `<b>${esc(de)}</b>`;
      m.querySelector('.m-vt-hinten').innerHTML = richtung === 'en' ? `<b>${esc(de)}</b>` : `<b>${esc(en)}</b>${beispiel}`;
    };
    const sprich = () => { const s = window.speechSynthesis; if (!s || !stapel.length) return; s.cancel(); const u = new SpeechSynthesisUtterance(stapel[0][0].replace(/~|\(.*?\)/g, ' ')); const L = VT_SPRACHE[e.sprache || 'en']; u.lang = L.lang; const v = s.getVoices().find(x => L.re[0].test(x.lang)) || s.getVoices().find(x => L.re[1].test(x.lang)); if (v) u.voice = v; u.rate = 0.9; s.speak(u); };
    karte.onclick = () => { offen = !offen; karte.classList.toggle('offen', offen); };
    m.querySelector('.m-vt-ja').onclick = () => { if (!stapel.length) return; stapel.shift(); gewusst++; zeige(); };
    m.querySelector('.m-vt-nein').onclick = () => { if (!stapel.length) return; const k = stapel.shift(); stapel.splice(Math.min(stapel.length, 3), 0, k); zeige(); };
    m.querySelector('.m-vt-hoer').onclick = sprich;
    m.querySelectorAll('.m-vt-modus [data-r]').forEach(b => b.onclick = () => { richtung = b.dataset.r; m.querySelectorAll('.m-vt-modus [data-r]').forEach(x => x.className = `btn ${x === b ? '' : 'ghost '}sm`); zeige(); });
    m.querySelector('.m-vt-teil select').onchange = ev => { teil = ev.target.value; neu(); };
    neu();
  });
}

/* Einleitung (Überblick mit Tabs) für normale Kapitel */
function einleitung(el, cfg) {
  const alle = cfg.tabs.flatMap(t => t.exponate);
  el.innerHTML = `<section class="einl"><div class="einl-kopf"><span class="small">Überblick</span><h2>${esc(cfg.titel)}</h2>${cfg.text ? `<p>${fmt(cfg.text)}</p>` : ''}</div>
    <div class="einl-tabs" role="tablist" ${cfg.tabs.length < 2 ? 'hidden' : ''}>${cfg.tabs.map((t, k) => `<button type="button" role="tab" class="einl-tab" aria-selected="${k ? 'false' : 'true'}" data-k="${k}">${esc(t.titel)}</button>`).join('')}</div>
    ${cfg.tabs.map((t, k) => `<div class="einl-pane" role="tabpanel" ${k ? 'hidden' : ''}>${t.exponate.map(e => `<div class="einl-st">${e.titel ? `<h3>${esc(e.titel)}</h3>` : ''}${e.anleitung ? `<p class="small">${fmt(e.anleitung)}</p>` : ''}${EXPONATE[e.typ](e)}</div>`).join('')}</div>`).join('')}</section>`;
  const tabs = el.querySelectorAll('.einl-tab'), panes = el.querySelectorAll('.einl-pane');
  tabs.forEach(b => b.onclick = () => { tabs.forEach((x, i) => { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); panes[i].hidden = x !== b; }); });
  binden(el, { exponate: alle });
}

window.ZoPAmPMuseum = { halle, raum, prof, einleitung };
}
