/* ZoPAmP – Deutsch › Schreiben › Bildbeschreibung
   Sechs Schreibaufgaben in drei Niveaus. Die Texte werden nicht automatisch bewertet. */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const bb = de.themen.find(t => t.id === 'schreiben').unterkapitel.find(u => u.id === 'bildbeschreibung');
bb.niveaus = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const IMG = (datei, alt) => `<img src="assets/bildbeschreibung/${datei}" alt="${alt}" loading="lazy">`;
const T = (x, y, t, st = '') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;

/* Raster: neun Bildbereiche */
const RASTER = `<svg viewBox="0 0 600 400" role="img" aria-label="Die neun Bildbereiche">
  <rect width="600" height="400" rx="10" fill="#fbfaf6"/><rect x="20" y="20" width="560" height="360" fill="#fff" stroke="#111" stroke-width="3"/>
  <path d="M206.7 20v360M393.3 20v360M20 140h560M20 260h560" stroke="#bbb" stroke-width="2" stroke-dasharray="6 6"/>
  ${[['obere linke Ecke', 'oben links'], ['oberer Bildrand', 'oben'], ['obere rechte Ecke', 'oben rechts'], ['linker Bildrand', 'links'], ['Bildmitte', 'im Zentrum'], ['rechter Bildrand', 'rechts'], ['untere linke Ecke', 'unten links'], ['unterer Bildrand', 'unten'], ['untere rechte Ecke', 'unten rechts']].map(([a, b], k) => { const x = 113 + (k % 3) * 186.7, y = 80 + Math.floor(k / 3) * 120; return `${k === 4 ? `<rect x="${x - 86}" y="${y - 52}" width="172" height="104" rx="6" fill="#f2c200" opacity=".35"/>` : ''}${T(x, y - 4, a, 'font-size:16px;font-weight:800;fill:#111')}${T(x, y + 18, b, 'font-size:13px;fill:#666')}`; }).join('')}
</svg>`;
/* Tiefe: Vorder-, Mittel-, Hintergrund */
const TIEFE = `<svg viewBox="0 0 600 300" role="img" aria-label="Vordergrund, Mittelgrund und Hintergrund">
  <rect width="600" height="300" rx="10" fill="#dceaf5"/>
  <path d="M0 150l90-60 70 40 90-70 110 80 80-50 160 70v140H0z" fill="#9aa9b8"/>${T(470, 70, 'Hintergrund', 'font-size:17px;font-weight:800;fill:#111')}${T(470, 90, 'ganz hinten, klein, oft blass', 'font-size:12px;fill:#333')}
  <path d="M0 210q150-50 300-20t300-10v120H0z" fill="#7fae6e"/><circle cx="160" cy="180" r="26" fill="#3f7d3a"/><rect x="156" y="190" width="8" height="28" fill="#6b4a2a"/><circle cx="420" cy="190" r="20" fill="#3f7d3a"/><rect x="417" y="198" width="6" height="22" fill="#6b4a2a"/>${T(300, 190, 'Mittelgrund', 'font-size:17px;font-weight:800;fill:#111')}
  <path d="M0 255q300-30 600 0v45H0z" fill="#c9a86a"/><circle cx="90" cy="238" r="14" fill="#111"/><rect x="80" y="250" width="20" height="40" rx="6" fill="#111"/>${T(300, 285, 'Vordergrund – ganz vorne, gross, deutlich', 'font-size:15px;font-weight:800;fill:#111')}
</svg>`;

