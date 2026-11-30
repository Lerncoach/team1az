/* ZoPAmP – Deutsch › Schreiben › Bericht
   Drei Schreibaufgaben (Niveau Mittel) zu Bildern. Die Angaben in den Notizen sind erfunden.
   Die Texte werden nicht automatisch bewertet: Die Lehrperson liest sie in der Lehreransicht. */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const ber = de.themen.find(t => t.id === 'schreiben').unterkapitel.find(u => u.id === 'bericht');
ber.niveaus = ['Einstieg', 'Mittel', 'Anspruchsvoll'];

const T = (x, y, t, st = '', a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;
const AUFBAU = `<svg viewBox="0 0 640 380" role="img" aria-label="Aufbau eines Berichts: Titel, Lead, Textteil">
  <rect width="640" height="380" rx="12" fill="#fbfaf6"/>
  <rect x="24" y="22" width="300" height="336" rx="6" fill="#fff" stroke="#111" stroke-width="2"/>
  ${T(40, 46, 'ZÜRCHER TAGESPOST', 'font-size:10px;font-weight:700;letter-spacing:2px;fill:#999')}
  <rect x="40" y="60" width="268" height="44" rx="4" fill="#111"/>${T(52, 89, 'Dachstock in Hinterau ausgebrannt', 'font-size:15px;font-weight:800;fill:#f2c200')}
  <rect x="40" y="116" width="268" height="62" rx="4" fill="#f2c200" opacity=".35"/>
  ${[0, 1, 2, 3].map(k => `<rect x="48" y="${126 + k * 12}" width="${[250, 240, 252, 150][k]}" height="6" rx="3" fill="#111"/>`).join('')}
  ${Array.from({ length: 12 }, (_, k) => `<rect x="48" y="${196 + k * 13}" width="${[252, 245, 250, 230, 252, 120, 248, 252, 240, 250, 236, 160][k]}" height="5" rx="2.5" fill="#bbb"/>`).join('')}
  <path d="M312 82h40M312 147h40M312 270h40" stroke="#d42a1f" stroke-width="2.5"/><circle cx="352" cy="82" r="4" fill="#d42a1f"/><circle cx="352" cy="147" r="4" fill="#d42a1f"/><circle cx="352" cy="270" r="4" fill="#d42a1f"/>
  ${T(364, 76, 'Titel', 'font-size:17px;font-weight:800;fill:#111')}${T(364, 96, 'kurz und genau: Worum geht es?', 'font-size:13px;fill:#444')}
  ${T(364, 136, 'Lead', 'font-size:17px;font-weight:800;fill:#111')}${T(364, 156, '1–2 Sätze, das Wichtigste:', 'font-size:13px;fill:#444')}${T(364, 174, 'Wer? Was? Wann? Wo?', 'font-size:13px;font-weight:700;fill:#c99700')}
  ${T(364, 252, 'Textteil', 'font-size:17px;font-weight:800;fill:#111')}${T(364, 272, 'Einzelheiten in der richtigen', 'font-size:13px;fill:#444')}${T(364, 290, 'Reihenfolge: Wie? Warum?', 'font-size:13px;fill:#444')}${T(364, 308, 'Welche Folgen?', 'font-size:13px;font-weight:700;fill:#c99700')}
</svg>`;

ber.einleitung = { titel: 'Der Bericht', text: 'Ein Bericht informiert genau und sachlich über ein Ereignis, z. B. einen Unfall, einen Brand oder einen Einbruch. Die Leserinnen und Leser sollen schnell verstehen, was passiert ist – ohne Gefühle und ohne eigene Meinung.', tabs: [
  { titel: 'Aufbau', exponate: [
    { typ: 'bild', svg: AUFBAU, text: 'Ein Bericht besteht aus **drei Teilen**: Titel, Lead und Textteil. Das Wichtigste steht immer zuerst.' },
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Teil', 'Was steht drin?', 'Beispiel'], zeilen: [
      ['**Titel**', 'Kurz, genau, macht neugierig. Oft ohne Verb.', 'Wohnhaus in Hinterau abgebrannt'],
      ['**Lead**', 'Ein bis zwei Sätze mit den wichtigsten W-Fragen: **Wer? Was? Wann? Wo?**', 'In der Nacht auf Samstag brannte in Hinterau der Dachstock eines Wohnhauses aus. Die Bewohner blieben unverletzt.'],
      ['**Textteil**', 'Die Einzelheiten der Reihe nach: **Wie** lief es ab? **Warum** geschah es? **Welche Folgen** hat es?', 'Gegen 23.30 Uhr bemerkte das Ehepaar Rauch im Treppenhaus …']] } }] }
  ] },
  { titel: 'Sprache', exponate: [
    { typ: 'bloecke', bloecke: [
      { liste: ['**Neutral und sachlich**: nur Tatsachen, keine Gefühle («schrecklich», «zum Glück») und keine eigene Meinung.', '**Nicht aus der Ich-Perspektive**: Du schreibst über andere Personen (er, sie, die Feuerwehr, die Polizei).', '**Eine Zeitform**: entweder durchgehend **Präteritum** (brannte, rückte aus) oder durchgehend **Präsens** (brennt, rückt aus). Nicht mischen!', '**Genaue Angaben**: Uhrzeit, Ort, Anzahl, Alter – so genau wie möglich.', '**Keine Vermutungen als Tatsache**: Ist etwas unklar, schreibst du es so: «Die Ursache ist noch unklar.»'] },
      { tabelle: { kopf: ['✗ So nicht', '✓ So ist es sachlich'], zeilen: [
        ['Ich sah, wie das Haus lichterloh brannte. Es war schrecklich!', 'Am Freitagabend brannte in Hinterau ein Wohnhaus.'],
        ['Die armen Leute haben alles verloren.', 'Das Haus ist nicht mehr bewohnbar. Das Ehepaar wohnt vorübergehend bei Verwandten.'],
        ['Die Diebe waren sicher Profis.', 'Die Polizei ermittelt. Von der Täterschaft fehlt jede Spur.'],
        ['Die Feuerwehr kommt und löschte das Feuer.', 'Die Feuerwehr kam und löschte das Feuer. (eine Zeitform)']] } },
      { merke: 'Faustregel: Ein Bericht klingt wie eine Meldung in der Zeitung oder im Radio – nicht wie ein Tagebuch.' }
    ] }
  ] },
  { titel: 'So gehst du vor', exponate: [
    { typ: 'bloecke', bloecke: [
      { liste: ['**1. Material anschauen**: Bild und Notizen genau lesen.', '**2. Ideen sammeln**: Beantworte im Feld «Schreiben-Vorbereitung» die W-Fragen in Stichworten.', '**3. Ordnen**: Was gehört in den Lead, was in den Textteil? Was geschah zuerst, was danach?', '**4. Schreiben**: Titel, Lead, Textteil – in ganzen Sätzen und in einer Zeitform.', '**5. Überprüfen**: Hake die Selbstkontrolle ab und lies deinen Text nochmals durch.'] },
      { merke: 'Die Angaben in den Notizen sind erfunden. Verwende sie – aber erfinde keine Gefühle oder Meinungen dazu.' }
    ] }
  ] }
]};

