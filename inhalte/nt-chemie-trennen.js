/* ZoPAmP – Natur und Technik › Chemie › Das Labor › Trennverfahren
   Theorie (9 Verfahren aus Labor und Alltag) und 18 Übungen (6 Themen × 3 Niveaus). */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const labor = nt.themen.find(t => t.id === 'chemie').unterkapitel.find(t => t.id === 'labor');
const kap = labor.unterkapitel.find(t => t.id === 'trennverfahren');
const { GL, GLANZ } = window.ZoPAmPChemie;

/* ---------- Zeichnungen ---------- */
const rahmen = (inhalt, name, h = 240) => `<svg viewBox="0 0 320 ${h}" role="img" aria-label="${name}"><rect width="320" height="${h}" rx="8" fill="#f6f3ec"/>${inhalt}</svg>`;
const brenner = (x, y) => `<ellipse cx="${x}" cy="${y + 50}" rx="20" ry="5" fill="#4a4a4a"/><rect x="${x - 5}" y="${y + 14}" width="10" height="36" fill="#a9a9a9" stroke="#555"/><path d="M${x} ${y - 16}q-10 14-5 30h10q5-16-5-30z" fill="#5a8fd8" opacity=".8"/><path d="M${x} ${y - 4}q-4 8-2 18h4q2-10-2-18z" fill="#b8dcff"/>`;
const dreifuss = (x, y, b = 70) => `<path d="M${x - b / 2} ${y}h${b}M${x - b / 2 + 6} ${y}l-8 62M${x + b / 2 - 6} ${y}l8 62M${x} ${y}v62" stroke="#3a3a3a" stroke-width="3" fill="none"/><rect x="${x - b / 2 - 4}" y="${y - 4}" width="${b + 8}" height="4" fill="#6b6b6b"/>`;
const erlen = (x, y, s = 1, fl = '#cfe8f0') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0h20v22l28 54q3 6-4 6h-68q-7 0-4-6l28-54z" ${GL}/><path d="M-26 52h52l13 24q2 5-3 5h-72q-5 0-3-5z" fill="${fl}" opacity=".9"/></g>`;
const becher = (x, y, w = 70, h = 80, fl = '#cfe8f0', fh = 40) => `<path d="M${x} ${y}h${w}v${h - 5}q0 5-5 5h-${w - 10}q-5 0-5-5z" ${GL}/><path d="M${x + 2} ${y + h - fh}h${w - 4}v${fh - 6}q0 4-4 4h-${w - 12}q-4 0-4-4z" fill="${fl}" opacity=".9"/>${GLANZ(`M${x + 8} ${y + 8}v${h - 20}`)}`;

