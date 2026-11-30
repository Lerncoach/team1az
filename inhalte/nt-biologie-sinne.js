/* ZoPAmP – Natur und Technik › Biologie › Reize und Sinne
   Drei Unterkapitel (Reize und Reaktionen, Hören, Sehen) mit Überblick, Links und je 9 Übungen
   (3 Aufgaben × 3 Niveaus). Alle Grafiken sind eigene Zeichnungen. */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const bio = nt.themen.find(t => t.id === 'biologie');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const reize = { id: 'reize', titel: 'Reize und Reaktionen', niveaus: NIV, aufgaben: [] };
const hoeren = { id: 'hoeren', titel: 'Hören', niveaus: NIV, aufgaben: [] };
const sehen = { id: 'sehen', titel: 'Sehen', niveaus: NIV, aufgaben: [] };
bio.unterkapitel = [...(bio.unterkapitel || []), { id: 'sinne', titel: 'Reize und Sinne', aufgaben: [], unterkapitel: [reize, hoeren, sehen] }];

const P = (x, y, W, H) => [+(x / W * 100).toFixed(1), +(y / H * 100).toFixed(1)];
const ziel = (tab, W, H) => (n, name) => { const [x, y, s] = tab[n]; const [px, py] = P(x, y, W, H); return { name: name || n, x: px, y: py, s }; };
let uid = 0;

/* ================= Ohr im Querschnitt (700 × 420) ================= */
const OHR = {
  Ohrmuschel: [78, 150, 'r'], Gehörgang: [232, 196, 'l'], Trommelfell: [352, 192, 'l'], Hammer: [388, 132, 'l'], Amboss: [424, 140, 'r'],
  Steigbügel: [444, 214, 'r'], Schnecke: [522, 272, 'r'], Bogengänge: [508, 86, 'r'], Hörnerv: [664, 242, 'l'], Ohrtrompete: [520, 360, 'r']
};
function ohr() {
  const i = ++uid;
  let sp = ''; for (let k = 0; k <= 150; k++) { const t = k / 150 * Math.PI * 5, r = 46 - k / 150 * 36; sp += `${k ? 'L' : 'M'}${(522 + r * Math.cos(t + 2.6)).toFixed(1)} ${(272 + r * Math.sin(t + 2.6) * 0.92).toFixed(1)}`; }
  const punkte = Array.from({ length: 70 }, (_, k) => `<circle cx="${330 + (k * 137) % 370}" cy="${20 + (k * 89) % 390}" r="${1 + k % 3}" fill="#c9b48e" opacity=".45"/>`).join('');
  return `<svg viewBox="0 0 700 420" role="img" aria-label="Das Ohr im Querschnitt">
  <defs>
    <radialGradient id="o-haut${i}" cx=".35" cy=".4" r=".8"><stop offset="0" stop-color="#f8d7bf"/><stop offset=".7" stop-color="#eab494"/><stop offset="1" stop-color="#d79878"/></radialGradient>
    <linearGradient id="o-kanal${i}" x1="0" x2="1"><stop offset="0" stop-color="#b9745e"/><stop offset=".6" stop-color="#7a3d2e"/><stop offset="1" stop-color="#4a2018"/></linearGradient>
    <linearGradient id="o-knochen${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1e7d1"/><stop offset="1" stop-color="#dccaa6"/></linearGradient>
    <radialGradient id="o-laby${i}" cx=".4" cy=".35"><stop offset="0" stop-color="#fbe0c4"/><stop offset="1" stop-color="#d8996a"/></radialGradient>
    <linearGradient id="o-nerv${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a0"/><stop offset=".5" stop-color="#f0cf5a"/><stop offset="1" stop-color="#caa12c"/></linearGradient>
    <linearGradient id="o-kn${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2d2ae"/></linearGradient>
  </defs>
  <rect width="700" height="420" fill="#fbf7f2"/>
  <path d="M184 0C204 120 198 300 184 420H700V0z" fill="#f3dacb"/>
  <path d="M300 30C340 22 420 18 700 18V420H340C300 360 296 300 316 262 296 226 292 120 300 30z" fill="url(#o-knochen${i})"/>${punkte}
  <path d="M440 250C472 300 522 360 560 420H604C566 358 506 292 468 244z" fill="#e9b8ad" stroke="#c98a7c" stroke-width="2"/>
  <path d="M446 254C476 302 524 362 560 420" stroke="#f6d4cc" stroke-width="5" fill="none" opacity=".7"/>
  <path d="M356 114C392 96 452 104 468 138L472 232C452 264 400 268 370 250 360 238 356 226 354 218z" fill="#fbefe9" stroke="#d6a99c" stroke-width="2"/>
  <path d="M196 92C150 40 70 36 46 100 28 150 58 184 72 214 84 246 70 278 92 302 114 328 162 324 190 292 176 272 172 256 190 240z" fill="url(#o-haut${i})" stroke="#c98a72" stroke-width="2"/>
  <path d="M182 116C142 84 94 92 84 130 78 160 102 180 110 206 116 232 106 256 120 276" stroke="#cf8e72" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>
  <path d="M160 140C130 126 112 140 116 166 120 186 140 196 150 214" stroke="#cf8e72" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M60 110C52 140 66 170 80 196" stroke="#fff" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>
  <path d="M188 150C240 144 300 156 352 166V218C300 216 240 216 188 212 176 196 176 168 188 150z" fill="url(#o-kanal${i})"/>
  <path d="M190 152C240 147 300 158 350 168" stroke="#e6b8a6" stroke-width="3" fill="none" opacity=".6"/>
  ${[0, 1, 2, 3, 4].map(k => `<path d="M${196 + k * 7} ${156 + (k % 2) * 3}l4 -6M${198 + k * 7} ${208 - (k % 2) * 3}l4 6" stroke="#5a2e24" stroke-width="1.2"/>`).join('')}
  <path d="M352 162Q364 192 352 222Q344 192 352 162z" fill="#ecdcd5" stroke="#a9847a" stroke-width="2"/>
  <path d="M354 214C360 190 364 162 372 138C378 120 398 118 400 134C402 148 388 154 380 152C374 172 368 196 362 216z" fill="url(#o-kn${i})" stroke="#a88e62" stroke-width="1.5"/>
  <path d="M398 126C412 114 434 120 436 138C438 152 426 158 416 156L422 198C424 208 412 210 410 200L404 158C396 154 392 140 398 126z" fill="url(#o-kn${i})" stroke="#a88e62" stroke-width="1.5"/>
  <circle cx="418" cy="204" r="5" fill="url(#o-kn${i})" stroke="#a88e62" stroke-width="1.5"/>
  <path d="M422 201L454 184M422 207L454 224" stroke="#a88e62" stroke-width="6" stroke-linecap="round"/><path d="M422 201L454 184M422 207L454 224" stroke="#f7eedb" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="452" y="180" width="7" height="48" rx="2" fill="url(#o-kn${i})" stroke="#a88e62" stroke-width="1.5"/>
  <path d="M474 186C440 126 466 70 506 76 546 84 538 146 500 188" fill="none" stroke="#b9805a" stroke-width="16"/><path d="M474 186C440 126 466 70 506 76 546 84 538 146 500 188" fill="none" stroke="url(#o-laby${i})" stroke-width="11"/>
  <path d="M494 190C520 150 584 138 592 176 596 208 544 216 500 208" fill="none" stroke="#b9805a" stroke-width="16"/><path d="M494 190C520 150 584 138 592 176 596 208 544 216 500 208" fill="none" stroke="url(#o-laby${i})" stroke-width="11"/>
  <ellipse cx="540" cy="150" rx="44" ry="15" transform="rotate(-12 540 150)" fill="none" stroke="#b9805a" stroke-width="15"/><ellipse cx="540" cy="150" rx="44" ry="15" transform="rotate(-12 540 150)" fill="none" stroke="url(#o-laby${i})" stroke-width="10"/>
  <ellipse cx="484" cy="204" rx="26" ry="22" fill="url(#o-laby${i})" stroke="#b9805a" stroke-width="2.5"/>
  <path d="M506 250C560 238 624 226 700 224V258C624 260 568 270 532 288z" fill="url(#o-nerv${i})" stroke="#b9952c" stroke-width="1.5"/>
  <path d="M530 258C590 246 640 240 700 236M536 270C592 258 646 250 700 248" stroke="#b9952c" stroke-width="1" fill="none" opacity=".7"/>
  <path d="M500 212C540 214 600 222 640 230" stroke="url(#o-nerv${i})" stroke-width="10" fill="none"/>
  <path d="${sp}" fill="none" stroke="#b9805a" stroke-width="17" stroke-linecap="round"/><path d="${sp}" fill="none" stroke="url(#o-laby${i})" stroke-width="12" stroke-linecap="round"/>
  <path d="${sp}" fill="none" stroke="#fff" stroke-width="2" opacity=".35" stroke-dasharray="3 6"/>
  <path d="M484 222C496 244 502 252 512 256" stroke="#b9805a" stroke-width="14" fill="none"/><path d="M484 222C496 244 502 252 512 256" stroke="url(#o-laby${i})" stroke-width="9" fill="none"/>
  </svg>`;
}