/* ---------- Bausteine der Aufgaben ---------- */
const material = (bild, alt, titel, notizen) => `<div class="ber-mat"><img src="assets/bericht/${bild}" alt="${alt}" loading="lazy"><div class="ber-notiz"><b>${titel}</b>${notizen ? `<span class="small">Erfundene Angaben</span><ul>${notizen.map(n => `<li>${n}</li>`).join('')}</ul>` : `<span class="ber-frage">?</span><span class="small">Hier gibt es keine Notizen. Schau das Bild genau an und überlege dir passende, glaubwürdige Angaben: Wann? Wo? Wer war beteiligt? Was geschah genau?</span>`}</div></div>`;
const CHECK = (eigene) => ['Mein Bericht hat einen **Titel**.', 'Der **Lead** beantwortet Wer? Was? Wann? Wo?', 'Im **Textteil** stehen Wie? Warum? und die Folgen – in der richtigen Reihenfolge.', 'Ich schreibe **sachlich**: keine Gefühle, keine eigene Meinung.', 'Ich schreibe **nicht in der Ich-Form**.', 'Ich bleibe bei **einer Zeitform** (Präteritum oder Präsens).',
  eigene ? 'Meine Angaben **passen zum Bild** und sind glaubwürdig.' : 'Ich habe **die Notizen verwendet** und nichts als Tatsache erfunden.'];