function filtrieren() {
  return rahmen(`<rect x="36" y="226" width="90" height="8" fill="#3a3a3a"/><path d="M56 226V20" stroke="#6b6b6b" stroke-width="6"/><path d="M56 70h56" stroke="#6b6b6b" stroke-width="5"/><ellipse cx="160" cy="70" rx="44" ry="6" fill="none" stroke="#6b6b6b" stroke-width="4"/>
    <path d="M110 62h100l-38 54v52h-24v-52z" ${GL}/><path d="M120 66h80l-34 46h-12z" fill="#f7f4ec" stroke="#b9b2a5"/><path d="M136 88h48l-18 24h-12z" fill="#8a6a3e"/>${[[146, 84], [158, 82], [172, 85]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#a7865a"/>`).join('')}
    ${erlen(160, 146, 1)}<path d="M160 172v8M160 186v6" stroke="#79c0d6" stroke-width="3" stroke-linecap="round"/>`, 'Filtrieren');
}
const FZ = { trichter: [64, 26], papier: [42, 30], rueckstand: [50, 41], filtrat: [50, 88], kolben: [61, 77], stativ: [17.5, 50] };
function destillieren() {
  return rahmen(`${brenner(78, 178)}${dreifuss(78, 168, 60)}
    <circle cx="78" cy="132" r="32" ${GL}/><path d="M48 140a30 30 0 0 0 60 0z" fill="#b03a4a" opacity=".85"/><path d="M70 100V58h16v42" ${GL}/>
    <rect x="75" y="22" width="6" height="62" rx="3" fill="rgba(214,232,238,.9)" stroke="#4f6b78" stroke-width="1.5"/><rect x="76.5" y="50" width="3" height="34" fill="#d42a1f"/><rect x="70" y="52" width="16" height="8" fill="#7a5a3a"/>
    <path d="M86 70L258 158" stroke="#4f6b78" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 70L232 131l-8 16L102 86z" fill="rgba(160,210,228,.55)" stroke="#4f6b78" stroke-width="2.5" stroke-linejoin="round"/><path d="M104 72L238 140" stroke="#4f6b78" stroke-width="2"/>
    <path d="M121 74V54h12" stroke="#3b6fd8" stroke-width="5" fill="none"/><path d="M216 145v22h14" stroke="#3b6fd8" stroke-width="5" fill="none"/><path d="M226 162l8 5-8 5z" fill="#3b6fd8" transform="rotate(180 230 167)"/><path d="M129 49l8 5-8 5z" fill="#3b6fd8"/>
    ${erlen(264, 152, 0.9, '#f1e7c9')}<path d="M252 150v8" stroke="#b03a4a" stroke-width="2" opacity=".5"/>
    <path d="M60 108q-4-8 2-14M96 108q4-8-2-14" stroke="#b03a4a" stroke-width="2" fill="none" opacity=".5"/>`, 'Destillieren');
}
const DZ = { kolben: [24.4, 59], thermo: [24.4, 13], kuehler: [52, 41], wasser: [67.5, 69.5], vorlage: [82.5, 89], brenner: [24.4, 80] };
function eindampfen() {
  return rahmen(`${brenner(160, 176)}${dreifuss(160, 162, 90)}<path d="M112 158q48 34 96 0z" fill="#fbfbf8" stroke="#9a9a9a" stroke-width="2.5"/>
    ${[[140, 160], [152, 166], [164, 167], [176, 164], [186, 160], [158, 161], [146, 165], [172, 160]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="#fff" stroke="#b9b9b9" transform="rotate(20 ${x} ${y})"/>`).join('')}
    <path d="M136 140q-8-14 2-26t0-26M160 134q-8-14 2-26t0-26M184 140q-8-14 2-26t0-26" stroke="#b9b9b9" stroke-width="3" fill="none" stroke-linecap="round"/>`, 'Eindampfen');
}
function dekantieren() {
  return rahmen(`<g transform="rotate(-40 120 120)">${becher(80, 70, 70, 90, '#d9eef5', 50)}<path d="M82 146h66v8q0 4-4 4H86q-4 0-4-4z" fill="#8a6a3e"/></g>
    <path d="M146 66q24 10 34 60" stroke="#9fd0e0" stroke-width="5" fill="none" opacity=".9"/>${becher(168, 130, 80, 96, '#d9eef5', 36)}`, 'Dekantieren');
}
function sieben() {
  return rahmen(`<path d="M70 70h180l-24 50H94z" fill="#b9b2a5" stroke="#6b6b6b" stroke-width="2.5"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${96 + k * 16} 72l${-k * 0.5} 46" stroke="#8a857a" stroke-width="1"/>`).join('')}<path d="M80 84h160M86 98h148M92 110h136" stroke="#8a857a" stroke-width="1"/>
    ${[[110, 64, 10], [140, 60, 13], [172, 64, 9], [200, 60, 12], [226, 64, 8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.75}" fill="#8f8a80" stroke="#5f5a52"/>`).join('')}
    ${Array.from({ length: 40 }, (_, k) => `<circle cx="${110 + (k * 37) % 100}" cy="${130 + (k * 13) % 60}" r="1.8" fill="#c9a86a"/>`).join('')}<path d="M100 226q60-44 120 0z" fill="#d8b878"/>`, 'Sieben');
}
function magnet() {
  return rahmen(`<path d="M60 200q100 30 200 0v14q-100 30-200 0z" fill="#cfc8b8" stroke="#8a857a"/><ellipse cx="160" cy="200" rx="100" ry="16" fill="#e2dccd" stroke="#8a857a"/>
    ${Array.from({ length: 70 }, (_, k) => `<circle cx="${80 + (k * 47) % 160}" cy="${192 + (k * 7) % 16}" r="${k % 3 ? 2 : 1.4}" fill="${k % 3 ? '#d8b878' : '#2b2b2b'}"/>`).join('')}
    <path d="M110 40v70h24V64h52v46h24V40z" fill="#d42a1f" stroke="#8e1b14" stroke-width="2"/><rect x="110" y="100" width="24" height="16" fill="#c9c9c9" stroke="#6b6b6b"/><rect x="186" y="100" width="24" height="16" fill="#c9c9c9" stroke="#6b6b6b"/>
    ${Array.from({ length: 26 }, (_, k) => `<path d="M${112 + (k % 13) * 1.7 + (k > 12 ? 76 : 0)} ${117 + (k * 5) % 12}l2 6" stroke="#2b2b2b" stroke-width="2"/>`).join('')}<path d="M160 130v40" stroke="#555" stroke-dasharray="4 4"/>`, 'Magnettrennung');
}
function chromatografie() {
  return rahmen(`<path d="M86 30h148" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>${becher(110, 60, 100, 160, '#e8f3f6', 30)}
    <rect x="140" y="30" width="40" height="176" fill="#fbfbf8" stroke="#b9b2a5"/><path d="M140 186h40" stroke="#888" stroke-dasharray="3 3"/>
    <ellipse cx="160" cy="70" rx="9" ry="6" fill="#3b6fd8" opacity=".85"/><ellipse cx="160" cy="104" rx="9" ry="7" fill="#d42a1f" opacity=".8"/><ellipse cx="160" cy="140" rx="9" ry="7" fill="#e0b800" opacity=".85"/><circle cx="160" cy="186" r="4" fill="#333" opacity=".5"/>
    <path d="M140 196h40" stroke="#9fd0e0" stroke-width="2"/>`, 'Chromatografie');
}
function zentrifugieren() {
  const glas = (x, nachher) => `<path d="M${x - 9} 60h18v110a9 9 0 0 1-18 0z" ${GL}/>${nachher ? `<path d="M${x - 7} 90h14v66h-14z" fill="#e8d9b8" opacity=".8"/><path d="M${x - 7} 156h14v14a7 7 0 0 1-14 0z" fill="#8a3a2e"/>` : `<path d="M${x - 7} 90h14v80a7 7 0 0 1-14 0z" fill="#b47a5a" opacity=".85"/>`}`;
  return rahmen(`${glas(70, false)}<text x="70" y="208" text-anchor="middle" class="lb-t">vorher</text>
    <circle cx="160" cy="120" r="44" fill="#e2dccd" stroke="#6b6b6b" stroke-width="3"/><circle cx="160" cy="120" r="8" fill="#6b6b6b"/>${[0, 90, 180, 270].map(a => `<rect x="156" y="82" width="8" height="26" rx="4" fill="#fff" stroke="#6b6b6b" transform="rotate(${a} 160 120)"/>`).join('')}
    <path d="M110 76a64 64 0 0 1 100 0" fill="none" stroke="#d42a1f" stroke-width="3"/><path d="M204 66l8 10-12 2z" fill="#d42a1f"/>
    ${glas(250, true)}<text x="250" y="208" text-anchor="middle" class="lb-t">nachher</text>`, 'Zentrifugieren');
}
function extrahieren() {
  return rahmen(`<path d="M90 100h130v70q0 34-34 34h-62q-34 0-34-34z" fill="#fbfbf8" stroke="#8a857a" stroke-width="3"/><path d="M220 116q30 0 30 24t-30 24" fill="none" stroke="#8a857a" stroke-width="6"/>
    <path d="M96 112h118v58q0 28-28 28h-62q-28 0-28-28z" fill="#c98a3a" opacity=".55"/><path d="M130 112q20 30 10 70" stroke="#8a4b1e" stroke-width="10" opacity=".35" fill="none"/>
    <rect x="128" y="120" width="34" height="40" rx="4" fill="#efe6d2" stroke="#a89c86"/><path d="M145 120V40" stroke="#888" stroke-width="1.5"/><rect x="134" y="28" width="22" height="14" fill="#d42a1f"/>`, 'Extrahieren');
}
function chromatogramm(spalten) {
  const W = 80 + spalten.length * 80, H = 260, y0 = 220, yF = 30;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chromatogramm"><rect width="${W}" height="${H}" rx="8" fill="#fbfbf8" stroke="#b9b2a5"/>
    <path d="M30 ${y0}H${W - 20}" stroke="#555" stroke-dasharray="5 4"/><text x="26" y="${y0 + 4}" text-anchor="end" class="ab-s">Start</text><path d="M30 ${yF}H${W - 20}" stroke="#9fd0e0" stroke-width="2"/><text x="26" y="${yF + 4}" text-anchor="end" class="ab-s">Front</text>
    ${spalten.map(([name, flecken], k) => { const x = 80 + k * 80; return `<circle cx="${x}" cy="${y0}" r="4" fill="#555"/>${flecken.map(([f, h]) => `<ellipse cx="${x}" cy="${y0 - h * (y0 - yF)}" rx="12" ry="8" fill="${f}" opacity=".85"/>`).join('')}<text x="${x}" y="${H - 14}" text-anchor="middle" class="gh-t">${name}</text>`; }).join('')}</svg>`;
}
const BL = '#3b6fd8', RO = '#d42a1f', GE = '#e0b800', GR = '#3f9a52', VI = '#7a4fa0';

/* ---------- Theorie ---------- */
const VERF = [
  ['Sieben', sieben(), 'Trennt nach **Korngrösse**: Kleine Teile fallen durch, grosse bleiben im Sieb.', 'Laborsiebe für Bodenproben', 'Mehl sieben, Sandkasten, Kiesgrube'],
  ['Dekantieren', dekantieren(), 'Zuerst lässt man das Gemisch stehen: Schwere Teile **setzen sich ab** (Sedimentieren). Dann giesst man die Flüssigkeit vorsichtig ab.', 'Schlammwasser trennen', 'Wein dekantieren, Kläranlage (Absetzbecken)'],
  ['Filtrieren', filtrieren(), 'Ein Filter mit winzigen Poren lässt Flüssigkeit durch und hält feste Teilchen zurück. Was durchläuft, heisst **Filtrat**, was zurückbleibt, **Rückstand**.', 'Trichter mit Filterpapier', 'Kaffeefilter, Staubsauger, Atemschutzmaske'],
  ['Eindampfen', eindampfen(), 'Die Flüssigkeit wird erhitzt und **verdampft**. Der gelöste feste Stoff bleibt zurück.', 'Abdampfschale über dem Brenner', 'Salz gewinnen: Meersalz in Salzgärten, Schweizer Salinen'],
  ['Destillieren', destillieren(), 'Trennt Flüssigkeiten nach ihrer **Siedetemperatur**: Der Stoff mit der tieferen Siedetemperatur verdampft zuerst. Im Kühler wird der Dampf wieder flüssig.', 'Destillationsapparatur mit Liebigkühler', 'Schnaps brennen, Erdöl-Raffinerie, destilliertes Wasser'],
  ['Magnettrennung', magnet(), 'Ein Magnet zieht **magnetische Stoffe** (Eisen, Nickel, Kobalt) heraus.', 'Eisenpulver aus Sand ziehen', 'Recycling: Eisen aus dem Abfall der Kehrichtverbrennung holen'],
  ['Chromatografie', chromatografie(), 'Ein Laufmittel wandert im Papier nach oben und nimmt die Farbstoffe mit – **verschieden weit**. So werden Farbgemische sichtbar.', 'Papierchromatografie von Filzstiftfarben', 'Lebensmittelkontrolle, Dopingtests, Kriminalistik'],
  ['Zentrifugieren', zentrifugieren(), 'Durch schnelles **Drehen** werden schwere Teile nach aussen bzw. unten gedrückt.', 'Laborzentrifuge (z. B. Blut trennen)', 'Salatschleuder, Waschmaschine beim Schleudern'],
  ['Extrahieren', extrahieren(), 'Ein **Lösungsmittel** (z. B. heisses Wasser) löst bestimmte Stoffe heraus.', 'Farbstoffe aus Blättern lösen', 'Tee und Kaffee kochen']
];
kap.einleitung = {
  titel: 'Stoffe trennen',
  text: 'Die meisten Stoffe in der Natur sind **Gemische**. Um sie zu trennen, nutzt man **unterschiedliche Eigenschaften** der Stoffe aus: Grösse, Dichte, Siedetemperatur, Löslichkeit, Magnetismus.',
  tabs: [
    { titel: 'Gemische', exponate: [
      { typ: 'bloecke', bloecke: [
        'Ein **Reinstoff** besteht nur aus einer Sorte Teilchen (z. B. destilliertes Wasser, Zucker, Gold). Ein **Gemisch** besteht aus mehreren Stoffen.',
        { tabelle: { kopf: ['Gemisch', 'Was ist gemischt?', 'Beispiel'], zeilen: [
          ['**Gemenge**', 'fest in fest', 'Müesli, Granit, Sand und Eisenpulver'],
          ['**Suspension**', 'fest in flüssig (nicht gelöst)', 'Schlammwasser, Orangensaft mit Fruchtfleisch'],
          ['**Emulsion**', 'flüssig in flüssig (nicht gelöst)', 'Milch, Salatsauce aus Öl und Essig'],
          ['**Lösung**', 'Stoff ist ganz gelöst und unsichtbar', 'Salzwasser, Zuckerwasser, Mineralwasser'],
          ['**Rauch / Nebel**', 'fest bzw. flüssig in gasförmig', 'Rauch beim Feuer, Nebel im Herbst'],
          ['**Gasgemisch**', 'gasförmig in gasförmig', 'Luft']
        ] } },
        { merke: 'Kann man die Bestandteile (auch mit der Lupe) unterscheiden, ist das Gemisch **heterogen**. Sieht es überall gleich aus, ist es **homogen** (z. B. Lösungen, Luft).' }
      ]}
    ]},
    { titel: 'Die Verfahren', exponate: [
      { typ: 'umschalter', titel: 'Neun Trennverfahren', anleitung: 'Klicke dich durch. Achte darauf, welche Eigenschaft jeweils genutzt wird.', optionen: VERF.map(([n, svg, prinzip, lab, alltag]) => ({ knopf: n, svg, text: [prinzip, `🔬 **Im Labor:** ${lab}`, `🏠 **Im Alltag:** ${alltag}`] })) }
    ]},
    { titel: 'Übersicht', exponate: [
      { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Verfahren', 'genutzte Eigenschaft', 'trennt z. B.'], zeilen: [
        ['Sieben', 'Korngrösse', 'Kies von Sand'], ['Sedimentieren und Dekantieren', 'Dichte (schwer sinkt ab)', 'Schlamm von Wasser'], ['Filtrieren', 'Teilchengrösse', 'Sand von Wasser'], ['Eindampfen', 'Siedetemperatur', 'Salz von Wasser'],
        ['Destillieren', 'Siedetemperatur', 'Alkohol von Wasser'], ['Magnettrennung', 'Magnetismus', 'Eisen von Sand'], ['Chromatografie', 'wie stark Farbstoffe mitwandern', 'Farbstoffe einer Filzstiftfarbe'], ['Zentrifugieren', 'Dichte', 'Blutzellen von Blutplasma'], ['Extrahieren', 'Löslichkeit', 'Aromastoffe aus Teeblättern']
      ] } }] },
      { typ: 'zahlen', titel: 'Salz aus der Schweiz', zahlen: [
        { zahl: '~ 200 Jahre', text: 'fördern die Schweizer Salinen Salz in der Nordwestschweiz' }, { zahl: 'Lösen', text: 'Wasser wird in die Salzschicht gepumpt und löst das Salz' }, { zahl: 'Eindampfen', text: 'Die Salzlösung (Sole) wird hochgepumpt und eingedampft' }
      ]}
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Trennverfahren', text: 'Übersicht mit Beispielen', url: 'https://studyflix.de/chemie-schueler/trennverfahren-3960' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Chromatographie', url: 'https://studyflix.de/chemie-schueler/chromatographie-2414' },
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Fraktionierte Destillation', url: 'https://studyflix.de/chemie-schueler/fraktionierte-destillation-2475' },
      { art: 'Artikel', quelle: 'SRF Wissen', titel: 'Salzabbau in der Schweiz', text: 'Wie die Schweizer Salinen Salz gewinnen', url: 'https://www.srf.ch/wissen/mensch/salzabbau-in-der-schweiz-das-salz-fuer-die-suppe-geht-zur-neige' }
    ]}]}
  ]
};