bb.einleitung = { titel: 'Die Bildbeschreibung', text: 'Bei einer Bildbeschreibung beschreibst du ein Bild so genau, dass sich jemand, der es nicht sieht, das Bild vorstellen kann. Am Schluss sagst du, wie das Bild auf dich wirkt.', tabs: [
  { titel: 'Wo im Bild?', exponate: [
    { typ: 'bildanalyse', breit: true, titel: 'Bereiche eines Bildes', anleitung: 'Klicke auf die Nummern im Foto. So benennst du genau, wo etwas im Bild ist.', svg: IMG('demo.jpg', 'Demonstration vor dem Lincoln Memorial in Washington'), punkte: [
      { x: 62, y: 80, titel: 'Vordergrund', text: 'Ganz **vorne** im Bild, am nächsten bei der Betrachterin oder dem Betrachter. Hier halten Menschen ein grosses weisses Transparent mit blauer Schrift.' },
      { x: 30, y: 52, titel: 'Mittelgrund', text: 'Der Bereich **zwischen** vorne und hinten. Hier steht eine grosse Menschenmenge mit vielen Plakaten.' },
      { x: 52, y: 31, titel: 'Hintergrund', text: 'Ganz **hinten** im Bild. Hier steht ein grosses, weisses Gebäude mit Säulen.' },
      { x: 55, y: 50, titel: 'Bildmitte / Zentrum', text: 'Die **Mitte** des Bildes. Hier sieht man Personen mit hellen Plakaten. Was im Zentrum steht, wirkt oft besonders wichtig.' },
      { x: 30, y: 9, titel: 'Oberer Bildrand', text: '**Oben** im Bild: ein blauer Himmel mit weissen Wolken.' },
      { x: 95, y: 29, titel: 'Obere rechte Ecke', text: 'In der **oberen rechten Ecke** weht eine Fahne an einer Stange.' },
      { x: 9, y: 72, titel: 'Linker Bildrand', text: 'Am **linken Bildrand** ist ein zweites Transparent nur zur Hälfte zu sehen – das Bild ist hier abgeschnitten.' },
      { x: 92, y: 76, titel: 'Rechter Bildrand', text: 'Am **rechten Bildrand** steht eine Person in einer blauen Jacke und hält das Transparent fest.' },
      { x: 6, y: 95, titel: 'Untere linke Ecke', text: 'In der **unteren linken Ecke** sieht man nur den grauen Steinboden.' }
    ] },
    { typ: 'bild', svg: TIEFE, text: 'Die **Tiefe** eines Bildes: Vordergrund – Mittelgrund – Hintergrund. Was weiter hinten ist, wirkt kleiner.' },
    { typ: 'bild', svg: RASTER, text: 'Die **Fläche** eines Bildes: Mit diesen Wörtern sagst du genau, wo etwas ist.' }
  ] },
  { titel: 'Aufbau', exponate: [
    { typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Teil', 'Was schreibst du?', 'Beispiel'], zeilen: [
      ['**Einleitung**', 'Was für ein Bild ist es (Foto, Gemälde, Zeichnung)? Titel, Künstler/in und Jahr, falls bekannt. Worum geht es in einem Satz?', 'Das Gemälde «Der Windstoss» von Willem van de Velde zeigt ein Segelschiff in einem Sturm.'],
      ['**Hauptteil**', 'Was sieht man genau? Gehe **geordnet** vor: vom Vordergrund zum Hintergrund **oder** von links nach rechts **oder** vom Wichtigsten zum Unwichtigen. Beschreibe Personen, Gegenstände, Farben und Licht.', 'Im Vordergrund sieht man hohe, dunkle Wellen. In der Bildmitte …'],
      ['**Schluss**', 'Wie **wirkt** das Bild? Welche Stimmung löst es aus? Wie gefällt es dir – und warum?', 'Das Bild wirkt bedrohlich, weil der Himmel sehr dunkel ist.']] } }] },
    { typ: 'bloecke', bloecke: [{ merke: 'Im **Hauptteil** beschreibst du nur, was man sieht – sachlich und genau. Deine **Meinung** und deine Gefühle kommen erst im **Schluss**, dort darfst du «ich» schreiben.' }] }
  ] },
  { titel: 'Sprache', exponate: [
    { typ: 'bloecke', bloecke: [
      { liste: ['Du schreibst im **Präsens**: Man sieht …, Eine Frau sitzt …, Der Himmel ist …', '**Genaue Adjektive** statt «schön» oder «gut»: leuchtend, düster, blass, glitzernd, ruhig, bedrohlich …', '**Abwechslung** statt immer «Man sieht»: Es gibt …, Zu erkennen ist …, Daneben befindet sich …, Dahinter erhebt sich …, Im Zentrum steht …', '**Farben und Licht** beschreiben: hell / dunkel, warm (rot, orange, gelb) / kalt (blau, grün, grau), kräftig / blass'] },
      { tabelle: { kopf: ['Ortsangaben', 'Wirkung und Stimmung'], zeilen: [
        ['im Vordergrund, im Mittelgrund, im Hintergrund', 'fröhlich, friedlich, ruhig, harmonisch'],
        ['in der Bildmitte, im Zentrum', 'geheimnisvoll, träumerisch, märchenhaft'],
        ['am linken / rechten Bildrand', 'bedrohlich, unheimlich, düster, traurig'],
        ['in der oberen / unteren Ecke', 'angespannt, chaotisch, laut, lebendig'],
        ['davor, dahinter, daneben, darüber, darunter, zwischen', 'einsam, verloren, ängstlich, verzweifelt']] } }
    ] }
  ] }
]};

