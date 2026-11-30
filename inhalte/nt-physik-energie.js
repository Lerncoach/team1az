/* ZoPAmP – Natur und Technik › Physik › Energie
   Erklärungen (Theorie mit interaktiven Stationen) und 27 Übungen:
   Energie speichern und nutzen 3×3, Thermische Energie 3×3, Energie geht nicht verloren 3×3. */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const phy = nt.themen.find(t => t.id === 'physik');
const ene = phy.unterkapitel.find(t => t.id === 'energie');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const erkl = { id: 'erklaerungen', titel: 'Erklärungen', aufgaben: [] };
const speich = { id: 'speichern', titel: 'Energie speichern und nutzen', niveaus: NIV, aufgaben: [] };
const therm = { id: 'thermisch', titel: 'Thermische Energie', niveaus: NIV, aufgaben: [] };
const erh = { id: 'erhaltung', titel: 'Energie geht nicht verloren', niveaus: NIV, aufgaben: [] };
ene.unterkapitel = [erkl, speich, therm, erh];

/* ---------- Farben der Energieformen ---------- */
const F = {
  lage: ['Lageenergie', '#7a4fa0'], bew: ['Bewegungsenergie', '#3f9a52'], spann: ['Spannenergie', '#b0703a'],
  chem: ['Chemische Energie', '#7b4a24'], el: ['Elektrische Energie', '#e0a800'], th: ['Wärme', '#d42a1f'],
  licht: ['Licht', '#ffe066'], sonne: ['Sonnenlicht', '#f5b400'], schall: ['Schall', '#8c8c8c']
};
const hell = k => ['el', 'licht', 'sonne'].includes(k);

