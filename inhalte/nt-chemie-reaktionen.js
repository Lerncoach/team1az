/* ZoPAmP – Natur und Technik › Chemie › Chemische Reaktionen
   Eigenschaften (Theorie), Energie (3×3), Fotosynthese (3×3), Elemente und Daltons Atommodell (3×3).
   Die beiden Periodensystem-Ordner werden in nt-chemie-pse.js gefüllt. */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const reakt = nt.themen.find(t => t.id === 'chemie').unterkapitel.find(t => t.id === 'reaktionen');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const eigen = { id: 'eigenschaften', titel: 'Eigenschaften von chemischen Reaktionen', aufgaben: [] };
const pseT = { id: 'periodensystem', titel: 'Das Periodensystem', aufgaben: [] };
const energie = { id: 'energie', titel: 'Energie bei chemischen Reaktionen', niveaus: NIV, aufgaben: [] };
const foto = { id: 'fotosynthese', titel: 'Fotosynthese', niveaus: NIV, aufgaben: [] };
const dalton = { id: 'dalton', titel: 'Elemente und Daltons Atommodell', niveaus: NIV, aufgaben: [] };
const pseA = { id: 'pse-uebungen', titel: 'Das Periodensystem – Übungen', niveaus: NIV, aufgaben: [] };
reakt.unterkapitel = [eigen, pseT, energie, foto, dalton, pseA];
const { GL, GLANZ } = window.ZoPAmPChemie;
const kurz = (tabs) => ({ titel: 'Das Wichtigste in Kürze', tabs });