const VORB = 'Wer?\nWas?\nWann?\nWo?\nWie?\nWarum?';
const B = (id, niveau, titel, thema, woerter, mat, musterNotizen, musterBericht) => window.ZOPAMP_AUFGABE({ id: `de-bericht-${id}`, fach: 'deutsch', kapitel: 'schreiben/bericht', niveau, thema, titel, art: `Bericht schreiben · ca. ${woerter} Wörter`,
  theorie: { titel: 'Bericht: das Wichtigste', bloecke: [{ liste: ['**Titel** – **Lead** (Wer? Was? Wann? Wo?) – **Textteil** (Wie? Warum? Folgen?)', 'neutral und sachlich, nicht in der Ich-Form', 'durchgehend Präteritum **oder** Präsens', `Länge: ca. **${woerter} Wörter**`] }] },
  fragen: [
    { typ: 'schreiben', frage: 'Schreiben-Vorbereitung: Sammle hier deine Ideen.', svg: mat, svgBreit: true, zeilen: 8, platzhalter: VORB, muster: musterNotizen },
    { typ: 'schreiben', frage: `Bericht: Schreibe hier deinen Bericht mit Titel, Lead und Textteil (ca. ${woerter} Wörter).`, zeilen: 16, woerter, platzhalter: 'Titel\n\nLead …\n\nTextteil …', checkliste: CHECK(!mat.includes('<ul>')), muster: musterBericht }
  ] });

B('brand', 1, 'Ein Wohnhaus brennt', 'Brand', 120,
  material('hausbrand.jpg', 'Ein Wohnhaus brennt in der Nacht, Feuerwehrleute löschen', 'Notizen der Reporterin', [
    'Freitag, 14. August, ca. 23.30 Uhr', 'Wohnhaus am Dorfrand von Hinterau', 'Ehepaar (68 und 71 Jahre) bemerkt Rauch, alarmiert die Feuerwehr, beide unverletzt ins Freie', 'Feuerwehr Hinterau mit 45 Personen', 'Dachstock brennt vollständig aus', 'Haus nicht mehr bewohnbar']),
  'Wer? Ehepaar (68/71), Feuerwehr Hinterau (45 Personen)\nWas? Dachstock eines Wohnhauses brennt aus\nWann? Freitag, 14. August, ca. 23.30 Uhr\nWo? Dorfrand von Hinterau\nWie? Rauch bemerkt → Feuerwehr alarmiert → beide unverletzt ins Freie → Feuerwehr löscht\nWarum? nicht bekannt',
  'Wohnhaus in Hinterau ausgebrannt\n\nAm Freitagabend brannte am Dorfrand von Hinterau der Dachstock eines Wohnhauses vollständig aus. Die beiden Bewohner blieben unverletzt.\n\nAm 14. August gegen 23.30 Uhr bemerkte ein Ehepaar im Alter von 68 und 71 Jahren Rauch in seinem Haus. Der Mann alarmierte sofort die Feuerwehr. Danach verliessen beide so schnell wie möglich das Haus und warteten auf der Strasse. Kurze Zeit später traf die Feuerwehr Hinterau mit 45 Personen ein. Die Feuerwehrleute bekämpften die Flammen mit mehreren Schläuchen. Trotzdem brannte der ganze Dachstock aus. Die Löscharbeiten dauerten bis in die frühen Morgenstunden.\n\nDas Wohnhaus ist nicht mehr bewohnbar. Das Ehepaar muss nun eine neue Unterkunft suchen. Warum das Feuer ausbrach, ist noch nicht bekannt. Die Polizei untersucht den Fall.');