/* ---------- Energieflussdiagramm (Sankey) ---------- */
function sankey({ titel, rein, nutz, verlust }) {
  const W = 640, H = 336, x0 = 24, x1 = 214, y0 = 54, h = 150, s = h / 100, r0 = 22, cy = y0 + h + r0, yEnd = 292;
  const wg = nutz.reduce((a, n) => a + n[1], 0);
  let o = `<rect x="${x0}" y="${y0}" width="${x1 - x0 + 1}" height="${h}" fill="${F[rein][1]}" stroke="rgba(0,0,0,.25)"/>
    <text x="${x0 + 10}" y="${y0 + h / 2 - 4}" class="sk-t" fill="${hell(rein) ? '#111' : '#fff'}">${F[rein][0]}</text><text x="${x0 + 10}" y="${y0 + h / 2 + 16}" class="sk-p" fill="${hell(rein) ? '#111' : '#fff'}">100 %</text>`;
  let y = y0;
  nutz.forEach(([k, p, lab], i) => {
    const t = Math.max(p * s, 2.5), name = lab || F[k][0], f = F[k][1];
    o += `<path d="M${x1} ${y}H510V${y - 8}L548 ${y + t / 2}L510 ${y + t + 8}V${y + t}H${x1}Z" fill="${f}" stroke="rgba(0,0,0,.25)"/><text x="556" y="${y + t / 2 + 5}" class="sk-p">${p} %</text>`;
    if (t >= 24) o += `<text x="${x1 + 14}" y="${y + t / 2 + 5}" class="sk-t" fill="${hell(k) ? '#111' : '#fff'}">${name}</text>`;
    else if (i === 0) o += `<text x="${x1 + 14}" y="${y - 12}" class="sk-t">${name}</text>`;
    else o += `<text x="400" y="${y + t + 22}" class="sk-t">${name}</text>`;
    y += p * s;
  });
  const vl = verlust.map(([k, p, lab]) => { const w = Math.max(p * s, 2.5), yt = y; y += p * s; return { k, p, lab, w, yt }; });
  let rad = r0;
  vl.slice().reverse().forEach((v, j) => {
    const f = F[v.k][1], ri = rad, ra = rad + v.w, xa = x1 + ra, xi = x1 + ri;
    o += `<path d="M${x1} ${v.yt}A${ra} ${ra} 0 0 1 ${xa} ${cy}V${yEnd}H${xa + 8}L${(xa + xi) / 2} ${yEnd + 26}L${xi - 8} ${yEnd}H${xi}V${cy}A${ri} ${ri} 0 0 0 ${x1} ${v.yt + v.w}Z" fill="${f}" stroke="rgba(0,0,0,.25)"/>`;
    const name = v.lab || F[v.k][0];
    o += j === 0 ? `<text x="${(xa + xi) / 2}" y="${H - 6}" text-anchor="middle" class="sk-t">${name} ${v.p} %</text>` : `<text x="${xa + 10}" y="${cy + 30}" class="sk-t">${name} ${v.p} %</text>`;
    rad = ra;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Energieflussdiagramm ${titel}"><rect width="${W}" height="${H}" rx="8" fill="#fbfaf6"/>
    <text x="${x0}" y="30" class="sk-h">${titel}</text><text x="${W - 16}" y="30" class="sk-h" text-anchor="end">Wirkungsgrad: ${wg} %</text>
    <text x="${x1 - 6}" y="${cy + 40}" class="sk-k" text-anchor="end">nicht genutzt ↓</text>${o}</svg>`;
}
const GERAETE = [
  ['Glühlampe', { rein: 'el', nutz: [['licht', 5]], verlust: [['th', 95]] }, 'Eine alte Glühlampe macht fast nur **Wärme**. Nur rund 5 % werden zu Licht.'],
  ['LED-Lampe', { rein: 'el', nutz: [['licht', 30]], verlust: [['th', 70]] }, 'Eine LED macht aus derselben elektrischen Energie etwa **sechsmal mehr Licht** als eine Glühlampe.'],
  ['Föhn', { rein: 'el', nutz: [['th', 90, 'Wärme (gewollt!)'], ['bew', 8, 'Bewegung der Luft']], verlust: [['schall', 2]] }, 'Beim Föhn ist die Wärme **erwünscht**. Darum ist sein Wirkungsgrad sehr hoch.'],
  ['E-Bike-Motor', { rein: 'el', nutz: [['bew', 85]], verlust: [['th', 15]] }, 'Elektromotoren sind sehr effizient: Der Motor wird nur ein bisschen warm.'],
  ['Benzinauto', { rein: 'chem', nutz: [['bew', 25]], verlust: [['th', 75, 'Wärme (Abgas, Kühler, Reibung)']] }, 'Ein Benzinmotor verwandelt nur etwa ein Viertel des Benzins in Bewegung. Der Rest heizt Motor, Auspuff und Umgebung.'],
  ['Solarzelle', { rein: 'sonne', nutz: [['el', 20]], verlust: [['th', 80]] }, 'Eine Solarzelle macht aus etwa einem Fünftel des Sonnenlichts Strom. Der Rest erwärmt das Panel.'],
  ['Wasserkraftwerk', { rein: 'lage', nutz: [['el', 90]], verlust: [['th', 10]] }, 'Grosse Wasserkraftwerke gehören zu den besten Energiewandlern überhaupt.'],
  ['Mensch auf dem Velo', { rein: 'chem', nutz: [['bew', 25]], verlust: [['th', 75, 'Körperwärme']] }, 'Unsere Muskeln machen aus der Nahrung nur etwa ein Viertel Bewegung. Darum wird dir beim Velofahren heiss.']
];
const SK = Object.fromEntries(GERAETE.map(([n, d]) => [n, sankey({ titel: n, ...d })]));

/* ---------- Bild: Landschaft mit Energieformen ---------- */
function landschaft() {
  const logs = [[576, 356], [590, 356], [604, 356], [583, 345], [597, 345], [590, 334]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#b07a45" stroke="#6b4423" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="3" fill="none" stroke="#8a5a2e"/>`).join('');
  const mast = x => `<path d="M${x - 9} 302L${x} 228L${x + 9} 302M${x - 6} 280H${x + 6}M${x - 4} 258H${x + 4}M${x - 16} 238H${x + 16}" stroke="#4a4a4a" stroke-width="2" fill="none"/>`;
  return `<svg viewBox="0 0 640 400" role="img" aria-label="Landschaft mit verschiedenen Energieformen"><defs>
    <linearGradient id="la-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cde3"/><stop offset="1" stop-color="#eef1e6"/></linearGradient>
    <linearGradient id="la-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa4ab"/><stop offset="1" stop-color="#6d767d"/></linearGradient>
    <linearGradient id="la-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbb5f"/><stop offset="1" stop-color="#5a8a3a"/></linearGradient>
    <radialGradient id="la-s"><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient>
    <radialGradient id="la-l"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="la-f" cx=".5" cy=".8"><stop offset="0" stop-color="#ffd23f" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
  <rect width="640" height="400" fill="url(#la-h)"/>
  <circle cx="70" cy="62" r="50" fill="url(#la-s)"/><circle cx="70" cy="62" r="24" fill="#ffcf2e"/>
  ${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<line x1="${70 + 30 * Math.cos(a)}" y1="${62 + 30 * Math.sin(a)}" x2="${70 + 40 * Math.cos(a)}" y2="${62 + 40 * Math.sin(a)}" stroke="#f5b400" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
  <path d="M0 250L90 120L140 160L200 100L262 82L320 150L380 178L450 118L520 170L580 140L640 175V300H0Z" fill="url(#la-g)"/>
  <path d="M262 82L245 104L258 100L270 110L284 98ZM450 118L436 136L448 132L458 140L468 134ZM90 120L80 136L92 132L100 138Z" fill="#fff"/>
  <path d="M0 252Q120 196 250 226T520 218T640 228V300H0Z" fill="#6f9256"/>
  <ellipse cx="170" cy="214" rx="64" ry="12" fill="#3d7f95"/><ellipse cx="160" cy="211" rx="34" ry="4" fill="#78adbf" opacity=".7"/>
  <path d="M230 200L242 200L250 230L226 230Z" fill="#cfcbc0" stroke="#8d897e"/>
  <path d="M0 270Q180 250 330 266T640 258V400H0Z" fill="url(#la-w)"/>
  <path d="M246 224Q276 244 304 272" stroke="#3f3f3f" stroke-width="6" fill="none"/><path d="M246 224Q276 244 304 272" stroke="#7a7a7a" stroke-width="2" fill="none"/>
  <rect x="300" y="268" width="54" height="32" fill="#e3ddd0" stroke="#8d897e"/><rect x="296" y="262" width="62" height="8" fill="#5f5f5f"/><rect x="310" y="278" width="10" height="12" fill="#5d6e78"/><rect x="334" y="278" width="10" height="12" fill="#5d6e78"/>
  ${mast(400)}${mast(462)}
  <path d="M354 266Q374 250 384 238M416 238Q431 252 446 238M478 238Q492 252 504 258" stroke="#2b2b2b" stroke-width="1.5" fill="none"/>
  <rect x="500" y="255" width="104" height="78" fill="#efe4cc" stroke="#9b8a6a"/>
  <rect x="572" y="214" width="13" height="30" fill="#7a3b2b"/><circle cx="580" cy="204" r="7" fill="#c9c9c9" opacity=".8"/><circle cx="588" cy="190" r="9" fill="#d6d6d6" opacity=".7"/><circle cx="598" cy="174" r="11" fill="#e2e2e2" opacity=".6"/>
  <path d="M490 260L552 210L614 260Z" fill="#8e3b2b" stroke="#5e2519"/>
  <path d="M507 250L540 223L552 233L519 260Z" fill="#1f2c38" stroke="#b9c3c9"/><path d="M518 241L551 241M512 245L527 233M523 252L538 239M534 258L547 246" stroke="#7f8f99" stroke-width="1"/>
  <rect x="514" y="272" width="28" height="22" fill="#ffe27a" stroke="#6b5a3a"/><path d="M528 272V294M514 283H542" stroke="#6b5a3a"/>
  <rect x="566" y="272" width="24" height="22" fill="#c9d6dc" stroke="#6b5a3a"/><rect x="548" y="300" width="16" height="33" fill="#6d4a2b"/>
  ${logs}
  <ellipse cx="420" cy="346" rx="30" ry="6" fill="#6b6b6b"/>
  <circle cx="420" cy="322" r="34" fill="url(#la-f)"/>
  <path d="M404 348L436 338M404 338L436 348" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>
  <path d="M406 342Q398 322 412 306Q410 322 419 326Q420 308 430 298Q444 322 434 342Z" fill="#e8661f"/><path d="M413 342Q410 330 418 320Q420 330 426 332Q430 324 432 318Q436 334 428 342Z" fill="#ffd23f"/>
  <path d="M196 332L192 354M254 332L258 354" stroke="#333" stroke-width="3"/><path d="M194 331Q225 352 256 331" stroke="#222" stroke-width="5" fill="none"/><path d="M194 331Q225 352 256 331" stroke="#d42a1f" stroke-width="1.5" fill="none" transform="translate(0 -2)"/>
  <path d="M221 342L215 330L223 318M229 342L235 330L227 318" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M225 318V300" stroke="#e0a800" stroke-width="8" stroke-linecap="round"/><path d="M225 304L212 296M225 304L238 296" stroke="#e0a800" stroke-width="3.5" stroke-linecap="round"/><circle cx="225" cy="291" r="6.5" fill="#f0c8a8"/><path d="M218.5 290a6.5 6.5 0 0 1 13 0z" fill="#5b3a22"/>
  <rect y="362" width="640" height="38" fill="#585858"/><line x1="0" y1="381" x2="640" y2="381" stroke="#eee" stroke-width="2" stroke-dasharray="16 12"/>
  <path d="M96 352H110M90 360H108M98 368H112" stroke="#fff" stroke-width="2" opacity=".8"/>
  <circle cx="132" cy="376" r="12" fill="none" stroke="#1d1d1d" stroke-width="3"/><circle cx="170" cy="376" r="12" fill="none" stroke="#1d1d1d" stroke-width="3"/>
  <path d="M132 376L148 376L162 358L143 358ZM148 376L140 352M162 358L170 376M158 352H166" stroke="#d42a1f" stroke-width="3" fill="none" stroke-linejoin="round"/>
  <path d="M142 350L154 330L164 352" stroke="#d42a1f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M142 350L148 362L148 376" stroke="#2b2b2b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="158" cy="324" r="6" fill="#f0c8a8"/><path d="M151 324a7 7 0 0 1 14 0z" fill="#e0a800"/>
  <line x1="50" y1="392" x2="50" y2="310" stroke="#333" stroke-width="4"/><path d="M50 310H66" stroke="#333" stroke-width="3"/><circle cx="65" cy="324" r="28" fill="url(#la-l)"/><path d="M58 312H72L69 319H61Z" fill="#333"/><ellipse cx="65" cy="320" rx="4" ry="2.5" fill="#fff6c2"/>
  </svg>`;
}
const LP = { sonne: [10.9, 15.5], see: [26.9, 53.5], el: [67.5, 61], velo: [24, 87], spann: [35.2, 84.5], holz: [92.2, 85.5], feuer: [65.6, 80], lampe: [10.2, 80.5] };
const lz = (k, name, s) => ({ name, x: LP[k][0], y: LP[k][1], s: s || (LP[k][0] > 60 ? 'l' : 'r') });

/* ---------- Bild: Pumpspeicherkraftwerk ---------- */
function pfeil(x, y, w, f) { return `<path d="M-9 -8L9 0L-9 8Z" fill="${f}" stroke="#111" stroke-width="1" transform="translate(${x} ${y}) rotate(${w})"/>`; }
function pumpspeicher(modus) {
  const auf = modus === 'pumpen', ab = modus === 'turbinieren';
  const wasser = modus ? [[186, 127, 19.8], [300, 211, 50.7], [455, 273, -6.3]].map(([x, y, w]) => pfeil(x, y, auf ? w + 180 : w, '#fff')).join('') : '';
  const strom = modus ? pfeil(381, 222, auf ? 90 : -90, '#ffd23f') + pfeil(381, 246, auf ? 90 : -90, '#ffd23f') : '';
  const titel = auf ? 'Pumpen: Strom ist im Überfluss → Wasser wird hinaufgepumpt' : ab ? 'Turbinieren: Strom wird gebraucht → Wasser fliesst hinunter' : '';
  return `<svg viewBox="0 0 640 340" role="img" aria-label="Pumpspeicherkraftwerk im Querschnitt"><defs>
    <linearGradient id="ps-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d6e6"/><stop offset="1" stop-color="#eef1e6"/></linearGradient>
    <linearGradient id="ps-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a8f82"/><stop offset="1" stop-color="#5f574e"/></linearGradient>
    <linearGradient id="ps-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d93ab"/><stop offset="1" stop-color="#2c6478"/></linearGradient></defs>
  <rect width="640" height="340" fill="url(#ps-h)"/>
  <path d="M0 340V96L30 80H218L330 150L470 246L640 254V340Z" fill="url(#ps-f)"/>
  <path d="M0 96L30 80H218L330 150L470 246L640 254" fill="none" stroke="#6f8f4f" stroke-width="4"/>
  <path d="M34 80Q120 ${auf ? 134 : 124} 206 80Z" fill="url(#ps-w)"/><path d="M200 64L212 64L222 104L194 104Z" fill="#d3cfc4" stroke="#7d796f"/>
  <path d="M480 248Q552 ${ab ? 296 : 290} 626 254Z" fill="url(#ps-w)"/><path d="M468 236L480 236L488 274L462 274Z" fill="#d3cfc4" stroke="#7d796f"/>
  <path d="M122 104L250 150L352 272M410 278L500 266" stroke="#2f2a26" stroke-width="14" fill="none" stroke-linejoin="round"/>
  <path d="M122 104L250 150L352 272M410 278L500 266" stroke="#4d93ab" stroke-width="7" fill="none" stroke-linejoin="round"/>
  <rect x="350" y="256" width="62" height="38" rx="7" fill="#26221f" stroke="#000"/>
  <circle cx="381" cy="275" r="13" fill="#e0a800" stroke="#7a5c00" stroke-width="2"/><path d="M381 262V288M368 275H394M372 266L390 284M390 266L372 284" stroke="#7a5c00" stroke-width="2"/>
  <line x1="381" y1="256" x2="381" y2="186" stroke="#e0a800" stroke-width="3" stroke-dasharray="5 4"/>
  <path d="M372 186L381 128L390 186M366 140H396M369 160H393" stroke="#3a3a3a" stroke-width="2.5" fill="none"/><path d="M366 140Q500 168 640 132M396 140Q520 176 640 150" stroke="#2b2b2b" stroke-width="1.5" fill="none"/>
  ${wasser}${strom}
  ${titel ? `<rect x="8" y="8" width="624" height="30" rx="6" fill="rgba(17,17,17,.82)"/><text x="320" y="28" text-anchor="middle" class="ps-t">${titel}</text>` : ''}</svg>`;
}
const PP = { oben: [18.8, 27], mauer: [32.5, 24], stollen: [46.9, 62], kaverne: [59.5, 81], unten: [86, 77.5], leitung: [59.5, 40] };
const pz = (k, name, s) => ({ name, x: PP[k][0], y: PP[k][1], s: s || (PP[k][0] > 55 ? 'l' : 'r') });

/* ---------- Bild: Topf auf dem Herd (Wärmeübertragung) ---------- */
function topf() {
  const welle = y => `<path d="M140 ${y}q-6 -6 -12 0t-12 0t-12 0" fill="none" stroke="#e8661f" stroke-width="2.5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 560 360" role="img" aria-label="Wasser im Glastopf auf der Herdplatte"><defs>
    <linearGradient id="tp-l" gradientUnits="userSpaceOnUse" x1="262" y1="250" x2="352" y2="118"><stop offset="0" stop-color="#d42a1f"/><stop offset=".55" stop-color="#e58a3a"/><stop offset="1" stop-color="#b7b7b7"/></linearGradient>
    <radialGradient id="tp-p"><stop offset="0" stop-color="#ff7a3a"/><stop offset="1" stop-color="#b8221a"/></radialGradient></defs>
  <rect width="560" height="360" rx="8" fill="#f4efe6"/><rect y="300" width="560" height="60" fill="#d9d1c3"/>
  <rect x="50" y="292" width="400" height="60" fill="#2b2b2b"/><rect x="44" y="286" width="412" height="10" rx="3" fill="#3d3d3d"/>
  <ellipse cx="230" cy="290" rx="96" ry="7" fill="url(#tp-p)"/>
  <path d="M150 168V280Q150 290 160 290H300Q310 290 310 280V168" fill="#e8f2f5" fill-opacity=".45" stroke="#93a6ae" stroke-width="3"/>
  <rect x="153" y="190" width="154" height="97" rx="6" fill="#bcd9e4" opacity=".85"/><path d="M153 190H307" stroke="#7fb3c5" stroke-width="2"/>
  <path d="M230 278V206" stroke="#d42a1f" stroke-width="4" fill="none"/>${pfeil(230, 204, -90, '#d42a1f')}
  <path d="M226 200Q190 196 172 208V268Q172 278 206 280M234 200Q270 196 288 208V268Q288 278 254 280" stroke="#3b6fd8" stroke-width="3" fill="none" stroke-dasharray="7 4"/>${pfeil(172, 252, 90, '#3b6fd8')}${pfeil(288, 252, 90, '#3b6fd8')}
  <path d="M262 252L352 118" stroke="url(#tp-l)" stroke-width="7" stroke-linecap="round"/><ellipse cx="258" cy="258" rx="10" ry="6" fill="#d42a1f" transform="rotate(-56 258 258)"/>
  <path d="M200 160q-8 -14 0 -28t0 -28M232 156q-8 -14 0 -28t0 -28M264 160q-8 -14 0 -28t0 -28" stroke="#b9b9b9" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  ${welle(268)}${welle(278)}${welle(258)}
  <path d="M60 236q10 -4 22 0l20 6q6 2 4 8l-4 1-16-4 2 10q2 10-8 12H56q-12 0-12-14v-8q0-8 16-11Z" fill="#f0c8a8" stroke="#c49a7a" stroke-width="1.5"/>
  </svg>`;
}
const TP = { leitung: [60, 38], stroemung: [41.1, 66], strahlung: [21, 74] };
const tz = (k, name) => ({ name, x: TP[k][0], y: TP[k][1], s: k === 'leitung' ? 'r' : 'r' });

/* ---------- Bild: Thermoskanne im Schnitt ---------- */
function thermoskanne() {
  return `<svg viewBox="0 0 360 420" role="img" aria-label="Thermoskanne im Querschnitt"><defs>
    <linearGradient id="th-a" x1="0" x2="1"><stop offset="0" stop-color="#6d6d6d"/><stop offset=".3" stop-color="#cfcfcf"/><stop offset=".6" stop-color="#9a9a9a"/><stop offset="1" stop-color="#5a5a5a"/></linearGradient>
    <linearGradient id="th-s" x1="0" x2="1"><stop offset="0" stop-color="#e9eef0"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c3c8"/></linearGradient>
    <linearGradient id="th-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a65a24"/><stop offset="1" stop-color="#6a3512"/></linearGradient></defs>
  <rect width="360" height="420" rx="8" fill="#f4efe6"/>
  <path d="M126 70H234V96Q290 104 290 150V372Q290 398 264 398H96Q70 398 70 372V150Q70 104 126 96Z" fill="url(#th-a)" stroke="#444" stroke-width="2"/>
  <path d="M138 82H222V108Q276 116 276 156V366Q276 386 256 386H104Q84 386 84 366V156Q84 116 138 108Z" fill="#fdfdfb"/>
  ${Array.from({ length: 8 }, (_, k) => `<circle cx="${92 + (k % 2) * 176}" cy="${170 + k * 26}" r="1.6" fill="#bbb"/>`).join('')}
  <path d="M146 92H214V120Q258 128 258 162V358Q258 374 242 374H118Q102 374 102 358V162Q102 128 146 120Z" fill="none" stroke="url(#th-s)" stroke-width="8"/><path d="M146 92H214V120Q258 128 258 162V358Q258 374 242 374H118Q102 374 102 358V162Q102 128 146 120Z" fill="none" stroke="#8fa0a8" stroke-width="1"/>
  <path d="M107 160Q108 134 150 128H210Q252 134 253 160V356Q253 369 240 369H120Q107 369 107 356Z" fill="url(#th-t)"/>
  <path d="M150 300l-30 -30M150 300l-6 -14M150 300l-14 -6" stroke="#ffd23f" stroke-width="2.5" fill="none"/><path d="M118 268l30 -30M118 268l14 -2M118 268l2 -14" stroke="#ffd23f" stroke-width="2.5" fill="none"/>
  <rect x="146" y="40" width="68" height="64" rx="6" fill="#2b2b2b" stroke="#111"/><path d="M156 48V96M168 48V96M180 48V96M192 48V96M204 48V96" stroke="#555"/>
  </svg>`;
}
const KZ = { verschluss: [50, 16], vakuum: [25.6, 58], spiegel: [71.7, 50], tee: [50, 76], huelle: [80.5, 80] };
const kz = (k, name, s) => ({ name, x: KZ[k][0], y: KZ[k][1], s: s || (KZ[k][0] > 60 ? 'l' : 'r') });

/* ---------- Bild: Achterbahn ---------- */
const BAHN = [['A', 100, 30], ['B', 205, 0], ['C', 315, 20], ['D', 420, 8], ['E', 535, 34]];
function achterbahn() {
  const Y = hm => 262 - hm * 6, pts = [[50, 30], ...BAHN.map(([, x, hm]) => [x, hm]), [620, 34]].map(([x, hm]) => [x, Y(hm)]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], k = (b[0] - a[0]) * 0.42; d += `C${a[0] + k} ${a[1]} ${b[0] - k} ${b[1]} ${b[0]} ${b[1]}`; }
  const stuetzen = Array.from({ length: 29 }, (_, k) => 60 + k * 20).map(x => `<line x1="${x}" y1="270" x2="${x}" y2="120" stroke="#b9b2a5" stroke-width="2"/>`).join('');
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Profil einer Achterbahn mit den Punkten A bis E"><defs><clipPath id="ab-c"><path d="${d}V270H50Z"/></clipPath></defs>
  <rect width="640" height="300" rx="8" fill="#f6f3ec"/>
  ${[0, 10, 20, 30].map(hm => `<line x1="50" y1="${Y(hm)}" x2="630" y2="${Y(hm)}" stroke="#e2ddd2"/><text x="44" y="${Y(hm) + 4}" text-anchor="end" class="ab-s">${hm} m</text>`).join('')}
  <g clip-path="url(#ab-c)">${stuetzen}</g>
  <line x1="50" y1="${Y(30)}" x2="630" y2="${Y(30)}" stroke="#d42a1f" stroke-dasharray="7 5" stroke-width="1.5"/><text x="626" y="${Y(30) + 16}" text-anchor="end" class="ab-s" fill="#d42a1f">Starthöhe 30 m</text>
  <path d="${d}" fill="none" stroke="#3a3a3a" stroke-width="6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e0a800" stroke-width="2"/>
  <rect x="0" y="270" width="640" height="30" fill="#7fae55"/>
  <g transform="translate(62 ${Y(30) - 15})"><rect x="0" y="0" width="30" height="12" rx="3" fill="#d42a1f"/><circle cx="7" cy="13" r="3" fill="#111"/><circle cx="23" cy="13" r="3" fill="#111"/><circle cx="10" cy="-3" r="3.5" fill="#f0c8a8"/><circle cx="20" cy="-3" r="3.5" fill="#f0c8a8"/></g>
  ${BAHN.map(([n, x, hm]) => `<circle cx="${x}" cy="${Y(hm) - (hm < 10 ? -18 : 22)}" r="11" fill="#111"/><text x="${x}" y="${Y(hm) - (hm < 10 ? -18 : 22) + 5}" text-anchor="middle" class="ab-p">${n}</text>`).join('')}
  </svg>`;
}

/* ---------- Erklärungen ---------- */
const lg = v => Math.max(3, (Math.log10(v) + 3.4) / 14.4 * 100);
const formenTabelle = { typ: 'bloecke', titel: 'Die wichtigsten Energieformen', bloecke: [{ tabelle: { kopf: ['Energieform', 'Wo steckt sie?', 'Beispiel'], zeilen: [
  ['**Lageenergie**', 'in allem, was hoch oben ist', 'Wasser im Stausee, Skifahrer auf dem Gipfel'],
  ['**Bewegungsenergie**', 'in allem, was sich bewegt', 'rollendes Velo, Wind, fliessender Fluss'],
  ['**Spannenergie**', 'in gespannten oder zusammengedrückten Dingen', 'Pfeilbogen, Trampolin, Feder'],
  ['**Chemische Energie**', 'in Stoffen, die verbrennen oder verdaut werden', 'Holz, Benzin, Schokolade, Akku'],
  ['**Elektrische Energie**', 'im elektrischen Strom', 'Steckdose, Stromleitung'],
  ['**Thermische Energie** (Wärme)', 'in der Bewegung der kleinsten Teilchen', 'heisser Tee, Lagerfeuer'],
  ['**Strahlungsenergie** (Licht)', 'in Licht und Wärmestrahlung', 'Sonne, Lampe']
] } }] };
const pumpUmschalter = { typ: 'umschalter', titel: 'Das Pumpspeicherkraftwerk – eine riesige Wasserbatterie', anleitung: 'Schalte zwischen den beiden Betriebsarten um.', optionen: [
  { knopf: 'Pumpen (speichern)', svg: pumpspeicher('pumpen'), text: 'Hat es **zu viel Strom** im Netz (z. B. mittags viel Solarstrom), treiben Elektromotoren die Pumpen an. Sie pumpen Wasser in den oberen See. **Elektrische Energie → Lageenergie.**' },
  { knopf: 'Turbinieren (nutzen)', svg: pumpspeicher('turbinieren'), text: 'Braucht man **viel Strom** (z. B. am Abend), fliesst das Wasser hinunter und treibt die Turbinen an. Generatoren erzeugen Strom. **Lageenergie → Bewegungsenergie → elektrische Energie.**' }
] };
const topfBild = { typ: 'bildanalyse', breit: true, titel: 'Drei Wege der Wärme', anleitung: 'Klicke auf die Nummern im Bild.', svg: topf(), punkte: [
  { x: TP.leitung[0], y: TP.leitung[1], titel: 'Wärmeleitung', text: 'Die Wärme wandert **durch den Löffel** nach oben: Die schnellen Teilchen stossen ihre Nachbarn an. Metalle leiten Wärme gut, Holz, Kunststoff und Luft schlecht.' },
  { x: TP.stroemung[0], y: TP.stroemung[1], titel: 'Wärmeströmung (Konvektion)', text: 'Warmes Wasser ist leichter und **steigt auf**, kälteres sinkt ab. Das Wasser **nimmt die Wärme mit**. So funktionieren auch Heizkörper und Wind.' },
  { x: TP.strahlung[0], y: TP.strahlung[1], titel: 'Wärmestrahlung', text: 'Die heisse Platte **strahlt** Wärme ab – die Hand spürt sie, ohne etwas zu berühren. Strahlung braucht **keinen Stoff**: So kommt die Wärme der Sonne durch das leere Weltall zu uns.' }
] };
const erhaltungBloecke = { typ: 'bloecke', titel: 'Der Energieerhaltungssatz', bloecke: [
  'Energie kann **nicht erzeugt** und **nicht vernichtet** werden. Sie wird nur von einer Form in eine andere **umgewandelt**. Die Summe bleibt immer gleich.',
  { merke: 'Aber: Bei jeder Umwandlung entsteht auch **Wärme**, die sich in der Umgebung verteilt. Diese Energie ist nicht weg – aber wir können sie kaum noch nutzen. Man sagt: Die Energie wird **entwertet**. Darum braucht man immer wieder neue Energie.' }
] };
erkl.einleitung = {
  titel: 'Energie verstehen',
  text: 'Ohne Energie läuft nichts: kein Velo, kein Handy, kein Herzschlag. Hier lernst du, welche **Formen** Energie annehmen kann, wie sie **umgewandelt** und **gespeichert** wird – und warum sie **nie verloren geht**. Probiere alle Stationen aus!',
  tabs: [
    { titel: 'Was ist Energie?', exponate: [
      { typ: 'bloecke', titel: 'Energie macht etwas möglich', bloecke: [
        'Energie braucht es, damit sich etwas **bewegt**, **erwärmt**, **leuchtet** oder **tönt**. Energie kann man nicht sehen – nur ihre Wirkung.',
        { tabelle: { kopf: ['Einheit', 'Abkürzung', 'Umrechnung'], zeilen: [['Joule', 'J', 'Grundeinheit'], ['Kilojoule', 'kJ', '1 kJ = 1000 J'], ['Kilowattstunde', 'kWh', '1 kWh = 3600 kJ (Stromrechnung)'], ['Kilokalorie', 'kcal', '1 kcal ≈ 4,2 kJ (auf Lebensmitteln)']] } },
        { merke: '**1 Joule** ist ungefähr die Energie, die du brauchst, um eine Tafel Schokolade (100 g) **einen Meter hochzuheben**.' }
      ]},
      { typ: 'skala', titel: 'Wie viel Energie steckt in …? (in kJ)', stufen: [
        ['0,001', 'Schokoladentafel 1 m hochheben'], ['30', 'ein Gummibärchen'], ['55', 'Handy-Akku einmal voll laden (ca.)'], ['350', 'ein Apfel'], ['2 250', 'Tafel Schokolade (100 g)'], ['10 000', 'Tagesbedarf einer Jugendlichen (ca.)'], ['32 000', '1 Liter Benzin'], ['72 000 000 000', 'Pumpspeicher Nant de Drance, voll (20 Mio. kWh)']
      ].map(([w, t], k) => ({ wert: w, text: t, breite: lg(parseFloat(w.replace(/\s/g, '').replace(',', '.'))), farbe: ['#c6b43a', '#e0a800', '#e08a20', '#e06a20', '#d4501f', '#d42a1f', '#a8231a', '#7a4fa0'][k] })), text: 'Achtung: Die Balken sind nicht im gleichen Massstab – jede Stufe ist viel grösser als die vorherige.' }
    ]},
    { titel: 'Energieformen', exponate: [
      { typ: 'bildanalyse', breit: true, titel: 'Energie-Suchbild', anleitung: 'In dieser Landschaft stecken acht Energieformen. Klicke auf die Nummern.', svg: landschaft(), punkte: [
        { x: LP.sonne[0], y: LP.sonne[1], titel: 'Strahlungsenergie', text: 'Die **Sonne** schickt Licht und Wärmestrahlung zur Erde. Fast alle Energie auf der Erde stammt ursprünglich von ihr.' },
        { x: LP.see[0], y: LP.see[1], titel: 'Lageenergie', text: 'Das Wasser im **Stausee** liegt hoch oben. Fliesst es hinunter, kann es Turbinen antreiben.' },
        { x: LP.el[0], y: LP.el[1], titel: 'Elektrische Energie', text: 'Das Kraftwerk schickt **Strom** über die Hochspannungsleitung bis zum Haus.' },
        { x: LP.velo[0], y: LP.velo[1], titel: 'Bewegungsenergie', text: 'Der **Velofahrer** bewegt sich. Je schneller und je schwerer, desto mehr Bewegungsenergie.' },
        { x: LP.spann[0], y: LP.spann[1], titel: 'Spannenergie', text: 'Das Tuch des **Trampolins** wird gespannt. Es schleudert das Kind wieder nach oben.' },
        { x: LP.holz[0], y: LP.holz[1], titel: 'Chemische Energie', text: 'Im **Holz** ist Energie gespeichert. Sie wird beim Verbrennen frei – genau wie bei Benzin oder bei der Nahrung in deinem Körper.' },
        { x: LP.feuer[0], y: LP.feuer[1], titel: 'Thermische Energie', text: 'Das **Feuer** erwärmt die Luft und die Steine. Wärme ist Bewegungsenergie der kleinsten Teilchen.' },
        { x: LP.lampe[0], y: LP.lampe[1], titel: 'Lichtenergie', text: 'Die **Strassenlampe** wandelt elektrische Energie in Licht um (und in etwas Wärme).' }
      ]},
      formenTabelle
    ]},
    { titel: 'Umwandlung', exponate: [
      { typ: 'bloecke', titel: 'Energie wechselt die Form', bloecke: [
        'Energie wird nie «gemacht», sondern nur **umgewandelt**. Ein **Energieflussdiagramm** zeigt, wohin die Energie fliesst: Je breiter der Pfeil, desto mehr Energie.',
        { merke: '**Wirkungsgrad** = genutzte Energie : zugeführte Energie. Er sagt in Prozent, wie viel der Energie für den gewünschten Zweck genutzt wird.' }
      ]},
      { typ: 'umschalter', titel: 'Energieflussdiagramme', anleitung: 'Vergleiche die Geräte. Werte gerundet.', optionen: GERAETE.map(([n, , t]) => ({ knopf: n, svg: SK[n], text: t })) },
      { typ: 'kette', titel: 'Eine Umwandlungskette: Wie die Sonne deine Velolampe leuchten lässt', glieder: [
        { symbol: '☀', titel: 'Sonne', text: 'Strahlungsenergie' }, { symbol: '🌾', titel: 'Getreide wächst', text: 'chemische Energie' }, { symbol: '🥣', titel: 'Du isst Müesli', text: 'chemische Energie im Körper' },
        { symbol: '🚲', titel: 'Du trittst in die Pedale', text: 'Bewegungsenergie' }, { symbol: '⚙', titel: 'Dynamo', text: 'elektrische Energie' }, { symbol: '💡', titel: 'Lampe', text: 'Licht (und Wärme)' }
      ]}
    ]},
    { titel: 'Speichern', exponate: [
      { typ: 'bloecke', titel: 'Energie für später', bloecke: ['Energie wird oft nicht dann gebraucht, wenn sie anfällt: Die Sonne scheint am Mittag, Licht braucht man am Abend. Darum muss man Energie **speichern** können.'] },
      pumpUmschalter,
      { typ: 'zahlen', titel: 'Nant de Drance (Wallis) in Zahlen', zahlen: [
        { zahl: '900 MW', text: 'Leistung – etwa so viel wie das Kernkraftwerk Gösgen' }, { zahl: '20 Mio. kWh', text: 'kann der obere See speichern' }, { zahl: '> 80 %', text: 'der Energie bekommt man zurück' }, { zahl: '2022', text: 'in Betrieb genommen – nach 14 Jahren Bauzeit' }
      ]},
      { typ: 'karten', titel: 'Energiespeicher im Alltag', karten: [
        { symbol: '🔋', vorne: 'Akku', hinten: 'Speichert **chemische Energie**. Beim Laden: elektrisch → chemisch. Beim Gebrauch: chemisch → elektrisch.' },
        { symbol: '🏔', vorne: 'Stausee', hinten: 'Speichert **Lageenergie**. Die Schweiz hat viele Speicherseen – sie sind unsere grössten «Batterien».' },
        { symbol: '🍫', vorne: 'Nahrung', hinten: 'Speichert **chemische Energie**. Dein Körper legt Reserven als Fett an.' },
        { symbol: '🪵', vorne: 'Holz, Öl, Gas', hinten: 'Speichern **chemische Energie** von der Sonne – Öl und Gas seit Millionen von Jahren.' },
        { symbol: '⏰', vorne: 'Aufziehuhr', hinten: 'Speichert **Spannenergie** in einer aufgezogenen Feder.' },
        { symbol: '🚿', vorne: 'Boiler', hinten: 'Speichert **thermische Energie** in heissem Wasser – bereit für die Dusche.' }
      ]}
    ]},
    { titel: 'Thermische Energie', exponate: [
      { typ: 'teilchen', titel: 'Das Teilchenmodell', anleitung: 'Verändere die Temperatur. Wechsle dann zu «Warm trifft kalt».' },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Begriff', 'Bedeutung'], zeilen: [
        ['**Temperatur**', 'Wie schnell sich die Teilchen **im Durchschnitt** bewegen. Gemessen in °C.'],
        ['**Thermische Energie**', 'Die gesamte Bewegungsenergie **aller** Teilchen. Eine volle Badewanne mit 40 °C hat viel mehr davon als eine Tasse Tee mit 80 °C.'],
        ['**Wärme**', 'Thermische Energie, die von einem Körper zum anderen **fliesst** – immer von warm nach kalt.']
      ] } }] },
      topfBild
    ]},
    { titel: 'Energieerhaltung', exponate: [
      { typ: 'halfpipe', titel: 'Der Skater in der Halfpipe', anleitung: 'Starte den Skater. Schalte dann die Reibung ein.' },
      erhaltungBloecke,
      { typ: 'karten', titel: 'Wo ist die Energie hin?', karten: [
        { symbol: '🚲', vorne: 'Das Velo rollt aus', hinten: 'Die Bewegungsenergie wird durch **Reibung** (Reifen, Lager, Luft) zu Wärme. Reifen und Luft werden ein klein wenig wärmer.' },
        { symbol: '🛑', vorne: 'Das Auto bremst', hinten: 'Die Bewegungsenergie wird zu **Wärme** in den Bremsscheiben – sie können glühend heiss werden. Elektroautos holen beim Bremsen einen Teil als Strom zurück.' },
        { symbol: '🏀', vorne: 'Der Ball hüpft immer weniger hoch', hinten: 'Bei jedem Aufprall wird ein Teil der Energie zu Wärme und Schall. Die Summe bleibt aber gleich.' },
        { symbol: '⚙', vorne: 'Das Perpetuum mobile', hinten: 'Eine Maschine, die ewig läuft, ohne Energie zu bekommen? **Unmöglich!** Wegen der Reibung wird immer ein Teil der Energie zu Wärme.' }
      ]}
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Video', quelle: 'SRF school', titel: 'Energieformen einfach erklärt – Erneuerbare Energie', text: 'Wasser, Wind, Sonne, Erdwärme – Energie in der Schweiz', url: 'https://www.srf.ch/sendungen/school/physik-chemie-biologie/energieformen-einfach-erklaert-erneuerbare-energie' },
      { art: 'Lernmodul', quelle: 'DLR next', titel: 'Die verschiedenen Formen von Energie', url: 'https://www.dlr.de/de/next/schule-und-ausbildung/lernmodule/energie/die-verschiedenen-formen-von-energie' },
      { art: 'Lernmodul', quelle: 'DLR next', titel: 'Wie Energie umgewandelt wird', url: 'https://www.dlr.de/de/next/schule-und-ausbildung/lernmodule/energie/wie-energie-umgewandelt-wird' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Was ist Energie?', url: 'https://studyflix.de/ingenieurwissenschaften/was-ist-energie-4442' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Energieformen', url: 'https://studyflix.de/ingenieurwissenschaften/energieformen-9229' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Der Energieerhaltungssatz', text: 'Mit dem Beispiel Fadenpendel', url: 'https://studyflix.de/ingenieurwissenschaften/energieerhaltungssatz-1505' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Wärmeleitung', url: 'https://studyflix.de/physik/waermeleitung-1306' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Konvektion (Wärmeströmung)', url: 'https://studyflix.de/physik/konvektion-1307' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Wärmestrahlung', url: 'https://studyflix.de/physik/waermestrahlung-1308' },
      { art: 'Reportage', quelle: 'swissinfo.ch', titel: 'Eine riesige Wasserbatterie in den Schweizer Alpen', text: 'Das Pumpspeicherkraftwerk Nant de Drance', url: 'https://www.swissinfo.ch/ger/eine-riesige-wasserbatterie-in-den-schweizer-alpen/46909402' }
    ]}]}
  ]
};
const kurz = (tabs) => ({ titel: 'Das Wichtigste in Kürze', text: 'Alle Erklärungen und Stationen findest du im Ordner «Erklärungen».', tabs });
speich.einleitung = kurz([{ titel: 'Speichern und nutzen', exponate: [formenTabelle, pumpUmschalter] }]);
therm.einleitung = kurz([{ titel: 'Thermische Energie', exponate: [{ typ: 'teilchen', titel: 'Das Teilchenmodell' }, topfBild] }]);
erh.einleitung = kurz([{ titel: 'Energieerhaltung', exponate: [erhaltungBloecke, { typ: 'halfpipe', titel: 'Der Skater in der Halfpipe' }] }]);

/* ---------- Übungen ---------- */
const ORD = { sp: 'speichern', th: 'thermisch', er: 'erhaltung' };
const U = (kap, slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-phy-ene-${kap}-${slug}-${niveau}`, fach: 'nt', kapitel: `physik/energie/${ORD[kap]}`, thema, niveau, titel, art: 'Übung', fragen });
const LA = landschaft(), PS = pumpspeicher(null), TO = topf(), TK = thermoskanne(), AB = achterbahn();