/* ================= Auge im Querschnitt (700 × 420) ================= */
const AUGE = {
  Hornhaut: [206, 168, 'l'], Iris: [264, 142, 'l'], Pupille: [268, 210, 'l'], Linse: [298, 246, 'r'], Ziliarmuskel: [288, 124, 'r'],
  Glaskörper: [392, 176, 'r'], Netzhaut: [443, 84, 'r'], Aderhaut: [494, 124, 'r'], Lederhaut: [472, 332, 'r'],
  'Gelber Fleck': [512, 205, 'r'], 'Blinder Fleck': [512, 252, 'r'], Sehnerv: [664, 262, 'l'], Augenmuskel: [520, 62, 'r']
};
function auge() {
  const i = ++uid;
  const striche = (y0, dir) => Array.from({ length: 16 }, (_, k) => `<path d="M${340 + k * 22} ${y0}l6 ${dir * 22}" stroke="#7d1f1f" stroke-width="1" opacity=".5"/>`).join('');
  const gefaesse = [[-0.55, -0.25, -0.05], [0.1, 0.35, 0.55], [-0.9, -0.6], [0.8, 1.05]].map((arr, k) => {
    const pts = arr.map(a => `${(370 + 139 * Math.cos(a)).toFixed(1)} ${(210 + 139 * Math.sin(a)).toFixed(1)}`);
    return `<path d="M510 250L${pts.join('L')}" stroke="${k % 2 ? '#3b5b9a' : '#b3202a'}" stroke-width="1.6" fill="none" opacity=".75"/>`;
  }).join('');
  return `<svg viewBox="0 0 700 420" role="img" aria-label="Das Auge im Querschnitt">
  <defs>
    <radialGradient id="a-leder${i}" cx=".45" cy=".4"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f1ede4"/><stop offset="1" stop-color="#ddd5c6"/></radialGradient>
    <radialGradient id="a-glas${i}" cx=".42" cy=".42"><stop offset="0" stop-color="#fdfefc"/><stop offset="1" stop-color="#e4ece8"/></radialGradient>
    <radialGradient id="a-iris${i}" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#3c6b4a"/><stop offset=".5" stop-color="#6b5a2a"/><stop offset="1" stop-color="#3a2a12"/></radialGradient>
    <linearGradient id="a-linse${i}" x1="0" x2="1"><stop offset="0" stop-color="#fffbea"/><stop offset=".5" stop-color="#f6eccb"/><stop offset="1" stop-color="#e6d6a2"/></linearGradient>
    <linearGradient id="a-nerv${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a0"/><stop offset=".5" stop-color="#f0cf5a"/><stop offset="1" stop-color="#caa12c"/></linearGradient>
    <linearGradient id="a-muskel${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c94b4b"/><stop offset="1" stop-color="#8e2525"/></linearGradient>
    <radialGradient id="a-horn${i}" cx=".2" cy=".5"><stop offset="0" stop-color="#e9f6fb" stop-opacity=".95"/><stop offset="1" stop-color="#bfe0ee" stop-opacity=".8"/></radialGradient>
  </defs>
  <rect width="700" height="420" fill="#fbf7f2"/>
  <path d="M520 226C580 224 640 228 700 230V292C640 292 580 292 516 284z" fill="url(#a-nerv${i})" stroke="#b9952c" stroke-width="2"/>
  <path d="M530 240C590 238 640 240 700 242M528 256C590 256 640 258 700 258M528 272C590 274 640 276 700 276" stroke="#b9952c" stroke-width="1" opacity=".6" fill="none"/>
  <path d="M300 62C380 40 520 40 700 66V96C540 74 420 74 332 86z" fill="url(#a-muskel${i})"/>${striche(48, 1)}
  <path d="M300 358C380 380 520 380 700 354V324C540 346 420 346 332 334z" fill="url(#a-muskel${i})"/>${striche(372, -1)}
  <circle cx="370" cy="210" r="160" fill="url(#a-leder${i})" stroke="#cfc6b4" stroke-width="2"/>
  <circle cx="370" cy="210" r="150" fill="#8a2e2e"/>
  <circle cx="370" cy="210" r="143" fill="#ef9a6e"/>
  <circle cx="370" cy="210" r="137" fill="url(#a-glas${i})"/>
  ${gefaesse}
  <ellipse cx="512" cy="205" rx="5" ry="9" fill="#f2c200" stroke="#c99a00"/>
  <ellipse cx="511" cy="252" rx="6" ry="11" fill="#fbe9b8" stroke="#d9b44a"/>
  <path d="M254 104C224 150 224 270 254 316H266V104z" fill="#e6f4f9"/>
  <path d="M254 102C182 146 182 274 254 318C206 274 206 146 254 102z" fill="url(#a-horn${i})" stroke="#86bfd6" stroke-width="2"/>
  <path d="M214 160C206 188 206 232 214 260" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>
  <path d="M258 116L272 122L274 190L262 192z" fill="url(#a-iris${i})"/><path d="M258 304L272 298L274 230L262 228z" fill="url(#a-iris${i})"/>
  <path d="M274 114L304 102L298 152L284 150z" fill="#a54848" stroke="#7d2f2f"/><path d="M274 306L304 318L298 268L284 270z" fill="#a54848" stroke="#7d2f2f"/>
  <path d="M296 148L294 158M300 146L300 158M304 146L304 160M296 272L294 262M300 274L300 262M304 274L304 260" stroke="#c8b07a" stroke-width="1"/>
  <ellipse cx="296" cy="210" rx="20" ry="54" fill="url(#a-linse${i})" stroke="#c4b070" stroke-width="1.5"/>
  <ellipse cx="290" cy="192" rx="5" ry="18" fill="#fff" opacity=".7"/>
  </svg>`;
}

