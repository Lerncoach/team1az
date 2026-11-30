/* ZoPAmP – Natur und Technik › Chemie › Das Labor › Das Teilchenmodell
   Kurzer Überblick mit Animationen und 18 Übungen (6 Themen × 3 Niveaus). */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const labor = nt.themen.find(t => t.id === 'chemie').unterkapitel.find(t => t.id === 'labor');
const kap = labor.unterkapitel.find(t => t.id === 'teilchenmodell');
const { GL } = window.ZoPAmPChemie;

/* ---------- Zeichnungen ---------- */
const kugel = (x, y, r = 9, f = '#2d7fa6') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${f}" stroke="rgba(0,0,0,.35)"/><circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${r * 0.3}" fill="#fff" opacity=".55"/>`;
let saat = 7; const zufall = () => { saat = (saat * 9301 + 49297) % 233280; return saat / 233280; };
function teilchen(art, x0, y0, w = 160, h = 130) {
  let o = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="6" fill="#fbfaf6" stroke="#4f6b78" stroke-width="2.5"/>`;
  if (art === 'fest') { for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) o += kugel(x0 + 22 + c * 19.5, y0 + h - 14 - r * 19.5); }
  if (art === 'fluessig') { saat = 3; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { if ((r * 7 + c) % 5 === 3) continue; o += kugel(x0 + 20 + c * 20 + (zufall() - 0.5) * 7 + (r % 2) * 5, y0 + h - 13 - r * 18 + (zufall() - 0.5) * 5); } }
  if (art === 'gas') { saat = 11; [[0.18, 0.2], [0.55, 0.15], [0.85, 0.3], [0.3, 0.55], [0.7, 0.6], [0.15, 0.85], [0.5, 0.88], [0.88, 0.8]].forEach(([a, b], k) => { const x = x0 + a * w, y = y0 + b * h, ang = k * 1.9; o += `<path d="M${x} ${y}l${(Math.cos(ang) * 20).toFixed(1)} ${(Math.sin(ang) * 20).toFixed(1)}" stroke="#d42a1f" stroke-width="2"/>` + kugel(x, y); }); }
  return o;
}
const NAME = { fest: 'fest', fluessig: 'flüssig', gas: 'gasförmig' };
function dreiBoxen(reihe, beschriftet) {
  return `<svg viewBox="0 0 600 190" role="img" aria-label="Drei Teilchenbilder"><rect width="600" height="190" rx="8" fill="#f6f3ec"/>${reihe.map((a, k) => `${teilchen(a, 20 + k * 195, 30)}<text x="${100 + k * 195}" y="20" text-anchor="middle" class="gh-t">${beschriftet ? NAME[a] : String.fromCharCode(65 + k)}</text>`).join('')}</svg>`;
}
function pfeilLinie(x1, y1, x2, y2, f) {
  const w = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${f}" stroke-width="5"/><path d="M-12 -9L6 0L-12 9Z" fill="${f}" transform="translate(${x2} ${y2}) rotate(${w})"/>`;
}
function zyklus(sechs) {
  const box = (art, x, y, n) => `${teilchen(art, x, y, 160, 110)}<text x="${x + 80}" y="${y + 132}" text-anchor="middle" class="gh-t">${n}</text>`;
  return `<svg viewBox="0 0 640 430" role="img" aria-label="Zustandsänderungen"><rect width="640" height="430" rx="8" fill="#f6f3ec"/>
    ${box('fest', 40, 270, 'fest')}${box('fluessig', 440, 270, 'flüssig')}${box('gas', 240, 16, 'gasförmig')}
    ${pfeilLinie(210, 300, 428, 300, '#d42a1f')}${pfeilLinie(430, 350, 212, 350, '#3b6fd8')}
    ${pfeilLinie(530, 262, 412, 96, '#d42a1f')}${pfeilLinie(398, 140, 476, 260, '#3b6fd8')}
    ${sechs ? `${pfeilLinie(110, 262, 228, 96, '#d42a1f')}${pfeilLinie(242, 140, 164, 260, '#3b6fd8')}` : ''}
    <rect x="20" y="20" width="12" height="12" fill="#d42a1f"/><text x="38" y="30" class="lb-t">Wärme zuführen</text><rect x="20" y="40" width="12" height="12" fill="#3b6fd8"/><text x="38" y="50" class="lb-t">Wärme abgeben</text></svg>`;
}
const ZP = { schmelzen: [50.9, 66], erstarren: [50.9, 81.4], verdampfen: [73.6, 41], kondensieren: [68, 47.5], sublimieren: [26.4, 41], resublimieren: [31.4, 47.5] };
const zz = (k, name) => ({ name, x: ZP[k][0], y: ZP[k][1], s: ['verdampfen', 'schmelzen', 'erstarren'].includes(k) ? 'r' : 'l' });
function zoom() {
  saat = 5;
  let p = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) p += kugel(430 + c * 22 + (zufall() - 0.5) * 6 + (r % 2) * 8, 110 + r * 22 + (zufall() - 0.5) * 5, 10);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Vom Wassertropfen zu den Teilchen"><rect width="640" height="300" rx="8" fill="#f6f3ec"/>
    <path d="M110 70q-46 70-46 110a46 46 0 0 0 92 0q0-40-46-110z" fill="#9fd0e0" stroke="#4f6b78" stroke-width="3"/><path d="M90 160q-6 20 6 34" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
    <text x="110" y="268" text-anchor="middle" class="gh-t">ein Wassertropfen</text>
    <path d="M160 170L360 70M160 190L360 270" stroke="#9a9a9a" stroke-dasharray="6 5"/><circle cx="130" cy="180" r="16" fill="none" stroke="#d42a1f" stroke-width="3"/>
    <circle cx="490" cy="160" r="112" fill="#fbfaf6" stroke="#3a3a3a" stroke-width="10"/><clipPath id="zo-c"><circle cx="490" cy="160" r="106"/></clipPath><g clip-path="url(#zo-c)">${p}</g>
    <path d="M412 238l-56 56" stroke="#3a3a3a" stroke-width="16" stroke-linecap="round"/><text x="490" y="292" text-anchor="middle" class="gh-t">milliardenfach vergrössert: Teilchen</text></svg>`;
}
function loesen() {
  saat = 21;
  let vor = '', nach = '';
  for (let k = 0; k < 26; k++) vor += kugel(40 + (k % 7) * 30 + (zufall() - 0.5) * 8, 80 + Math.floor(k / 7) * 30 + (zufall() - 0.5) * 8, 9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) vor += `<rect x="${170 + c * 16}" y="${110 + r * 16}" width="14" height="14" rx="3" fill="#fff" stroke="#b9b2a5"/>`;
  for (let k = 0; k < 26; k++) nach += kugel(380 + (k % 7) * 30 + (zufall() - 0.5) * 8, 80 + Math.floor(k / 7) * 30 + (zufall() - 0.5) * 8, 9);
  [[395, 95], [452, 140], [512, 88], [560, 125], [420, 172], [488, 110], [540, 170], [470, 75], [590, 92]].forEach(([x, y]) => { nach += `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3" fill="#fff" stroke="#b9b2a5"/>`; });
  return `<svg viewBox="0 0 640 230" role="img" aria-label="Zucker löst sich in Wasser"><rect width="640" height="230" rx="8" fill="#f6f3ec"/><rect x="20" y="58" width="240" height="140" rx="6" fill="none" stroke="#4f6b78" stroke-width="2.5"/><rect x="360" y="58" width="260" height="140" rx="6" fill="none" stroke="#4f6b78" stroke-width="2.5"/>
    ${vor}${nach}<path d="M280 128h60" stroke="#111" stroke-width="3"/><path d="M340 120l12 8-12 8z" fill="#111"/><text x="140" y="36" text-anchor="middle" class="gh-t">vorher: Zuckerwürfel im Wasser</text><text x="490" y="36" text-anchor="middle" class="gh-t">nachher: Zucker ist gelöst</text>
    <rect x="30" y="208" width="12" height="12" rx="2" fill="#fff" stroke="#b9b2a5"/><text x="48" y="218" class="lb-t">Zuckerteilchen</text><circle cx="176" cy="214" r="6" fill="#2d7fa6"/><text x="188" y="218" class="lb-t">Wasserteilchen</text></svg>`;
}
function erbsenSenf() {
  const zyl = (x, inhalt, ml, titel, voll) => `<rect x="${x}" y="40" width="90" height="150" fill="rgba(214,232,238,.4)" stroke="#4f6b78" stroke-width="2.5"/>${inhalt}${[0, 1, 2, 3, 4].map(k => `<path d="M${x + 66} ${190 - k * 30}h24" stroke="#4f6b78" stroke-width="1.5"/><text x="${x + 96}" y="${194 - k * 30}" class="ab-s">${k * 25}</text>`).join('')}<path d="M${x} ${190 - voll * 1.2}h90" stroke="#d42a1f" stroke-width="2" stroke-dasharray="5 3"/><text x="${x + 45}" y="216" text-anchor="middle" class="gh-t">${titel}</text><text x="${x + 45}" y="232" text-anchor="middle" class="ab-s">${ml}</text>`;
  let er = '', se = '', mi = ''; saat = 9;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) er += `<circle cx="${42 + c * 20}" cy="${180 - r * 15}" r="9" fill="#7fae55" stroke="#4f7a32"/>`;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 14; c++) se += `<circle cx="${196 + c * 6}" cy="${187 - r * 5}" r="2.6" fill="#e0b800"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) mi += `<circle cx="${352 + c * 20}" cy="${180 - r * 13.5}" r="9" fill="#7fae55" stroke="#4f7a32"/>`;
  for (let k = 0; k < 120; k++) mi += `<circle cx="${(345 + zufall() * 82).toFixed(1)}" cy="${(100 + zufall() * 88).toFixed(1)}" r="2.6" fill="#e0b800"/>`;
  return `<svg viewBox="0 0 520 240" role="img" aria-label="Modellversuch Erbsen und Senfkörner"><rect width="520" height="240" rx="8" fill="#f6f3ec"/>
    ${zyl(30, er, '50 ml', 'Erbsen', 50)}<text x="150" y="120" class="gh-t" style="font-size:26px">+</text>${zyl(185, se, '50 ml', 'Senfkörner', 50)}<text x="305" y="120" class="gh-t" style="font-size:26px">=</text>${zyl(340, mi, 'nur etwa 90 ml!', 'gemischt', 90)}</svg>`;
}
function ausdehnung() {
  const stab = (y, abst, titel, farbe) => { let o = `<text x="20" y="${y + 30}" class="gh-t">${titel}</text>`; for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) o += kugel(120 + c * abst, y + 10 + r * abst, 8, farbe); return o; };
  return `<svg viewBox="0 0 640 220" role="img" aria-label="Ausdehnung bei Erwärmung"><rect width="640" height="220" rx="8" fill="#f6f3ec"/>${stab(24, 18, 'kalt', '#3b6fd8')}${stab(122, 22, 'warm', '#d42a1f')}
    <path d="M318 20v196" stroke="#111" stroke-dasharray="5 4"/><path d="M362 118h44" stroke="#d42a1f" stroke-width="3"/><text x="420" y="122" class="lb-t">länger!</text></svg>`;
}
function tinte() {
  const glas = (x, stufe, t) => { saat = 30 + stufe; let o = `<path d="M${x} 40h90v130q0 6-6 6h-78q-6 0-6-6z" fill="#e8f3f6" stroke="#4f6b78" stroke-width="2.5"/>`;
    const n = 26, sp = [10, 32, 60][stufe]; for (let k = 0; k < n; k++) { const xx = x + 45 + (zufall() - 0.5) * sp * 2.6, yy = 70 + stufe * 0 + (zufall()) * (stufe === 0 ? 24 : stufe === 1 ? 70 : 100); o += `<circle cx="${Math.max(x + 6, Math.min(x + 84, xx)).toFixed(1)}" cy="${Math.min(170, yy).toFixed(1)}" r="4" fill="#7a4fa0" opacity=".85"/>`; }
    return o + `<text x="${x + 45}" y="198" text-anchor="middle" class="gh-t">${t}</text>`; };
  return `<svg viewBox="0 0 400 210" role="img" aria-label="Tinte verteilt sich im Wasser"><rect width="400" height="210" rx="8" fill="#f6f3ec"/>${glas(20, 0, 'sofort')}${glas(155, 1, 'nach 5 min')}${glas(290, 2, 'nach 1 h')}</svg>`;
}

/* ---------- Theorie ---------- */
kap.einleitung = {
  titel: 'Das Teilchenmodell',
  text: 'Alle Stoffe bestehen aus winzigen **Teilchen**. Niemand kann sie mit blossem Auge sehen – aber mit dem **Teilchenmodell** lassen sich viele Beobachtungen erklären.',
  tabs: [
    { titel: 'Die Grundidee', exponate: [
      { typ: 'bild', svg: zoom(), text: 'Allein in einem Wassertropfen stecken etwa 1,7 Trilliarden Wasserteilchen (eine 17 mit 20 Nullen).' },
      { typ: 'karten', titel: 'Die vier Regeln des Teilchenmodells', karten: [
        { symbol: '1', vorne: 'Alles besteht aus Teilchen', hinten: 'Jeder Stoff besteht aus winzigen Teilchen. Die Teilchen **eines** Stoffes sind alle gleich, andere Stoffe haben andere Teilchen.' },
        { symbol: '2', vorne: 'Dazwischen ist nichts', hinten: 'Zwischen den Teilchen ist **leerer Raum** – keine Luft, kein Wasser, einfach nichts.' },
        { symbol: '3', vorne: 'Teilchen bewegen sich', hinten: 'Die Teilchen sind **ständig in Bewegung**. Je wärmer, desto schneller.' },
        { symbol: '4', vorne: 'Teilchen ziehen sich an', hinten: 'Zwischen den Teilchen wirken **Anziehungskräfte**. Sie halten feste Stoffe und Flüssigkeiten zusammen.' }
      ]},
      { typ: 'bloecke', bloecke: [{ merke: 'Ein **Modell** ist eine vereinfachte Vorstellung der Wirklichkeit. Teilchen sind keine farbigen Kugeln – aber die Kugeln helfen uns beim Denken.' }] }
    ]},
    { titel: 'Aggregatzustände', exponate: [
      { typ: 'aggregat', titel: 'Wasser im Teilchenmodell', anleitung: 'Ziehe am Regler und beobachte die Teilchen.' },
      { typ: 'bild', svg: dreiBoxen(['fest', 'fluessig', 'gas'], true) },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['', 'fest', 'flüssig', 'gasförmig'], zeilen: [
        ['**Abstand**', 'sehr klein', 'klein', 'sehr gross'], ['**Ordnung**', 'regelmässig', 'unregelmässig', 'keine'], ['**Bewegung**', 'schwingen am Platz', 'gleiten aneinander vorbei', 'fliegen schnell umher'], ['**Form**', 'fest', 'passt sich dem Gefäss an', 'füllt jedes Gefäss'], ['**Volumen**', 'fest', 'fest', 'veränderbar']
      ] } }] }
    ]},
    { titel: 'Zustandsänderungen', exponate: [
      { typ: 'bild', svg: zyklus(true), text: 'Rote Pfeile: Wärme wird zugeführt. Blaue Pfeile: Wärme wird abgegeben.' },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Übergang', 'von → nach', 'Beispiel aus dem Alltag'], zeilen: [
        ['**Schmelzen**', 'fest → flüssig', 'Butter in der warmen Pfanne'], ['**Erstarren**', 'flüssig → fest', 'Wasser im Gefrierfach wird zu Eis'], ['**Verdampfen**', 'flüssig → gasförmig', 'Wasser kocht im Kochtopf; Pfützen trocknen (Verdunsten)'],
        ['**Kondensieren**', 'gasförmig → flüssig', 'Die Brille beschlägt, Tau am Morgen'], ['**Sublimieren**', 'fest → gasförmig', 'Trockeneis «raucht», Schnee verschwindet bei Kälte und Sonne'], ['**Resublimieren**', 'gasförmig → fest', 'Raureif an kalten Wintermorgen']
      ] } }] }
    ]},
    { titel: 'Diffusion', exponate: [
      { typ: 'diffusion', titel: 'Teilchen mischen sich von selbst', anleitung: 'Entferne die Trennwand. Vergleiche danach «kalt» und «warm».' },
      { typ: 'bloecke', bloecke: ['Ein Tropfen Tinte verteilt sich im Wasser, Parfümduft breitet sich im ganzen Zimmer aus – ohne dass jemand umrührt. Grund ist die **Eigenbewegung der Teilchen**. Diese Durchmischung heisst **Diffusion**.', { merke: 'Je **wärmer**, desto schneller bewegen sich die Teilchen – und desto schneller ist die Diffusion.' }] },
      { typ: 'bild', svg: tinte(), text: 'Ein Tropfen Tinte in Wasser: Nach einiger Zeit ist das ganze Glas gefärbt.' }
    ]},
    { titel: 'Lösen und Ausdehnen', exponate: [
      { typ: 'bild', svg: loesen(), text: '**Lösen:** Der Zucker verschwindet nicht. Seine Teilchen verteilen sich zwischen den Wasserteilchen. Man schmeckt ihn noch – und beim Eindampfen ist er wieder da.' },
      { typ: 'bild', svg: erbsenSenf(), text: '**Modellversuch:** 50 ml Wasser und 50 ml Alkohol ergeben weniger als 100 ml. Wie bei Erbsen und Senfkörnern passen kleine Teilchen in die Lücken zwischen den grossen.' },
      { typ: 'bild', svg: ausdehnung(), text: '**Ausdehnung:** Beim Erwärmen schwingen die Teilchen stärker und brauchen mehr Platz. Die Teilchen selbst werden **nicht grösser** – nur ihr Abstand.' }
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Das Teilchenmodell', url: 'https://studyflix.de/chemie-schueler/teilchenmodell-3963' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Aggregatzustände', url: 'https://studyflix.de/chemie-schueler/aggregatzustande-2011' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Aggregatzustand einfach erklärt', url: 'https://studyflix.de/chemie-schueler/aggregatzustand-einfach-erklart-4087' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Diffusion', url: 'https://studyflix.de/biologie-schueler/diffusion-2194' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Brownsche Molekularbewegung', url: 'https://studyflix.de/physik-schueler/brownsche-molekularbewegung-2025' }
    ]}]}
  ]
};

/* ---------- Übungen ---------- */
const U = (slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-che-teilchen-${slug}-${niveau}`, fach: 'nt', kapitel: 'chemie/labor/teilchenmodell', thema, niveau, titel, art: 'Übung', fragen });
const P1 = 'Alles besteht aus Teilchen', P2 = 'Aggregatzustände', P3 = 'Zustandsänderungen', P4 = 'Diffusion', P5 = 'Lösen und Mischen', P6 = 'Ausdehnung';
const Z4 = zyklus(false), Z6 = zyklus(true), ABC = dreiBoxen(['gas', 'fest', 'fluessig'], false);