/* ---------- Aufgaben ---------- */
const info = (bild, alt, zeilen) => `<div class="ber-mat"><img src="assets/bildbeschreibung/${bild}" alt="${alt}" loading="lazy"><div class="ber-notiz"><b>Zum Bild</b><ul>${zeilen.map(z => `<li>${z}</li>`).join('')}</ul></div></div>`;
const HILFE_1 = ['Im Vordergrund sieht man …', 'In der unteren Ecke sieht man …', 'Man sieht mehrheitlich folgende Farben: …', 'Das Bild wirkt auf mich …', 'Das Bild löst in mir eine … Stimmung aus, weil …', 'Ich finde das Bild …, denn …'];
const HILFE_2 = ['oben', 'unten', 'links', 'rechts', 'im Zentrum', 'in der Bildmitte', 'im Vordergrund', 'im Mittelgrund', 'im Hintergrund', 'am linken Bildrand', 'am rechten Bildrand', 'in der oberen rechten Ecke', 'in der unteren linken Ecke', 'davor', 'dahinter', 'daneben', 'darüber', 'darunter', 'zwischen'];
const ART = ['', 'Bildbeschreibung · mit Satzanfängen', 'Bildbeschreibung · mit Ortsangaben', 'Bildbeschreibung · ohne Hilfen'];
const VORB = ['', 'Vordergrund: …\nMittelgrund: …\nHintergrund: …\nFarben: …\nStimmung: …', 'Notizen …', ''];
const A = (id, niveau, titel, thema, mat, musterNotizen, muster) => window.ZOPAMP_AUFGABE({ id: `de-bildb-${id}`, fach: 'deutsch', kapitel: 'schreiben/bildbeschreibung', niveau, thema, titel, art: ART[niveau],
  theorie: niveau < 3 ? { titel: 'Bildbeschreibung: das Wichtigste', bloecke: [{ liste: ['**Einleitung**: Was für ein Bild? Worum geht es?', '**Hauptteil**: geordnet beschreiben (vorne → hinten oder links → rechts), Farben und Licht', '**Schluss**: Wirkung, Stimmung, deine Meinung', 'im **Präsens** schreiben'] }] } : undefined,
  fragen: [
    { typ: 'schreiben', frage: 'Schreiben-Vorbereitung: Schau das Bild genau an und sammle hier deine Ideen.', svg: mat, svgBreit: true, zeilen: 8, platzhalter: VORB[niveau], muster: musterNotizen },
    { typ: 'schreiben', frage: 'Bildbeschreibung: Beschreibe das Bild mit Einleitung, Hauptteil und Schluss.', zeilen: 16, platzhalter: niveau === 3 ? '' : 'Einleitung …\n\nHauptteil …\n\nSchluss …',
      ...(niveau === 1 ? { hilfe: HILFE_1, hilfeTitel: 'Satzanfänge' } : niveau === 2 ? { hilfe: HILFE_2, hilfeTitel: 'Ortsangaben' } : {}), muster }
  ] });