/* ---------- Zeichnungen: Reaktionen ---------- */
const box = (inhalt, name, w = 320, h = 220) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}"><rect width="${w}" height="${h}" rx="8" fill="#f6f3ec"/>${inhalt}</svg>`;
const pfeil = (x1, y, x2, f = '#111') => `<path d="M${x1} ${y}H${x2 - 10}" stroke="${f}" stroke-width="4"/><path d="M${x2 - 12} ${y - 9}L${x2} ${y}L${x2 - 12} ${y + 9}Z" fill="${f}"/>`;
const becher = (x, y, fl, extra = '') => `<path d="M${x} ${y}h70v86q0 5-5 5h-60q-5 0-5-5z" ${GL}/><path d="M${x + 2} ${y + 40}h66v44q0 4-4 4h-58q-4 0-4-4z" fill="${fl}" opacity=".9"/>${extra}${GLANZ(`M${x + 9} ${y + 8}v70`)}`;
function eisenSchwefel() {
  let o = ''; for (let k = 0; k < 60; k++) o += `<circle cx="${40 + (k * 37) % 70}" cy="${150 - (k * 11) % 40 - (k % 7)}" r="2.2" fill="#555"/>`;
  return `<svg viewBox="0 0 640 230" role="img" aria-label="Eisen und Schwefel reagieren zu Eisensulfid"><rect width="640" height="230" rx="8" fill="#f6f3ec"/>
    <path d="M30 170q45-60 90 0z" fill="#8f8f8f"/>${o}<text x="75" y="200" text-anchor="middle" class="gh-t">Eisen</text><text x="75" y="216" text-anchor="middle" class="ab-s">grau, magnetisch</text>
    <text x="150" y="150" class="gh-t" style="font-size:28px">+</text><path d="M180 170q45-60 90 0z" fill="#f2d33a" stroke="#c9a800"/><text x="225" y="200" text-anchor="middle" class="gh-t">Schwefel</text><text x="225" y="216" text-anchor="middle" class="ab-s">gelb, nicht magnetisch</text>
    ${pfeil(300, 140, 420)}<text x="360" y="124" text-anchor="middle" class="lb-t">erhitzen</text><path d="M340 102q-8 14 0 18h40q8-4 0-18" fill="#e8661f" opacity=".7"/>
    <path d="M460 170q20-62 70-58t56 58z" fill="#2b2b2b"/><path d="M490 132l20-8 14 10" stroke="#555" fill="none"/><text x="525" y="200" text-anchor="middle" class="gh-t">Eisensulfid</text><text x="525" y="216" text-anchor="middle" class="ab-s">schwarz, nicht magnetisch</text>
    <text x="150" y="40" class="lb-t">Edukte (Ausgangsstoffe)</text><text x="460" y="40" class="lb-t">Produkt (neuer Stoff)</text></svg>`;
}
const ZEICHEN = [
  ['Farbänderung', box(`${becher(40, 70, '#e0b800')}${pfeil(124, 120, 190)}${becher(200, 70, '#3f9a52')}`, 'Farbänderung'), 'Ein Stoff ändert seine Farbe – z. B. ein Apfel wird braun oder Kupfer wird grün.'],
  ['Gas entsteht', box(`${becher(120, 70, '#cfe8f0', [[140, 140], [160, 128], [150, 112], [172, 100], [138, 96], [165, 80], [148, 64], [160, 46], [142, 30]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${4 + k % 3}" fill="none" stroke="#4f6b78" stroke-width="2"/>`).join(''))}`, 'Gasentwicklung'), 'Es bilden sich **Bläschen**, es zischt oder schäumt – z. B. bei einer Brausetablette.'],
  ['Licht und Wärme', box(`<path d="M160 30q-50 70-30 130h60q20-60-30-130z" fill="#e8661f"/><path d="M160 80q-24 40-14 80h28q10-40-14-80z" fill="#ffd23f"/><rect x="120" y="160" width="80" height="16" rx="4" fill="#7a5a3a"/>${[[90, 70], [230, 70], [70, 130], [250, 130]].map(([x, y]) => `<path d="M${x} ${y}l${x < 160 ? -20 : 20} -6" stroke="#f5b400" stroke-width="4" stroke-linecap="round"/>`).join('')}`, 'Licht und Wärme'), 'Es wird **hell oder heiss** – oder kälter. Bei jeder Reaktion wird Energie umgesetzt.'],
  ['Geruch', box(`${becher(60, 80, '#c98a3a')}<path d="M150 90q20-20 0-40t0-40M180 96q20-20 0-40t0-40M210 90q20-20 0-40t0-40" stroke="#7a4fa0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`, 'Geruch'), 'Es riecht plötzlich anders – z. B. beim Backen oder wenn Milch sauer wird.'],
  ['Fester Stoff fällt aus', box(`${becher(120, 70, '#e8f3f6', `<path d="M124 146h62v8q0 4-4 4h-54q-4 0-4-4z" fill="#fff" stroke="#b9b2a5"/>${Array.from({ length: 18 }, (_, k) => `<circle cx="${130 + (k * 23) % 52}" cy="${116 + (k * 7) % 26}" r="2" fill="#bdb6a8"/>`).join('')}`)}<path d="M100 50l20 22" stroke="#4f6b78" stroke-width="3"/><path d="M96 40l8 14" stroke="#d42a1f" stroke-width="6" stroke-linecap="round"/>`, 'Niederschlag'), 'In einer klaren Lösung bildet sich plötzlich ein **fester Stoff** (Niederschlag), der zu Boden sinkt.']
];
function kerze() {
  return box(`<rect x="130" y="110" width="60" height="96" rx="4" fill="#f6efd9" stroke="#c9bc96"/><path d="M160 110v-12" stroke="#333" stroke-width="3"/><path d="M160 40q-22 34-10 58h20q12-24-10-58z" fill="#e8661f"/><path d="M160 64q-10 18-5 34h10q5-16-5-34z" fill="#ffd23f"/>
    <path d="M150 30q-10-14 4-26M172 28q8-12-2-22" stroke="#999" stroke-width="3" fill="none" opacity=".6"/><text x="30" y="40" class="lb-t">Sauerstoff</text>${pfeil(40, 54, 136, '#3b6fd8')}<text x="210" y="24" class="lb-t">Kohlenstoffdioxid</text><text x="210" y="40" class="lb-t">+ Wasserdampf</text>`, 'Brennende Kerze');
}
function nagel() {
  return box(`<path d="M40 100h200l10 10-10 10H40z" fill="#9a9a9a" stroke="#555"/><rect x="24" y="88" width="16" height="44" rx="3" fill="#8a8a8a" stroke="#555"/>${[[120, 106, 9], [150, 112, 7], [176, 104, 10], [204, 110, 6], [96, 112, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a0522d" opacity=".85"/>`).join('')}
    <text x="40" y="60" class="lb-t">Eisen + Sauerstoff + Wasser → Rost</text><path d="M40 160q30 20 60 0t60 0t60 0" stroke="#79c0d6" stroke-width="4" fill="none"/>`, 'Rostender Nagel');
}
function brause() {
  return box(`<path d="M110 50h100v140q0 8-8 8h-84q-8 0-8-8z" ${GL}/><path d="M112 90h96v98q0 8-8 8h-80q-8 0-8-8z" fill="#f4d58a" opacity=".85"/><ellipse cx="160" cy="186" rx="28" ry="6" fill="#fff" stroke="#ccc"/>
    ${Array.from({ length: 22 }, (_, k) => `<circle cx="${130 + (k * 29) % 62}" cy="${180 - (k * 13) % 90}" r="${2 + k % 3}" fill="#fff" stroke="#c9a85a"/>`).join('')}<text x="226" y="70" class="lb-t">Gas</text><text x="226" y="86" class="lb-t">(Kohlenstoff-</text><text x="226" y="102" class="lb-t">dioxid)</text>`, 'Brausetablette');
}
function apfel() {
  return box(`<path d="M100 70q-50 0-50 60t50 70q20 6 30-4q10 10 30 4q50-10 50-70t-50-60q-20 0-30 10q-10-10-30-10z" fill="#d93b2b"/><path d="M130 70q0-24 14-34" stroke="#6b4423" stroke-width="5" fill="none"/>
    <path d="M200 76q40 6 40 54t-40 64z" fill="#f3e6b8"/><path d="M204 84q34 8 34 46t-34 56" fill="#c98a3a" opacity=".55"/><text x="248" y="120" class="lb-t">wird</text><text x="248" y="136" class="lb-t">braun</text>`, 'Angeschnittener Apfel');
}
function waage(text) {
  const w = x => `<path d="M${x - 70} 186h140l8 20H${x - 78}z" fill="#e8e6e0" stroke="#6b6b6b"/><rect x="${x - 34}" y="190" width="68" height="13" rx="2" fill="#1d1d1f"/><text x="${x}" y="200" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10" fill="#e0a800">125,4 g</text><ellipse cx="${x}" cy="184" rx="50" ry="6" fill="#cfcfcf" stroke="#6b6b6b"/>
    <path d="M${x - 9} 90h18v20l20 46q3 8-6 8H${x - 25}q-9 0-6-8l20-46z" ${GL}/><rect x="${x - 11}" y="80" width="22" height="12" fill="#7a5a3a"/>`;
  return `<svg viewBox="0 0 520 230" role="img" aria-label="Massenerhaltung"><rect width="520" height="230" rx="8" fill="#f6f3ec"/>${w(130)}${w(390)}
    <path d="M122 150h16v14h-16z" fill="#555"/><path d="M380 150q10-12 20 0v14h-20z" fill="#a0522d"/><text x="130" y="40" text-anchor="middle" class="gh-t">vorher</text><text x="390" y="40" text-anchor="middle" class="gh-t">nachher</text>${pfeil(214, 130, 306)}<text x="260" y="114" text-anchor="middle" class="lb-t">${text}</text></svg>`;
}

/* ---------- Eigenschaften (Theorie) ---------- */
eigen.einleitung = {
  titel: 'Eigenschaften von chemischen Reaktionen',
  text: 'Bei einer **chemischen Reaktion** entstehen aus den Ausgangsstoffen **neue Stoffe mit neuen Eigenschaften**. Dabei wird immer auch **Energie** umgesetzt.',
  tabs: [
    { titel: 'Neue Stoffe', exponate: [
      { typ: 'bild', svg: eisenSchwefel(), text: 'Erhitzt man Eisen und Schwefel, entsteht **Eisensulfid**: ein schwarzer Stoff, der nicht mehr magnetisch ist – ein ganz neuer Stoff.' },
      { typ: 'bloecke', bloecke: [
        { tabelle: { kopf: ['Begriff', 'Bedeutung'], zeilen: [
          ['**Edukte**', 'die Ausgangsstoffe, die miteinander reagieren'], ['**Produkte**', 'die neuen Stoffe, die entstehen'], ['**Wortgleichung**', 'Eisen + Schwefel → Eisensulfid. Der Pfeil bedeutet «reagiert zu».']
        ] } },
        { merke: 'Woran erkennst du eine chemische Reaktion? Es entsteht ein **neuer Stoff mit neuen Eigenschaften** – und es wird **Energie** abgegeben oder aufgenommen.' }
      ]}
    ]},
    { titel: 'Erkennungszeichen', exponate: [
      { typ: 'galerie', titel: 'Hinweise auf eine Reaktion', items: ZEICHEN.map(([titel, svg, text]) => ({ titel, svg, text })) },
      { typ: 'bloecke', bloecke: [{ merke: 'Vorsicht: Ein Hinweis allein ist noch kein Beweis! Auch kochendes Wasser bildet Bläschen – aber es entsteht kein neuer Stoff.' }] }
    ]},
    { titel: 'Reaktionen im Alltag', exponate: [
      { typ: 'umschalter', titel: 'Chemie zu Hause', optionen: [
        { knopf: 'Kerze', svg: kerze(), text: ['**Wachs + Sauerstoff → Kohlenstoffdioxid + Wasser**', 'Erkennungszeichen: Licht und Wärme.'] },
        { knopf: 'Rostender Nagel', svg: nagel(), text: ['**Eisen + Sauerstoff + Wasser → Rost**', 'Erkennungszeichen: Farbänderung. Rost ist brüchig – ein neuer Stoff. Diese Reaktion läuft sehr langsam ab.'] },
        { knopf: 'Brausetablette', svg: brause(), text: ['**Zitronensäure + Natron → … + Kohlenstoffdioxid**', 'Erkennungszeichen: Gasbläschen. Das Wasser wird dabei sogar etwas kälter.'] },
        { knopf: 'Apfel', svg: apfel(), text: ['Stoffe im Apfel reagieren mit dem **Sauerstoff** der Luft.', 'Erkennungszeichen: Farbänderung. Zitronensaft bremst die Reaktion.'] }
      ]}
    ]},
    { titel: 'Masse und Energie', exponate: [
      { typ: 'bild', svg: waage('Reaktion im geschlossenen Gefäss'), text: '**Massenerhaltung:** In einem geschlossenen Gefäss bleibt die Masse bei einer Reaktion gleich. Es geht nichts verloren – die Stoffe werden nur umgebaut. Das zeigte Antoine Lavoisier im 18. Jahrhundert.' },
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['', 'exotherm', 'endotherm'], zeilen: [
        ['Energie wird …', '**abgegeben** (z. B. als Wärme oder Licht)', '**aufgenommen** (z. B. Wärme oder Licht muss zugeführt werden)'], ['Beispiele', 'Verbrennung, Rosten, Taschenwärmer', 'Fotosynthese, Backen, Brausetablette']
      ] } }] }
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Exotherme und endotherme Reaktion', url: 'https://studyflix.de/physik-schueler/exotherme-und-endotherme-reaktion-1154' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Energiediagramm', url: 'https://studyflix.de/physik-schueler/energiediagramm-9400' }
    ]}]}
  ]
};

/* ---------- Energie ---------- */
function ediag(exo, beschriftet) {
  const yE = exo ? 160 : 220, yP = exo ? 235 : 130, yS = 60;
  const d = `M60 ${yE}H140C190 ${yE} 185 ${yS} 215 ${yS}S245 ${yP} 290 ${yP}H390`;
  return `<svg viewBox="0 0 420 300" role="img" aria-label="Energiediagramm ${exo ? 'exotherm' : 'endotherm'}"><rect width="420" height="300" rx="8" fill="#fbfaf6"/>
    <path d="M40 280V24M40 280H404" stroke="#111" stroke-width="2"/><path d="M34 30l6-12 6 12z M398 274l12 6-12 6z" fill="#111"/>
    <text x="22" y="150" class="ab-s" transform="rotate(-90 22 150)" text-anchor="middle">Energie</text><text x="400" y="296" class="ab-s" text-anchor="end">Reaktionsverlauf</text>
    <path d="${d}" fill="none" stroke="#d42a1f" stroke-width="4"/>
    <path d="M150 ${yE}V${yS + 4}" stroke="#7a4fa0" stroke-width="2.5" stroke-dasharray="5 3"/><path d="M144 ${yS + 14}l6-10 6 10z" fill="#7a4fa0"/><path d="M140 ${yS}H260" stroke="#999" stroke-dasharray="3 3"/>
    <path d="M360 ${yE}V${yP}" stroke="${exo ? '#e8661f' : '#3b6fd8'}" stroke-width="3"/><path d="M354 ${exo ? yP - 12 : yP + 12}l6 ${exo ? 12 : -12} 6 ${exo ? -12 : 12}z" fill="${exo ? '#e8661f' : '#3b6fd8'}"/><path d="M140 ${yE}H372" stroke="#999" stroke-dasharray="3 3"/>
    ${beschriftet ? `<text x="70" y="${yE - 10}" class="lb-t">Edukte</text><text x="300" y="${yP - 10}" class="lb-t">Produkte</text><text x="160" y="${(yE + yS) / 2}" class="lb-t">Aktivierungsenergie</text><text x="352" y="${(yE + yP) / 2}" class="lb-t" text-anchor="end">${exo ? 'abgegebene' : 'aufgenommene'} Energie</text>` : ''}</svg>`;
}
const EP = exo => { const yE = exo ? 160 : 220, yP = exo ? 235 : 130; return { edukte: [22, yE / 3], produkte: [80, yP / 3], aktiv: [35.7, (60 + (yE - 60) * 0.35) / 3], energie: [85.7, (yE + yP) / 6] }; };
const ez = (exo, k, name) => { const p = EP(exo)[k]; return { name, x: p[0], y: p[1], s: p[0] > 60 ? 'l' : 'r' }; };
energie.einleitung = kurz([{ titel: 'Energie', exponate: [
  { typ: 'bloecke', bloecke: ['Jede chemische Reaktion setzt Energie um. Wird Energie **frei**, ist die Reaktion **exotherm**. Muss Energie **zugeführt** werden, ist sie **endotherm**.', { merke: 'Die meisten Reaktionen brauchen einen «Anstoss» – die **Aktivierungsenergie**. Ein Streichholz brennt erst, wenn man es reibt; Holz erst, wenn man es anzündet.' }] },
  { typ: 'umschalter', titel: 'Das Energiediagramm', optionen: [{ knopf: 'exotherm', svg: ediag(true, true), text: 'Die Produkte haben **weniger** Energie als die Edukte. Der Unterschied wird abgegeben, z. B. als Wärme.' }, { knopf: 'endotherm', svg: ediag(false, true), text: 'Die Produkte haben **mehr** Energie als die Edukte. Die Energie muss ständig zugeführt werden.' }] }
]}]);
const U = (kap, slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-che-${kap}-${slug}-${niveau}`, fach: 'nt', kapitel: `chemie/reaktionen/${kap}`, thema, niveau, titel, art: 'Übung', fragen });
const E1 = 'Exotherm oder endotherm?', E2 = 'Aktivierungsenergie und Energiediagramm', E3 = 'Energie aus Reaktionen im Alltag';
U('energie', 'exoendo', E1, 1, 'Wärme abgeben oder aufnehmen', [
  { typ: 'kategorie', frage: 'Exotherm oder endotherm?', kategorien: ['exotherm', 'endotherm'], items: [['Ein Lagerfeuer brennt.', 'exotherm'], ['Eine Pflanze betreibt Fotosynthese.', 'endotherm'], ['Ein Taschenwärmer wird warm.', 'exotherm'], ['Ein Kuchen backt im Ofen.', 'endotherm'], ['Eine Kerze brennt.', 'exotherm']] },
  { typ: 'single', frage: 'Was bedeutet «exotherm»?', optionen: ['*Bei der Reaktion wird Energie abgegeben.', 'Bei der Reaktion wird Energie aufgenommen.', 'Die Reaktion läuft nur draussen ab.', 'Bei der Reaktion entsteht kein neuer Stoff.'] }
]);
U('energie', 'exoendo', E1, 2, 'Die Brausetablette', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wenn sich eine Brausetablette auflöst, wird das Wasser etwas kälter. Die Reaktion ist endotherm.', true], ['Bei einer exothermen Reaktion wird die Umgebung kälter.', false, 'Sie wird wärmer, weil Energie abgegeben wird.'], ['Endotherme Reaktionen hören auf, wenn man keine Energie mehr zuführt.', true]] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Beim Verbrennen von Holz wird Energie {{*abgegeben|aufgenommen}}. Die Reaktion ist {{*exotherm|endotherm}}. Beim Backen muss der Ofen ständig heizen. Die Reaktionen im Teig sind {{*endotherm|exotherm}}.' }
]);
U('energie', 'exoendo', E1, 3, 'Thermometer im Becherglas', [
  { typ: 'zahl', frage: 'Bei einem Versuch steigt die Temperatur in einem Becherglas von 21 °C auf 34 °C. Um wie viele Grad wird es wärmer?', antwort: 13, einheit: '°C' },
  { typ: 'single', frage: 'Was folgerst du aus dem Versuch?', optionen: ['*Die Reaktion ist exotherm.', 'Die Reaktion ist endotherm.', 'Es fand keine Reaktion statt.', 'Das Thermometer ist kaputt.'] },
  { typ: 'offen', frage: 'Bei einer Reaktion in einem Becherglas sinkt die Temperatur von 20 °C auf 12 °C. Erkläre, woher die Reaktion ihre Energie nimmt.', muster: 'Die Reaktion ist endotherm: Sie nimmt Energie auf. Diese Energie holt sie sich als Wärme aus der Umgebung – aus dem Wasser, dem Glas und der Luft. Darum wird es im Becherglas kälter.', stichworte: [['endotherm', 'aufgenommen', 'nimmt'], ['umgebung', 'wasser', 'glas', 'luft'], ['wärme'], ['kälter', 'sinkt', 'abkühl']] }
]);
U('energie', 'diagramm', E2, 1, 'Der Anstoss', [
  { typ: 'single', frage: 'Ein Streichholz brennt erst, wenn man es an der Reibfläche reibt. Wie nennt man die Energie, die es zum Start braucht?', optionen: ['*Aktivierungsenergie', 'Bewegungsenergie', 'Lageenergie', 'Endenergie'] },
  { typ: 'platzieren', frage: 'Setze die Begriffe ins Energiediagramm einer exothermen Reaktion.', bild: ediag(true, false), ziele: [ez(true, 'edukte', 'Edukte'), ez(true, 'produkte', 'Produkte'), ez(true, 'aktiv', 'Aktivierungsenergie')] }
]);
U('energie', 'diagramm', E2, 2, 'Diagramme deuten', [
  { typ: 'zuordnen', frage: 'Welches Diagramm passt?', svgBreit: true, svg: `<svg viewBox="0 0 860 300" role="img" aria-label="Zwei Energiediagramme">${ediag(true, false).replace(/^<svg[^>]*>|<\/svg>$/g, '')}<g transform="translate(440 0)">${ediag(false, false).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><text x="400" y="24" class="gh-t" fill="#d42a1f">A</text><text x="840" y="24" class="gh-t" fill="#d42a1f">B</text></svg>`, paare: [['Diagramm A', 'exotherm'], ['Diagramm B', 'endotherm']] },
  { typ: 'platzieren', frage: 'Beschrifte das Diagramm einer endothermen Reaktion.', bild: ediag(false, false), ziele: [ez(false, 'edukte', 'Edukte'), ez(false, 'produkte', 'Produkte'), ez(false, 'aktiv', 'Aktivierungsenergie'), ez(false, 'energie', 'aufgenommene Energie')] }
]);
U('energie', 'diagramm', E2, 3, 'Warum brennt das Holz nicht von selbst?', [
  { typ: 'beschriften', frage: 'Beschrifte das Energiediagramm einer exothermen Reaktion.', bild: ediag(true, false), ziele: [ez(true, 'edukte', 'Edukte/Ausgangsstoffe/Holz und Sauerstoff'), ez(true, 'produkte', 'Produkte/Endstoffe'), ez(true, 'aktiv', 'Aktivierungsenergie/Aktivierung/Startenergie'), ez(true, 'energie', 'abgegebene Energie/frei werdende Energie/Reaktionsenergie/Wärme/Energie')] },
  { typ: 'offen', frage: 'Holz und Sauerstoff reagieren exotherm. Trotzdem brennt ein Holzstapel nicht von selbst. Erkläre mit dem Energiediagramm.', muster: 'Vor der Reaktion liegt ein «Energieberg»: die Aktivierungsenergie. Erst wenn man das Holz anzündet, also Energie zuführt, kommen die Stoffe über diesen Berg. Danach liefert die Reaktion selbst genug Wärme, um weiterzubrennen – mehr Energie, als man hineingesteckt hat.', stichworte: [['aktivierung', 'anstoss', 'startenergie'], ['berg', 'hürde', 'schwelle'], ['zünd', 'zuführ', 'flamme', 'streichholz'], ['weiter', 'selbst', 'genug']] }
]);
U('energie', 'alltag', E3, 1, 'Energieformen bei Reaktionen', [
  { typ: 'zuordnen', frage: 'In welcher Form wird die Energie vor allem abgegeben?', paare: [['Feuerwerk', 'Licht und Schall'], ['Gasherd', 'Wärme'], ['Batterie im Handy', 'elektrische Energie'], ['Leuchtstab (Knicklicht)', 'Licht']] },
  { typ: 'single', frage: 'Woher hat dein Körper seine Energie?', optionen: ['*aus chemischen Reaktionen mit der Nahrung', 'nur aus der Sonne auf der Haut', 'aus der Luft, die man ausatmet', 'aus dem Wasser, das man trinkt'] }
]);
U('energie', 'alltag', E3, 2, 'Der Taschenwärmer', [
  { typ: 'reihenfolge', frage: 'Ein Taschenwärmer enthält Eisenpulver. Ordne den Ablauf.', items: ['Man nimmt den Wärmer aus der luftdichten Verpackung.', 'Sauerstoff aus der Luft gelangt an das Eisenpulver.', 'Eisen reagiert mit Sauerstoff – wie beim Rosten, nur viel schneller.', 'Die Reaktion gibt Wärme ab: Der Beutel wird warm.', 'Wenn das Eisen verbraucht ist, wird der Beutel kalt.'] },
  { typ: 'single', frage: 'Warum ist der Taschenwärmer in einer luftdichten Folie verpackt?', optionen: ['*Damit die Reaktion mit dem Sauerstoff nicht zu früh beginnt.', 'Damit er nicht nass wird.', 'Damit er schöner aussieht.', 'Damit das Eisen nicht schmilzt.'] }
]);
U('energie', 'alltag', E3, 3, 'Energie aus Stoffen', [
  { typ: 'tabelle', frage: 'Ergänze die Umwandlungen.', kopf: ['Vorgang', 'Energie vorher', 'Energie nachher'], zeilen: [['Holz verbrennt', 'chemische Energie', '[[Wärme/thermische Energie/Licht/Wärme und Licht]]'], ['Handy-Akku wird benutzt', '[[chemische Energie/chemisch]]', 'elektrische Energie'], ['Pflanze betreibt Fotosynthese', '[[Licht/Lichtenergie/Sonnenenergie/Strahlungsenergie]]', 'chemische Energie']] },
  { typ: 'offen', frage: 'Brennholz, Benzin und Nahrung nennt man «Energieträger». Erkläre, was damit gemeint ist.', muster: 'In diesen Stoffen ist chemische Energie gespeichert. Bei einer exothermen Reaktion – zum Beispiel beim Verbrennen oder bei der Verdauung und Atmung – wird diese Energie wieder frei und kann genutzt werden, etwa als Wärme oder Bewegung.', stichworte: [['gespeichert', 'enthalten', 'steckt'], ['chemisch'], ['verbrenn', 'reaktion', 'exotherm', 'atmung', 'verdau'], ['frei', 'abgegeben', 'nutz', 'wärme', 'bewegung']] }
]);