/* ================= Reflexbogen: Kniesehnenreflex (700 × 420) ================= */
const REFLEX = {
  'Reiz (Schlag)': [412, 206, 'r'], Kniesehne: [376, 196, 'l'], Sinneszellen: [200, 140, 'r'], Muskel: [116, 162, 'l'],
  Empfindungsnerv: [330, 56, 'l'], Bewegungsnerv: [404, 118, 'l'], Rückenmark: [574, 92, 'r']
};
function reflex() {
  const i = ++uid;
  const fasern = Array.from({ length: 14 }, (_, k) => `<path d="M${92 + k * 17} 122C${100 + k * 17} 140 ${96 + k * 17} 160 ${104 + k * 17} 176" stroke="#7d1f1f" stroke-width="1.2" opacity=".55" fill="none"/>`).join('');
  return `<svg viewBox="0 0 700 420" role="img" aria-label="Der Kniesehnenreflex">
  <defs>
    <linearGradient id="r-haut${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d7bf"/><stop offset="1" stop-color="#d99a78"/></linearGradient>
    <linearGradient id="r-haut2${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7ab8a"/><stop offset=".5" stop-color="#f6cfb4"/><stop offset="1" stop-color="#d4906e"/></linearGradient>
    <linearGradient id="r-muskel${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d45a5a"/><stop offset="1" stop-color="#9a2b2b"/></linearGradient>
    <radialGradient id="r-rm${i}" cx=".5" cy=".45"><stop offset="0" stop-color="#fffaf2"/><stop offset="1" stop-color="#e7dccb"/></radialGradient>
    <marker id="r-pb${i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f63c8"/></marker>
    <marker id="r-pr${i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c8102e"/></marker>
  </defs>
  <rect width="700" height="420" fill="#fbf7f2"/>
  <rect x="10" y="232" width="250" height="18" rx="4" fill="#c9b08a"/><rect x="24" y="250" width="12" height="160" fill="#b39672"/><rect x="230" y="250" width="12" height="160" fill="#b39672"/>
  <path d="M20 112C120 100 260 104 352 120C384 126 398 150 394 178C390 206 372 222 346 222C240 226 120 230 20 222z" fill="url(#r-haut${i})" stroke="#c98a72" stroke-width="2"/>
  <path d="M340 190C356 240 362 320 360 384C360 398 372 404 388 404H452C462 404 466 396 456 390L412 380C406 330 402 250 392 186z" fill="url(#r-haut2${i})" stroke="#c98a72" stroke-width="2"/>
  <path d="M86 120C150 110 260 112 336 128C350 132 356 146 350 158C280 168 160 176 86 178C76 160 76 136 86 120z" fill="url(#r-muskel${i})" stroke="#7d1f1f" stroke-width="1.5"/>${fasern}
  <path d="M336 130C352 134 362 142 366 152" stroke="#f3ecdc" stroke-width="7" fill="none"/>
  <ellipse cx="374" cy="156" rx="14" ry="20" fill="#f4ecd8" stroke="#a88e62" stroke-width="2"/>
  <path d="M372 176C374 190 376 204 378 216" stroke="#f3ecdc" stroke-width="9" stroke-linecap="round"/><path d="M372 176C374 190 376 204 378 216" stroke="#d9cdb0" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M192 136q8 -6 16 0q-8 6 -16 0z" fill="#9ec0ff" stroke="#2f63c8" stroke-width="2"/>
  <path d="M520 262L428 214" stroke="#6b4a2b" stroke-width="7" stroke-linecap="round"/><path d="M402 196l24 4 -4 26z" fill="#c8102e" stroke="#7d0a1d" stroke-width="2"/>
  <path d="M420 190l-12 -8M424 184l-6 -12M430 186l2 -12" stroke="#c8102e" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="574" cy="92" rx="64" ry="46" fill="url(#r-rm${i})" stroke="#bdb09a" stroke-width="2"/>
  <path d="M552 64C566 74 568 84 574 92 580 84 582 74 596 64 604 72 600 84 588 92 602 104 606 116 598 124 586 114 580 104 574 98 568 104 562 114 550 124 542 116 546 104 560 92 548 84 544 72 552 64z" fill="#b8aea2"/>
  <circle cx="574" cy="94" r="3" fill="#fff"/>
  <ellipse cx="508" cy="60" rx="14" ry="10" fill="#cfe0ff" stroke="#2f63c8" stroke-width="2"/>
  <path d="M200 132C220 80 300 52 420 52C460 52 480 56 494 60M522 62C536 66 548 70 558 76" stroke="#2f63c8" stroke-width="4" fill="none" marker-mid="url(#r-pb${i})"/>
  <path d="M300 66l10 -8M300 66l12 2" stroke="#2f63c8" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M578 110C560 120 540 124 520 122C460 120 380 112 310 126C276 132 250 142 238 150" stroke="#c8102e" stroke-width="4" fill="none"/>
  <path d="M300 128l12 -8M300 128l12 6" stroke="#c8102e" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M232 146l8 6l-8 6" stroke="#c8102e" stroke-width="3" fill="none"/>
  <path d="M430 340q24 -30 6 -60" stroke="#111" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/><path d="M436 278l0 -8 8 6" stroke="#111" stroke-width="2.5" fill="none"/>
  </svg>`;
}

/* ================= Gesichtsfeld von oben (600 × 300) ================= */
function gesichtsfeld(art) {
  const i = ++uid;
  const keil = (x, y, a1, a2, farbe) => { const R = 420, p1 = [x + R * Math.cos(a1), y + R * Math.sin(a1)], p2 = [x + R * Math.cos(a2), y + R * Math.sin(a2)]; return `<path d="M${x} ${y}L${p1[0].toFixed(0)} ${p1[1].toFixed(0)}A${R} ${R} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${p2[0].toFixed(0)} ${p2[1].toFixed(0)}z" fill="${farbe}" opacity=".32"/>`; };
  const d = Math.PI / 180;
  if (art === 'hase') return `<svg viewBox="0 0 600 300" role="img" aria-label="Gesichtsfeld eines Hasen von oben"><defs><clipPath id="g-c${i}"><rect width="600" height="300" rx="8"/></clipPath><radialGradient id="g-fell${i}"><stop offset="0" stop-color="#c9a77f"/><stop offset="1" stop-color="#8e6c48"/></radialGradient></defs>
    <g clip-path="url(#g-c${i})"><rect width="600" height="300" fill="#f3f1ea"/>${keil(274, 200, -250 * d, 20 * d, '#2f63c8')}${keil(326, 200, 160 * d, 430 * d, '#d42a1f')}</g>
    <ellipse cx="300" cy="215" rx="44" ry="62" fill="url(#g-fell${i})"/><ellipse cx="282" cy="270" rx="10" ry="34" fill="#a98458" transform="rotate(14 282 270)"/><ellipse cx="318" cy="270" rx="10" ry="34" fill="#a98458" transform="rotate(-14 318 270)"/>
    <circle cx="272" cy="200" r="9" fill="#2a1a0a" stroke="#fff" stroke-width="2"/><circle cx="328" cy="200" r="9" fill="#2a1a0a" stroke="#fff" stroke-width="2"/><ellipse cx="300" cy="158" rx="8" ry="5" fill="#d98a8a"/>
    <text x="300" y="30" text-anchor="middle" class="gf-t">Überschneidung klein</text><text x="300" y="296" text-anchor="middle" class="gf-t">fast Rundumblick</text></svg>`;
  return `<svg viewBox="0 0 600 300" role="img" aria-label="Gesichtsfeld eines Menschen von oben"><defs><clipPath id="g-c${i}"><rect width="600" height="300" rx="8"/></clipPath><radialGradient id="g-kopf${i}" cx=".45" cy=".4"><stop offset="0" stop-color="#f6d2b8"/><stop offset="1" stop-color="#d79a78"/></radialGradient></defs>
    <g clip-path="url(#g-c${i})"><rect width="600" height="300" fill="#f3f1ea"/>${keil(276, 206, -170 * d, -20 * d, '#2f63c8')}${keil(324, 206, -160 * d, -10 * d, '#d42a1f')}</g>
    <ellipse cx="300" cy="240" rx="58" ry="66" fill="url(#g-kopf${i})"/><path d="M246 236q-14 10 0 22M354 236q14 10 0 22" fill="#e1a886"/>
    <path d="M300 172l-8 14h16z" fill="#d79a78"/><ellipse cx="276" cy="200" rx="9" ry="6" fill="#fff" stroke="#8a6a50"/><circle cx="276" cy="198" r="3.5" fill="#3c6b4a"/><ellipse cx="324" cy="200" rx="9" ry="6" fill="#fff" stroke="#8a6a50"/><circle cx="324" cy="198" r="3.5" fill="#3c6b4a"/>
    <text x="300" y="60" text-anchor="middle" class="gf-t">violett: beide Augen sehen hin = räumliches Sehen</text></svg>`;
}

const oZ = ziel(OHR, 700, 420), aZ = ziel(AUGE, 700, 420), rZ = ziel(REFLEX, 700, 420);
const BILD = { breit: true };