/* Einstieg */
A('strand', 1, 'Abend am Steg', 'Fotos', info('strand.jpg', 'Familie auf einem Holzsteg am Meer bei Sonnenuntergang', ['Art: Foto', 'Ort: ein Strand am Meer', 'Tageszeit: Sonnenuntergang']),
  'Vordergrund: Wellen, weisser Schaum, nasser Sand\nMittelgrund: langer Holzsteg, vier Personen (Mann, zwei Mädchen, Frau) als dunkle Umrisse\nHintergrund: Meer, Horizont, Sonne, rechts eine Hütte mit Strohdach\nFarben: rosa, orange, gelb, schwarz\nStimmung: ruhig, fröhlich, Ferien',
  'Das Foto zeigt eine Familie auf einem Holzsteg am Meer bei Sonnenuntergang.\n\nIm Vordergrund sieht man Wellen mit weissem Schaum, die an den Strand rollen. In der Bildmitte führt ein langer Holzsteg ins Meer hinaus. Darauf gehen vier Personen: ein Mann, zwei Mädchen und eine Frau. Die Kinder halten sich an den Händen und scheinen zu hüpfen. Man sieht die Personen nur als dunkle Umrisse, weil die Sonne hinter ihnen steht. Am rechten Bildrand steht am Ende des Stegs eine kleine Hütte mit einem Strohdach. Im Hintergrund erkennt man das Meer und den Horizont. Die Sonne steht schon tief über dem Wasser. Man sieht mehrheitlich folgende Farben: Rosa, Orange und Gelb am Himmel und Schwarz bei den Umrissen.\n\nDas Bild wirkt auf mich ruhig und fröhlich. Es löst in mir eine Ferienstimmung aus, weil die Familie zusammen den Abend am Meer geniesst. Ich finde das Bild schön, denn die Farben sind sehr warm.');
A('park', 1, 'Ein Frühlingstag im Park', 'Fotos', info('park.jpg', 'Wiese in einem Stadtpark mit vielen Menschen, dahinter Hochhäuser', ['Art: Foto', 'Ort: Central Park in New York (USA)', 'Jahreszeit: Frühling']),
  'Vordergrund: grüne Wiese, Menschen liegen und sitzen im Gras\nMittelgrund: grosser grauer Felsen links, Bäume, Weg mit Spaziergängern\nHintergrund: Hochhäuser\nOben: Äste mit hellgrünen Blättern wie ein Rahmen\nFarben: grün, grau, blau, weiss\nStimmung: entspannt, friedlich',
  'Das Foto zeigt einen Frühlingstag im Central Park in New York.\n\nIm Vordergrund sieht man eine grosse, grüne Wiese. Darauf liegen und sitzen viele Menschen. Einige lesen, andere sonnen sich oder plaudern miteinander. In der unteren Ecke links sieht man eine Person, die auf einem Tuch liegt. Am linken Bildrand liegt ein grosser, grauer Felsen. Dahinter stehen Bäume mit frischen, hellgrünen Blättern. In der Bildmitte führt ein Weg vorbei, auf dem Leute spazieren. Im Hintergrund ragen hohe Hochhäuser in den Himmel. Oben im Bild hängen Äste ins Bild, sie wirken wie ein Rahmen. Man sieht mehrheitlich folgende Farben: Grün, Grau und ein helles Weiss am Himmel.\n\nDas Bild wirkt auf mich entspannt. Es löst in mir eine friedliche Stimmung aus, weil die Menschen mitten in der grossen Stadt Ruhe finden. Ich finde das Bild schön, denn es zeigt, wie wichtig Natur in einer Stadt ist.');

