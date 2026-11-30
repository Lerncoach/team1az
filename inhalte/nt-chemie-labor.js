/* ZoPAmP – Natur und Technik › Chemie › Das Labor
   Chemie – was ist das?, Regeln im Labor, Laborgeräte (mit Memory), Gefahrensymbole (3 Aufgaben).
   Stellt Zeichenhilfen für die weiteren Chemie-Dateien bereit: window.ZoPAmPChemie */
(() => {
const nt = window.ZOPAMP_FAECHER.find(f => f.id === 'nt');
const che = nt.themen.find(t => t.id === 'chemie');
const NIV = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const labor = { id: 'labor', titel: 'Das Labor', aufgaben: [] };
const reakt = { id: 'reaktionen', titel: 'Chemische Reaktionen', aufgaben: [] };
che.unterkapitel = [labor, reakt];
const was = { id: 'chemie', titel: 'Chemie – was ist das?', aufgaben: [] };
const regeln = { id: 'regeln', titel: 'Regeln im Labor', aufgaben: [] };
const geraete = { id: 'geraete', titel: 'Laborgeräte', aufgaben: [] };
const gefahr = { id: 'gefahren', titel: 'Gefahrensymbole', niveaus: NIV, aufgaben: [] };
const trennen = { id: 'trennverfahren', titel: 'Trennverfahren', niveaus: NIV, aufgaben: [] };
const teilchen = { id: 'teilchenmodell', titel: 'Das Teilchenmodell', niveaus: NIV, aufgaben: [] };
labor.unterkapitel = [was, regeln, geraete, gefahr, trennen, teilchen];

/* ---------- Zeichenhilfen: Glas und Flüssigkeit ---------- */
const GL = 'fill="rgba(214,232,238,.55)" stroke="#4f6b78" stroke-width="2.5" stroke-linejoin="round"';
const GLANZ = (d) => `<path d="${d}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75" fill="none"/>`;
const svg120 = (inhalt, name) => `<svg viewBox="0 0 120 120" role="img" aria-label="${name}">${inhalt}</svg>`;
const G = {
  becherglas: () => `<path d="M30 20h60v82q0 6-6 6H36q-6 0-6-6z" ${GL}/><path d="M32 64h56v38q0 4-4 4H36q-4 0-4-4z" fill="#79c0d6" opacity=".85"/><path d="M30 20q-6 0-8-6" fill="none" stroke="#4f6b78" stroke-width="2.5"/>${[36, 48, 60, 72, 84].map(y => `<path d="M76 ${y}h10" stroke="#4f6b78" stroke-width="1.6"/>`).join('')}${GLANZ('M38 28v66')}`,
  reagenzglas: () => `<path d="M50 8h20v92a10 10 0 0 1-20 0z" ${GL}/><path d="M52.5 66h15v34a7.5 7.5 0 0 1-15 0z" fill="#e05a4a"/><path d="M46 8h28" stroke="#4f6b78" stroke-width="3" stroke-linecap="round"/>${GLANZ('M56 16v70')}`,
  trichter: () => `<path d="M20 18h80L67 62v46H53V62z" ${GL}/><path d="M20 18q40 10 80 0" fill="none" stroke="#4f6b78" stroke-width="1.5"/>${GLANZ('M32 24l24 32')}`,
  erlenmeyerkolben: () => `<path d="M50 10h20v32l26 56q3 8-6 8H30q-9 0-6-8l26-56z" ${GL}/><path d="M37.5 74h45l12 24q2.5 6-4.5 6H30q-7 0-4.5-6z" fill="#8fd18a" opacity=".9"/><path d="M47 10h26" stroke="#4f6b78" stroke-width="3" stroke-linecap="round"/>${GLANZ('M54 20v22l-16 34')}`,
  messzylinder: () => `<path d="M34 98h52l6 12H28z" fill="#5d7480"/><path d="M48 10h24v88H48z" ${GL}/><path d="M48 10l-4-4" stroke="#4f6b78" stroke-width="2.5"/><rect x="50" y="46" width="20" height="51" fill="#79c0d6" opacity=".85"/><path d="M50 46q10 5 20 0" fill="none" stroke="#2d7fa6" stroke-width="1.5"/>${Array.from({ length: 10 }, (_, k) => `<path d="M${k % 2 ? 64 : 58} ${18 + k * 8}H72" stroke="#4f6b78" stroke-width="1.4"/>`).join('')}${GLANZ('M53 16v76')}`,
  petrischale: () => `<path d="M14 80v8a46 14 0 0 0 92 0v-8" ${GL}/><ellipse cx="60" cy="80" rx="46" ry="14" ${GL}/><ellipse cx="60" cy="82" rx="41" ry="11" fill="#efd98c"/>${[[44, 80, 4], [62, 85, 3], [74, 79, 5], [53, 86, 2.5], [80, 86, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6f2e4" stroke="#c9b26a"/>`).join('')}
    <path d="M16 46v8a48 14 0 0 0 96 0v-8" ${GL}/><ellipse cx="64" cy="46" rx="48" ry="14" ${GL}/>${GLANZ('M30 42q20-8 40-8')}`,
  pipette: () => `<path d="M50 30V14q10-10 20 0v16z" fill="#d42a1f" stroke="#8e1b14" stroke-width="1.5"/><path d="M53 30h14v56l-5 26h-4l-5-26z" ${GL}/><path d="M55.5 70h9v16l-4.3 22h-.4l-4.3-22z" fill="#79c0d6"/>${GLANZ('M57 36v40')}`,
  thermometer: () => `<rect x="53" y="6" width="14" height="94" rx="7" ${GL}/><circle cx="60" cy="102" r="11" fill="#d42a1f" stroke="#4f6b78" stroke-width="2.5"/><rect x="58" y="40" width="4" height="62" fill="#d42a1f"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${k % 2 ? 66 : 64} ${16 + k * 10}H70" stroke="#4f6b78" stroke-width="1.4"/>`).join('')}${GLANZ('M56 14v60')}`,
  laborwaage: () => `<path d="M12 72h96l6 34H6z" fill="#e8e6e0" stroke="#6b6b6b" stroke-width="2"/><rect x="28" y="80" width="64" height="17" rx="3" fill="#1d1d1f"/><text x="60" y="93" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#e0a800">125.4 g</text><circle cx="100" cy="90" r="3.5" fill="#d42a1f"/><rect x="55" y="62" width="10" height="10" fill="#8a8a8a"/><ellipse cx="60" cy="62" rx="40" ry="8" fill="#cfcfcf" stroke="#6b6b6b" stroke-width="2"/><ellipse cx="60" cy="60" rx="34" ry="5" fill="#e4e4e4"/>`,
  bunsenbrenner: () => `<defs><linearGradient id="bb-m" x1="0" x2="1"><stop offset="0" stop-color="#8a8a8a"/><stop offset=".45" stop-color="#e6e6e6"/><stop offset="1" stop-color="#7a7a7a"/></linearGradient></defs>
    <path d="M70 98q24 2 40 14" fill="none" stroke="#d4882a" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="106" rx="30" ry="7" fill="#4a4a4a"/><path d="M30 106v-6h60v6" fill="#5a5a5a"/>
    <rect x="53" y="40" width="14" height="60" fill="url(#bb-m)" stroke="#555" stroke-width="1.5"/><rect x="50" y="78" width="20" height="12" fill="#9a9a9a" stroke="#555" stroke-width="1.5"/><rect x="54" y="81" width="4" height="6" fill="#2b2b2b"/><rect x="62" y="81" width="4" height="6" fill="#2b2b2b"/>
    <path d="M60 2q-14 20-7 36h14q7-16-7-36z" fill="#5a8fd8" opacity=".75"/><path d="M60 16q-6 10-3 22h6q3-12-3-22z" fill="#b8dcff"/>`,
  spatelloeffel: () => `<path d="M24 98L92 26" stroke="#8f8f8f" stroke-width="5" stroke-linecap="round"/><ellipse cx="97" cy="21" rx="12" ry="7" transform="rotate(-46 97 21)" fill="#c4c4c4" stroke="#6f6f6f" stroke-width="2"/><path d="M12 112l8-18 9 7-11 13z" fill="#c4c4c4" stroke="#6f6f6f" stroke-width="2" stroke-linejoin="round"/>`,
  tiegelzange: () => `<path d="M22 108L60 60L84 20q4-6 10-2" fill="none" stroke="#7a7a7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 110L60 60L68 16q2-8 9-6" fill="none" stroke="#9a9a9a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="60" r="4.5" fill="#555"/><path d="M84 20q8 4 6 12M68 16q8 0 10 6" fill="none" stroke="#6a6a6a" stroke-width="3"/>`
};
const GERAETE = [
  ['becherglas', 'Becherglas', 'Zum Mischen, Erhitzen und Aufbewahren von Flüssigkeiten. Die Skala zeigt das Volumen nur **ungefähr**.'],
  ['reagenzglas', 'Reagenzglas', 'Für kleine Mengen und kurze Versuche. Beim Erhitzen **schräg halten** und nie auf Menschen richten.'],
  ['trichter', 'Trichter', 'Zum Umfüllen ohne Verschütten. Mit Filterpapier wird er zum **Filter**.'],
  ['erlenmeyerkolben', 'Erlenmeyerkolben', 'Durch den engen Hals spritzt beim Schwenken nichts heraus. Man kann ihn gut verschliessen.'],
  ['messzylinder', 'Messzylinder', 'Misst das Volumen von Flüssigkeiten **genau**. Auf Augenhöhe am tiefsten Punkt der Wölbung ablesen.'],
  ['petrischale', 'Petrischale', 'Flache Schale mit Deckel – zum Beobachten, Trocknen oder um Bakterien wachsen zu lassen.'],
  ['pipette', 'Pipette', 'Saugt kleine Mengen einer Flüssigkeit auf und gibt sie **tropfenweise** wieder ab.'],
  ['thermometer', 'Thermometer', 'Misst die Temperatur. Nie zum Umrühren brauchen – es kann zerbrechen!'],
  ['laborwaage', 'Laborwaage', 'Bestimmt die Masse auf 0,1 g genau. Mit «Tara» zieht man das Gewicht des Gefässes ab.'],
  ['bunsenbrenner', 'Bunsenbrenner', 'Gasbrenner zum Erhitzen. Mit der Luftzufuhr stellt man die Flamme ein: gelb leuchtend oder blau rauschend und viel heisser.'],
  ['spatelloeffel', 'Spatellöffel', 'Zum Entnehmen von Pulvern und Körnern. **Nie** Chemikalien mit den Fingern anfassen.'],
  ['tiegelzange', 'Tiegelzange', 'Zum sicheren Halten heisser Gegenstände wie Tiegel oder Abdampfschalen.']
];
const geraet = k => svg120(G[k](), GERAETE.find(g => g[0] === k)[1]);