/* ================= Überblick: Reize und Reaktionen ================= */
reize.einleitung = {
  titel: 'Reize und Reaktionen',
  text: 'Ständig wirken Reize auf dich ein: Licht, Geräusche, Gerüche, Berührungen. Deine Sinnesorgane nehmen sie auf, dein Nervensystem verarbeitet sie – und du reagierst.',
  tabs: [
    { titel: 'Sinne', exponate: [
      { typ: 'karten', titel: 'Fünf Sinnesorgane', anleitung: 'Dreh die Karten um: Welcher Reiz passt zu welchem Organ?', karten: [
        { symbol: '👁', vorne: 'Auge', hinten: 'Reiz: **Licht**. Sinneszellen in der Netzhaut (Stäbchen und Zapfen).' },
        { symbol: '👂', vorne: 'Ohr', hinten: 'Reiz: **Schall**. Ausserdem sitzt im Innenohr der **Gleichgewichtssinn**.' },
        { symbol: '👃', vorne: 'Nase', hinten: 'Reiz: **Duftstoffe** in der Luft (chemischer Reiz).' },
        { symbol: '👅', vorne: 'Zunge', hinten: 'Reiz: **Geschmacksstoffe**: süss, sauer, salzig, bitter und umami.' },
        { symbol: '✋', vorne: 'Haut', hinten: 'Reize: **Druck, Berührung, Wärme, Kälte, Schmerz**.' }
      ]},
      { typ: 'bloecke', bloecke: [{ merke: 'Jedes Sinnesorgan reagiert auf eine bestimmte Reizart. Das Auge «hört» nichts, das Ohr «sieht» nichts. Ein **Reiz** ist alles, was eine Sinneszelle erregen kann.' }] }
    ]},
    { titel: 'Reiz → Reaktion', exponate: [
      { typ: 'kette', titel: 'Die Reiz-Reaktions-Kette', glieder: [
        { symbol: '⚡', titel: 'Reiz', text: 'z. B. ein Ball fliegt auf dich zu' }, { symbol: '👁', titel: 'Sinnesorgan', text: 'Sinneszellen im Auge werden erregt' },
        { symbol: '〰', titel: 'Empfindungsnerv', text: 'leitet Signale zum Gehirn' }, { symbol: '🧠', titel: 'Gehirn', text: 'erkennt: Ball! – und entscheidet' },
        { symbol: '〰', titel: 'Bewegungsnerv', text: 'leitet den Befehl zum Muskel' }, { symbol: '💪', titel: 'Muskel', text: 'Reaktion: Du fängst den Ball' }
      ]},
      { typ: 'reaktionstest', titel: 'Teste deine Reaktionszeit' }
    ]},
    { titel: 'Reflexe', exponate: [
      { typ: 'bildanalyse', breit: true, anleitung: 'Der Kniesehnenreflex: Klicke auf die Nummern. Blau: Signal zum Rückenmark. Rot: Befehl zum Muskel.', svg: reflex(), punkte: [
        ['Reiz (Schlag)', 'Ein leichter Schlag unter die Kniescheibe dehnt die Sehne – und damit den Oberschenkelmuskel.'],
        ['Kniesehne', 'Die Sehne verbindet den Oberschenkelmuskel mit dem Unterschenkel.'],
        ['Sinneszellen', 'Dehnungs-Sinneszellen im Muskel melden: Ich werde gedehnt!'],
        ['Empfindungsnerv', 'Leitet das Signal zum Rückenmark.'],
        ['Rückenmark', 'Hier wird das Signal direkt umgeschaltet – ohne Umweg über das Gehirn.'],
        ['Bewegungsnerv', 'Leitet den Befehl zurück zum Muskel.'],
        ['Muskel', 'Der Oberschenkelmuskel zieht sich zusammen: Der Unterschenkel schnellt nach vorne.']
      ].map(([n, t]) => { const z = rZ(n); return { x: z.x, y: z.y, titel: n, text: t }; }) },
      { typ: 'bloecke', bloecke: [{ merke: 'Ein **Reflex** läuft automatisch ab, ohne dass du nachdenkst. Er ist sehr schnell, weil das Signal oft nur bis zum **Rückenmark** und nicht bis zum Gehirn geht. Beispiele: Lidschlag, Husten, Hand von der heissen Platte ziehen.' }] }
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Kniesehnenreflex einfach erklärt', url: 'https://studyflix.de/biologie/kniesehnenreflex-5397' },
      { art: 'Artikel', quelle: 'wissen.de', titel: 'Wie steuern Reflexe unseren Körper?', url: 'https://www.wissen.de/wie-steuern-reflexe-unseren-koerper' },
      { art: 'Video', quelle: 'SRF school', titel: 'Die Nase einfach erklärt', text: 'Clip und klar! über den Geruchssinn', url: 'https://www.srf.ch/sendungen/school/physik-chemie-biologie/die-nase-einfach-erklaert-unser-sinnesorgan-fuers-riechen' }
    ]}]}
  ]
};

/* ================= Überblick: Hören ================= */
hoeren.einleitung = {
  titel: 'Hören: Schall und Gehör',
  text: 'Schall ist eine Schwingung der Luft. Unser Ohr fängt sie auf, verstärkt sie und verwandelt sie in Nervensignale.',
  tabs: [
    { titel: 'Schall', exponate: [
      { typ: 'ton', titel: 'Der Schall-Generator', anleitung: 'Verändere Tonhöhe und Lautstärke und hör hin.' },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Begriff', 'Bedeutung'], zeilen: [['**Frequenz** (Hertz, Hz)', 'Wie oft die Luft pro Sekunde schwingt. Viele Schwingungen = **hoher** Ton.'], ['**Amplitude**', 'Wie stark die Luft schwingt. Grosse Amplitude = **lauter** Ton.'], ['**Hörbereich**', 'Menschen hören etwa **20 bis 20 000 Hz**. Darunter: Infraschall, darüber: Ultraschall.'], ['**Schallgeschwindigkeit**', 'In der Luft rund **343 m pro Sekunde**. Im Weltall gibt es keinen Schall – dort fehlt die Luft.']] } }] }
    ]},
    { titel: 'Das Ohr', exponate: [
      { typ: 'bildanalyse', breit: true, anleitung: 'Klicke auf die Nummern und folge dem Schall.', svg: ohr(), punkte: [
        ['Ohrmuschel', 'Fängt den Schall auf wie ein Trichter und hilft, die Richtung zu erkennen.'], ['Gehörgang', 'Etwa 3 cm lang: leitet den Schall zum Trommelfell.'],
        ['Trommelfell', 'Dünne Haut, die vom Schall in Schwingung versetzt wird. Hier beginnt das Mittelohr.'], ['Hammer', 'Das erste Gehörknöchelchen, mit dem Trommelfell verwachsen.'],
        ['Amboss', 'Das zweite Gehörknöchelchen: gibt die Schwingung weiter.'], ['Steigbügel', 'Das kleinste Knöchelchen des Körpers. Es drückt auf das ovale Fenster des Innenohrs.'],
        ['Schnecke', 'Mit Flüssigkeit gefüllt. **Haarsinneszellen** verwandeln die Schwingungen in Nervensignale.'], ['Bogengänge', 'Teil des **Gleichgewichtsorgans**: melden Drehbewegungen des Kopfes.'],
        ['Hörnerv', 'Leitet die Signale zum Gehirn. Erst dort «hören» wir.'], ['Ohrtrompete', 'Verbindet das Mittelohr mit dem Rachen und sorgt für den Druckausgleich (Schlucken im Flugzeug!).']
      ].map(([n, t]) => { const z = oZ(n); return { x: z.x, y: z.y, titel: n, text: t }; }) }
    ]},
    { titel: 'Lärm', exponate: [
      { typ: 'skala', titel: 'Die Lautstärke-Leiter (Dezibel)', stufen: [
        { wert: '0 dB', breite: 4, farbe: '#3f9a52', text: 'Hörschwelle: gerade noch hörbar' }, { wert: '30 dB', breite: 20, farbe: '#6fae4a', text: 'Flüstern' },
        { wert: '60 dB', breite: 40, farbe: '#c6b43a', text: 'normales Gespräch' }, { wert: '80 dB', breite: 55, farbe: '#e0a800', text: 'starker Strassenverkehr – ab hier wird es auf Dauer schädlich' },
        { wert: '100 dB', breite: 72, farbe: '#e06a20', text: 'Disco, Kopfhörer sehr laut' }, { wert: '120 dB', breite: 88, farbe: '#d42a1f', text: 'Flugzeug in der Nähe – Schmerzgrenze' }, { wert: '140 dB', breite: 100, farbe: '#7a0a0a', text: 'Knall, Feuerwerk direkt am Ohr' }
      ], text: 'Faustregel: **10 dB mehr** werden etwa **doppelt so laut** empfunden. Zerstörte Haarsinneszellen wachsen nicht nach – Gehörschäden bleiben.' }
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Video', quelle: 'SRF school', titel: 'Wie funktioniert unser Gehör?', text: 'Clip und klar! – Aussen-, Mittel- und Innenohr', url: 'https://www.srf.ch/sendungen/school/physik-chemie-biologie/wie-das-ohr-schall-verarbeitet-wie-funktioniert-unser-gehoer' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Das Ohr: Aufbau und Funktion', url: 'https://studyflix.de/biologie/das-ohr-3584' },
      { art: 'Für Profis', quelle: 'LEIFIphysik', titel: 'Grössen zur Beschreibung einer Welle', url: 'https://www.leifiphysik.de/mechanik/mechanische-wellen/grundwissen/groessen-zur-beschreibung-einer-welle' }
    ]}]}
  ]
};