B('einbruch', 2, 'Einbruch in ein Uhrengeschäft', 'Einbruch', 150,
  material('einbruch.jpg', 'Eingeschlagene Schaufensterscheibe eines Uhrengeschäfts in der Nacht', 'Notizen aus der Polizeimeldung', [
    'Dienstag, 15. Juli, ca. 3.10 Uhr', 'Uhren- und Schmuckgeschäft an der Bahnhofstrasse in Alpwil', 'Drei maskierte Personen schlagen die Schaufensterscheibe mit Pickeln ein', 'Sie räumen mehrere Vitrinen aus; eine Vitrine bleibt auf der Strasse liegen', 'Anwohnerin hört den Lärm und ruft die Polizei', 'Täterschaft flüchtet in einem dunklen Auto talwärts', 'Polizei sperrt die Strasse ab, sichert Spuren, sucht Zeuginnen und Zeugen']),
  'Wer? drei maskierte Personen; Anwohnerin; Polizei\nWas? Einbruch in Uhren- und Schmuckgeschäft, Uhren gestohlen\nWann? Dienstag, 15. Juli, ca. 3.10 Uhr\nWo? Bahnhofstrasse, Alpwil\nWie? Scheibe mit Pickeln eingeschlagen → Vitrinen ausgeräumt → Anwohnerin ruft Polizei → Flucht im dunklen Auto talwärts\nWarum? Diebstahl – Täterschaft unbekannt',
  'Nächtlicher Einbruch in Uhrengeschäft in Alpwil\n\nIn der Nacht auf Dienstag brachen drei unbekannte Personen in ein Uhren- und Schmuckgeschäft an der Bahnhofstrasse in Alpwil ein. Sie stahlen mehrere Uhren und konnten flüchten.\n\nAm 15. Juli gegen 3.10 Uhr fuhren die drei maskierten Personen vor das Geschäft. Mit Pickeln schlugen sie die grosse Schaufensterscheibe ein. Anschliessend räumten sie mehrere Vitrinen aus. Eine Vitrine liessen sie auf der Strasse zurück. Eine Anwohnerin wurde durch den Lärm geweckt und alarmierte sofort die Polizei. Die Täterschaft flüchtete jedoch in einem dunklen Auto talwärts, bevor die erste Patrouille eintraf. Der ganze Einbruch dauerte nur wenige Minuten.\n\nDie Polizei sperrte die Bahnhofstrasse ab und sicherte bis am Morgen Spuren. Wie viele Uhren gestohlen wurden und wie hoch der Schaden ist, ist noch unklar. Die Polizei sucht nun Zeuginnen und Zeugen. Wer in der Nacht etwas Verdächtiges beobachtet hat, soll sich bei der Kantonspolizei melden.');

B('unfall', 3, 'Unfall auf der Landstrasse', 'Unfall', 180,
  material('unfall.jpg', 'Zwei ausgebrannte Autos auf einer Landstrasse, dahinter Feuerwehrautos', 'Notizen der Reporterin', null),
  'Beispiel – deine Angaben dürfen anders sein:\nWer? Lenker (24), Lenkerin (52), Ersthelfer, Feuerwehr, Polizei\nWas? Frontalkollision, beide Autos brennen aus\nWann? Sonntag, ca. 7.40 Uhr, Regen\nWo? Landstrasse zwischen Feldheim und Lindenau\nWie? Auto gerät in Kurve auf Gegenfahrbahn → Zusammenstoss → Feuer → Ersthelfer retten beide → Helikopter\nWarum? Ursache unklar, nasse Fahrbahn',
  'Zwei Schwerverletzte bei Frontalkollision\n\nAm Sonntagmorgen prallten auf der Landstrasse zwischen Feldheim und Lindenau zwei Autos frontal zusammen. Beide Fahrzeuge fingen Feuer und brannten vollständig aus. Die beiden Lenkenden wurden schwer verletzt und mussten mit einem Helikopter ins Spital gebracht werden.\n\nGegen 7.40 Uhr fuhr ein 24-jähriger Mann bei starkem Regen in Richtung Lindenau. In einer leichten Kurve geriet sein Auto auf die Gegenfahrbahn. Dort stiess es frontal mit dem Wagen einer 52-jährigen Frau zusammen. Durch die Wucht des Aufpralls wurden beide Fahrzeuge stark beschädigt. Kurz danach begannen beide Autos zu brennen. Zwei Autofahrer, die zufällig vorbeikamen, hielten sofort an. Sie zogen den Mann und die Frau aus den Fahrzeugen und alarmierten die Rettungskräfte. Ein Rettungshelikopter flog die beiden Schwerverletzten ins Kantonsspital.\n\nDie Feuerwehr rückte mit zwei Tanklöschfahrzeugen aus und löschte die brennenden Autos. Danach reinigte sie die Fahrbahn von Öl und Trümmerteilen. Die Landstrasse blieb während rund sechs Stunden gesperrt, der Verkehr wurde über Feldheim umgeleitet. Die Polizei klärt nun ab, wie es zum Unfall kam. Ob die nasse Fahrbahn eine Rolle spielte, ist noch unklar. Die Polizei sucht Zeuginnen und Zeugen.');
})();