/* ---------- Gefahrensymbole (GHS) ---------- */
const ghsG = c => `<image href="assets/ghs/${c}.png" x="1" y="1" width="98" height="98"/>`;
const ghs = c => `<svg viewBox="0 0 100 100" role="img" aria-label="Gefahrensymbol ${c}">${ghsG(c)}</svg>`;
const GH = [
  ['GHS01', 'Explosiv', 'Kann explodieren – durch Feuer, Funken, Schlag oder Reibung.', 'Feuerwerk, Sprengstoff', 'Nicht erhitzen, nicht fallen lassen, Abstand halten.'],
  ['GHS02', 'Entzündlich', 'Fängt sehr leicht Feuer.', 'Benzin, Brennsprit, Spraydosen, Nagellackentferner', 'Weg von Flammen, Funken und Hitze.'],
  ['GHS03', 'Brandfördernd', 'Gibt Sauerstoff ab und lässt ein Feuer viel heftiger brennen.', 'Sauerstoff, gewisse Bleich- und Poolmittel', 'Nie neben brennbaren Stoffen lagern.'],
  ['GHS04', 'Gas unter Druck', 'Der Behälter steht unter Druck und kann bei Hitze platzen. Ausströmendes Gas kann eiskalt sein.', 'Propangasflasche, CO₂-Kartusche', 'Vor Hitze und Sonne schützen.'],
  ['GHS05', 'Ätzend', 'Zerstört Haut und Augen und greift Metalle an.', 'Abflussreiniger, Entkalker, Backofenreiniger', 'Schutzbrille und Handschuhe tragen.'],
  ['GHS06', 'Giftig', 'Schon kleine Mengen können zu schweren Vergiftungen oder zum Tod führen.', 'Methanol, gewisse Rattengifte', 'Nicht einatmen, nicht berühren, nicht verschlucken.'],
  ['GHS07', 'Gesundheitsschädlich', 'Kann Haut, Augen und Atemwege reizen, Allergien auslösen oder in grösseren Mengen schaden.', 'Geschirrspülmittel, Waschmittel', 'Haut- und Augenkontakt vermeiden.'],
  ['GHS08', 'Gesundheitsgefahr', 'Kann langfristig schwere Schäden verursachen (z. B. an der Lunge oder anderen Organen) oder beim Verschlucken in die Lunge gelangen.', 'Lampenöl, Terpentinersatz', 'Dämpfe nicht einatmen, nie verschlucken.'],
  ['GHS09', 'Umweltgefährdend', 'Schadet Tieren und Pflanzen, vor allem im Wasser.', 'viele Insektenmittel, Benzin', 'Nie in den Ausguss oder in die Natur – zur Sammelstelle bringen.']
];
const ghsName = c => GH.find(g => g[0] === c)[1];
function ghsReihe(codes, spalten, cw = 120) {
  const zeilen = Math.ceil(codes.length / spalten), W = spalten * cw, H = zeilen * 124 + 6, ziele = [];
  const inhalt = codes.map((c, k) => { const z = Math.floor(k / spalten), sp = k % spalten, inZeile = Math.min(spalten, codes.length - z * spalten), off = (spalten - inZeile) * cw / 2, x = off + sp * cw + 10, y = z * 124 + 6; ziele.push({ c, x: (x + 50) / W * 100, y: (y + 92) / H * 100 }); return `<g transform="translate(${x} ${y})">${ghsG(c)}</g>`; }).join('');
  return { svg: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gefahrensymbole"><rect width="${W}" height="${H}" fill="#fbfaf6" rx="8"/>${inhalt}</svg>`, ziele };
}

/* ---------- Bild: Das Schullabor ---------- */
function labor_bild() {
  const flasche = (x, y, f, gh) => `<rect x="${x}" y="${y}" width="16" height="26" rx="3" fill="${f}" stroke="#333" stroke-width="1"/><rect x="${x + 4}" y="${y - 6}" width="8" height="6" fill="#333"/><rect x="${x + 2}" y="${y + 8}" width="12" height="10" fill="#fff"/>${gh ? `<path d="M${x + 8} ${y + 9}l4 4-4 4-4-4z" fill="#fff" stroke="#d42a1f" stroke-width="1.2"/>` : ''}`;
  return `<svg viewBox="0 0 640 400" role="img" aria-label="Schullabor"><defs>
    <linearGradient id="lb-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1ece2"/><stop offset="1" stop-color="#e2dbcd"/></linearGradient>
    <linearGradient id="lb-h" x1="0" x2="1"><stop offset="0" stop-color="#d9ecf2" stop-opacity=".55"/><stop offset="1" stop-color="#b8d4de" stop-opacity=".35"/></linearGradient></defs>
  <rect width="640" height="400" fill="url(#lb-w)"/><rect y="330" width="640" height="70" fill="#b9ad98"/>${[0, 80, 160, 240, 320, 400, 480, 560].map(x => `<path d="M${x} 330l-30 70" stroke="#a89c86"/>`).join('')}
  <rect x="18" y="56" width="134" height="180" rx="4" fill="#9b7a52" stroke="#6b4f30" stroke-width="2"/><rect x="26" y="64" width="56" height="164" fill="url(#lb-h)" stroke="#6b4f30"/><rect x="88" y="64" width="56" height="164" fill="url(#lb-h)" stroke="#6b4f30"/>
  <path d="M26 118h118M26 176h118" stroke="#6b4f30" stroke-width="3"/>
  ${flasche(32, 88, '#7a4a1e', 1)}${flasche(54, 88, '#e9e4d6', 1)}${flasche(94, 88, '#7a4a1e')}${flasche(116, 88, '#e9e4d6', 1)}${flasche(36, 146, '#e9e4d6')}${flasche(98, 146, '#7a4a1e', 1)}${flasche(120, 146, '#2f5d3a', 1)}${flasche(40, 202, '#7a4a1e', 1)}${flasche(104, 202, '#e9e4d6')}
  <path d="M195 0v44" stroke="#9a9a9a" stroke-width="5"/><path d="M180 44h30l-5 8h-20z" fill="#7a7a7a"/><path d="M206 50v40" stroke="#3f9a52" stroke-width="2"/><circle cx="206" cy="92" r="3" fill="#3f9a52"/>
  <rect x="176" y="98" width="40" height="30" rx="3" fill="#2e8b45"/><ellipse cx="196" cy="113" rx="10" ry="6" fill="#fff"/><circle cx="196" cy="113" r="3.5" fill="#2e8b45"/><path d="M192 122l-3 4M200 122l3 4M196 123v4" stroke="#fff" stroke-width="1.5"/>
  <circle cx="290" cy="86" r="22" fill="#fff" stroke="#d42a1f" stroke-width="5"/><path d="M279 92h18l-2 6h-14zM280 88q9-10 18 0z" fill="#c98a3a"/><rect x="298" y="76" width="7" height="14" rx="2" fill="#7a5a3a"/><path d="M275 101L305 71" stroke="#d42a1f" stroke-width="5"/>
  <rect x="360" y="70" width="44" height="34" rx="4" fill="#2e8b45"/><path d="M382 77v20M372 87h20" stroke="#fff" stroke-width="6"/>
  <rect x="424" y="122" width="36" height="34" rx="3" fill="#d42a1f"/><text x="442" y="137" text-anchor="middle" class="lb-w">LÖSCH-</text><text x="442" y="149" text-anchor="middle" class="lb-w">DECKE</text>
  <rect x="432" y="204" width="20" height="56" rx="7" fill="#d42a1f" stroke="#8e1b14"/><rect x="436" y="196" width="12" height="9" fill="#333"/><path d="M448 200q14 0 12 24" fill="none" stroke="#333" stroke-width="3"/><rect x="435" y="222" width="14" height="12" fill="#fff"/>
  <rect x="472" y="40" width="152" height="290" fill="#d8d4cc" stroke="#8a857a" stroke-width="2"/><rect x="484" y="62" width="128" height="150" fill="#3a3a3a"/><path d="M500 194h40l-6-12h-28z" fill="#9fc3d1" stroke="#ccc"/><rect x="514" y="160" width="12" height="24" fill="#9fc3d1" stroke="#ccc"/>
  <path d="M520 156q-8-16 4-28t2-30M532 150q10-14-2-26" stroke="#c9e2b8" stroke-width="5" fill="none" opacity=".7"/><rect x="484" y="62" width="128" height="104" fill="url(#lb-h)" stroke="#8a857a" stroke-width="3"/><rect x="530" y="160" width="36" height="6" fill="#8a857a"/><text x="548" y="56" text-anchor="middle" class="lb-t">ABZUG</text>
  <rect x="472" y="212" width="152" height="10" fill="#4a4a4a"/>
  <path d="M286 176q-22 4-26 30" fill="none" stroke="#5b3a22" stroke-width="7" stroke-linecap="round"/>
  <path d="M262 250q-2-58 38-70q40 12 38 70z" fill="#fbfbf8" stroke="#bdbdb5" stroke-width="2"/><path d="M300 182v68" stroke="#d8d8d0" stroke-width="2"/>
  <path d="M268 222l-20 26M332 222l26 24" stroke="#fbfbf8" stroke-width="12" stroke-linecap="round"/><circle cx="246" cy="250" r="6" fill="#f0c8a8"/><circle cx="360" cy="248" r="6" fill="#f0c8a8"/>
  <circle cx="300" cy="158" r="18" fill="#f0c8a8"/><path d="M282 154q2-22 18-22t18 22q-6-10-18-10t-18 10z" fill="#5b3a22"/><circle cx="286" cy="146" r="5" fill="#d42a1f"/>
  <rect x="284" y="152" width="32" height="11" rx="5" fill="rgba(200,230,240,.7)" stroke="#333" stroke-width="2"/><path d="M282 157h-2M318 157h2" stroke="#333" stroke-width="2"/>
  <rect x="150" y="248" width="320" height="12" fill="#2b2b2b"/><rect x="158" y="260" width="304" height="70" fill="#d9d2c2" stroke="#a89c86"/><path d="M310 260v70" stroke="#a89c86"/>
  <path d="M198 248v-26h22v26" ${GL}/><path d="M200 248v-12h18v12" fill="#8fd18a"/><path d="M226 248l8-22h8l8 22z" ${GL}/>
  <ellipse cx="382" cy="246" rx="16" ry="3" fill="#4a4a4a"/><rect x="378" y="216" width="8" height="30" fill="#aaa" stroke="#555"/><path d="M382 182q-9 14-5 32h10q4-18-5-32z" fill="#5a8fd8" opacity=".75"/>
  <path d="M410 176l-34 34" stroke="#4f6b78" stroke-width="9" stroke-linecap="round" opacity=".6"/><path d="M412 174l12-12" stroke="#7a5a3a" stroke-width="5" stroke-linecap="round"/>
  <rect x="168" y="296" width="24" height="36" fill="#e0a800" stroke="#7a5c00"/><rect x="196" y="296" width="24" height="36" fill="#d42a1f" stroke="#8e1b14"/><rect x="224" y="296" width="24" height="36" fill="#6b6b6b" stroke="#333"/><path d="M168 302h80" stroke="#111" stroke-width="2"/>
  </svg>`;
}
const LB = [
  [300 / 6.4, 157 / 4, 'Schutzbrille', 'Beim Experimentieren trägst du **immer eine Schutzbrille** – auch wenn du nur zuschaust. Ein einziger Spritzer kann ein Auge für immer schädigen.'],
  [300 / 6.4, 215 / 4, 'Labormantel und Haare', 'Ein **Labormantel** schützt Haut und Kleider. **Lange Haare** bindest du zusammen, Schals und lose Bänder legst du ab – sie können Feuer fangen.'],
  [383 / 6.4, 205 / 4, 'Bunsenbrenner und Reagenzglas', 'Den brennenden Brenner **nie unbeaufsichtigt** lassen. Ein Reagenzglas erhitzt du **schräg** mit dem Reagenzglashalter – die Öffnung zeigt **nie auf Menschen**.'],
  [85 / 6.4, 140 / 4, 'Chemikalien', '**Etikett lesen** und auf Gefahrensymbole achten. Chemikalien **nie probieren** und nie direkt daran riechen: Den Geruch mit der Hand **zufächeln**. Nur so viel nehmen wie nötig.'],
  [548 / 6.4, 140 / 4, 'Der Abzug', 'Versuche, bei denen giftige oder stinkende Gase entstehen, macht man im **Abzug**. Ein Ventilator saugt die Gase nach draussen ab.'],
  [196 / 6.4, 113 / 4, 'Augendusche und Notdusche', 'Präge dir ein, wo sie sind! Bei einem Spritzer ins Auge **mindestens 10 Minuten** mit Wasser spülen. Brennende Kleider löscht man unter der Notdusche.'],
  [290 / 6.4, 86 / 4, 'Essen und Trinken verboten', 'Im Labor wird **nicht gegessen und nicht getrunken**. Nach dem Experimentieren wäschst du dir die Hände.'],
  [382 / 6.4, 87 / 4, 'Erste Hilfe und Unfälle melden', 'Jeder Unfall und jedes zerbrochene Glas wird **sofort der Lehrperson gemeldet** – auch wenn es nur klein scheint.'],
  [442 / 6.4, 185 / 4, 'Feuerlöscher und Löschdecke', 'Wisse, wo Feuerlöscher und Löschdecke hängen. Kleine Brände erstickt man mit der Löschdecke. Ruhe bewahren!'],
  [208 / 6.4, 314 / 4, 'Abfälle richtig entsorgen', 'Reste gehören in die **richtigen Sammelbehälter** – nie einfach in den Ausguss oder den Abfalleimer. Die Lehrperson sagt dir, wohin.']
];

/* ---------- Chemie – was ist das? ---------- */
was.einleitung = {
  titel: 'Chemie – was ist das?',
  text: 'Chemie ist die Lehre von den **Stoffen**: Woraus bestehen sie, welche **Eigenschaften** haben sie – und wie **verwandeln** sie sich in neue Stoffe?',
  tabs: [
    { titel: 'Was ist Chemie?', exponate: [
      { typ: 'bloecke', bloecke: [
        'Alles um dich herum besteht aus **Stoffen**: Wasser, Holz, Luft, Zucker, Eisen, sogar du selbst. Chemikerinnen und Chemiker untersuchen diese Stoffe, trennen sie, stellen neue her – und erklären, was dabei im Kleinsten passiert.',
        { merke: 'In der Chemie unterscheidet man zwischen dem **Gegenstand** (z. B. ein Löffel) und dem **Stoff**, aus dem er besteht (z. B. Edelstahl, Holz oder Kunststoff).' }
      ]},
      { typ: 'karten', titel: 'Chemie im Alltag', karten: [
        { symbol: '🍞', vorne: 'Backen', hinten: 'Backpulver bildet beim Erhitzen ein Gas. Darum geht der Kuchen auf.' },
        { symbol: '🔥', vorne: 'Feuer', hinten: 'Beim Verbrennen entstehen aus Holz und Sauerstoff neue Stoffe: Kohlenstoffdioxid, Wasser und Asche.' },
        { symbol: '🚲', vorne: 'Rost', hinten: 'Eisen reagiert mit Sauerstoff und Wasser zu Rost – ein ganz neuer, brüchiger Stoff.' },
        { symbol: '🧼', vorne: 'Waschen', hinten: 'Seife verbindet sich mit Fett und Wasser – so lässt sich Schmutz auswaschen.' },
        { symbol: '💊', vorne: 'Medikamente', hinten: 'Viele Medikamente werden in Chemie- und Pharmafirmen hergestellt – die Region Basel ist dafür weltbekannt.' },
        { symbol: '🎆', vorne: 'Feuerwerk', hinten: 'Verschiedene Stoffe färben die Flamme: Kupfer grün, Natrium gelb, Strontium rot.' }
      ]}
    ]},
    { titel: 'Stoffe und Eigenschaften', exponate: [
      { typ: 'bloecke', titel: 'Stoffe erkennt man an ihren Eigenschaften', bloecke: [
        { tabelle: { kopf: ['Eigenschaft', 'Beispiel'], zeilen: [
          ['**Farbe, Glanz**', 'Kupfer ist rotbraun und glänzt, Schwefel ist gelb.'],
          ['**Geruch**', 'Essig riecht sauer (nur zufächeln!).'],
          ['**Aggregatzustand**', 'Bei Zimmertemperatur fest, flüssig oder gasförmig.'],
          ['**Schmelz- und Siedetemperatur**', 'Wasser schmilzt bei 0 °C und siedet bei 100 °C.'],
          ['**Löslichkeit**', 'Zucker löst sich in Wasser, Sand nicht.'],
          ['**Dichte**', 'Holz schwimmt auf Wasser, Eisen geht unter.'],
          ['**Magnetisch**', 'Eisen wird vom Magneten angezogen, Aluminium nicht.'],
          ['**Elektrische Leitfähigkeit**', 'Metalle leiten Strom, Kunststoff nicht.']
        ] } },
        { merke: 'Jeder **Reinstoff** hat eine ganz bestimmte Kombination von Eigenschaften – wie ein Steckbrief.' }
      ]}
    ]},
    { titel: 'Physik oder Chemie?', exponate: [
      { typ: 'bloecke', bloecke: [
        'Bei einem **physikalischen Vorgang** bleibt der Stoff derselbe – er ändert nur seine Form oder seinen Zustand. Bei einer **chemischen Reaktion** entsteht ein **neuer Stoff** mit neuen Eigenschaften.',
        { tabelle: { kopf: ['Vorgang', 'Was passiert?', 'Neuer Stoff?'], zeilen: [
          ['Eis schmilzt', 'Wasser wird flüssig – es bleibt Wasser.', 'Nein → physikalisch'],
          ['Zucker löst sich in Tee', 'Der Zucker verteilt sich – beim Eindampfen ist er wieder da.', 'Nein → physikalisch'],
          ['Holz verbrennt', 'Es entstehen Asche, Rauch und Gase.', 'Ja → chemisch'],
          ['Ein Nagel rostet', 'Aus Eisen wird Rost.', 'Ja → chemisch'],
          ['Ein Kuchen wird gebacken', 'Teig wird zu einem lockeren, braunen Kuchen.', 'Ja → chemisch']
        ] } }
      ]}
    ]},
    { titel: 'Geschichte', exponate: [
      { typ: 'zeitleiste', titel: 'Von der Alchemie zur modernen Chemie', ereignisse: [
        { jahr: 'Urzeit', titel: 'Das Feuer', text: 'Menschen lernen, Feuer zu machen – die erste «chemische Technik». Damit kochen sie, brennen Ton und schmelzen später Metalle.' },
        { jahr: 'Mittelalter', titel: 'Die Alchemisten', text: 'Alchemisten wollen aus unedlen Metallen **Gold** machen. Das gelingt nie – aber sie erfinden viele Laborgeräte und Verfahren wie das Destillieren.' },
        { jahr: '1669', titel: 'Phosphor leuchtet', text: 'Der Alchemist Hennig Brand in Hamburg gewinnt aus Urin einen Stoff, der im Dunkeln leuchtet: **Phosphor**.' },
        { jahr: '1789', titel: 'Nichts geht verloren', text: 'Antoine Lavoisier zeigt mit genauen Messungen: Bei chemischen Reaktionen geht **keine Masse verloren**. Die Chemie wird zur exakten Wissenschaft.' },
        { jahr: '1855', titel: 'Der Bunsenbrenner', text: 'Robert Wilhelm Bunsen entwickelt den Gasbrenner, der heute noch seinen Namen trägt.' },
        { jahr: '1869', titel: 'Das Periodensystem', text: 'Dmitri Mendelejew ordnet alle bekannten Elemente in einer Tabelle – dem **Periodensystem**.' },
        { jahr: 'Heute', titel: 'Chemie überall', text: 'Medikamente, Kunststoffe, Akkus, Farben, Dünger: Ohne Chemie gäbe es den heutigen Alltag nicht.' }
      ]}
    ]},
    { titel: 'Mehr dazu', exponate: [{ typ: 'links', links: [
      { art: 'Text + Video', quelle: 'studyflix', titel: 'Der Gasbrenner (Bunsenbrenner)', text: 'Aufbau und Flammen', url: 'https://studyflix.de/chemie/gasbrenner-4567' },
      { art: 'Lexikon', quelle: 'Lernhelfer', titel: 'Gasbrenner', url: 'https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/gasbrenner' },
      { art: 'Info', quelle: 'cheminfo.ch (Bund)', titel: 'Chemikalien im Alltag sicher verwenden', url: 'https://www.cheminfo.ch' }
    ]}]}
  ]
};

/* ---------- Regeln im Labor ---------- */
regeln.einleitung = {
  titel: 'Sicher im Labor',
  text: 'Im Labor arbeitest du mit Feuer, Glas und Chemikalien. Mit ein paar Regeln passiert nichts. **Klicke auf alle zehn Punkte** im Labor.',
  tabs: [
    { titel: 'Das Labor', exponate: [
      { typ: 'bildanalyse', breit: true, titel: 'Entdecke das Schullabor', svg: labor_bild(), punkte: LB.map(([x, y, titel, text]) => ({ x, y, titel, text })) },
      { typ: 'karten', titel: 'Was tun, wenn …?', karten: [
        { symbol: '👁', vorne: '… etwas ins Auge spritzt?', hinten: 'Sofort zur **Augendusche** und mindestens 10 Minuten spülen. Lehrperson rufen.' },
        { symbol: '🔥', vorne: '… du dich verbrennst?', hinten: 'Die Stelle **10–15 Minuten** unter kühles (nicht eiskaltes) fliessendes Wasser halten.' },
        { symbol: '🧥', vorne: '… Kleider Feuer fangen?', hinten: 'Nicht rennen! Unter die **Notdusche** oder mit der **Löschdecke** ersticken.' },
        { symbol: '🧪', vorne: '… jemand eine Chemikalie verschluckt?', hinten: 'Lehrperson informieren und die Notfallnummer **145** (Tox Info Suisse) anrufen. Packung mitnehmen.' },
        { symbol: '🔪', vorne: '… ein Glas zerbricht?', hinten: 'Nicht mit blossen Händen aufsammeln. Lehrperson melden – Scherben kommen in einen speziellen Behälter.' }
      ]}
    ]}
  ]
};

/* ---------- Laborgeräte ---------- */
geraete.einleitung = {
  titel: 'Die wichtigsten Laborgeräte',
  text: 'Jedes Gerät hat seine Aufgabe. Lerne die zwölf wichtigsten kennen – und teste dich danach im **Memory**.',
  tabs: [
    { titel: 'Die Geräte', exponate: [{ typ: 'galerie', items: GERAETE.map(([k, titel, text]) => ({ svg: geraet(k), titel, text })) }] },
    { titel: 'Memory', exponate: [{ typ: 'memory', titel: 'Laborgeräte-Memory', anleitung: 'Decke zwei Karten auf. Findest du Bild und Name, bleiben sie offen.', paare: GERAETE.map(([k, name]) => ({ svg: geraet(k), name })) }] }
  ]
};

/* ---------- Gefahrensymbole ---------- */
gefahr.einleitung = {
  titel: 'Gefahrensymbole',
  text: 'Gefährliche Stoffe erkennst du an den **Gefahrensymbolen**: rote Rauten mit schwarzem Bild auf weissem Grund. Sie gelten weltweit (System **GHS**) und stehen auf Laborflaschen genauso wie auf Putzmitteln zu Hause.',
  tabs: [
    { titel: 'Die neun Symbole', exponate: [
      { typ: 'galerie', klein: true, items: GH.map(([c, n, b, bsp, tun]) => ({ svg: ghs(c), titel: n, text: [b, `**Beispiel:** ${bsp}`, `**So schützt du dich:** ${tun}`] })) }
    ]},
    { titel: 'Gut zu wissen', exponate: [
      { typ: 'bloecke', bloecke: [
        'Die Symbole zeigen die Gefahr nur **grob**. Genaueres steht im Text auf dem Etikett: im **Gefahrenhinweis** (z. B. «Verursacht schwere Augenschäden») und in den **Sicherheitshinweisen** (z. B. «Schutzbrille tragen»).',
        { merke: '**Notfall?** Bei Vergiftungen in der Schweiz sofort die Nummer **145** anrufen (Tox Info Suisse) – rund um die Uhr. Die Packung mitnehmen.' },
        'Früher gab es **orange Quadrate** mit schwarzen Symbolen. Diese alten Zeichen sind heute ersetzt – du findest sie aber manchmal noch auf alten Flaschen im Keller.'
      ]},
      { typ: 'links', links: [
        { art: 'Info', quelle: 'cheminfo.ch (Bund)', titel: 'Gefahrensymbole und Etiketten', url: 'https://www.cheminfo.ch' },
        { art: 'Artikel', quelle: 'Suva', titel: 'Was bedeuten die Gefahrensymbole?', url: 'https://www.suva.ch/de-ch/ueber-uns/news-und-medien/news/arbeitssicherheit/was-bedeuten-die-gefahrenpiktogramme' }
      ]}
    ]}
  ]
};

/* ---------- Übungen: Gefahrensymbole ---------- */
const U = (kap, slug, thema, niveau, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `nt-che-${kap}-${slug}-${niveau}`, fach: 'nt', kapitel: `chemie/labor/${kap}`, thema, niveau, titel, art: 'Übung', fragen });
const R5 = ghsReihe(['GHS02', 'GHS05', 'GHS06', 'GHS07', 'GHS09'], 3, 200), R9 = ghsReihe(GH.map(g => g[0]), 3, 200), R9b = ghsReihe(GH.map(g => g[0]), 5);
const GA = 'Gefahrensymbole zuordnen';
U('gefahren', 'zuordnen', GA, 1, 'Fünf wichtige Symbole', [
  { typ: 'platzieren', frage: 'Setze die Namen unter das richtige Symbol.', breit: true, bild: R5.svg, ziele: R5.ziele.map(z => ({ name: ghsName(z.c), x: z.x, y: z.y })) },
  { typ: 'single', frage: 'Woran erkennst du ein Gefahrensymbol?', optionen: ['*an der roten Raute mit schwarzem Bild auf weissem Grund', 'an einem grünen Kreis', 'an einem blauen Quadrat', 'an einem gelben Dreieck mit Text'] }
]);
U('gefahren', 'zuordnen', GA, 2, 'Alle neun Symbole', [
  { typ: 'platzieren', frage: 'Setze alle neun Namen unter das richtige Symbol.', breit: true, bild: R9.svg, ziele: R9.ziele.map(z => ({ name: ghsName(z.c), x: z.x, y: z.y })) },
  { typ: 'zuordnen', frage: 'Was bedeutet das Symbol?', paare: [['Entzündlich', 'fängt leicht Feuer'], ['Ätzend', 'zerstört Haut und Augen'], ['Gas unter Druck', 'Behälter kann bei Hitze platzen'], ['Umweltgefährdend', 'schadet Tieren und Pflanzen im Wasser'], ['Brandfördernd', 'lässt ein Feuer heftiger brennen']] }
]);
U('gefahren', 'zuordnen', GA, 3, 'Gefahren im Haushalt', [
  { typ: 'beschriften', frage: 'Benenne alle neun Gefahrensymbole ohne Hilfe.', breit: true, bild: R9b.svg, ziele: R9b.ziele.map(z => ({ name: { GHS01: 'Explosiv/explosionsgefährlich/Explosion/explodiert', GHS02: 'Entzündlich/leicht entzündlich/brennbar/entflammbar/Flamme', GHS03: 'Brandfördernd/oxidierend/Flamme über Kreis', GHS04: 'Gas unter Druck/Gase unter Druck/Gasflasche/Druckgas', GHS05: 'Ätzend/Ätzwirkung/korrosiv', GHS06: 'Giftig/sehr giftig/Gift/Totenkopf', GHS07: 'Gesundheitsschädlich/reizend/Achtung/Reizwirkung/Ausrufezeichen', GHS08: 'Gesundheitsgefahr/gesundheitsschädigend/Gesundheitsschaden/schwer gesundheitsschädigend', GHS09: 'Umweltgefährdend/Umweltgefahr/gewässergefährdend/umweltschädlich' }[z.c], x: z.x, y: z.y })) },
  { typ: 'zuordnen', frage: 'Welches Symbol steht vermutlich auf der Packung?', paare: [['Abflussreiniger', 'Ätzend'], ['Brennsprit', 'Entzündlich'], ['Propangasflasche für den Grill', 'Gas unter Druck'], ['Lampenöl', 'Gesundheitsgefahr'], ['Feuerwerksrakete', 'Explosiv']] },
  { typ: 'offen', frage: 'Ein kleines Kind hat aus einer Flasche Lampenöl getrunken. Was tust du?', muster: 'Sofort die Notfallnummer 145 (Tox Info Suisse) anrufen oder bei Atemnot 144. Kein Erbrechen auslösen, weil das Öl sonst in die Lunge gelangen kann. Die Flasche mitnehmen, damit man weiss, was das Kind getrunken hat. Beim Kind bleiben und es beobachten.', stichworte: [['145', '144', 'notfall', 'notruf', 'tox', 'anrufen', 'telefon'], ['erbrechen', 'nicht kotzen', 'nicht übergeben'], ['flasche', 'packung', 'etikett', 'mitnehmen'], ['bleiben', 'beobacht', 'erwachsen', 'eltern', 'hilfe holen']] }
]);

window.ZoPAmPChemie = { G, GL, GLANZ, geraet, ghs, ghsReihe };
})();