/* Mittel */
A('rousseau', 2, 'Die schlafende Wanderin', 'Gemälde', info('rousseau.jpg', 'Gemälde: Ein Löwe steht in der Nacht neben einer schlafenden Frau in der Wüste', ['Art: Gemälde (Öl auf Leinwand)', 'Künstler: Henri Rousseau (Frankreich)', 'Jahr: 1897', 'Originaltitel: «La Bohémienne endormie»', 'Museum: Museum of Modern Art, New York']),
  'Gemälde, Henri Rousseau, 1897\nVordergrund: Frau schläft auf dem Sand, gestreiftes Kleid, Wanderstock, Mandoline, Krug\nMittelgrund: Löwe steht hinter ihr, schnuppert, Schwanz hoch\nHintergrund: Fluss, rosa Berge, Nachthimmel, Vollmond, Sterne\nFarben: dunkelblau, braun, bunt gestreift\nWirkung: still, geheimnisvoll, Traum',
  'Das Gemälde «La Bohémienne endormie» (Die schlafende Wanderin) malte der französische Künstler Henri Rousseau im Jahr 1897. Es zeigt eine schlafende Frau in der Wüste, neben der ein Löwe steht.\n\nIm Vordergrund liegt die Frau auf dem hellen Sand und schläft. Sie trägt ein langes Kleid mit bunten Streifen und ein Tuch um den Kopf. In der rechten Hand hält sie einen Wanderstock. Daneben liegt eine Mandoline, und am rechten Bildrand steht ein rotbrauner Krug. Direkt hinter der Frau steht ein grosser Löwe. Er beugt den Kopf zu ihr hinunter und schnuppert an ihrem Tuch. Sein Schwanz ragt in die Höhe. Im Hintergrund fliesst ein ruhiger Fluss, dahinter liegen rosa Hügel. Oben im Bild sieht man einen dunkelblauen Nachthimmel mit einigen Sternen. In der oberen rechten Ecke leuchtet der Vollmond, er hat ein Gesicht.\n\nDas Bild wirkt still und geheimnisvoll. Obwohl ein Löwe neben der Frau steht, wirkt die Szene nicht gefährlich, sondern wie ein Traum. Mir gefällt das Bild, weil man nicht weiss, was als Nächstes passiert.');
A('windstoss', 2, 'Ein Schiff im Sturm', 'Gemälde', info('windstoss.jpg', 'Gemälde: Ein Segelschiff in hohen Wellen unter dunklen Sturmwolken', ['Art: Gemälde (Öl auf Leinwand)', 'Künstler: Willem van de Velde der Jüngere (Niederlande)', 'Jahr: um 1680', 'Titel: «Der Windstoss»', 'Museum: Rijksmuseum, Amsterdam']),
  'Gemälde, Willem van de Velde, um 1680\nVordergrund: hohe, dunkle Wellen, Gischt\nZentrum/rechts: grosses Segelschiff, schief, Segel zerrissen, rote Fahne\nlinks: kleines Boot mit Menschen\nHintergrund/oben: dunkle Wolken, heller Fleck in der Mitte\nFarben: grau, braun, weiss, wenig rot\nWirkung: bedrohlich, Kampf gegen die Natur',
  'Das Gemälde «Der Windstoss» malte der niederländische Maler Willem van de Velde der Jüngere um 1680. Es zeigt ein Segelschiff, das in einen heftigen Sturm gerät.\n\nIm Vordergrund sieht man hohe, dunkle Wellen mit weisser Gischt. In der Bildmitte und etwas nach rechts verschoben kämpft ein grosses, braunes Segelschiff gegen die Wellen. Es liegt schief im Wasser. Die Masten neigen sich nach links, und ein helles Segel flattert im Wind. Ganz oben am Mast weht eine kleine rote Fahne. Am linken Bildrand ist ein kleines Boot mit einigen Menschen zu erkennen. Es scheint fast in den Wellen zu verschwinden. Der grösste Teil des Bildes besteht aus Himmel: Oben und am rechten Bildrand türmen sich dunkle, graue Wolken. Dazwischen bricht ein heller Lichtstreifen durch.\n\nDas Bild wirkt bedrohlich und spannend. Die vielen Grau- und Brauntöne machen es düster. Ich finde das Bild eindrücklich, weil man spürt, wie klein die Menschen gegenüber der Natur sind.');