U('grundidee', P1, 1, 'Die Regeln des Teilchenmodells', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Alle Stoffe bestehen aus winzigen Teilchen.', true], ['Zwischen den Teilchen ist Luft.', false, 'Zwischen den Teilchen ist nichts – leerer Raum.'], ['Die Teilchen bewegen sich ständig.', true], ['Teilchen kann man mit einer guten Lupe sehen.', false, 'Sie sind viel zu klein – nicht einmal mit einem normalen Mikroskop.']] },
  { typ: 'single', frage: 'Was ist ein Modell?', optionen: ['*eine vereinfachte Vorstellung der Wirklichkeit', 'eine genaue Fotografie der Teilchen', 'ein Spielzeug', 'eine Regel, die nie stimmt'] }
]);
U('grundidee', P1, 2, 'Was stimmt am Modell?', [
  { typ: 'luecke', frage: 'Ergänze die Regeln.', text: 'Die Teilchen eines Stoffes sind alle {{*gleich|verschieden}}. Zwischen den Teilchen ist {{*nichts|Luft|Wasser}}. Die Teilchen sind ständig in {{*Bewegung|Ruhe}}. Je wärmer ein Stoff ist, desto {{*schneller|langsamer}} bewegen sich die Teilchen. Zwischen den Teilchen wirken {{*Anziehungskräfte|keine Kräfte}}.' },
  { typ: 'multi', frage: 'Welche Beobachtungen kannst du mit der Bewegung der Teilchen erklären?', optionen: ['*Parfümduft breitet sich im Zimmer aus.', '*Eine Pfütze trocknet von selbst.', '*Ein Tropfen Tinte färbt das ganze Wasser.', 'Ein Stein ist schwer.'] }
]);
U('grundidee', P1, 3, 'Fehler im Modell', [
  { typ: 'fehlersuche', frage: 'Hier sind vier Fehler versteckt.', text: 'Wenn Eis schmilzt, [[schmelzen>trennen]] sich die Teilchen voneinander. Wird ein Metall erwärmt, werden die Teilchen [[grösser>schneller]]. Zwischen den Teilchen im Wasser ist [[Luft>nichts]]. Die Teilchen von Kupfer sind [[rotbraun>nicht farbig]] – die Farbe sieht man erst bei sehr vielen Teilchen zusammen. Die Teilchen bewegen sich ständig.' },
  { typ: 'offen', frage: 'Warum spricht man vom Teilchen**modell** und nicht einfach von einem Bild der Teilchen?', muster: 'Die Teilchen sind viel zu klein, um sie zu sehen oder zu fotografieren. Das Modell ist eine vereinfachte Vorstellung: Wir stellen die Teilchen als Kugeln dar, obwohl sie in Wirklichkeit anders aussehen. Das Modell hilft, Beobachtungen zu erklären, zeigt aber nicht alles genau.', stichworte: [['klein', 'nicht sehen', 'unsichtbar'], ['vereinfach', 'vorstellung', 'nicht genau', 'nicht echt'], ['kugel', 'erklären', 'helfen', 'verstehen']] }
]);
U('zustaende', P2, 1, 'Fest, flüssig, gasförmig', [
  { typ: 'zuordnen', frage: 'Welches Teilchenbild zeigt welchen Aggregatzustand?', svg: ABC, svgBreit: true, paare: [['Bild A', 'gasförmig'], ['Bild B', 'fest'], ['Bild C', 'flüssig']] },
  { typ: 'kategorie', frage: 'In welchem Zustand ist der Stoff bei Zimmertemperatur?', kategorien: ['fest', 'flüssig', 'gasförmig'], items: [['Eisen', 'fest'], ['Olivenöl', 'flüssig'], ['Sauerstoff', 'gasförmig'], ['Kochsalz', 'fest'], ['Benzin', 'flüssig'], ['Kohlenstoffdioxid', 'gasförmig']] }
]);
U('zustaende', P2, 2, 'Abstand, Ordnung, Bewegung', [
  { typ: 'kategorie', frage: 'Zu welchem Aggregatzustand passt die Beschreibung?', kategorien: ['fest', 'flüssig', 'gasförmig'], items: [['Die Teilchen schwingen an festen Plätzen.', 'fest'], ['Die Teilchen sind weit voneinander entfernt.', 'gasförmig'], ['Die Teilchen gleiten aneinander vorbei.', 'flüssig'], ['Die Teilchen sind regelmässig angeordnet.', 'fest'], ['Der Stoff füllt jedes Gefäss ganz aus.', 'gasförmig'], ['Der Stoff passt sich der Form des Gefässes an, sein Volumen bleibt gleich.', 'flüssig']] },
  { typ: 'single', frage: 'Warum kann man Wasser in ein Glas giessen, einen Stein aber nicht?', optionen: ['*Die Wasserteilchen können aneinander vorbeigleiten, die Steinteilchen sitzen an festen Plätzen.', 'Wasser ist leichter als Stein.', 'Wasserteilchen sind kleiner als Steinteilchen.', 'Im Wasser ist Luft.'] }
]);
U('zustaende', P2, 3, 'Gas lässt sich zusammendrücken', [
  { typ: 'offen', frage: 'Eine Spritze mit Luft kannst du zusammendrücken, eine Spritze mit Wasser fast nicht. Erkläre mit dem Teilchenmodell.', muster: 'In der Luft (Gas) sind die Teilchen weit voneinander entfernt, dazwischen ist viel leerer Raum. Beim Drücken rücken sie näher zusammen. In Wasser liegen die Teilchen schon dicht beieinander. Es gibt kaum Platz, darum lässt sich Wasser fast nicht zusammendrücken.', stichworte: [['gas', 'luft'], ['abstand', 'weit', 'leer', 'platz', 'zwischenraum'], ['dicht', 'nahe', 'eng', 'kein platz', 'kaum platz']] },
  { typ: 'single', frage: 'Aus 1 Liter Wasser wird beim Verdampfen ungefähr wie viel Wasserdampf (bei 100 °C)?', optionen: ['*etwa 1700 Liter', 'etwa 2 Liter', 'etwa 17 Liter', 'genau 1 Liter'] }
]);
U('aenderungen', P3, 1, 'Schmelzen und Verdampfen', [
  { typ: 'platzieren', frage: 'Setze die vier Begriffe an die richtige Stelle.', breit: true, bild: Z4, ziele: [zz('schmelzen', 'Schmelzen'), zz('erstarren', 'Erstarren'), zz('verdampfen', 'Verdampfen'), zz('kondensieren', 'Kondensieren')] },
  { typ: 'single', frage: 'Was passiert beim Schmelzen?', optionen: ['*Ein fester Stoff wird flüssig.', 'Ein flüssiger Stoff wird fest.', 'Ein Gas wird flüssig.', 'Ein Stoff verschwindet.'] }
]);
U('aenderungen', P3, 2, 'Alle sechs Übergänge', [
  { typ: 'platzieren', frage: 'Setze alle sechs Begriffe an die richtige Stelle.', breit: true, bild: Z6, ziele: [zz('schmelzen', 'Schmelzen'), zz('erstarren', 'Erstarren'), zz('verdampfen', 'Verdampfen'), zz('kondensieren', 'Kondensieren'), zz('sublimieren', 'Sublimieren'), zz('resublimieren', 'Resublimieren')] },
  { typ: 'zuordnen', frage: 'Welcher Übergang ist das?', paare: [['Raureif an einem kalten Morgen', 'Resublimieren'], ['Butter in der heissen Pfanne', 'Schmelzen'], ['Die Brille beschlägt', 'Kondensieren'], ['Eiswürfel entstehen im Gefrierfach', 'Erstarren'], ['Trockeneis «raucht»', 'Sublimieren']] }
]);
U('aenderungen', P3, 3, 'Schmelz- und Siedetemperatur', [
  { typ: 'beschriften', frage: 'Beschrifte die sechs Übergänge.', breit: true, bild: Z6, ziele: [zz('schmelzen', 'Schmelzen'), zz('erstarren', 'Erstarren/Gefrieren'), zz('verdampfen', 'Verdampfen/Verdunsten/Sieden'), zz('kondensieren', 'Kondensieren/Kondensation/Verflüssigen'), zz('sublimieren', 'Sublimieren/Sublimation'), zz('resublimieren', 'Resublimieren/Resublimation/Desublimieren/Deposition')] },
  { typ: 'kategorie', frage: 'In welchem Zustand ist der Stoff bei 20 °C?', kategorien: ['fest', 'flüssig', 'gasförmig'], items: [['Alkohol (schmilzt bei −114 °C, siedet bei 78 °C)', 'flüssig'], ['Eisen (schmilzt bei 1538 °C)', 'fest'], ['Sauerstoff (schmilzt bei −219 °C, siedet bei −183 °C)', 'gasförmig'], ['Quecksilber (schmilzt bei −39 °C, siedet bei 357 °C)', 'flüssig'], ['Kochsalz (schmilzt bei 801 °C)', 'fest']] }
]);
U('diffusion', P4, 1, 'Tinte im Wasser', [
  { typ: 'single', frage: 'Ein Tropfen Tinte färbt nach einer Weile das ganze Wasser – ohne Umrühren. Warum?', svg: tinte(), optionen: ['*Die Teilchen bewegen sich ständig und mischen sich von selbst.', 'Die Tinte wird vom Wasser aufgefressen.', 'Die Tintenteilchen werden immer grösser.', 'Das Glas wackelt.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Diffusion ist die selbständige Durchmischung von Stoffen.', true], ['Diffusion gibt es nur in Flüssigkeiten.', false, 'Auch in Gasen, z. B. wenn sich ein Duft im Zimmer verteilt.'], ['Für die Diffusion muss man umrühren.', false, 'Die Teilchen mischen sich durch ihre eigene Bewegung.']] }
]);
U('diffusion', P4, 2, 'Warm oder kalt?', [
  { typ: 'single', frage: 'Du hängst je einen Teebeutel in heisses und in kaltes Wasser. Wo färbt sich das Wasser schneller?', optionen: ['*im heissen Wasser', 'im kalten Wasser', 'in beiden gleich schnell', 'in keinem'] },
  { typ: 'kategorie', frage: 'Ist das Diffusion?', kategorien: ['Diffusion', 'keine Diffusion'], items: [['Parfümduft verteilt sich im Zimmer.', 'Diffusion'], ['Der Wind weht Blätter über die Strasse.', 'keine Diffusion'], ['Ein Teebeutel färbt ruhendes Wasser.', 'Diffusion'], ['Du rührst Kakao mit dem Löffel um.', 'keine Diffusion'], ['Grillduft zieht bis zum Nachbarn.', 'Diffusion']] }
]);
U('diffusion', P4, 3, 'Ein Experiment planen', [
  { typ: 'offen', frage: 'Plane ein Experiment, das zeigt: Diffusion geht bei Wärme schneller. Beschreibe Material, Vorgehen und erwartetes Ergebnis.', muster: 'Material: zwei gleiche Gläser, kaltes und heisses Wasser, Tinte oder Lebensmittelfarbe, Uhr. Vorgehen: In beide Gläser gleich viel Wasser füllen, eines kalt, eines heiss. Gleichzeitig je einen Tropfen Farbe hineingeben, nicht umrühren. Beobachten und die Zeit messen. Ergebnis: Im heissen Wasser verteilt sich die Farbe schneller, weil sich die Teilchen schneller bewegen.', stichworte: [['zwei', 'beide', 'gleich'], ['heiss', 'warm'], ['kalt'], ['tropfen', 'tinte', 'farbe', 'teebeutel'], ['nicht umrühren', 'ohne umrühren', 'zeit', 'uhr', 'beobacht'], ['schneller']] },
  { typ: 'single', frage: 'Warum darf man in deinem Experiment nicht umrühren?', optionen: ['*Sonst misst man nicht mehr die Eigenbewegung der Teilchen.', 'Weil der Löffel heiss wird.', 'Weil die Farbe sonst verschwindet.', 'Umrühren ist im Labor verboten.'] }
]);
U('loesen', P5, 1, 'Wo ist der Zucker?', [
  { typ: 'single', frage: 'Du löst Zucker in Wasser. Was passiert mit dem Zucker?', svg: loesen(), svgBreit: true, optionen: ['*Die Zuckerteilchen verteilen sich zwischen den Wasserteilchen.', 'Der Zucker verschwindet ganz.', 'Der Zucker wird zu Wasser.', 'Der Zucker sinkt unsichtbar auf den Boden.'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Gelösten Zucker kann man noch schmecken.', true], ['Beim Eindampfen bekommt man den Zucker zurück.', true], ['Zuckerwasser ist ein Reinstoff.', false, 'Es ist eine Lösung, also ein Gemisch.']] }
]);
U('loesen', P5, 2, 'Weniger als 100 ml', [
  { typ: 'single', frage: 'Du mischst 50 ml Wasser mit 50 ml Alkohol. Wie viel Flüssigkeit erhältst du?', optionen: ['*etwas weniger als 100 ml', 'genau 100 ml', 'mehr als 100 ml', 'genau 50 ml'] },
  { typ: 'luecke', frage: 'Erkläre mit dem Modellversuch.', svg: erbsenSenf(), svgBreit: true, text: 'Die Erbsen stehen für die {{*grösseren|kleineren}} Teilchen, die Senfkörner für die {{*kleineren|grösseren}} Teilchen. Beim Mischen rutschen die kleinen Teilchen in die {{*Lücken|Teilchen}} zwischen den grossen. Darum ist das Volumen des Gemischs {{*kleiner|grösser}} als die Summe.' }
]);
U('loesen', P5, 3, 'Schneller lösen', [
  { typ: 'multi', frage: 'Wie löst sich ein Zuckerwürfel schneller auf?', optionen: ['*in warmem statt kaltem Wasser', '*wenn man umrührt', '*wenn man den Würfel zerdrückt', 'wenn man das Glas in den Kühlschrank stellt'] },
  { typ: 'offen', frage: 'Erkläre mit dem Teilchenmodell, warum sich Zucker in heissem Tee schneller löst als in kaltem.', muster: 'Im heissen Tee bewegen sich die Wasserteilchen schneller. Sie stossen öfter und stärker an den Zucker und lösen die Zuckerteilchen schneller heraus. Auch die gelösten Zuckerteilchen bewegen sich schneller weg und verteilen sich rascher im Tee.', stichworte: [['teilchen'], ['schneller', 'rascher'], ['bewegen', 'bewegung'], ['stoss', 'herauslösen', 'lösen', 'verteilen', 'weg']] }
]);
U('ausdehnung', P6, 1, 'Wärme braucht Platz', [
  { typ: 'single', frage: 'Was passiert mit den Teilchen, wenn ein Metallstab erwärmt wird?', svg: ausdehnung(), svgBreit: true, optionen: ['*Sie schwingen stärker und ihr Abstand wird grösser.', 'Sie werden grösser.', 'Es kommen neue Teilchen dazu.', 'Sie werden kleiner.'] },
  { typ: 'kategorie', frage: 'Dehnt sich etwas aus oder zieht es sich zusammen?', kategorien: ['dehnt sich aus', 'zieht sich zusammen'], items: [['Ein Ballon liegt in der Sonne.', 'dehnt sich aus'], ['Eine Brücke kühlt in der Winternacht ab.', 'zieht sich zusammen'], ['Die Flüssigkeit im Thermometer wird warm.', 'dehnt sich aus'], ['Ein heisser Kochtopf kühlt ab.', 'zieht sich zusammen']] }
]);
U('ausdehnung', P6, 2, 'Ausdehnung im Alltag', [
  { typ: 'zuordnen', frage: 'Welche Erklärung passt?', paare: [['Brücken haben Dehnungsfugen.', 'Im Sommer wird die Brücke länger.'], ['Stromleitungen hängen im Sommer tiefer durch.', 'Die warmen Drähte sind länger.'], ['Im Thermometer steigt die Flüssigkeit.', 'Die erwärmte Flüssigkeit braucht mehr Platz.'], ['Ein schlaffer Ballon wird in der Sonne prall.', 'Die warmen Gasteilchen bewegen sich schneller und drücken stärker.']] },
  { typ: 'single', frage: 'Ein Deckel klemmt auf einem Konfitürenglas. Was hilft?', optionen: ['*den Metalldeckel unter heisses Wasser halten', 'das Glas in den Kühlschrank stellen', 'den Deckel mit Eis kühlen', 'nichts – das ist unmöglich'] }
]);
U('ausdehnung', P6, 3, 'Das seltsame Wasser', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Wasser dehnt sich beim Gefrieren aus.', true], ['Eis ist schwerer als gleich viel Wasser und sinkt.', false, 'Eis braucht mehr Platz und ist darum leichter als gleich viel Wasser – es schwimmt.'], ['Eine volle Glasflasche Wasser im Tiefkühler kann platzen.', true]] },
  { typ: 'offen', frage: 'Im Winter friert ein See zu. Erkläre, warum die Fische trotzdem überleben können.', muster: 'Wasser verhält sich besonders (Anomalie): Es ist bei 4 °C am schwersten und sinkt nach unten. Eis ist leichter als Wasser und schwimmt oben. Die Eisschicht oben schützt den See wie ein Deckel vor der Kälte. Am Grund bleibt das Wasser etwa 4 °C warm, dort können die Fische überleben.', stichworte: [['4 °c', '4°c', 'vier grad', '4 grad'], ['schwimmt', 'oben', 'leichter'], ['grund', 'unten', 'boden', 'tief'], ['schütz', 'deckel', 'isolier', 'nicht ganz']] }
]);
})();