/* ================= Überblick: Sehen ================= */
sehen.einleitung = {
  titel: 'Sehen: Licht, Linsen und räumliches Sehen',
  text: 'Licht fällt ins Auge, wird von Hornhaut und Linse gebündelt und erzeugt auf der Netzhaut ein Bild. Das Gehirn macht daraus, was wir sehen.',
  tabs: [
    { titel: 'Das Auge', exponate: [
      { typ: 'bildanalyse', breit: true, anleitung: 'Klicke auf die Nummern. Das Licht kommt von links.', svg: auge(), punkte: [
        ['Hornhaut', 'Durchsichtige, gewölbte Schutzschicht vorne. Sie bricht das Licht am stärksten.'], ['Iris', 'Die Regenbogenhaut gibt dem Auge die Farbe und regelt die Grösse der Pupille.'],
        ['Pupille', 'Das Loch in der Iris: Bei Dunkelheit wird sie gross, bei Helligkeit klein (Pupillenreflex).'], ['Linse', 'Bündelt das Licht. Sie kann dicker oder dünner werden, um nah oder fern scharf zu stellen.'],
        ['Ziliarmuskel', 'Ringmuskel, der die Linse über feine Fasern dicker oder dünner macht.'], ['Glaskörper', 'Durchsichtige, gallertartige Masse, die das Auge rund hält.'],
        ['Netzhaut', 'Hier liegen die Lichtsinneszellen: **Stäbchen** (hell/dunkel) und **Zapfen** (Farben).'], ['Aderhaut', 'Versorgt die Netzhaut mit Blut.'],
        ['Lederhaut', 'Feste, weisse Aussenhülle: das «Weisse im Auge».'], ['Gelber Fleck', 'Stelle des schärfsten Sehens: Hier liegen besonders viele Zapfen.'],
        ['Blinder Fleck', 'Hier verlässt der Sehnerv das Auge. Es gibt keine Sinneszellen – wir sehen hier nichts.'], ['Sehnerv', 'Leitet die Signale zum Gehirn.'],
        ['Augenmuskel', 'Sechs Muskeln bewegen jedes Auge in alle Richtungen.']
      ].map(([n, t]) => { const z = aZ(n); return { x: z.x, y: z.y, titel: n, text: t }; }) }
    ]},
    { titel: 'Licht und Linsen', exponate: [
      { typ: 'linse', titel: 'Die Sammellinse', anleitung: 'Schiebe die Kerze näher oder weiter weg.' },
      { typ: 'sehfehler', titel: 'Kurzsichtig, weitsichtig – und die Brille' }
    ]},
    { titel: 'Räumlich sehen', exponate: [
      { typ: 'bild', titel: 'Zwei Augen, ein Bild', svg: gesichtsfeld('mensch'), text: 'Beide Augen sehen den Bereich vor dir aus leicht verschiedenen Winkeln. Das Gehirn verrechnet die zwei Bilder zu einem **räumlichen Bild** und schätzt so Entfernungen.' },
      { typ: 'karten', titel: 'Probier es aus!', karten: [
        { symbol: '👍', vorne: 'Der Daumensprung', hinten: 'Streck den Daumen aus und schau ihn abwechselnd nur mit dem linken und nur mit dem rechten Auge an. Er «springt» – weil jedes Auge ihn aus einem anderen Winkel sieht.' },
        { symbol: '✏', vorne: 'Der Stifte-Test', hinten: 'Halte zwei Stifte und versuche, die Spitzen zusammenzuführen – zuerst mit beiden Augen, dann mit einem Auge zu. Mit einem Auge fehlt das räumliche Sehen.' },
        { symbol: '🐇', vorne: 'Jäger und Gejagte', hinten: 'Raubtiere haben die Augen vorne (gutes räumliches Sehen zum Jagen). Beutetiere wie der Hase haben sie seitlich (fast Rundumblick, um Feinde früh zu sehen).' }
      ]},
      { typ: 'blindfleck', titel: 'Finde deinen blinden Fleck' }
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Das Auge: Aufbau und Funktion', url: 'https://studyflix.de/biologie/das-auge-3589' },
      { art: 'Übung', quelle: 'studyflix', titel: 'Das Auge beschriften', url: 'https://studyflix.de/biologie/auge-beschriften-4158' },
      { art: 'Text + Video', quelle: 'Planet Wissen', titel: 'Sehen: Aufbau und Funktion des Auges', url: 'https://www.planet-wissen.de/natur/sinne/sehen/index.html' }
    ]}]}
  ]
};