/* ===== Energie speichern und nutzen ===== */
const SA = 'Energieformen erkennen', SB = 'Energiespeicher', SC = 'Umwandeln und Wirkungsgrad';
U('sp', 'formen', SA, 1, 'Energie im Bild', [
  { typ: 'platzieren', frage: 'Welche Energie steckt wo? Setze die vier Begriffe an die richtige Stelle.', breit: true, bild: LA, ziele: [lz('see', 'Lageenergie'), lz('velo', 'Bewegungsenergie'), lz('holz', 'Chemische Energie'), lz('el', 'Elektrische Energie')] },
  { typ: 'single', frage: 'Welche Energie hat ein rollender Ball?', optionen: ['*Bewegungsenergie', 'Spannenergie', 'Elektrische Energie', 'Chemische Energie'] }
]);
U('sp', 'formen', SA, 2, 'Acht Energieformen', [
  { typ: 'platzieren', frage: 'Setze alle acht Energieformen an die richtige Stelle.', breit: true, bild: LA, ziele: [lz('sonne', 'Strahlungsenergie'), lz('see', 'Lageenergie'), lz('el', 'Elektrische Energie'), lz('velo', 'Bewegungsenergie'), lz('spann', 'Spannenergie'), lz('holz', 'Chemische Energie'), lz('feuer', 'Thermische Energie'), lz('lampe', 'Lichtenergie')] },
  { typ: 'kategorie', frage: 'Welche Energie ist hier gespeichert?', kategorien: ['Lageenergie', 'Spannenergie', 'Chemische Energie'], items: [['Wasser im Stausee', 'Lageenergie'], ['gespannter Pfeilbogen', 'Spannenergie'], ['Schokolade', 'Chemische Energie'], ['Stein auf dem Hausdach', 'Lageenergie'], ['geladener Handy-Akku', 'Chemische Energie'], ['zusammengedrückte Feder', 'Spannenergie'], ['Benzin im Tank', 'Chemische Energie']] }
]);
U('sp', 'formen', SA, 3, 'Der Energiedetektiv', [
  { typ: 'beschriften', frage: 'Welche Energieform ist bei jeder Nummer zu sehen?', breit: true, bild: LA, ziele: [lz('sonne', 'Strahlungsenergie/Strahlung/Sonnenenergie/Lichtenergie/Licht'), lz('see', 'Lageenergie/potenzielle Energie/Höhenenergie'), lz('el', 'Elektrische Energie/elektrisch/Strom/Elektrizität'), lz('velo', 'Bewegungsenergie/kinetische Energie'), lz('spann', 'Spannenergie/Spannungsenergie/Federenergie'), lz('holz', 'Chemische Energie/chemisch'), lz('feuer', 'Thermische Energie/Wärme/Wärmeenergie/thermisch'), lz('lampe', 'Lichtenergie/Licht/Strahlungsenergie')] },
  { typ: 'offen', frage: 'Ein Stein liegt auf dem Hausdach und bewegt sich nicht. Hat er trotzdem Energie? Begründe.', muster: 'Ja. Der Stein hat Lageenergie, weil er hoch oben liegt. Fällt er hinunter, wird diese Lageenergie in Bewegungsenergie umgewandelt. Er könnte dabei z. B. ein Auto beschädigen – das zeigt, dass Energie in ihm steckt.', stichworte: [['ja', 'hat energie', 'trotzdem'], ['lage', 'potenziell', 'höhe'], ['hoch', 'oben', 'dach', 'fallen', 'fällt', 'herunter', 'hinunter']] }
]);
U('sp', 'speicher', SB, 1, 'Energie aufbewahren', [
  { typ: 'zuordnen', frage: 'Welche Energieform speichert der Speicher?', paare: [['Handy-Akku', 'chemische Energie'], ['Stausee in den Bergen', 'Lageenergie'], ['aufgezogene Feder einer Uhr', 'Spannenergie'], ['Boiler mit heissem Wasser', 'thermische Energie']] },
  { typ: 'single', frage: 'Warum ist ein Akku praktisch?', optionen: ['*Man kann Energie speichern und mitnehmen.', 'Er erzeugt Energie aus dem Nichts.', 'Er wird nie leer.', 'Er macht Strom aus Luft.'] }
]);
U('sp', 'speicher', SB, 2, 'Das Pumpspeicherkraftwerk', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', breit: true, bild: PS, ziele: [pz('oben', 'Oberer Stausee'), pz('mauer', 'Staumauer'), pz('stollen', 'Druckleitung'), pz('kaverne', 'Pumpturbine'), pz('unten', 'Unterer Stausee')] },
  { typ: 'reihenfolge', frage: 'Bringe den Ablauf in die richtige Reihenfolge.', items: ['Mittags hat es zu viel Strom im Netz.', 'Pumpen befördern Wasser in den oberen See.', 'Das Wasser wartet oben – die Energie ist als Lageenergie gespeichert.', 'Am Abend wird viel Strom gebraucht.', 'Das Wasser fliesst hinunter und treibt die Turbinen an.', 'Generatoren erzeugen elektrische Energie.'] }
]);
U('sp', 'speicher', SB, 3, 'Die Wasserbatterie im Wallis', [
  { typ: 'beschriften', frage: 'Beschrifte das Pumpspeicherkraftwerk.', breit: true, bild: PS, ziele: [pz('oben', 'Oberer Stausee/oberer See/Speichersee/Oberbecken/Stausee oben'), pz('mauer', 'Staumauer/Mauer/Damm'), pz('stollen', 'Druckleitung/Stollen/Rohr/Druckstollen/Leitung'), pz('kaverne', 'Pumpturbine/Turbine/Pumpe/Kaverne/Generator/Maschine'), pz('unten', 'Unterer Stausee/unterer See/Unterbecken/Stausee unten'), pz('leitung', 'Hochspannungsleitung/Stromleitung/Strommast/Mast/Leitung')] },
  { typ: 'zahl', frage: 'Nant de Drance kann 20 Millionen kWh speichern. Ein Haushalt braucht etwa 4000 kWh Strom pro Jahr. Für wie viele Haushalte reicht ein voller Speicher ein ganzes Jahr?', antwort: 5000, einheit: 'Haushalte' },
  { typ: 'offen', frage: 'Beim Pumpen und wieder Turbinieren gehen rund 20 % der Energie verloren. Warum lohnt sich ein Pumpspeicherkraftwerk trotzdem?', muster: 'Sonne und Wind liefern nicht dann Strom, wenn man ihn braucht. Überschüssigen Strom (z. B. am Mittag) kann man speichern und später (z. B. am Abend oder im Winter) wieder nutzen. Sonst wäre dieser Strom ganz verloren. Lieber 80 % zurückbekommen als nichts.', stichworte: [['zu viel', 'überschuss', 'übrig', 'überflüss'], ['später', 'abend', 'nacht', 'brauch', 'bedarf', 'winter'], ['sonne', 'wind', 'solar', 'schwank', 'nicht immer']] }
]);
U('sp', 'umwandeln', SC, 1, 'Was wird umgewandelt?', [
  { typ: 'luecke', frage: 'Ergänze die Umwandlungen.', text: 'Eine Taschenlampe wandelt {{*elektrische|chemische|thermische}} Energie in {{*Licht|Bewegung|Lage}} um. Ein Velodynamo wandelt {{*Bewegungsenergie|Lichtenergie|Spannenergie}} in elektrische Energie um. Ein Elektromotor wandelt elektrische Energie in {{*Bewegungsenergie|chemische Energie|Lageenergie}} um.' },
  { typ: 'single', frage: 'Wie viel Prozent der Energie macht diese Glühlampe zu Licht?', svg: SK['Glühlampe'], svgBreit: true, optionen: ['*5 %', '95 %', '50 %', '100 %'] }
]);
U('sp', 'umwandeln', SC, 2, 'Energieflussdiagramme lesen', [
  { typ: 'zahl', frage: 'Lies ab: Wie viel Prozent der Energie im Benzin werden zu Bewegung?', svg: SK['Benzinauto'], svgBreit: true, antwort: 25, einheit: '%' },
  { typ: 'tabelle', frage: 'Ergänze die Tabelle.', kopf: ['Gerät', 'zugeführte Energie', 'genutzte Energie'], zeilen: [['Solarzelle', '[[Licht/Sonnenlicht/Strahlungsenergie/Lichtenergie]]', 'elektrische Energie'], ['Velodynamo', 'Bewegungsenergie', '[[elektrische Energie/elektrisch/Strom]]'], ['Föhn', '[[elektrische Energie/elektrisch/Strom]]', 'Wärme und Bewegung'], ['Wasserkraftwerk', '[[Lageenergie/Bewegungsenergie]]', 'elektrische Energie']] },
  { typ: 'single', frage: 'Welches Gerät hat den höchsten Wirkungsgrad?', optionen: ['*Wasserkraftwerk (ca. 90 %)', 'Solarzelle (ca. 20 %)', 'Benzinauto (ca. 25 %)', 'Glühlampe (ca. 5 %)'] }
]);
U('sp', 'umwandeln', SC, 3, 'Glühlampe gegen LED', [
  { typ: 'zahl', frage: 'Eine Glühlampe bekommt 60 J elektrische Energie pro Sekunde. Ihr Wirkungsgrad ist 5 %. Wie viele Joule Licht gibt sie pro Sekunde ab?', antwort: 3, einheit: 'J' },
  { typ: 'zahl', frage: 'Eine LED gibt gleich viel Licht ab (3 J pro Sekunde). Ihr Wirkungsgrad ist 30 %. Wie viel elektrische Energie braucht sie pro Sekunde?', antwort: 10, einheit: 'J' },
  { typ: 'offen', frage: 'Erkläre mit Hilfe der Energieflussdiagramme, warum man mit LED-Lampen Energie spart.', muster: 'Die Glühlampe macht nur 5 % der Energie zu Licht, 95 % werden zu Wärme. Die LED macht rund 30 % zu Licht. Für die gleiche Lichtmenge braucht die LED darum viel weniger elektrische Energie – hier 10 J statt 60 J, also sechsmal weniger.', stichworte: [['wirkungsgrad', 'prozent', '%', '5', '30'], ['wärme', 'warm', 'heiss'], ['gleiche', 'gleich viel', 'licht'], ['weniger', 'sechsmal', 'spar', 'kleiner']] }
]);