/* Anspruchsvoll */
A('monalisa', 3, 'Mona Lisa', 'Berühmte Gemälde', info('monalisa.jpg', 'Gemälde: Porträt einer Frau mit gefalteten Händen vor einer Landschaft', ['Gemälde (Öl auf Pappelholz)', 'Leonardo da Vinci (Italien)', 'um 1503–1506', 'Louvre, Paris']),
  'Beispiel – deine Notizen dürfen anders aussehen:\nPorträt, Leonardo da Vinci, um 1503–1506\nFrau im Zentrum, Oberkörper, sitzt, Hände übereinander, leichtes Lächeln, Blick zur Betrachterin\nKleidung: dunkles Kleid, Schleier, braune Ärmel\nHintergrund: Fantasielandschaft, Wege, Fluss, Brücke, Berge im Dunst\nFarben: braun, grün, ocker; weiche Übergänge\nWirkung: ruhig, geheimnisvoll',
  'Das Gemälde «Mona Lisa» malte der italienische Künstler Leonardo da Vinci um 1503 bis 1506. Es ist eines der berühmtesten Bilder der Welt und hängt heute im Louvre in Paris. Das Porträt zeigt eine junge Frau vor einer weiten Landschaft.\n\nDie Frau sitzt im Zentrum des Bildes und ist bis zur Hüfte zu sehen. Ihr Oberkörper ist leicht zur Seite gedreht, ihr Gesicht aber blickt die Betrachterin oder den Betrachter direkt an. Ihre Mundwinkel sind zu einem feinen Lächeln nach oben gezogen. Sie hat lange, dunkle, gewellte Haare und trägt einen durchsichtigen Schleier. Ihr Kleid ist dunkel, die Ärmel schimmern in einem warmen Goldbraun. Im Vordergrund liegen ihre Hände übereinander auf der Armlehne eines Stuhls. Hinter ihr öffnet sich eine Landschaft mit gewundenen Wegen, einem Fluss und einer kleinen Brücke. Im Hintergrund verschwinden zerklüftete Berge im bläulich-grünen Dunst. Die Übergänge zwischen hell und dunkel sind sehr weich, Umrisse sind kaum zu erkennen.\n\nDas Bild wirkt ruhig und zugleich geheimnisvoll. Man weiss nicht genau, ob die Frau lächelt oder ernst schaut. Gerade dieses Rätselhafte macht das Bild für mich spannend.');
A('schrei', 3, 'Der Schrei', 'Berühmte Gemälde', info('schrei.jpg', 'Gemälde: Eine Figur hält sich auf einer Brücke die Hände an den Kopf, dahinter ein roter Himmel', ['Gemälde (Öl, Tempera und Pastell auf Karton)', 'Edvard Munch (Norwegen)', '1893', 'Nationalmuseum, Oslo']),
  'Beispiel – deine Notizen dürfen anders aussehen:\nGemälde, Edvard Munch, 1893, Expressionismus\nVordergrund/Zentrum: Figur, Hände an Kopf, Mund offen, Augen gross, schmaler Körper\nBrücke mit Geländer schräg von links nach rechts\nlinks hinten: zwei dunkle Gestalten\nHintergrund: Fjord, Hügel, Boote\noben: wellenförmiger roter und oranger Himmel\nWirkung: Angst, Verzweiflung, alles bewegt sich',
  'Das Gemälde «Der Schrei» malte der norwegische Künstler Edvard Munch im Jahr 1893. Es gehört zu den bekanntesten Bildern der Kunstgeschichte und zeigt eine Figur, die verzweifelt auf einer Brücke steht.\n\nIm Vordergrund steht eine schmale, dunkle Gestalt. Sie presst die Hände an den kahlen, fast totenkopfartigen Kopf. Die Augen sind weit aufgerissen, der Mund ist zu einem ovalen Loch geöffnet. Die Figur steht auf einer Brücke, deren Geländer schräg vom linken Bildrand in die Bildmitte führt. Am linken Bildrand gehen zwei dunkle Gestalten in die entgegengesetzte Richtung. Sie scheinen nichts zu bemerken. Rechts im Hintergrund liegt ein dunkelblauer Fjord, an dessen Ufer sich Hügel erheben. Auf dem Wasser sind kleine Boote zu erkennen. Der Himmel im oberen Bilddrittel leuchtet in wellenförmigen Streifen aus Rot, Orange und Gelb. Fast alle Linien im Bild sind geschwungen – nur die Brücke ist gerade.\n\nDas Bild wirkt unruhig und beängstigend. Die schreienden Farben und die wirbelnden Linien lassen spüren, wie verzweifelt die Figur ist. Für mich zeigt das Bild ein Gefühl, das man kaum in Worte fassen kann: Angst, die alles um einen herum zum Beben bringt.');
})();