/* ================= Übungen ================= */
const U = (kap, slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-bio-${kap}-${slug}-${niveau}`, fach: 'nt', kapitel: `biologie/sinne/${kap}`, thema, niveau, titel, art: 'Übung', fragen });

/* ---- Reize und Reaktionen ---- */
const RA = 'Reize und Sinnesorgane', RB = 'Vom Reiz zur Reaktion', RC = 'Reflexe';
U('reize', 'sinne', RA, 1, 'Welcher Sinn?', [
  { typ: 'zuordnen', frage: 'Welches Sinnesorgan nimmt welchen Reiz auf?', paare: [['Auge', 'Licht'], ['Ohr', 'Schall'], ['Nase', 'Duftstoffe'], ['Zunge', 'Geschmacksstoffe'], ['Haut', 'Berührung und Wärme']] },
  { typ: 'kategorie', frage: 'Mit welchem Sinnesorgan nimmst du das wahr?', kategorien: ['Auge', 'Ohr', 'Nase', 'Zunge', 'Haut'], items: [['Die Ampel wird rot.', 'Auge'], ['Das Handy klingelt.', 'Ohr'], ['Es riecht nach Pizza.', 'Nase'], ['Die Zitrone ist sauer.', 'Zunge'], ['Die Herdplatte ist heiss.', 'Haut'], ['Ein Blitz zuckt.', 'Auge']] }
]);
U('reize', 'sinne', RA, 2, 'Reizarten', [
  { typ: 'kategorie', frage: 'Ordne den Reiz der richtigen Reizart zu.', kategorien: ['Lichtreiz', 'Schallreiz', 'chemischer Reiz', 'Druckreiz', 'Temperaturreiz'], items: [['Sonnenstrahl', 'Lichtreiz'], ['Donner', 'Schallreiz'], ['Parfum', 'chemischer Reiz'], ['Salz auf der Zunge', 'chemischer Reiz'], ['Händedruck', 'Druckreiz'], ['Eiswürfel in der Hand', 'Temperaturreiz'], ['Taschenlampe', 'Lichtreiz'], ['Pfiff', 'Schallreiz']] },
  { typ: 'multi', frage: 'Welche fünf Geschmacksrichtungen kann die Zunge unterscheiden?', optionen: ['*süss', '*sauer', '*salzig', '*bitter', '*umami (würzig)', 'scharf', 'kalt'] },
  { typ: 'single', frage: 'Wo sitzt der Gleichgewichtssinn?', optionen: ['*Im Innenohr', 'In der Nase', 'Im Knie', 'In der Zunge'] }
]);
U('reize', 'sinne', RA, 3, 'Supersinne der Tiere', [
  { typ: 'zuordnen', frage: 'Viele Tiere nehmen Reize wahr, die wir nicht spüren. Ordne zu.', paare: [['Fledermaus', 'hört Ultraschall'], ['Biene', 'sieht UV-Licht'], ['Hai', 'spürt elektrische Felder'], ['Zugvogel', 'spürt das Magnetfeld der Erde'], ['Klapperschlange', 'spürt Wärmestrahlung']] },
  { typ: 'offen', frage: 'UV-Strahlung trifft deine Haut, aber du siehst sie nicht. Erkläre, warum wir manche Reize nicht wahrnehmen, obwohl sie da sind.', muster: 'Jedes Sinnesorgan hat Sinneszellen, die nur auf eine bestimmte Reizart reagieren. Für UV-Licht hat unser Auge keine passenden Sinneszellen. Darum kommt kein Signal im Gehirn an, und wir nehmen den Reiz nicht wahr – obwohl er wirkt (Sonnenbrand).', stichworte: [['sinneszelle', 'rezeptor'], ['bestimmt', 'nur', 'passend', 'keine'], ['gehirn', 'signal', 'nerv'], ['sonnenbrand', 'trotzdem', 'wirkt', 'schad']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wir sehen nicht mit den Augen, sondern mit dem Gehirn: Erst dort entsteht das Bild.', true], ['Ein Reiz ist dasselbe wie eine Reaktion.', false, 'Der Reiz wirkt von aussen ein, die Reaktion ist die Antwort des Körpers.'], ['Auch Schmerz ist eine Sinneswahrnehmung.', true]] }
]);
U('reize', 'kette', RB, 1, 'Die Reiz-Reaktions-Kette', [
  { typ: 'reihenfolge', frage: 'Ein Ball fliegt auf dich zu. Bring die Kette in die richtige Reihenfolge.', items: ['Reiz: Der Ball fliegt heran.', 'Sinnesorgan: Das Auge sieht den Ball.', 'Empfindungsnerv leitet das Signal weiter.', 'Gehirn: erkennt den Ball und entscheidet.', 'Bewegungsnerv leitet den Befehl weiter.', 'Muskel: Du fängst den Ball.'] },
  { typ: 'single', frage: 'Was ist bei dieser Kette die Reaktion?', optionen: ['*Du fängst den Ball.', 'Der Ball fliegt.', 'Das Auge sieht.', 'Das Gehirn denkt.'] }
]);
U('reize', 'kette', RB, 2, 'Bewusst oder automatisch?', [
  { typ: 'kategorie', frage: 'Reflex (automatisch) oder bewusste Reaktion?', kategorien: ['Reflex', 'bewusste Reaktion'], items: [['Du blinzelst, als ein Insekt aufs Auge zufliegt.', 'Reflex'], ['Du hebst die Hand, um dich zu melden.', 'bewusste Reaktion'], ['Du ziehst die Hand von der heissen Pfanne.', 'Reflex'], ['Du musst husten, weil du dich verschluckt hast.', 'Reflex'], ['Du drückst auf «Senden».', 'bewusste Reaktion'], ['Die Pupille wird im Hellen klein.', 'Reflex']] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Signale vom Sinnesorgan zum Gehirn leitet der {{*Empfindungsnerv|Bewegungsnerv|Sehnerv}}. Befehle vom Gehirn zum Muskel leitet der {{*Bewegungsnerv|Empfindungsnerv|Hörnerv}}. Gehirn und Rückenmark bilden zusammen das {{*zentrale Nervensystem|Skelett|Kreislaufsystem}}.' }
]);
U('reize', 'kette', RB, 3, 'Reaktionszeit im Verkehr', [
  { typ: 'zahl', frage: 'Ein Velo fährt 18 km/h, das sind 5 m pro Sekunde. Die Fahrerin braucht 0,8 Sekunden, bis sie bremst (Reaktionszeit). Wie viele Meter fährt sie noch ungebremst weiter?', antwort: 4, toleranz: 0, einheit: 'm' },
  { typ: 'zahl', frage: 'Ein Auto fährt 50 km/h (rund 14 m pro Sekunde). Der Fahrer schaut aufs Handy und reagiert erst nach 2 Sekunden. Wie weit fährt das Auto in dieser Zeit ungebremst?', antwort: 28, toleranz: 1, einheit: 'm' },
  { typ: 'offen', frage: 'Beschreibe die Reiz-Reaktions-Kette an einem eigenen Beispiel. Verwende die Begriffe Reiz, Sinnesorgan, Nerv, Gehirn und Muskel.', muster: 'Beim Fussball sehe ich, dass der Ball auf mich zukommt (Reiz: Licht). Das Auge (Sinnesorgan) nimmt ihn auf, der Empfindungsnerv leitet das Signal zum Gehirn. Das Gehirn entscheidet: schiessen! Über den Bewegungsnerv geht der Befehl an die Beinmuskeln, und ich schiesse.', stichworte: [['reiz'], ['sinnesorgan', 'auge', 'ohr', 'nase', 'haut', 'zunge'], ['nerv'], ['gehirn'], ['muskel']] }
]);
U('reize', 'reflex', RC, 1, 'Der Kniesehnenreflex', [
  { typ: 'platzieren', frage: 'Setze die vier Begriffe an die richtige Stelle.', breit: true, bild: reflex(), ziele: [rZ('Reiz (Schlag)'), rZ('Kniesehne'), rZ('Rückenmark'), rZ('Muskel')] },
  { typ: 'single', frage: 'Was passiert beim Kniesehnenreflex?', optionen: ['*Der Unterschenkel schnellt automatisch nach vorne.', 'Das Bein wird taub.', 'Man muss lachen.', 'Das Knie wird heiss.'] }
]);
U('reize', 'reflex', RC, 2, 'Der Reflexbogen', [
  { typ: 'platzieren', frage: 'Setze alle Begriffe an die richtige Stelle.', breit: true, bild: reflex(), ziele: ['Reiz (Schlag)', 'Kniesehne', 'Sinneszellen', 'Empfindungsnerv', 'Rückenmark', 'Bewegungsnerv', 'Muskel'].map(n => rZ(n)) },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Beim Kniesehnenreflex wird das Signal im Rückenmark umgeschaltet.', true], ['Reflexe kann man mit Willen einfach abschalten.', false, 'Reflexe laufen automatisch ab.'], ['Der Kniesehnenreflex dauert nur rund 30 Millisekunden.', true]] }
]);
U('reize', 'reflex', RC, 3, 'Warum Reflexe Leben retten', [
  { typ: 'beschriften', frage: 'Beschrifte den Reflexbogen ohne Hilfe.', breit: true, bild: reflex(), ziele: [['Reiz (Schlag)', 'Reiz/Schlag/Reiz (Schlag)/Hammerschlag'], ['Kniesehne', 'Kniesehne/Sehne/Patellarsehne'], ['Sinneszellen', 'Sinneszellen/Muskelspindel/Rezeptor'], ['Empfindungsnerv', 'Empfindungsnerv/sensibler Nerv/sensorischer Nerv'], ['Rückenmark', 'Rückenmark'], ['Bewegungsnerv', 'Bewegungsnerv/motorischer Nerv'], ['Muskel', 'Muskel/Oberschenkelmuskel/Streckmuskel']].map(([n, alt]) => rZ(n, alt)) },
  { typ: 'offen', frage: 'Erkläre, warum ein Reflex schneller ist als eine bewusste Reaktion – und warum das nützlich ist.', muster: 'Beim Reflex geht das Signal nur bis zum Rückenmark und wird dort direkt an den Muskel weitergeleitet. Der lange Weg zum Gehirn und das Nachdenken fallen weg. Das schützt uns: Beim Stolpern fangen wir uns auf, und von der heissen Platte ziehen wir die Hand weg, bevor wir uns schwer verbrennen.', stichworte: [['rückenmark'], ['gehirn', 'nachdenken', 'denken'], ['kurz', 'schnell', 'direkt'], ['schutz', 'schützt', 'verletz', 'verbrenn', 'stolper', 'gefahr']] }
]);

/* ---- Hören ---- */
const HA = 'Schall', HB = 'Das Ohr', HC = 'Hörvorgang und Lärm';
U('hoeren', 'schall', HA, 1, 'Was ist Schall?', [
  { typ: 'single', frage: 'Was ist Schall?', optionen: ['*Eine Schwingung, die sich in der Luft ausbreitet', 'Ein unsichtbares Licht', 'Ein Gas', 'Elektrischer Strom'] },
  { typ: 'zuordnen', frage: 'Was gehört zusammen?', paare: [['schnelle Schwingungen (hohe Frequenz)', 'hoher Ton'], ['langsame Schwingungen (tiefe Frequenz)', 'tiefer Ton'], ['starke Schwingungen (grosse Amplitude)', 'lauter Ton'], ['schwache Schwingungen', 'leiser Ton']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Im Weltall kann man Schall hören.', false, 'Im Weltall gibt es keine Luft, die schwingen kann.'], ['Schall breitet sich auch im Wasser aus.', true], ['Die Frequenz misst man in Hertz.', true]] }
]);
U('hoeren', 'schall', HA, 2, 'Rechnen mit Schall', [
  { typ: 'zahl', frage: 'Du siehst einen Blitz und hörst den Donner 6 Sekunden später. Schall legt rund 340 m pro Sekunde zurück. Wie viele Kilometer ist das Gewitter entfernt? (eine Stelle nach dem Komma)', antwort: 2, toleranz: 0.1, einheit: 'km' },
  { typ: 'kategorie', frage: 'Infraschall, hörbar oder Ultraschall? (Menschen hören etwa 20 bis 20 000 Hz)', kategorien: ['Infraschall', 'hörbar', 'Ultraschall'], items: [['10 Hz', 'Infraschall'], ['440 Hz (Kammerton A)', 'hörbar'], ['50 000 Hz', 'Ultraschall'], ['5 000 Hz', 'hörbar'], ['100 000 Hz (Fledermaus)', 'Ultraschall'], ['15 Hz (Elefantenruf)', 'Infraschall']] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Die Tonhöhe wird in {{*Hertz|Dezibel|Meter}} gemessen, die Lautstärke in {{*Dezibel|Hertz|Grad}}. Schall ist in der Luft {{*langsamer|schneller}} als Licht – darum sehen wir den Blitz vor dem Donner.' }
]);
U('hoeren', 'schall', HA, 3, 'Echo und Wellen', [
  { typ: 'zahl', frage: 'Du rufst gegen eine Felswand und hörst das Echo nach 2 Sekunden. Schall legt 340 m pro Sekunde zurück. Wie weit ist die Wand entfernt?', antwort: 340, toleranz: 5, einheit: 'm' },
  { typ: 'offen', frage: 'Erkläre, warum man im Weltall eine Explosion nicht hören würde.', muster: 'Schall ist eine Schwingung von Teilchen, zum Beispiel der Luft. Im Weltall gibt es (fast) keine Luft. Ohne Teilchen kann sich die Schwingung nicht ausbreiten, also gibt es keinen Schall.', stichworte: [['schwing', 'welle'], ['luft', 'teilchen', 'medium', 'stoff'], ['keine', 'fehlt', 'leer', 'vakuum']] },
  { typ: 'offen', frage: 'Fledermäuse fliegen im Dunkeln, ohne irgendwo anzustossen. Erkläre, wie sie das mit Schall schaffen.', muster: 'Fledermäuse stossen Ultraschall-Rufe aus. Der Schall prallt an Hindernissen und Insekten ab und kommt als Echo zurück. Aus der Zeit bis zum Echo erkennen sie, wie weit etwas entfernt ist (Echoortung).', stichworte: [['ultraschall', 'ruf', 'schrei', 'laut'], ['echo', 'zurück', 'prallt', 'reflekt'], ['entfern', 'abstand', 'weit', 'zeit', 'hinderni']] }
]);
U('hoeren', 'ohr', HB, 1, 'Das Ohr beschriften', [
  { typ: 'platzieren', frage: 'Setze die fünf Begriffe an die richtige Stelle.', breit: true, bild: ohr(), ziele: ['Ohrmuschel', 'Gehörgang', 'Trommelfell', 'Schnecke', 'Hörnerv'].map(n => oZ(n)) },
  { typ: 'single', frage: 'Wozu dient die Ohrmuschel?', optionen: ['*Sie fängt den Schall auf wie ein Trichter.', 'Sie macht Töne lauter.', 'Sie hält das Gleichgewicht.', 'Sie schützt das Gehirn.'] }
]);
U('hoeren', 'ohr', HB, 2, 'Aussen, Mitte, Innen', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle. Achte besonders auf die drei Gehörknöchelchen!', breit: true, bild: ohr(), ziele: ['Ohrmuschel', 'Gehörgang', 'Trommelfell', 'Hammer', 'Amboss', 'Steigbügel', 'Schnecke', 'Hörnerv'].map(n => oZ(n)) },
  { typ: 'kategorie', frage: 'Gehört der Teil zum Aussenohr, Mittelohr oder Innenohr?', kategorien: ['Aussenohr', 'Mittelohr', 'Innenohr'], items: [['Ohrmuschel', 'Aussenohr'], ['Gehörgang', 'Aussenohr'], ['Hammer', 'Mittelohr'], ['Steigbügel', 'Mittelohr'], ['Schnecke', 'Innenohr'], ['Bogengänge', 'Innenohr']] }
]);
U('hoeren', 'ohr', HB, 3, 'Das Ohr ohne Hilfe', [
  { typ: 'beschriften', frage: 'Beschrifte alle zehn Teile.', breit: true, bild: ohr(), ziele: [['Ohrmuschel'], ['Gehörgang'], ['Trommelfell'], ['Hammer'], ['Amboss'], ['Steigbügel'], ['Schnecke', 'Schnecke/Hörschnecke/Cochlea'], ['Bogengänge', 'Bogengänge/Gleichgewichtsorgan/Bogengang'], ['Hörnerv'], ['Ohrtrompete', 'Ohrtrompete/eustachische Röhre/Eustachische Röhre']].map(([n, alt]) => oZ(n, alt)) },
  { typ: 'offen', frage: 'Im startenden Flugzeug «gehen die Ohren zu», beim Schlucken knackt es und es ist wieder gut. Erkläre.', muster: 'Beim Steigen sinkt der Luftdruck in der Kabine. Im Mittelohr bleibt der alte Druck, darum wölbt sich das Trommelfell und kann schlechter schwingen. Beim Schlucken öffnet sich die Ohrtrompete, die das Mittelohr mit dem Rachen verbindet. Der Druck gleicht sich aus – es knackt.', stichworte: [['druck'], ['trommelfell', 'mittelohr'], ['ohrtrompete', 'eustach', 'rachen'], ['ausgleich', 'gleicht', 'öffnet']] }
]);
U('hoeren', 'laerm', HC, 1, 'Der Weg des Schalls', [
  { typ: 'reihenfolge', frage: 'Bring den Weg des Schalls in die richtige Reihenfolge.', items: ['Ohrmuschel', 'Gehörgang', 'Trommelfell', 'Gehörknöchelchen', 'Schnecke', 'Hörnerv', 'Gehirn'] },
  { typ: 'zuordnen', frage: 'Wie laut ist das ungefähr?', paare: [['Flüstern', '30 dB'], ['Gespräch', '60 dB'], ['Disco', '100 dB'], ['Flugzeug in der Nähe', '120 dB']] }
]);
U('hoeren', 'laerm', HC, 2, 'Lärm schützt man ab', [
  { typ: 'kategorie', frage: 'Unbedenklich oder auf Dauer schädlich für das Gehör?', kategorien: ['unbedenklich', 'auf Dauer schädlich'], items: [['Unterhaltung im Café (60 dB)', 'unbedenklich'], ['Kopfhörer voll aufgedreht (100 dB)', 'auf Dauer schädlich'], ['Konzert in der ersten Reihe (110 dB)', 'auf Dauer schädlich'], ['Blätterrauschen (20 dB)', 'unbedenklich'], ['Presslufthammer (100 dB)', 'auf Dauer schädlich'], ['leise Musik (40 dB)', 'unbedenklich']] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'In der Schnecke verwandeln {{*Haarsinneszellen|Blutkörperchen|Knochenzellen}} die Schwingungen in Nervensignale. Werden sie durch Lärm zerstört, wachsen sie {{*nicht mehr nach|wieder nach}}. Im Innenohr liegt neben der Schnecke auch das {{*Gleichgewichtsorgan|Herz|Geruchsorgan}}.' }
]);
U('hoeren', 'laerm', HC, 3, 'Achtung, Kopfhörer!', [
  { typ: 'zahl', frage: 'Faustregel: 10 dB mehr werden doppelt so laut empfunden. Wie viel Mal lauter wirkt Musik mit 90 dB im Vergleich zu einem Gespräch mit 60 dB?', antwort: 8, einheit: '-mal' },
  { typ: 'offen', frage: 'Dein Kollege hört jeden Tag stundenlang sehr laut Musik mit Kopfhörern. Erkläre ihm, was im Ohr passieren kann, und gib zwei Tipps.', muster: 'Sehr laute Musik kann die Haarsinneszellen in der Schnecke zerstören. Sie wachsen nicht nach, darum bleibt der Gehörschaden: Man hört schlechter oder hat ein Pfeifen im Ohr (Tinnitus). Tipps: Lautstärke höchstens auf die Hälfte stellen, Pausen machen, im Ausgang Gehörschutz tragen.', stichworte: [['haarsinneszell', 'sinneszell', 'haarzell'], ['schnecke', 'innenohr'], ['nicht nach', 'bleibt', 'dauerhaft', 'tinnitus', 'schwerhörig', 'schlechter'], ['leiser', 'pause', 'gehörschutz', 'ohrstöpsel', 'lautstärke']] }
]);

/* ---- Sehen ---- */
const SA = 'Das Auge', SB = 'Licht und Linsen', SC = 'Räumliches Sehen';
U('sehen', 'auge', SA, 1, 'Das Auge beschriften', [
  { typ: 'platzieren', frage: 'Setze die sechs Begriffe an die richtige Stelle.', breit: true, bild: auge(), ziele: ['Hornhaut', 'Iris', 'Linse', 'Glaskörper', 'Netzhaut', 'Sehnerv'].map(n => aZ(n)) },
  { typ: 'single', frage: 'Was passiert mit der Pupille, wenn es dunkel wird?', optionen: ['*Sie wird grösser, damit mehr Licht ins Auge fällt.', 'Sie wird kleiner.', 'Sie schliesst sich.', 'Sie wechselt die Farbe.'] }
]);
U('sehen', 'auge', SA, 2, 'Bauteile und Aufgaben', [
  { typ: 'platzieren', frage: 'Setze alle zehn Begriffe an die richtige Stelle.', breit: true, bild: auge(), ziele: ['Hornhaut', 'Iris', 'Pupille', 'Linse', 'Ziliarmuskel', 'Glaskörper', 'Netzhaut', 'Gelber Fleck', 'Blinder Fleck', 'Sehnerv'].map(n => aZ(n)) },
  { typ: 'zuordnen', frage: 'Welche Aufgabe hat …?', paare: [['die Linse', 'bündelt das Licht'], ['die Netzhaut', 'enthält die Lichtsinneszellen'], ['die Iris', 'regelt die Pupillengrösse'], ['der Sehnerv', 'leitet Signale zum Gehirn'], ['die Lederhaut', 'schützt das Auge als feste Hülle']] }
]);
U('sehen', 'auge', SA, 3, 'Das Auge ohne Hilfe', [
  { typ: 'beschriften', frage: 'Beschrifte alle 13 Teile.', breit: true, bild: auge(), ziele: [['Hornhaut'], ['Iris', 'Iris/Regenbogenhaut'], ['Pupille'], ['Linse'], ['Ziliarmuskel', 'Ziliarmuskel/Ziliarkörper/Ringmuskel'], ['Glaskörper'], ['Netzhaut', 'Netzhaut/Retina'], ['Aderhaut'], ['Lederhaut'], ['Gelber Fleck'], ['Blinder Fleck'], ['Sehnerv'], ['Augenmuskel', 'Augenmuskel/Augenmuskeln/Muskel']].map(([n, alt]) => aZ(n, alt)) },
  { typ: 'single', frage: 'Warum sehen wir am blinden Fleck nichts?', optionen: ['*Dort verlässt der Sehnerv das Auge, es gibt keine Sinneszellen.', 'Dort ist die Linse zu dick.', 'Dort fällt nie Licht hin.', 'Dort liegt der Glaskörper.'] }
]);
U('sehen', 'licht', SB, 1, 'Licht und Linsen', [
  { typ: 'reihenfolge', frage: 'Bring den Weg des Lichts in die richtige Reihenfolge.', items: ['Hornhaut', 'Pupille', 'Linse', 'Glaskörper', 'Netzhaut', 'Sehnerv', 'Gehirn'] },
  { typ: 'zuordnen', frage: 'Was gehört zusammen?', paare: [['Sammellinse', 'in der Mitte dick, bündelt das Licht'], ['Zerstreuungslinse', 'in der Mitte dünn, streut das Licht'], ['Brennpunkt', 'Hier treffen sich die gebündelten Strahlen.']] }
]);
U('sehen', 'licht', SB, 2, 'Sehfehler und Brillen', [
  { typ: 'kategorie', frage: 'Kurzsichtig oder weitsichtig?', kategorien: ['kurzsichtig', 'weitsichtig'], items: [['Der Augapfel ist zu lang.', 'kurzsichtig'], ['Die Wandtafel ist unscharf, das Buch scharf.', 'kurzsichtig'], ['Die Strahlen treffen sich hinter der Netzhaut.', 'weitsichtig'], ['Hilfe: Zerstreuungslinse', 'kurzsichtig'], ['Hilfe: Sammellinse', 'weitsichtig'], ['Das Handy-Display ist unscharf, die Berge scharf.', 'weitsichtig']] },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Auf der Netzhaut steht das Bild auf dem Kopf.', true], ['Licht breitet sich geradlinig aus.', true], ['Die Linse ist immer gleich dick.', false, 'Der Ziliarmuskel macht sie dicker (nah) oder dünner (fern).']] }
]);
U('sehen', 'licht', SB, 3, 'Scharf stellen', [
  { typ: 'offen', frage: 'Auf der Netzhaut steht das Bild auf dem Kopf. Warum sehen wir die Welt trotzdem richtig herum?', muster: 'Die Linse erzeugt ein umgekehrtes, verkleinertes Bild auf der Netzhaut. Die Sinneszellen schicken die Signale über den Sehnerv ins Gehirn. Das Gehirn hat gelernt, das Bild «umzudrehen», und zeigt uns die Welt richtig herum.', stichworte: [['linse'], ['netzhaut'], ['gehirn'], ['dreht', 'umdreh', 'gelernt', 'richtig herum', 'verarbeit']] },
  { typ: 'offen', frage: 'Du liest ein Buch und schaust dann aus dem Fenster zu den Bergen. Erkläre, was dabei mit der Linse passiert (Akkommodation).', muster: 'Beim Lesen (nah) zieht sich der Ziliarmuskel zusammen, die Linse wird dicker und bricht das Licht stärker. Beim Blick in die Ferne entspannt sich der Muskel, die Linse wird flacher. So bleibt das Bild auf der Netzhaut immer scharf.', stichworte: [['ziliarmuskel', 'muskel'], ['dick', 'rund', 'gewölbt'], ['dünn', 'flach'], ['scharf', 'netzhaut']] },
  { typ: 'zahl', frage: 'Licht legt 300 000 km pro Sekunde zurück. Die Sonne ist 150 000 000 km entfernt. Wie viele Sekunden braucht ihr Licht bis zu uns?', antwort: 500, einheit: 'Sekunden' }
]);
U('sehen', 'raum', SC, 1, 'Zwei Augen sehen mehr', [
  { typ: 'single', frage: 'Was brauchst du, um räumlich (dreidimensional) zu sehen?', svg: gesichtsfeld('mensch'), optionen: ['*Zwei Augen, deren Blickfelder sich überschneiden', 'Ein Auge genügt.', 'Eine Brille', 'Sehr helles Licht'] },
  { typ: 'multi', frage: 'Welche Versuche zeigen, dass wir zwei Augen für das räumliche Sehen brauchen?', optionen: ['*Daumensprung', '*Stifte-Spitzen mit einem Auge zusammenführen', 'Pupille im Spiegel beobachten', 'Blinzeln zählen'] }
]);
U('sehen', 'raum', SC, 2, 'Stäbchen, Zapfen, blinder Fleck', [
  { typ: 'kategorie', frage: 'Stäbchen oder Zapfen?', kategorien: ['Stäbchen', 'Zapfen'], items: [['sehen Farben', 'Zapfen'], ['arbeiten in der Dämmerung', 'Stäbchen'], ['liegen dicht im gelben Fleck', 'Zapfen'], ['unterscheiden nur hell und dunkel', 'Stäbchen'], ['gibt es in drei Sorten (rot, grün, blau)', 'Zapfen']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Nachts sind alle Katzen grau, weil im Dunkeln nur die Stäbchen arbeiten.', true], ['Am blinden Fleck sehen wir besonders scharf.', false, 'Dort sehen wir gar nichts; am schärfsten sehen wir im gelben Fleck.'], ['Wir bemerken den blinden Fleck im Alltag kaum, weil das Gehirn die Lücke auffüllt.', true]] }
]);
U('sehen', 'raum', SC, 3, 'Jäger und Gejagte', [
  { typ: 'zuordnen', frage: 'Welches Gesichtsfeld gehört zu welchem Tier?', svg: gesichtsfeld('hase'), paare: [['Augen seitlich, fast Rundumblick (Bild)', 'Hase'], ['Augen vorne, grosse Überschneidung', 'Eule']] },
  { typ: 'offen', frage: 'Raubtiere haben die Augen meist vorne, Beutetiere seitlich. Erkläre den Vorteil für beide.', muster: 'Raubtiere haben die Augen vorne: Die Blickfelder überschneiden sich stark, so sehen sie räumlich und können Entfernungen zur Beute gut abschätzen. Beutetiere haben die Augen seitlich: Sie überblicken fast den ganzen Kreis um sich und sehen Feinde früh, auch von hinten.', stichworte: [['raubtier', 'jäger'], ['räumlich', 'entfernung', 'abstand', '3d', 'überschneid'], ['beute', 'hase', 'gejagt'], ['rundum', 'überblick', 'seitlich', 'feind', 'früh', 'hinten']] },
  { typ: 'offen', frage: 'Mach den Daumensprung und beschreibe genau, was du beobachtest. Erkläre deine Beobachtung.', muster: 'Wenn ich den ausgestreckten Daumen abwechselnd mit dem linken und dem rechten Auge anschaue, springt er hin und her. Das liegt daran, dass die beiden Augen etwa 6 cm auseinander liegen und den Daumen aus verschiedenen Winkeln sehen. Das Gehirn nutzt diese Unterschiede, um Entfernungen zu berechnen.', stichworte: [['spring', 'hin und her', 'verschieb', 'bewegt'], ['links', 'rechts', 'abwechselnd', 'ein auge'], ['winkel', 'abstand', 'auseinander', 'anders', 'verschieden'], ['gehirn', 'räumlich', 'entfernung']] }
]);
})();