/* ===== Thermische Energie ===== */
const TA = 'Temperatur und Teilchen', TB = 'Wärme wandert', TC = 'Wärme im Alltag';
U('th', 'teilchen', TA, 1, 'Teilchen in Bewegung', [
  { typ: 'single', frage: 'Was passiert mit den Teilchen eines Stoffes, wenn er wärmer wird?', optionen: ['*Sie bewegen sich schneller.', 'Sie werden grösser.', 'Sie bleiben stehen.', 'Sie werden schwerer.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Alle Stoffe bestehen aus winzigen Teilchen.', true], ['In einem kalten Stoff stehen die Teilchen still.', false, 'Auch in Eis bewegen sich die Teilchen – nur langsamer. Still stehen sie erst bei −273 °C.'], ['Wärme fliesst von selbst immer von warm nach kalt.', true]] }
]);
U('th', 'teilchen', TA, 2, 'Temperatur oder Wärme?', [
  { typ: 'zuordnen', frage: 'Ordne die Temperaturen zu.', paare: [['−273 °C', 'absoluter Nullpunkt'], ['0 °C', 'Wasser gefriert'], ['37 °C', 'Körpertemperatur'], ['100 °C', 'Wasser siedet (auf Meereshöhe)']] },
  { typ: 'single', frage: 'Eine volle Badewanne (40 °C) und eine Tasse Tee (80 °C): Was hat mehr thermische Energie?', optionen: ['*Die Badewanne – sie hat viel mehr Teilchen.', 'Der Tee – er ist heisser.', 'Beide gleich viel.', 'Keines von beiden.'] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die {{*Temperatur|Wärme|Masse}} sagt, wie schnell sich die Teilchen im Durchschnitt bewegen. Die thermische Energie hängt auch davon ab, wie {{*viele|grosse|farbige}} Teilchen ein Körper hat.' }
]);
U('th', 'teilchen', TA, 3, 'Warm trifft kalt', [
  { typ: 'zahl', frage: 'Du mischst 1 Liter Wasser mit 80 °C und 1 Liter Wasser mit 20 °C. Welche Temperatur hat die Mischung (ohne Verluste)?', antwort: 50, einheit: '°C' },
  { typ: 'zahl', frage: 'Jetzt mischst du 1 Liter mit 80 °C und 2 Liter mit 20 °C. Welche Temperatur hat die Mischung?', antwort: 40, einheit: '°C' },
  { typ: 'offen', frage: 'Ein heisser Tee kühlt ab, bis er Zimmertemperatur hat – aber nie kälter. Erkläre mit dem Teilchenmodell.', muster: 'Die schnellen Teilchen des Tees stossen die langsameren Teilchen der Luft und der Tasse an und geben ihnen Energie ab. Wärme fliesst von warm nach kalt. Wenn Tee und Zimmer gleich warm sind, gibt es keinen Unterschied mehr und keine Wärme fliesst mehr. Kälter als die Umgebung kann der Tee darum von selbst nicht werden.', stichworte: [['teilchen'], ['schnell', 'langsam', 'stoss', 'anstoss'], ['warm nach kalt', 'von warm', 'wärmer zu', 'heiss nach'], ['gleich', 'ausgleich', 'gleichgewicht', 'gleiche temperatur']] }
]);
U('th', 'uebertragung', TB, 1, 'Leitung, Strömung, Strahlung', [
  { typ: 'platzieren', frage: 'Wie kommt die Wärme hierhin? Setze die Begriffe richtig.', breit: true, bild: TO, ziele: [tz('leitung', 'Wärmeleitung'), tz('stroemung', 'Wärmeströmung'), tz('strahlung', 'Wärmestrahlung')] },
  { typ: 'kategorie', frage: 'Leitet das Material Wärme gut oder schlecht?', kategorien: ['guter Wärmeleiter', 'schlechter Wärmeleiter'], items: [['Kupfer', 'guter Wärmeleiter'], ['Holz', 'schlechter Wärmeleiter'], ['Aluminium', 'guter Wärmeleiter'], ['Luft', 'schlechter Wärmeleiter'], ['Styropor', 'schlechter Wärmeleiter'], ['Eisen', 'guter Wärmeleiter'], ['Wolle', 'schlechter Wärmeleiter']] }
]);
U('th', 'uebertragung', TB, 2, 'Wie kommt die Wärme dahin?', [
  { typ: 'kategorie', frage: 'Welche Art der Wärmeübertragung ist das vor allem?', kategorien: ['Wärmeleitung', 'Wärmeströmung', 'Wärmestrahlung'], items: [['Die Sonne wärmt dein Gesicht.', 'Wärmestrahlung'], ['Der Metallgriff der Pfanne wird heiss.', 'Wärmeleitung'], ['Der Heizkörper erwärmt die Luft, die im Zimmer zirkuliert.', 'Wärmeströmung'], ['Am Lagerfeuer wird die Vorderseite warm, der Rücken bleibt kalt.', 'Wärmestrahlung'], ['Der Löffel im heissen Tee wird warm.', 'Wärmeleitung'], ['Der Föhn bläst warme Luft auf die Haare.', 'Wärmeströmung']] },
  { typ: 'single', frage: 'Welche Art der Wärmeübertragung funktioniert auch im leeren Weltall?', optionen: ['*Wärmestrahlung', 'Wärmeleitung', 'Wärmeströmung', 'keine'] }
]);
U('th', 'uebertragung', TB, 3, 'Die Thermoskanne', [
  { typ: 'beschriften', frage: 'Beschrifte die Thermoskanne.', bild: TK, ziele: [kz('verschluss', 'Verschluss/Deckel/Stöpsel/Zapfen'), kz('vakuum', 'Vakuum/luftleerer Raum/luftleer/leerer Raum'), kz('spiegel', 'verspiegelte Wand/Spiegel/Verspiegelung/verspiegelte Glaswand/Glaswand'), kz('tee', 'heisser Tee/Tee/Getränk/heisses Getränk/Flüssigkeit'), kz('huelle', 'Aussenhülle/Hülle/Aussenwand/Gehäuse/Metallhülle')] },
  { typ: 'offen', frage: 'Erkläre, wie die Thermoskanne alle drei Arten der Wärmeübertragung bremst.', muster: 'Im Vakuum zwischen den Wänden gibt es keine Teilchen. Darum kann die Wärme dort weder geleitet werden noch mit strömender Luft wegtransportiert werden. Die verspiegelte Wand wirft die Wärmestrahlung zurück zum Tee. Der Verschluss verhindert, dass warme Luft oben ausströmt.', stichworte: [['vakuum', 'luftleer', 'keine teilchen', 'keine luft'], ['leitung', 'leiten', 'leit'], ['strömung', 'strömen', 'konvektion'], ['spiegel', 'strahlung', 'reflekt', 'zurück'], ['deckel', 'verschluss', 'zu']] }
]);
U('th', 'alltag', TC, 1, 'Gut eingepackt', [
  { typ: 'single', frage: 'Warum hält ein Wollpullover warm?', optionen: ['*Er hält viel Luft fest – und Luft leitet Wärme schlecht.', 'Wolle erzeugt selber Wärme.', 'Wolle zieht die Kälte an.', 'Wolle strahlt Wärme wie die Sonne.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Eine Daunenjacke wärmt, weil sie Wärme selbst herstellt.', false, 'Sie hält nur die Körperwärme zurück.'], ['Ein Metallgeländer fühlt sich im Winter kälter an als ein Holzgeländer, obwohl beide gleich kalt sind.', true], ['Im Sommer trägt man helle Kleider, weil sie weniger Sonnenstrahlung aufnehmen.', true]] }
]);
U('th', 'alltag', TC, 2, 'Wärme im Haus', [
  { typ: 'fehlersuche', frage: 'In diesem Text sind vier Fehler versteckt.', text: 'Im Winter verliert ein Haus Energie. Die Wärme wandert vom [[kalten>warmen]] Innenraum nach draussen. Durch ein Fenster mit Doppelverglasung geht [[mehr>weniger]] Wärme verloren als durch ein einfaches Fenster, weil die Luft dazwischen ein [[guter>schlechter]] Wärmeleiter ist. Warme Luft [[sinkt>steigt]], darum ist es unter der Decke am wärmsten. Eine Dämmung im Dach hält die Wärme im Haus.' },
  { typ: 'single', frage: 'Warum montiert man Heizkörper oft unter dem Fenster?', optionen: ['*Die kalte Luft vom Fenster wird gleich erwärmt und steigt auf – so entsteht eine Wärmeströmung durch das ganze Zimmer.', 'Weil dort am meisten Platz ist.', 'Damit das Fenster nicht beschlägt – sonst hat es keinen Nutzen.', 'Weil die Sonne den Heizkörper dort zusätzlich erwärmt.'] }
]);
U('th', 'alltag', TC, 3, 'Energiedetektiv in der Küche', [
  { typ: 'zahl', frage: 'Um 1 Liter Wasser um 1 °C zu erwärmen, braucht man 4,2 kJ. Wie viel Energie braucht man, um 2 Liter Wasser von 20 °C auf 100 °C zu erhitzen?', antwort: 672, einheit: 'kJ' },
  { typ: 'zahl', frage: 'Ein Wasserkocher liefert pro Sekunde 2 kJ. Wie viele Sekunden braucht er dafür (ohne Verluste)?', antwort: 336, einheit: 's' },
  { typ: 'offen', frage: 'Im Winter steht im Schulzimmer oft stundenlang ein Fenster gekippt. Erkläre, warum kurzes, kräftiges Stosslüften (Fenster ganz auf) besser ist.', muster: 'Beim Stosslüften wird die Luft in wenigen Minuten ausgetauscht. Wände, Möbel und Boden kühlen dabei kaum ab und speichern ihre Wärme. Beim gekippten Fenster fliesst stundenlang Wärme nach draussen, die Wand um das Fenster kühlt aus und die Heizung muss viel mehr Energie liefern.', stichworte: [['kurz', 'schnell', 'minuten'], ['luft', 'ausgetauscht', 'frisch'], ['wand', 'wände', 'möbel', 'boden', 'speicher', 'auskühl', 'kühlen'], ['energie', 'heiz', 'wärme', 'spar', 'verlust']] }
]);