/* ---------- Fotosynthese ---------- */
function pflanze() {
  return `<svg viewBox="0 0 560 380" role="img" aria-label="Fotosynthese an einer Pflanze"><defs><linearGradient id="fs-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcdcec"/><stop offset="1" stop-color="#eef1e6"/></linearGradient><linearGradient id="fs-b" x1="0" x2="1"><stop offset="0" stop-color="#4f9a3a"/><stop offset="1" stop-color="#7fbf4f"/></linearGradient></defs>
    <rect width="560" height="380" rx="8" fill="url(#fs-h)"/><rect y="300" width="560" height="80" fill="#8a6a46"/>
    <circle cx="60" cy="60" r="30" fill="#ffcf2e"/>${Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5; return `<path d="M${60 + 36 * Math.cos(a)} ${60 + 36 * Math.sin(a)}L${60 + 46 * Math.cos(a)} ${60 + 46 * Math.sin(a)}" stroke="#f5b400" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
    <path d="M100 96L232 168M88 110L214 196" stroke="#f5b400" stroke-width="4" stroke-dasharray="10 6"/>
    <path d="M300 300V110" stroke="#4f7a32" stroke-width="10"/><path d="M300 200C250 150 190 160 180 200C220 230 270 220 300 200Z" fill="url(#fs-b)" stroke="#3f6f2a" stroke-width="2"/><path d="M300 170C350 110 420 120 430 160C390 200 330 200 300 170Z" fill="url(#fs-b)" stroke="#3f6f2a" stroke-width="2"/><path d="M300 115C280 80 300 50 320 46C330 80 318 104 300 115Z" fill="url(#fs-b)"/>
    <path d="M300 300l-30 40M300 300l28 46M300 300l-6 60M286 320l-30 10M314 330l30 6" stroke="#d8c7a6" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M308 350V230" stroke="#3b6fd8" stroke-width="5" stroke-dasharray="9 5"/><path d="M300 236l8-14 8 14z" fill="#3b6fd8"/>
    <path d="M80 240L196 206" stroke="#7a7a7a" stroke-width="5"/><path d="M186 198l14 7-12 10z" fill="#7a7a7a"/>
    <path d="M410 150L500 104" stroke="#3f9a52" stroke-width="5"/><path d="M494 96l14 2-8 12z" fill="#3f9a52"/>
    <g transform="translate(356 158)"><path d="M0 -12l10 6v12l-10 6-10-6v-12z" fill="#fff" stroke="#c98a3a" stroke-width="2.5"/></g></svg>`;
}
const PP = { licht: [28, 34], co2: [22, 59], o2: [82, 32], wasser: [55, 75], zucker: [63.6, 41.6] };
const fz = (k, name) => ({ name, x: PP[k][0], y: PP[k][1], s: PP[k][0] > 60 ? 'l' : 'r' });
foto.einleitung = kurz([{ titel: 'Fotosynthese', exponate: [
  { typ: 'bild', svg: pflanze(), text: 'Grüne Pflanzen bauen aus **Kohlenstoffdioxid** (aus der Luft) und **Wasser** (aus dem Boden) mit Hilfe von **Licht** **Traubenzucker** auf. Dabei entsteht **Sauerstoff**.' },
  { typ: 'bloecke', bloecke: [
    { merke: '**Kohlenstoffdioxid + Wasser → Traubenzucker + Sauerstoff** (mit Lichtenergie, im Blattgrün)' },
    { tabelle: { kopf: ['Wo?', 'Was passiert?'], zeilen: [['**Blätter**', 'In den **Chloroplasten** steckt der grüne Farbstoff **Chlorophyll**. Er fängt das Licht ein.'], ['**Spaltöffnungen**', 'Winzige Öffnungen an der Blattunterseite: Kohlenstoffdioxid kommt hinein, Sauerstoff geht hinaus.'], ['**Wurzeln**', 'Nehmen Wasser und Mineralstoffe aus dem Boden auf.']] } },
    'Die Fotosynthese ist **endotherm**: Lichtenergie wird als **chemische Energie** im Zucker gespeichert. Tiere und Menschen nutzen diese Energie, wenn sie Pflanzen essen.'
  ]},
  { typ: 'links', links: [{ art: 'Text + Video', quelle: 'studyflix', titel: 'Photosynthese einfach erklärt', url: 'https://studyflix.de/biologie-schueler/photosynthese-einfach-erklart-3827' }] }
]}]);
const F1 = 'Was die Pflanze braucht', F2 = 'Die Pflanze als Fabrik', F3 = 'Fotosynthese und Atmung';
const PF = pflanze();
U('fotosynthese', 'stoffe', F1, 1, 'Zutaten und Produkte', [
  { typ: 'kategorie', frage: 'Was braucht die Pflanze, was entsteht?', kategorien: ['braucht die Pflanze', 'entsteht'], items: [['Kohlenstoffdioxid', 'braucht die Pflanze'], ['Wasser', 'braucht die Pflanze'], ['Licht', 'braucht die Pflanze'], ['Traubenzucker', 'entsteht'], ['Sauerstoff', 'entsteht']] },
  { typ: 'single', frage: 'Welcher Farbstoff fängt das Licht ein?', optionen: ['*Chlorophyll (Blattgrün)', 'Hämoglobin', 'Melanin', 'Karotin'] }
]);
U('fotosynthese', 'stoffe', F1, 2, 'Die Wortgleichung', [
  { typ: 'luecke', frage: 'Ergänze die Wortgleichung der Fotosynthese.', text: '{{*Kohlenstoffdioxid|Sauerstoff|Stickstoff}} + {{*Wasser|Zucker|Erde}} → {{*Traubenzucker|Kohlenstoffdioxid|Salz}} + {{*Sauerstoff|Wasserstoff|Kohlenstoffdioxid}}' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Die Pflanze nimmt das Kohlenstoffdioxid aus der Luft auf.', true], ['Die Pflanze holt ihre Nahrung vor allem aus der Erde.', false, 'Sie baut ihren Zucker selbst aus Kohlenstoffdioxid und Wasser auf. Aus dem Boden kommen nur Wasser und Mineralstoffe.'], ['Ohne Licht findet keine Fotosynthese statt.', true]] }
]);
U('fotosynthese', 'stoffe', F1, 3, 'Die chemische Gleichung', [
  { typ: 'luecke', frage: 'So lautet die Gleichung mit Formeln. Ergänze.', text: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + {{*6|1|12}} O₂. CO₂ ist {{*Kohlenstoffdioxid|Kohlenstoffmonoxid|Sauerstoff}}, C₆H₁₂O₆ ist {{*Traubenzucker|Wasser|Kochsalz}}.' },
  { typ: 'zahl', frage: 'Wie viele Sauerstoffatome (O) stehen auf der linken Seite der Gleichung? (6 CO₂ + 6 H₂O)', antwort: 18, einheit: 'Atome' },
  { typ: 'offen', frage: 'Ein grosser Baum wiegt mehrere Tonnen. Woher stammt der grösste Teil dieser Masse?', muster: 'Der grösste Teil stammt aus dem Kohlenstoffdioxid der Luft und aus Wasser. Mit der Fotosynthese baut der Baum daraus Zucker und daraus Holz (z. B. Zellulose) auf. Aus dem Boden kommen nur Wasser und wenige Mineralstoffe – nicht die Erde selbst.', stichworte: [['kohlenstoffdioxid', 'co2', 'luft'], ['wasser'], ['fotosynthese', 'photosynthese', 'zucker'], ['nicht', 'kaum', 'wenig', 'mineral']] }
]);
U('fotosynthese', 'fabrik', F2, 1, 'Die Pflanze im Bild', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', breit: true, bild: PF, ziele: [fz('licht', 'Sonnenlicht'), fz('co2', 'Kohlenstoffdioxid'), fz('o2', 'Sauerstoff'), fz('wasser', 'Wasser')] }
]);
U('fotosynthese', 'fabrik', F2, 2, 'Woher, wohin?', [
  { typ: 'platzieren', frage: 'Setze alle Begriffe an die richtige Stelle.', breit: true, bild: PF, ziele: [fz('licht', 'Sonnenlicht'), fz('co2', 'Kohlenstoffdioxid'), fz('o2', 'Sauerstoff'), fz('wasser', 'Wasser'), fz('zucker', 'Traubenzucker')] },
  { typ: 'zuordnen', frage: 'Welcher Pflanzenteil macht was?', paare: [['Wurzel', 'nimmt Wasser und Mineralstoffe auf'], ['Spaltöffnungen', 'lassen Gase hinein und hinaus'], ['Chloroplasten', 'hier läuft die Fotosynthese ab'], ['Stängel', 'leitet das Wasser nach oben']] }
]);
U('fotosynthese', 'fabrik', F2, 3, 'Die Zuckerfabrik', [
  { typ: 'beschriften', frage: 'Beschrifte die Pfeile und das Symbol im Blatt.', breit: true, bild: PF, ziele: [fz('licht', 'Sonnenlicht/Licht/Lichtenergie/Sonnenenergie'), fz('co2', 'Kohlenstoffdioxid/CO2/Kohlendioxid'), fz('o2', 'Sauerstoff/O2'), fz('wasser', 'Wasser/H2O'), fz('zucker', 'Traubenzucker/Zucker/Glucose/Glukose')] },
  { typ: 'offen', frage: 'Warum sind die meisten Pflanzen grün und warum haben sie flache, breite Blätter?', muster: 'Pflanzen enthalten in den Blättern viel Chlorophyll. Dieser Farbstoff nimmt vor allem rotes und blaues Licht auf und wirft grünes Licht zurück – darum sehen Blätter grün aus. Flache, breite Blätter haben eine grosse Oberfläche. So fangen sie möglichst viel Licht ein und nehmen viel Kohlenstoffdioxid auf.', stichworte: [['chlorophyll', 'blattgrün'], ['grün', 'zurück', 'reflekt'], ['oberfläche', 'fläche', 'gross', 'breit'], ['licht']] }
]);
U('fotosynthese', 'atmung', F3, 1, 'Ein Kreislauf', [
  { typ: 'single', frage: 'Was brauchen Menschen und Tiere, das die Pflanzen bei der Fotosynthese herstellen?', optionen: ['*Sauerstoff und Nahrung', 'Kohlenstoffdioxid', 'Stickstoff', 'Wasserdampf'] },
  { typ: 'kategorie', frage: 'Fotosynthese oder Atmung?', kategorien: ['Fotosynthese', 'Atmung'], items: [['nimmt Kohlenstoffdioxid auf', 'Fotosynthese'], ['gibt Kohlenstoffdioxid ab', 'Atmung'], ['braucht Licht', 'Fotosynthese'], ['setzt Energie aus Zucker frei', 'Atmung']] }
]);
U('fotosynthese', 'atmung', F3, 2, 'Der Wasserpest-Versuch', [
  { typ: 'single', frage: 'Ein Zweig Wasserpest steht im Wasser unter einer Lampe. An den Blättern steigen Bläschen auf. Was für ein Gas ist das vor allem?', optionen: ['*Sauerstoff', 'Kohlenstoffdioxid', 'Wasserstoff', 'Stickstoff'] },
  { typ: 'tabelle', frage: 'Die Lampe wird immer weiter weggestellt. Ergänze: mehr oder weniger Bläschen?', kopf: ['Abstand der Lampe', 'Bläschen pro Minute'], zeilen: [['10 cm', '48'], ['30 cm', '[[weniger/weniger als 48]]'], ['Lampe aus', '[[keine/fast keine/0/kaum]]']] },
  { typ: 'single', frage: 'Was zeigt der Versuch?', optionen: ['*Je mehr Licht, desto mehr Fotosynthese.', 'Pflanzen brauchen kein Licht.', 'Die Lampe produziert die Bläschen.', 'Wasser kocht unter der Lampe.'] }
]);
U('fotosynthese', 'atmung', F3, 3, 'Gegenspieler', [
  { typ: 'luecke', frage: 'Die Zellatmung ist die Umkehrung der Fotosynthese. Ergänze.', text: 'Zellatmung: Traubenzucker + {{*Sauerstoff|Kohlenstoffdioxid}} → {{*Kohlenstoffdioxid|Sauerstoff}} + Wasser. Dabei wird Energie {{*frei|gebraucht}}. Die Zellatmung ist {{*exotherm|endotherm}}, die Fotosynthese {{*endotherm|exotherm}}.' },
  { typ: 'offen', frage: 'Auch Pflanzen atmen – Tag und Nacht. Warum geben sie trotzdem tagsüber mehr Sauerstoff ab, als sie verbrauchen?', muster: 'Tagsüber betreiben Pflanzen bei Licht Fotosynthese und stellen dabei viel mehr Sauerstoff her, als sie für ihre eigene Zellatmung brauchen. Den Überschuss geben sie an die Luft ab. In der Nacht fehlt das Licht, es gibt keine Fotosynthese – dann verbrauchen sie durch die Atmung etwas Sauerstoff.', stichworte: [['licht', 'tag', 'sonne'], ['mehr', 'überschuss', 'grösser'], ['atmung', 'verbrauch'], ['nacht', 'dunkel']] }
]);

/* ---------- Elemente und Daltons Atommodell ---------- */
const atom = (x, y, art, r = 14) => {
  const s = { H: ['#fbfbf8', '#333', 'dot'], O: ['#fbfbf8', '#333', ''], C: ['#222', '#222', ''], N: ['#fbfbf8', '#333', 'strich'], He: ['#e0b800', '#7a5c00', ''], Ne: ['#d42a1f', '#8e1b14', ''] }[art];
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${s[0]}" stroke="${s[1]}" stroke-width="2.5"/>${s[2] === 'dot' ? `<circle cx="${x}" cy="${y}" r="3.5" fill="#333"/>` : ''}${s[2] === 'strich' ? `<path d="M${x} ${y - r}V${y + r}" stroke="#333" stroke-width="2.5"/>` : ''}`;
};
function daltonSymbole() {
  return `<svg viewBox="0 0 560 150" role="img" aria-label="Daltons Zeichen für Elemente"><rect width="560" height="150" rx="8" fill="#f4ecd8"/>
    ${[['H', 'Wasserstoff'], ['O', 'Sauerstoff'], ['C', 'Kohlenstoff'], ['N', 'Stickstoff']].map(([a, n], k) => `${atom(70 + k * 140, 60, a, 24)}<text x="${70 + k * 140}" y="118" text-anchor="middle" class="gh-t">${n}</text>`).join('')}</svg>`;
}
function teilchenbild(art, x0 = 0) {
  const P = [[30, 30], [80, 26], [130, 36], [44, 84], [100, 80], [146, 96], [36, 136], [92, 132], [140, 146]];
  let o = `<rect x="${x0 + 6}" y="6" width="168" height="168" rx="6" fill="#fbfaf6" stroke="#4f6b78" stroke-width="2"/>`;
  P.forEach(([x, y], k) => {
    x += x0 + 6; y += 6;
    if (art === 'he') o += atom(x, y, 'He', 11);
    if (art === 'o2') o += atom(x - 9, y, 'O', 10) + atom(x + 9, y, 'O', 10);
    if (art === 'h2o') o += atom(x, y, 'O', 11) + atom(x - 14, y + 10, 'H', 7) + atom(x + 14, y + 10, 'H', 7);
    if (art === 'mix') o += k % 2 ? atom(x - 9, y, 'O', 10) + atom(x + 9, y, 'O', 10) : atom(x, y, 'He', 11);
  });
  return o;
}
const VIER = (reihe) => `<svg viewBox="0 0 ${reihe.length * 190} 200" role="img" aria-label="Teilchenbilder">${reihe.map((a, k) => `${teilchenbild(a, k * 190)}<text x="${k * 190 + 90}" y="194" text-anchor="middle" class="gh-t">${String.fromCharCode(65 + k)}</text>`).join('')}</svg>`;
function wasserReaktion() {
  const h2 = (x, y) => atom(x - 7, y, 'H', 8) + atom(x + 7, y, 'H', 8), o2 = (x, y) => atom(x - 9, y, 'O', 10) + atom(x + 9, y, 'O', 10), w = (x, y) => atom(x, y, 'O', 11) + atom(x - 14, y + 10, 'H', 7) + atom(x + 14, y + 10, 'H', 7);
  return `<svg viewBox="0 0 600 170" role="img" aria-label="Wasserstoff und Sauerstoff reagieren zu Wasser"><rect width="600" height="170" rx="8" fill="#f6f3ec"/>
    ${h2(60, 60)}${h2(60, 110)}<text x="110" y="92" class="gh-t" style="font-size:24px">+</text>${o2(170, 86)}${pfeil(220, 86, 330)}${w(400, 70)}${w(470, 100)}
    <text x="100" y="152" text-anchor="middle" class="lb-t">Wasserstoff + Sauerstoff</text><text x="440" y="152" text-anchor="middle" class="lb-t">Wasser</text></svg>`;
}
dalton.einleitung = kurz([{ titel: 'Elemente und Atome', exponate: [
  { typ: 'bloecke', bloecke: [
    'Ein **Element** ist ein Reinstoff, der sich chemisch **nicht weiter zerlegen** lässt, z. B. Sauerstoff, Eisen oder Gold. Heute kennt man 118 Elemente. Eine **Verbindung** besteht aus mehreren Elementen, die miteinander reagiert haben, z. B. Wasser aus Wasserstoff und Sauerstoff.',
    'Der englische Lehrer und Forscher **John Dalton** stellte Anfang des 19. Jahrhunderts eine neue Vorstellung vor: Alle Stoffe bestehen aus winzigen **Atomen**.'
  ]},
  { typ: 'bild', svg: daltonSymbole(), text: 'Dalton zeichnete für jedes Element ein eigenes Zeichen.' },
  { typ: 'karten', titel: 'Daltons Atommodell', karten: [
    { symbol: '1', vorne: 'Atome sind unteilbar', hinten: 'Alle Stoffe bestehen aus winzigen **Kugeln**, den Atomen. Sie lassen sich nicht weiter zerteilen.' },
    { symbol: '2', vorne: 'Ein Element – eine Atomsorte', hinten: 'Die Atome **eines Elements** sind alle gleich (gleiche Masse und Grösse).' },
    { symbol: '3', vorne: 'Verschiedene Elemente', hinten: 'Die Atome **verschiedener Elemente** unterscheiden sich in Masse und Grösse.' },
    { symbol: '4', vorne: 'Reaktion = Umbau', hinten: 'Bei einer chemischen Reaktion werden Atome **neu angeordnet**. Sie werden weder zerstört noch neu gebildet.' },
    { symbol: '5', vorne: 'Feste Zahlenverhältnisse', hinten: 'In einer Verbindung sind die Atome in einem **festen Zahlenverhältnis** verbunden.' }
  ]},
  { typ: 'bild', svg: wasserReaktion(), text: 'Bei der Reaktion werden die Atome neu verbunden. Vorher und nachher sind es gleich viele Atome – darum bleibt auch die Masse gleich.' },
  { typ: 'links', links: [{ art: 'Text + Video', quelle: 'studyflix', titel: 'Das Dalton-Atommodell', url: 'https://studyflix.de/chemie-schueler/dalton-atommodell-5010' }] }
]}]);
const D1 = 'Elemente und Verbindungen', D2 = 'Daltons Atommodell', D3 = 'Teilchenbilder deuten';
U('dalton', 'elemente', D1, 1, 'Element oder Verbindung?', [
  { typ: 'kategorie', frage: 'Element oder Verbindung?', kategorien: ['Element', 'Verbindung'], items: [['Sauerstoff', 'Element'], ['Wasser', 'Verbindung'], ['Gold', 'Element'], ['Kochsalz', 'Verbindung'], ['Eisen', 'Element'], ['Kohlenstoffdioxid', 'Verbindung']] },
  { typ: 'single', frage: 'Was ist ein Element?', optionen: ['*ein Reinstoff, der sich chemisch nicht weiter zerlegen lässt', 'ein Gemisch aus mehreren Stoffen', 'jeder Stoff, der glänzt', 'ein Stoff, der immer gasförmig ist'] }
]);
U('dalton', 'elemente', D1, 2, 'Neue Eigenschaften', [
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wasser besteht aus den Elementen Wasserstoff und Sauerstoff.', true], ['Eine Verbindung hat die gleichen Eigenschaften wie ihre Elemente.', false, 'Sie hat neue Eigenschaften: Wasserstoff und Sauerstoff sind Gase, Wasser ist flüssig und löscht Feuer.'], ['Man kennt heute 118 Elemente.', true]] },
  { typ: 'zuordnen', frage: 'Aus welchen Elementen besteht die Verbindung?', paare: [['Wasser', 'Wasserstoff und Sauerstoff'], ['Kochsalz', 'Natrium und Chlor'], ['Kohlenstoffdioxid', 'Kohlenstoff und Sauerstoff'], ['Eisensulfid', 'Eisen und Schwefel']] }
]);
U('dalton', 'elemente', D1, 3, 'Gefährliche Elemente, harmloses Salz', [
  { typ: 'offen', frage: 'Natrium ist ein Metall, das mit Wasser heftig reagiert. Chlor ist ein giftiges Gas. Trotzdem streuen wir Kochsalz (Natriumchlorid) aufs Essen. Erkläre.', muster: 'Kochsalz ist eine Verbindung aus Natrium und Chlor. Bei der Reaktion entsteht ein neuer Stoff mit ganz neuen Eigenschaften. Kochsalz ist weder ein reaktives Metall noch ein giftiges Gas, sondern ein weisser, harmloser Feststoff. Die Eigenschaften der Elemente stecken nicht mehr im neuen Stoff.', stichworte: [['verbindung'], ['neu', 'andere'], ['eigenschaft'], ['reaktion', 'reagiert', 'entsteht']] },
  { typ: 'single', frage: 'Welche Aussage stimmt?', optionen: ['*Eine Verbindung lässt sich nur durch eine chemische Reaktion wieder in ihre Elemente zerlegen.', 'Eine Verbindung kann man mit einem Sieb trennen.', 'Eine Verbindung ist dasselbe wie ein Gemisch.', 'Elemente kann man weiter zerlegen, Verbindungen nicht.'] }
]);
U('dalton', 'modell', D2, 1, 'Daltons Ideen', [
  { typ: 'multi', frage: 'Was gehört zu Daltons Atommodell?', optionen: ['*Alle Stoffe bestehen aus winzigen Atomen.', '*Die Atome eines Elements sind alle gleich.', '*Bei Reaktionen werden die Atome neu angeordnet.', 'Atome bestehen aus noch kleineren Teilchen.'] },
  { typ: 'single', frage: 'Wie stellte sich Dalton ein Atom vor?', optionen: ['*als winzige, unteilbare Kugel', 'als Würfel', 'als Wolke mit Elektronen', 'als Kern mit Schalen'] }
]);
U('dalton', 'modell', D2, 2, 'Modellaussagen prüfen', [
  { typ: 'fehlersuche', frage: 'Vier Aussagen passen nicht zu Daltons Modell. Finde sie.', text: 'Nach Dalton bestehen alle Stoffe aus Atomen. Die Atome eines Elements sind [[verschieden>gleich]] schwer. Atome verschiedener Elemente sind [[gleich>verschieden]] schwer. Bei einer Reaktion werden Atome [[zerstört>neu angeordnet]]. Ein Atom kann man [[zerschneiden>nicht teilen]].' },
  { typ: 'zuordnen', frage: 'Ordne Daltons Zeichen zu.', svg: daltonSymbole(), paare: [['Kreis mit Punkt', 'Wasserstoff'], ['leerer Kreis', 'Sauerstoff'], ['schwarzer Kreis', 'Kohlenstoff'], ['Kreis mit Strich', 'Stickstoff']] }
]);
U('dalton', 'modell', D2, 3, 'Was Dalton nicht wusste', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Mit Daltons Modell kann man erklären, warum bei Reaktionen die Masse gleich bleibt.', true], ['Heute weiss man: Atome sind doch teilbar – sie bestehen aus Kern und Hülle.', true], ['Dalton dachte, Wasser bestehe aus einem Wasserstoff- und einem Sauerstoffatom (HO). Das stimmt bis heute.', false, 'Heute weiss man: Ein Wasserteilchen hat zwei Wasserstoffatome und ein Sauerstoffatom (H₂O).']] },
  { typ: 'offen', frage: 'Erkläre mit Daltons Modell, warum die Masse bei einer chemischen Reaktion im geschlossenen Gefäss gleich bleibt.', muster: 'Bei einer Reaktion werden die Atome nur neu angeordnet und anders verbunden. Es gehen keine Atome verloren und es kommen keine dazu. Weil jedes Atom eine feste Masse hat, ist die Gesamtmasse vorher und nachher gleich.', stichworte: [['atom'], ['neu angeordnet', 'umgebaut', 'anders verbunden', 'umgruppiert', 'neu verbunden'], ['keine', 'nicht verloren', 'gleich viele'], ['masse']] }
]);
U('dalton', 'bilder', D3, 1, 'Was zeigt das Bild?', [
  { typ: 'zuordnen', frage: 'Was zeigt welches Bild?', svg: VIER(['he', 'h2o']), paare: [['Bild A', 'ein Element'], ['Bild B', 'eine Verbindung']] },
  { typ: 'single', frage: 'Woran erkennst du im Teilchenbild ein Element?', optionen: ['*Es kommt nur eine Atomsorte vor.', 'Die Teilchen sind gross.', 'Es kommen viele verschiedene Atome vor.', 'Die Teilchen sind farbig.'] }
]);
U('dalton', 'bilder', D3, 2, 'Vier Teilchenbilder', [
  { typ: 'zuordnen', frage: 'Ordne zu.', svgBreit: true, svg: VIER(['o2', 'h2o', 'mix', 'he']), paare: [['Bild A', 'Element aus Molekülen (z. B. Sauerstoff)'], ['Bild B', 'Verbindung (z. B. Wasser)'], ['Bild C', 'Gemisch aus zwei Elementen'], ['Bild D', 'Element aus einzelnen Atomen (z. B. Helium)']] }
]);
U('dalton', 'bilder', D3, 3, 'Atome zählen', [
  { typ: 'zahl', frage: 'Wie viele Wasserstoffatome sind vor der Reaktion vorhanden?', svg: wasserReaktion(), svgBreit: true, antwort: 4, einheit: 'Atome' },
  { typ: 'zahl', frage: 'Wie viele Atome sind es vor der Reaktion insgesamt?', antwort: 6, einheit: 'Atome' },
  { typ: 'offen', frage: 'Vergleiche die Anzahl Atome vor und nach der Reaktion. Was folgt daraus?', muster: 'Vorher sind es 4 Wasserstoffatome und 2 Sauerstoffatome, nachher in den zwei Wasserteilchen ebenfalls 4 Wasserstoff- und 2 Sauerstoffatome. Die Atome werden nur neu verbunden. Darum bleibt auch die Masse gleich (Massenerhaltung).', stichworte: [['gleich viele', 'gleich', 'gleiche anzahl', 'sechs', '6'], ['neu verbunden', 'neu angeordnet', 'umgebaut', 'anders'], ['masse']] }
]);
})();