/* ---------- Übungen ---------- */
const U = (slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-che-trennen-${slug}-${niveau}`, fach: 'nt', kapitel: 'chemie/labor/trennverfahren', thema, niveau, titel, art: 'Übung', fragen });
const F = filtrieren(), D = destillieren();
const fz = (k, name, s) => ({ name, x: FZ[k][0], y: FZ[k][1], s: s || (FZ[k][0] > 55 ? 'l' : 'r') });
const dz = (k, name, s) => ({ name, x: DZ[k][0], y: DZ[k][1], s: s || (DZ[k][0] > 55 ? 'l' : 'r') });
const T1 = 'Reinstoff oder Gemisch?', T2 = 'Sieben, Dekantieren, Filtrieren', T3 = 'Eindampfen und Destillieren', T4 = 'Magnet, Zentrifuge, Chromatografie', T5 = 'Trennverfahren im Alltag', T6 = 'Ein Trennplan';

U('gemisch', T1, 1, 'Rein oder gemischt?', [
  { typ: 'kategorie', frage: 'Reinstoff oder Gemisch?', kategorien: ['Reinstoff', 'Gemisch'], items: [['destilliertes Wasser', 'Reinstoff'], ['Meerwasser', 'Gemisch'], ['Luft', 'Gemisch'], ['reines Gold', 'Reinstoff'], ['Müesli', 'Gemisch'], ['Zucker', 'Reinstoff'], ['Orangensaft', 'Gemisch']] },
  { typ: 'single', frage: 'Was ist ein Gemisch?', optionen: ['*ein Stoff, der aus mehreren Stoffen besteht', 'ein Stoff, der nur aus einer Sorte Teilchen besteht', 'ein Stoff, der immer flüssig ist', 'ein Stoff, der nicht getrennt werden kann'] }
]);
U('gemisch', T1, 2, 'Gemische benennen', [
  { typ: 'zuordnen', frage: 'Welche Art von Gemisch ist das?', paare: [['Schlammwasser', 'Suspension'], ['Salatsauce aus Öl und Essig', 'Emulsion'], ['Salzwasser', 'Lösung'], ['Sand mit Eisenpulver', 'Gemenge'], ['Rauch', 'fest in gasförmig']] },
  { typ: 'kategorie', frage: 'Heterogen oder homogen?', kategorien: ['heterogen', 'homogen'], items: [['Granit', 'heterogen'], ['Zuckerwasser', 'homogen'], ['Müesli', 'heterogen'], ['Luft', 'homogen'], ['Schlammwasser', 'heterogen'], ['Apfelsaft (klar)', 'homogen']] }
]);
U('gemisch', T1, 3, 'Gemischdetektiv', [
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [['Mineralwasser ist ein Reinstoff, weil es klar ist.', false, 'Darin sind Mineralstoffe und oft Kohlenstoffdioxid gelöst – es ist eine Lösung.'], ['Eine Lösung ist ein homogenes Gemisch.', true], ['Milch ist eine Emulsion aus Fetttröpfchen in Wasser.', true]] },
  { typ: 'offen', frage: 'Luft sieht völlig gleichmässig aus. Erkläre, warum sie trotzdem ein Gemisch ist.', muster: 'Luft besteht aus verschiedenen Gasen: vor allem Stickstoff und Sauerstoff, dazu Argon, Kohlenstoffdioxid und Wasserdampf. Diese Gase sind gleichmässig vermischt – darum sieht man keinen Unterschied. Luft ist ein homogenes Gasgemisch.', stichworte: [['stickstoff', 'sauerstoff', 'kohlenstoffdioxid', 'co2', 'argon', 'gase'], ['verschieden', 'mehrere', 'unterschiedlich'], ['homogen', 'gleichmässig', 'nicht sehen', 'unsichtbar']] }
]);
U('mechanisch', T2, 1, 'Das richtige Werkzeug', [
  { typ: 'zuordnen', frage: 'Welches Verfahren passt?', paare: [['Kies von Sand trennen', 'Sieben'], ['Kaffeepulver vom Kaffee trennen', 'Filtrieren'], ['Wasser über abgesetztem Schlamm abgiessen', 'Dekantieren']] },
  { typ: 'single', frage: 'Wie heisst die Flüssigkeit, die durch den Filter läuft?', optionen: ['*Filtrat', 'Rückstand', 'Sediment', 'Destillat'] }
]);
U('mechanisch', T2, 2, 'Der Filter', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', breit: true, bild: F, ziele: [fz('trichter', 'Trichter'), fz('papier', 'Filterpapier'), fz('rueckstand', 'Rückstand'), fz('filtrat', 'Filtrat'), fz('kolben', 'Erlenmeyerkolben')] },
  { typ: 'reihenfolge', frage: 'In welcher Reihenfolge dekantierst du Schlammwasser?', items: ['Das Schlammwasser in ein Becherglas füllen.', 'Einige Minuten warten.', 'Der Schlamm setzt sich am Boden ab.', 'Das Becherglas langsam kippen.', 'Das klare Wasser vorsichtig in ein zweites Glas giessen.'] }
]);
U('mechanisch', T2, 3, 'Warum hält der Filter kein Salz zurück?', [
  { typ: 'beschriften', frage: 'Beschrifte die Filtration.', breit: true, bild: F, ziele: [fz('trichter', 'Trichter'), fz('papier', 'Filterpapier/Filter/Papierfilter'), fz('rueckstand', 'Rückstand/Sand/Schlamm/Feststoff'), fz('filtrat', 'Filtrat/Flüssigkeit/klares Wasser'), fz('kolben', 'Erlenmeyerkolben/Erlenmeyer/Kolben'), fz('stativ', 'Stativ')] },
  { typ: 'offen', frage: 'Du filtrierst Salzwasser. Das Salz bleibt nicht im Filter. Erkläre mit dem Teilchenmodell.', muster: 'Beim Lösen zerfällt das Salz in winzige Teilchen, die sich zwischen den Wasserteilchen verteilen. Diese Teilchen sind viel kleiner als die Poren im Filterpapier. Darum gehen sie zusammen mit dem Wasser durch den Filter. Salz kann man nur durch Eindampfen zurückgewinnen.', stichworte: [['gelöst', 'lösen', 'löst'], ['teilchen'], ['klein', 'kleiner', 'winzig'], ['poren', 'löcher', 'durch den filter', 'durch']] }
]);
U('thermisch', T3, 1, 'Salz zurückholen', [
  { typ: 'single', frage: 'Wie bekommst du das Salz aus Salzwasser zurück?', optionen: ['*durch Eindampfen', 'durch Filtrieren', 'mit einem Magneten', 'durch Sieben'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Beim Eindampfen verdampft das Wasser, das Salz bleibt zurück.', true], ['Beim Destillieren nutzt man unterschiedliche Siedetemperaturen.', true], ['Im Kühler wird der Dampf wieder heiss.', false, 'Im Kühler kühlt der Dampf ab und wird wieder flüssig (Kondensation).']] }
]);
U('thermisch', T3, 2, 'Die Destillation', [
  { typ: 'platzieren', frage: 'Setze die Begriffe an die richtige Stelle.', breit: true, bild: D, ziele: [dz('kolben', 'Rundkolben'), dz('thermo', 'Thermometer'), dz('kuehler', 'Kühler'), dz('vorlage', 'Destillat'), dz('brenner', 'Brenner')] },
  { typ: 'luecke', frage: 'Ergänze.', text: 'Beim Destillieren wird das Gemisch {{*erhitzt|gekühlt|gefiltert}}. Der Stoff mit der {{*tieferen|höheren}} Siedetemperatur verdampft zuerst. Im Kühler wird der Dampf wieder {{*flüssig|fest|gasförmig}}. Die aufgefangene Flüssigkeit heisst {{*Destillat|Filtrat|Rückstand}}.' }
]);
U('thermisch', T3, 3, 'Schnaps brennen', [
  { typ: 'beschriften', frage: 'Beschrifte die Destillationsapparatur.', breit: true, bild: D, ziele: [dz('kolben', 'Rundkolben/Kolben/Destillierkolben'), dz('thermo', 'Thermometer'), dz('kuehler', 'Kühler/Liebigkühler/Kühlrohr'), dz('wasser', 'Kühlwasser/Wasser/Wasserzulauf/Kühlwasser ein'), dz('vorlage', 'Destillat/Vorlage/Auffanggefäss/Erlenmeyerkolben'), dz('brenner', 'Brenner/Bunsenbrenner/Gasbrenner')] },
  { typ: 'zahl', frage: 'Ein Gemisch aus Alkohol (Siedetemperatur 78 °C) und Wasser (100 °C) wird destilliert. Bei welcher Temperatur bleibt das Thermometer zuerst eine Weile stehen?', antwort: 78, einheit: '°C' },
  { typ: 'offen', frage: 'Warum kühlt man den Kühler mit Wasser, das von unten nach oben fliesst?', muster: 'Das kalte Wasser kommt zuerst dort hin, wo der Dampf schon fast abgekühlt ist, und nimmt auf dem Weg nach oben immer mehr Wärme auf. So wird der Dampf über die ganze Länge gut gekühlt (Gegenstrom). Ausserdem bleibt der Kühlmantel so ganz mit Wasser gefüllt, ohne Luftblasen.', stichworte: [['kalt', 'kühl', 'abkühl'], ['gegen', 'entgegen', 'gegenstrom'], ['ganz', 'gefüllt', 'luftblase', 'voll', 'länge']] }
]);
U('spezial', T4, 1, 'Welches Verfahren?', [
  { typ: 'zuordnen', frage: 'Welches Verfahren passt zum Gemisch?', paare: [['Eisenpulver und Sand', 'Magnettrennung'], ['Farbstoffe einer Filzstiftfarbe', 'Chromatografie'], ['Blut (Zellen und Plasma)', 'Zentrifugieren'], ['Aromastoffe aus Teeblättern', 'Extrahieren']] },
  { typ: 'single', frage: 'Welcher Stoff wird von einem Magneten angezogen?', optionen: ['*Eisen', 'Aluminium', 'Kupfer', 'Gold'] }
]);
U('spezial', T4, 2, 'Welcher Stift war es?', [
  { typ: 'single', frage: 'Auf einem Zettel war eine schwarze Schrift. Welcher Stift wurde benutzt?', svg: chromatogramm([['A', [[BL, 0.75], [GE, 0.3]]], ['B', [[BL, 0.75], [RO, 0.5], [GE, 0.3]]], ['C', [[VI, 0.6], [GE, 0.3]]], ['Zettel', [[BL, 0.75], [RO, 0.5], [GE, 0.3]]]]), optionen: ['*Stift B', 'Stift A', 'Stift C', 'Keiner der Stifte'] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Eine schwarze Filzstiftfarbe kann aus mehreren Farbstoffen bestehen.', true], ['Bei der Chromatografie wandern alle Farbstoffe gleich weit.', false, 'Sie wandern verschieden weit – darum werden sie getrennt.'], ['Die Startlinie zieht man mit Bleistift, weil Bleistift nicht mitwandert.', true]] }
]);
U('spezial', T4, 3, 'Der Erpresserbrief', [
  { typ: 'multi', frage: 'Ein Erpresserbrief wurde mit zwei verschiedenen Stiften geschrieben (Brief 1 und Brief 2). Welche Verdächtigen besitzen einen der Stifte?', svg: chromatogramm([['Rossi', [[GR, 0.7], [GE, 0.35]]], ['Meier', [[BL, 0.8], [RO, 0.45]]], ['Huber', [[VI, 0.6], [RO, 0.45]]], ['Kunz', [[BL, 0.8], [GE, 0.35]]], ['Brief 1', [[BL, 0.8], [RO, 0.45]]], ['Brief 2', [[GR, 0.7], [GE, 0.35]]]]), svgBreit: true, optionen: ['*Rossi', '*Meier', 'Huber', 'Kunz'] },
  { typ: 'offen', frage: 'Erkläre, wie die Papierchromatografie funktioniert.', muster: 'Man setzt einen Farbfleck auf eine Bleistift-Startlinie und stellt das Papier in ein Laufmittel (z. B. Wasser). Das Laufmittel steigt im Papier nach oben und nimmt die Farbstoffe mit. Weil die Farbstoffe unterschiedlich stark am Papier haften, wandern sie verschieden weit. So trennen sich die Farbstoffe in einzelne Flecken auf.', stichworte: [['laufmittel', 'wasser', 'alkohol', 'lösungsmittel'], ['steigt', 'wandert', 'nach oben', 'saugt'], ['verschieden', 'unterschiedlich', 'weiter', 'schneller'], ['haft', 'trenn', 'flecken']] }
]);
U('alltag', T5, 1, 'Trennen im Haushalt', [
  { typ: 'kategorie', frage: 'Welches Trennverfahren steckt dahinter?', kategorien: ['Filtrieren', 'Zentrifugieren', 'Sieben', 'Extrahieren', 'Eindampfen', 'Magnettrennung'], items: [['Kaffeemaschine mit Filter', 'Filtrieren'], ['Salatschleuder', 'Zentrifugieren'], ['Mehl für den Kuchen', 'Sieben'], ['Teebeutel im heissen Wasser', 'Extrahieren'], ['Meersalz im Salzgarten', 'Eindampfen'], ['Eisen aus dem Kehricht holen', 'Magnettrennung']] }
]);
U('alltag', T5, 2, 'Die Kläranlage', [
  { typ: 'zuordnen', frage: 'In der Kläranlage wird Abwasser in Stufen gereinigt. Welches Trennverfahren steckt in der Stufe?', paare: [['Rechen: Ein Gitter hält Papier, Holz und Plastik zurück.', 'Sieben'], ['Sandfang: Sand und Steinchen sinken zu Boden.', 'Sedimentieren'], ['Am Schluss läuft das Wasser durch eine Sandschicht.', 'Filtrieren']] },
  { typ: 'single', frage: 'Warum kann man Abwasser nicht mit einem einzigen Verfahren reinigen?', optionen: ['*Es enthält ganz verschiedene Stoffe mit unterschiedlichen Eigenschaften.', 'Weil es zu viel Wasser ist.', 'Weil Abwasser ein Reinstoff ist.', 'Weil Filter immer verstopfen.'] }
]);
U('alltag', T5, 3, 'Salz aus der Tiefe', [
  { typ: 'reihenfolge', frage: 'So gewinnen die Schweizer Salinen Salz. Ordne.', items: ['Ein Bohrloch wird bis in die Salzschicht gebohrt.', 'Wasser wird hinuntergepumpt und löst das Salz.', 'Die Salzlösung (Sole) wird nach oben gepumpt.', 'Die Sole wird gereinigt.', 'Das Wasser wird verdampft – das Salz bleibt zurück.', 'Das Salz wird getrocknet und verpackt.'] },
  { typ: 'zahl', frage: 'Ein Liter Sole enthält etwa 300 g Salz. Wie viele Liter Sole braucht man für 1,5 kg Salz?', antwort: 5, einheit: 'Liter' },
  { typ: 'luecke', frage: 'Ergänze die Trennverfahren.', text: 'Das Salz wird im Untergrund zuerst {{*gelöst|gesiebt|zentrifugiert}}. In der Saline wird die Sole {{*eingedampft|filtriert|dekantiert}}.' }
]);
U('plan', T6, 1, 'Sand und Salz', [
  { typ: 'reihenfolge', frage: 'Du hast ein Gemisch aus Sand und Salz. Bringe die Schritte in die richtige Reihenfolge.', items: ['Wasser dazugeben und umrühren – das Salz löst sich.', 'Das Gemisch filtrieren – der Sand bleibt im Filter.', 'Das Filtrat (Salzwasser) eindampfen.', 'Das Salz bleibt in der Schale zurück.'] },
  { typ: 'single', frage: 'Welche Eigenschaft nutzt du im ersten Schritt?', optionen: ['*Salz ist in Wasser löslich, Sand nicht.', 'Sand ist magnetisch.', 'Salz ist schwerer als Sand.', 'Sand siedet bei 100 °C.'] }
]);
U('plan', T6, 2, 'Eisen, Sand und Salz', [
  { typ: 'reihenfolge', frage: 'Gemisch aus Eisenpulver, Sand und Salz: Bringe die Schritte in eine sinnvolle Reihenfolge.', items: ['Mit dem Magneten das Eisenpulver herausziehen.', 'Wasser zum Rest geben und umrühren.', 'Filtrieren: Der Sand bleibt im Filter.', 'Das Filtrat eindampfen: Das Salz bleibt zurück.'] },
  { typ: 'zuordnen', frage: 'Welche Eigenschaft wird genutzt?', paare: [['Magnettrennung', 'Eisen ist magnetisch'], ['Filtrieren', 'Sand ist nicht löslich, die Körner sind grösser als die Poren'], ['Eindampfen', 'Wasser siedet viel früher als Salz']] }
]);
U('plan', T6, 3, 'Das Sägemehl-Rätsel', [
  { typ: 'tabelle', frage: 'Ein Gemisch enthält Kies, Sägemehl, Eisenspäne und Salz. Ergänze den Trennplan.', kopf: ['Schritt', 'Verfahren', 'abgetrennt wird'], zeilen: [['1', 'Sieben', '[[Kies]]'], ['2', '[[Magnettrennung/Magnet/Magnetscheiden]]', 'Eisenspäne'], ['3', '[[Abschöpfen/Dekantieren/Aufschwemmen/Schwimmtrennung]]', 'Sägemehl (schwimmt im Wasser oben)'], ['4', '[[Eindampfen/Verdampfen/Verdunsten]]', 'Salz (aus dem Salzwasser)']] },
  { typ: 'offen', frage: 'Begründe, warum man beim Trennplan den Magneten einsetzt, bevor man Wasser dazugibt.', muster: 'Solange alles trocken ist, lassen sich die Eisenspäne leicht mit dem Magneten herausziehen. In Wasser würde das Eisen nass, klebt am Sägemehl und kann rosten. Ausserdem würde sich das Salz schon lösen, bevor man die anderen Stoffe getrennt hat. Trocken zu trennen ist einfacher und sauberer.', stichworte: [['trocken', 'nass'], ['rost', 'kleb', 'haftet', 'schwierig'], ['einfach', 'leicht', 'sauber', 'besser']] }
]);
})();