/* ===== Energie geht nicht verloren ===== */
const EA = 'Energieerhaltung', EB = 'Umwandlungsketten', EC = 'Wohin geht die Energie?';
U('er', 'erhaltung', EA, 1, 'Nichts geht verloren', [
  { typ: 'single', frage: 'Was sagt der Energieerhaltungssatz?', optionen: ['*Energie kann weder erzeugt noch vernichtet, sondern nur umgewandelt werden.', 'Energie wird bei jeder Nutzung verbraucht und verschwindet.', 'Kraftwerke erzeugen neue Energie.', 'Energie gibt es nur in elektrischer Form.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Ein Kraftwerk erzeugt Energie aus dem Nichts.', false, 'Es wandelt nur um, z. B. Lageenergie in elektrische Energie.'], ['Bei jeder Umwandlung entsteht auch Wärme.', true], ['Die Summe aller Energien bleibt immer gleich.', true]] }
]);
U('er', 'erhaltung', EA, 2, 'Die Achterbahn', [
  { typ: 'single', frage: 'Der Wagen startet bei A und rollt ohne Motor. Wo hat er die grösste Bewegungsenergie?', svg: AB, svgBreit: true, optionen: ['*bei B', 'bei A', 'bei C', 'bei E'] },
  { typ: 'single', frage: 'Kann der Wagen ohne Motor den Punkt E erreichen?', svg: AB, svgBreit: true, optionen: ['*Nein – E liegt höher als der Start A. Dafür reicht die Energie nicht.', 'Ja, wenn er bei B schnell genug ist.', 'Ja, die Energie bleibt ja erhalten.', 'Nur, wenn es regnet.'] },
  { typ: 'kategorie', frage: 'Was nimmt zu, was nimmt ab? (ohne Reibung)', kategorien: ['Lageenergie nimmt ab', 'Lageenergie nimmt zu'], items: [['von A nach B', 'Lageenergie nimmt ab'], ['von B nach C', 'Lageenergie nimmt zu'], ['von C nach D', 'Lageenergie nimmt ab'], ['von D nach E', 'Lageenergie nimmt zu']] }
]);
U('er', 'erhaltung', EA, 3, 'Energie rechnen an der Achterbahn', [
  { typ: 'zahl', frage: 'Der Wagen steht bei A still und hat 600 kJ Lageenergie (bezogen auf den Boden). Wie viel Bewegungsenergie hat er im tiefsten Punkt B (0 m), wenn es keine Reibung gibt?', svg: AB, svgBreit: true, antwort: 600, einheit: 'kJ' },
  { typ: 'zahl', frage: 'Bei C (20 m) hat der Wagen noch 400 kJ Lageenergie. Wie viel Bewegungsenergie hat er dort (ohne Reibung)?', antwort: 200, einheit: 'kJ' },
  { typ: 'zahl', frage: 'In Wirklichkeit werden von A bis C 50 kJ durch Reibung zu Wärme. Wie viel Bewegungsenergie hat der Wagen bei C jetzt?', antwort: 150, einheit: 'kJ' }
]);
U('er', 'ketten', EB, 1, 'Von der Sonne zu dir', [
  { typ: 'reihenfolge', frage: 'Bringe die Energiekette in die richtige Reihenfolge.', items: ['Die Sonne strahlt auf die Wiese.', 'Das Gras wächst und speichert chemische Energie.', 'Die Kuh frisst das Gras.', 'Die Kuh gibt Milch.', 'Du trinkst die Milch.', 'Du fährst mit dem Velo zur Schule.'] },
  { typ: 'single', frage: 'Woher stammt die Energie in deiner Nahrung ursprünglich?', optionen: ['*von der Sonne', 'aus dem Kühlschrank', 'aus dem Wasser', 'aus der Erde'] }
]);
U('er', 'ketten', EB, 2, 'Die Velolampe', [
  { typ: 'luecke', frage: 'Ergänze die Umwandlungskette.', text: 'Du isst ein Müesli: Es enthält {{*chemische|elektrische|thermische}} Energie. Deine Muskeln machen daraus {{*Bewegungsenergie|Lageenergie|Lichtenergie}}. Der Dynamo wandelt sie in {{*elektrische|chemische|Spann-}} Energie um. Die Lampe macht daraus {{*Licht|Bewegung|Strom}} und Wärme.' },
  { typ: 'zuordnen', frage: 'Welche Umwandlung findet statt?', paare: [['Dynamo', 'Bewegungsenergie → elektrische Energie'], ['Solarzelle', 'Licht → elektrische Energie'], ['Elektromotor', 'elektrische Energie → Bewegungsenergie'], ['Lautsprecher', 'elektrische Energie → Schall'], ['Bremsen', 'Bewegungsenergie → Wärme']] }
]);
U('er', 'ketten', EB, 3, 'Wasserkraft ist Sonnenkraft', [
  { typ: 'reihenfolge', frage: 'Ordne die Kette vom Anfang bis zum Ende.', items: ['Die Sonne lässt Meerwasser verdunsten.', 'Wolken regnen sich in den Bergen ab.', 'Das Wasser sammelt sich im Stausee (Lageenergie).', 'Es schiesst durch die Druckleitung (Bewegungsenergie).', 'Turbine und Generator erzeugen Strom (elektrische Energie).', 'Dein Föhn macht daraus warme Luft (Wärme).'] },
  { typ: 'offen', frage: 'Warum kann man sagen, dass auch Wasserkraft eigentlich Sonnenenergie ist?', muster: 'Die Sonne erwärmt das Wasser der Meere, es verdunstet und steigt auf. Als Regen oder Schnee fällt es in den Bergen und sammelt sich hoch oben im Stausee. Die Lageenergie des Wassers stammt also von der Sonne, die es «hinaufgehoben» hat.', stichworte: [['sonne'], ['verdunst', 'dampf', 'erwärm'], ['regen', 'wolke', 'schnee', 'niederschlag'], ['hoch', 'hinauf', 'oben', 'berg', 'lage']] }
]);
U('er', 'wohin', EC, 1, 'Energie wird zu Wärme', [
  { typ: 'single', frage: 'Ein Velo rollt aus und bleibt stehen. Wo ist seine Bewegungsenergie geblieben?', optionen: ['*Sie wurde durch Reibung zu Wärme in Reifen, Lagern und Luft.', 'Sie ist verschwunden.', 'Sie steckt jetzt im Sattel.', 'Sie ist in den Boden geflossen und dort gespeichert.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Beim Bremsen werden die Bremsen warm.', true], ['Ein hüpfender Ball springt immer weniger hoch, weil Energie vernichtet wird.', false, 'Die Energie wird zu Wärme und Schall – sie ist nicht weg.'], ['Wenn du dir die Hände reibst, werden sie warm.', true]] }
]);
U('er', 'wohin', EC, 2, 'Energie wird entwertet', [
  { typ: 'single', frage: 'Warum sagt man im Alltag «Energie verbrauchen», obwohl Energie nicht verloren geht?', optionen: ['*Am Schluss wird sie zu Wärme, die sich verteilt und kaum noch nutzbar ist.', 'Weil Energie tatsächlich verschwindet.', 'Weil Energie immer zu Strom wird.', 'Weil die Energie zurück ins Kraftwerk fliesst.'] },
  { typ: 'tabelle', frage: 'Eine Solarzelle bekommt 1000 J Sonnenlicht. Ihr Wirkungsgrad ist 20 %. Fülle aus.', svg: SK['Solarzelle'], svgBreit: true, kopf: ['zugeführt (J)', 'genutzt: Strom (J)', 'Wärme (J)', 'Summe (J)'], zeilen: [['1000', '[[200]]', '[[800]]', '[[1000]]']] }
]);
U('er', 'wohin', EC, 3, 'Das Perpetuum mobile', [
  { typ: 'zahl', frage: 'Ein Skater startet in der Halfpipe auf 4 m Höhe. Bei jeder Fahrt durch die Halfpipe werden 25 % seiner Energie zu Wärme. Wie hoch kommt er auf der anderen Seite?', antwort: 3, einheit: 'm' },
  { typ: 'zahl', frage: 'Wie hoch kommt er nach der zweiten Fahrt? (zwei Stellen nach dem Komma)', antwort: 2.25, toleranz: 0.01, einheit: 'm' },
  { typ: 'offen', frage: 'Ein Erfinder behauptet: «Meine Maschine läuft für immer, ohne dass ich ihr Energie gebe – und liefert dabei noch Strom!» Nimm Stellung.', muster: 'Das ist unmöglich. Nach dem Energieerhaltungssatz kann Energie nicht aus dem Nichts entstehen. Ausserdem wird bei jeder Bewegung durch Reibung ein Teil der Energie zu Wärme. Ohne Energiezufuhr würde die Maschine also langsamer werden und stehen bleiben – und erst recht keinen Strom liefern.', stichworte: [['unmöglich', 'geht nicht', 'nicht möglich', 'falsch', 'lügt', 'stimmt nicht'], ['erhaltung', 'nicht erzeugt', 'aus dem nichts', 'nicht entstehen', 'erzeugen'], ['reibung', 'wärme'], ['stehen', 'langsamer', 'stopp', 'hört auf']] }
]);
})();
