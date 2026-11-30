/* ZoPAmP – Deutsch › Grammatik › Kommasetzung (12 Übungen, 4 Niveaus) und Morpheme (9 Übungen, 3 Niveaus) */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const gr = de.themen.find(t => t.id === 'grammatik');
const KO = gr.unterkapitel.find(t => t.id === 'kommasetzung'), MO = gr.unterkapitel.find(t => t.id === 'morpheme');
KO.niveaus = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
MO.niveaus = ['Einstieg', 'Mittel', 'Anspruchsvoll'];

/* ====================== Kommasetzung ====================== */
const K = (nr, niveau, thema, theorie, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `de-gr-komma-${nr}`, fach: 'deutsch', kapitel: 'grammatik/kommasetzung', niveau, thema, titel, art: 'Übung', theorie, fragen });

/* Satzbild: Hauptsatz und Nebensatz als Blöcke */
const satzbild = (teile, label) => `<svg viewBox="0 0 640 ${teile.length > 3 ? 150 : 110}" role="img" aria-label="${label}">${(() => {
  let x = 10, o = '';
  teile.forEach(([t, art]) => {
    if (art === ',') { o += `<text x="${x + 2}" y="62" style="font:800 34px Archivo,sans-serif;fill:#d42a1f">,</text>`; x += 20; return; }
    const w = Math.max(90, t.length * 9.2 + 24), f = art === 'H' ? '#111' : '#e0a800', c = art === 'H' ? '#fff' : '#111';
    o += `<rect x="${x}" y="24" width="${w}" height="46" rx="8" fill="${f}"/><text x="${x + w / 2}" y="53" text-anchor="middle" style="font:600 15px Inter,sans-serif;fill:${c}">${t}</text>
      <text x="${x + w / 2}" y="92" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#6b6b6b">${art === 'H' ? 'Hauptsatz' : 'Nebensatz'}</text>`;
    x += w + 6;
  });
  return o;
})()}</svg>`;

KO.einleitung = { titel: 'Wann setze ich ein Komma?', text: 'Kommas gliedern einen Satz – wie kleine Atempausen beim Lesen. Für die meisten Kommas genügen sechs Regeln.', tabs: [
  { titel: 'Aufzählung und Gegensatz', exponate: [{ typ: 'bloecke', bloecke: [
    { liste: ['**Aufzählung:** Gleichrangige Wörter oder Wortgruppen trennst du mit Komma: Ich kaufe Brot**,** Käse**,** Milch und Eier.', 'Vor **und / oder** steht in der Aufzählung **kein** Komma.', '**Gegensatz:** Vor **aber, sondern, doch** steht ein Komma: Es ist klein**,** aber fein.'] },
    { merke: 'Faustregel: Wo du beim Vorlesen eine kleine Pause machst, steht oft ein Komma – aber prüfe immer die Regel!' }
  ] }] },
  { titel: 'Haupt- und Nebensatz', exponate: [
    { typ: 'bild', titel: 'Der Nebensatz wird abgetrennt', svg: satzbild([['Ich hoffe', 'H'], [',', ','], ['dass du morgen kommst.', 'N']], 'Hauptsatz, Komma, Nebensatz') },
    { typ: 'bild', svg: satzbild([['Der Hund', 'H'], [',', ','], ['der dort bellt', 'N'], [',', ','], ['gehört mir.', 'H']], 'Eingeschobener Nebensatz mit zwei Kommas') },
    { typ: 'bloecke', bloecke: [
      { liste: ['Ein **Nebensatz** beginnt oft mit einem **Bindewort**: dass, weil, wenn, als, ob, obwohl, damit, bevor, nachdem … Das Verb steht am **Ende**.', '**Relativsätze** beginnen mit **der, die, das, welcher**: Das Buch**,** das ich lese**,** ist spannend.', 'Steht der Nebensatz **in der Mitte**, braucht er **zwei** Kommas – vorne und hinten.'] }
    ] }
  ] },
  { titel: 'Anrede, Ausruf, Beisatz', exponate: [{ typ: 'bloecke', bloecke: [
    { tabelle: { kopf: ['Regel', 'Beispiel'], zeilen: [
      ['**Anrede** wird abgetrennt', 'Lea**,** kommst du mit? – Komm her**,** Tim!'],
      ['**Ausruf** wird abgetrennt', 'Ach**,** das macht nichts. – Oh**,** wie schön!'],
      ['**Beisatz** (Apposition) steht zwischen zwei Kommas', 'Herr Meier**,** unser Klassenlehrer**,** fährt Velo.'],
      ['**um … zu / ohne … zu / statt … zu**', 'Ich lerne**,** um die Prüfung zu bestehen.'],
      ['**Wörtliche Rede** mit Begleitsatz', '«Ich komme gleich»**,** sagte sie.']
    ] } }
  ] }] },
  { titel: 'Spass mit Kommas', exponate: [{ typ: 'karten', anleitung: 'Klicke auf die Karten: Ein Komma kann Leben retten!', karten: [
    { symbol: ',', vorne: 'Wir essen**,** Opa!', hinten: 'Wir rufen den Opa zum Essen. **Ohne Komma** («Wir essen Opa!») wird es gefährlich für ihn …' },
    { symbol: ',', vorne: 'Ich liebe Kochen**,** meine Familie und meinen Hund.', hinten: 'Drei Dinge, die ich liebe. Ohne Komma würde ich meine Familie und meinen Hund kochen!' },
    { symbol: ',', vorne: 'Hängen**,** nicht laufen lassen!', hinten: 'Der Richter will den Dieb bestrafen. Mit dem Komma **nach «nicht»** («Hängen nicht, laufen lassen!») wird er freigelassen.' }
  ] }] }
]};

const TH_AUF = { titel: 'Kommas bei Aufzählungen', bloecke: ['Gleichrangige Wörter oder Wortgruppen trennst du mit Komma. Vor **und** und **oder** steht kein Komma.', { merke: 'Rot**,** gelb**,** grün **und** blau sind Farben.' }] };
const TH_GEG = { titel: 'Kommas bei Gegensätzen, Anreden und Ausrufen', bloecke: [{ liste: ['Vor **aber, sondern, doch** steht ein Komma.', 'Die **Anrede** wird abgetrennt: Mia**,** hilfst du mir?', 'Ein **Ausruf** wird abgetrennt: Ach**,** schade!'] }] };
const TH_NS = { titel: 'Haupt- und Nebensatz', bloecke: ['Ein **Nebensatz** kann nicht allein stehen. Er beginnt oft mit **dass, weil, wenn, als, ob, obwohl, damit** oder mit **der, die, das**. Das konjugierte Verb steht am **Ende**.', { merke: 'Zwischen Haupt- und Nebensatz steht **immer** ein Komma. Ein eingeschobener Nebensatz bekommt **zwei** Kommas.' }] };
const TH_BEI = { titel: 'Beisatz und Infinitivgruppen', bloecke: [{ liste: ['Ein **Beisatz** (Apposition) erklärt ein Nomen genauer. Er steht zwischen **zwei Kommas**: Bern**,** die Hauptstadt der Schweiz**,** liegt an der Aare.', 'Gruppen mit **um … zu, ohne … zu, statt … zu** werden mit Komma abgetrennt: Sie ging**,** ohne sich zu verabschieden.'] }] };
const TH_ALLE = { titel: 'Alle Kommaregeln auf einen Blick', bloecke: [{ tabelle: { kopf: ['Regel', 'Beispiel'], zeilen: [
  ['Aufzählung', 'Äpfel**,** Birnen und Kiwis'], ['Gegensatz', 'klein**,** aber fein'], ['Anrede / Ausruf', 'Tim**,** komm! – Ach**,** so!'], ['Nebensatz', 'Ich weiss**,** dass du lachst.'], ['Relativsatz', 'Das Velo**,** das dort steht**,** …'], ['Beisatz', 'Lea**,** meine Schwester**,** …'], ['um/ohne/statt … zu', '… **,** um zu lernen'], ['Wörtliche Rede', '«Ja»**,** sagte er.']] } }] };

/* ----- Niveau 1 ----- */
K(1, 1, 'Aufzählung, Gegensatz, Anrede', TH_AUF, 'Die Packliste', [
  { typ: 'komma', frage: 'Setze die fehlenden Kommas.', text: 'Für das Klassenlager brauche ich einen Schlafsack{,} eine Taschenlampe{,} warme Socken und Regenkleider. Im Rucksack haben auch ein Buch{,} ein Kartenspiel{,} Zahnbürste und Zahnpasta Platz.' },
  { typ: 'single', frage: 'Warum steht vor «und Regenkleider» kein Komma?', optionen: ['*Vor «und» steht in einer Aufzählung kein Komma.', 'Weil Regenkleider wichtig sind.', 'Vor dem letzten Wort steht nie ein Komma.', 'Weil der Satz dort zu Ende ist.'] }
]);
K(2, 1, 'Aufzählung, Gegensatz, Anrede', TH_GEG, 'Hallo, Tim!', [
  { typ: 'komma', frage: 'Setze die fehlenden Kommas.', text: 'Tim{,} kommst du heute mit ins Hallenbad? Ach{,} ich habe leider keine Zeit. Ich möchte schon{,} aber ich muss Mathe lernen. Kommt bitte rein{,} Kinder!' },
  { typ: 'kategorie', frage: 'Braucht der Satz ein Komma?', kategorien: ['Komma nötig', 'kein Komma nötig'], items: [
    ['Das Wetter ist kalt _ aber sonnig.', 'Komma nötig'], ['Ich esse Pizza _ und trinke Wasser.', 'kein Komma nötig'], ['Oh _ das ist aber schön!', 'Komma nötig'], ['Lara _ hilfst du mir?', 'Komma nötig'], ['Kommst du heute _ oder morgen?', 'kein Komma nötig'], ['Er rennt nicht _ sondern er geht.', 'Komma nötig']] }
]);
K(3, 1, 'Aufzählung, Gegensatz, Anrede', TH_AUF, 'Komma-Detektiv', [
  { typ: 'komma', frage: 'Hier haben sich falsche Kommas eingeschlichen. Klicke auf die falschen Kommas, um sie zu entfernen. Fehlende Kommas setzt du dazu.', text: 'Im Zoo sahen wir Löwen{,} Zebras{+} Giraffen{-} und Affen. Die Affen{-} kletterten{,} sprangen und spielten. Ein Elefant{-} spritzte Wasser.' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['In einer Aufzählung steht vor «und» kein Komma.', true], ['Zwischen Subjekt und Verb steht ein Komma (Die Affen, kletterten).', false, 'Zwischen Subjekt und Verb steht nie ein Komma.'], ['Vor «aber» steht ein Komma.', true]] }
]);
/* ----- Niveau 2 ----- */
K(4, 2, 'Haupt- und Nebensatz', TH_NS, 'Weil, dass, wenn', [
  { typ: 'komma', frage: 'Setze die Kommas zwischen Haupt- und Nebensatz.', text: 'Ich freue mich{,} dass du kommst. Wir gehen baden{,} wenn die Sonne scheint. Weil es regnete{,} blieben wir zu Hause. Sie fragt{,} ob wir Zeit haben.' },
  { typ: 'markieren', frage: 'Klicke die Bindewörter an, die einen Nebensatz einleiten.', hinweis: 'Es sind 5 Wörter.', text: 'Ich weiss, [[dass]] du müde bist. Er kam, [[obwohl]] er krank war. Ruf an, [[wenn]] du da bist. Sie lernt, [[damit]] sie die Probe schafft. Er wartet, [[bis]] der Bus kommt.' }
]);
K(5, 2, 'Haupt- und Nebensatz', TH_NS, 'Das Satzbild', [
  { typ: 'zuordnen', frage: 'Welches Satzbild passt? (H = Hauptsatz, N = Nebensatz)', paare: [['Ich gehe nach Hause, weil ich müde bin.', 'H, N.'], ['Als es dunkel wurde, gingen wir heim.', 'N, H.'], ['Der Film, den wir sahen, war lustig.', 'H, N, H.'], ['Es regnet, aber wir gehen trotzdem raus.', 'H, H.']] },
  { typ: 'komma', frage: 'Setze die Kommas.', text: 'Als wir am Bahnhof ankamen{,} war der Zug schon weg. Wir warteten{,} bis der nächste kam. Obwohl es kalt war{,} froren wir nicht.' }
]);
K(6, 2, 'Alles gemischt', TH_ALLE, 'Welche Regel?', [
  { typ: 'kategorie', frage: 'Welche Kommaregel gilt hier?', kategorien: ['Aufzählung', 'Gegensatz', 'Anrede/Ausruf', 'Nebensatz'], items: [
    ['Sie spielt Gitarre, Klavier und Flöte.', 'Aufzählung'], ['Ich bin müde, aber zufrieden.', 'Gegensatz'], ['Noah, warte auf mich!', 'Anrede/Ausruf'], ['Ich glaube, dass es klappt.', 'Nebensatz'], ['Juhui, wir haben gewonnen!', 'Anrede/Ausruf'], ['Wenn du willst, helfe ich dir.', 'Nebensatz']] },
  { typ: 'komma', frage: 'Entferne die falschen Kommas und setze die fehlenden.', text: 'Mein Bruder{-} spielt Fussball{,} weil er schnell ist. Er trainiert{-} am Montag{,} Mittwoch und Freitag. Er ist nicht gross{,} aber sehr geschickt.' }
]);
/* ----- Niveau 3 ----- */
K(7, 3, 'Haupt- und Nebensatz', TH_NS, 'Eingeschobene Nebensätze', [
  { typ: 'komma', frage: 'Setze die Kommas. Achtung: Eingeschobene Nebensätze brauchen zwei Kommas!', text: 'Das Velo{,} das vor der Tür steht{,} gehört meiner Schwester. Die Lehrerin{,} die uns Mathe unterrichtet{,} kommt aus Basel. Der Hund{,} der laut bellte{,} rannte davon.' },
  { typ: 'luecke', frage: 'Ergänze das passende Relativpronomen.', text: 'Der Film, {{*den|der|das}} wir gestern sahen, war spannend. Die Katze, {{*die|der|das}} auf dem Dach sitzt, gehört dem Nachbarn. Das Haus, {{*das|dass|die}} am See steht, ist alt.' }
]);
K(8, 3, 'Beisatz, um … zu, wörtliche Rede', TH_BEI, 'Beisätze', [
  { typ: 'komma', frage: 'Setze die Kommas beim Beisatz.', text: 'Herr Keller{,} unser Hauswart{,} repariert die Heizung. Zürich{,} die grösste Stadt der Schweiz{,} liegt am Zürichsee. Ich treffe Lea{,} meine beste Freundin{,} im Kino.' },
  { typ: 'markieren', frage: 'Klicke im Satz das erste Wort jedes Beisatzes an.', hinweis: 'Es sind 2 Beisätze.', text: 'Mozart, [[ein]] berühmter Komponist, lebte in Wien. Der Säntis, [[der]] höchste Berg im Alpstein, ist oft im Nebel.' }
]);
K(9, 3, 'Beisatz, um … zu, wörtliche Rede', TH_BEI, 'Um zu, ohne zu, statt zu', [
  { typ: 'komma', frage: 'Setze die Kommas.', text: 'Sie ging früh ins Bett{,} um ausgeschlafen zu sein. Er verliess das Zimmer{,} ohne die Tür zu schliessen. Statt Hausaufgaben zu machen{,} spielte er Videogames.' },
  { typ: 'single', frage: 'In welchem Satz ist das Komma richtig gesetzt?', optionen: ['*Wir sparen, um ein Zelt zu kaufen.', 'Wir sparen um, ein Zelt zu kaufen.', 'Wir, sparen um ein Zelt zu kaufen.', 'Wir sparen um ein Zelt, zu kaufen.'] }
]);
/* ----- Niveau 4 ----- */
K(10, 4, 'Beisatz, um … zu, wörtliche Rede', TH_ALLE, 'Wörtliche Rede', [
  { typ: 'komma', frage: 'Setze die Kommas bei der wörtlichen Rede.', text: '«Ich habe Hunger»{,} sagte Luca. «Wann»{,} fragte die Mutter{,} «gibt es Znacht?» Sie rief: «Kommt alle her!» «Das ist toll»{,} meinte Mia{,} «das machen wir wieder.»' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*«Kommst du mit?», fragte Tim.', '«Kommst du mit?» fragte, Tim.', '«Kommst du mit», ? fragte Tim.', '«Kommst du, mit?» fragte Tim.'] }
]);
K(11, 4, 'Alles gemischt', TH_ALLE, 'Der Zeitungsbericht', [
  { typ: 'komma', frage: 'Ein Reporter hat beim Kommasetzen geschlampt. Entferne die falschen Kommas und setze die fehlenden.', zeilen: 5, text: 'Am Samstag{-} fand in Wetzikon ein Stadtfest statt{,} das viele Besucher anlockte. Herr Huber{,} der Präsident des Vereins{,} begrüsste die Gäste. Es gab Musik{,} Spiele{,} Essensstände{-} und ein Feuerwerk. Obwohl es kühl war{,} blieben die meisten{-} bis Mitternacht. «Das war ein super Fest»{,} sagte eine Besucherin{,} «nächstes Jahr komme ich wieder.»' },
  { typ: 'zahl', frage: 'Wie viele Kommas hat der korrigierte Text insgesamt?', antwort: 8, einheit: 'Kommas' }
]);
K(12, 4, 'Alles gemischt', TH_ALLE, 'Ein Komma rettet Leben', [
  { typ: 'zuordnen', frage: 'Was bedeutet der Satz?', paare: [['Wir essen, Opa!', 'Wir rufen Opa zum Essen.'], ['Wir essen Opa!', 'Opa kommt in den Kochtopf.'], ['Er sagte, Lea sei krank.', 'Lea ist krank.'], ['Er, sagte Lea, sei krank.', 'Er ist krank.']] },
  { typ: 'offen', frage: 'Schreibe einen eigenen Satz mit einem eingeschobenen Relativsatz (zwei Kommas) und erkläre, warum die Kommas nötig sind.', zeilen: 4,
    muster: 'Der Bus, der jeden Morgen um sieben fährt, war heute zu spät. Der Relativsatz «der jeden Morgen um sieben fährt» ist ein Nebensatz in der Mitte des Hauptsatzes. Darum wird er vorne und hinten mit einem Komma abgetrennt.',
    stichworte: [['der', 'die', 'das', 'welche'], ['nebensatz', 'relativsatz'], ['eingeschoben', 'mitte', 'zwei kommas', 'vorne und hinten', 'beide seiten']] }
]);

/* ====================== Morpheme ====================== */
const M = (nr, niveau, thema, theorie, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `de-gr-morph-${nr}`, fach: 'deutsch', kapitel: 'grammatik/morpheme', niveau, thema, titel, art: 'Übung', theorie, fragen });
const bausteine = (teile, label) => { let x = 10; return `<svg viewBox="0 0 640 130" role="img" aria-label="${label}">${teile.map(([t, art]) => {
  const w = Math.max(70, t.length * 15 + 26), f = { V: '#d42a1f', S: '#111', N: '#e0a800', E: '#9a9a9a' }[art], c = art === 'N' ? '#111' : '#fff';
  const o = `<rect x="${x}" y="20" width="${w}" height="56" rx="8" fill="${f}"/><text x="${x + w / 2}" y="57" text-anchor="middle" style="font:800 24px Archivo,sans-serif;fill:${c}">${t}</text><text x="${x + w / 2}" y="100" text-anchor="middle" style="font:600 13px Inter,sans-serif;fill:#555">${{ V: 'Vorsilbe', S: 'Wortstamm', N: 'Nachsilbe', E: 'Endung' }[art]}</text>`;
  x += w + 6; return o; }).join('')}</svg>`; };
MO.einleitung = { titel: 'Morpheme – die Bausteine der Wörter', text: 'Viele Wörter sind aus kleinen Bausteinen zusammengesetzt – wie Legosteine. Diese kleinsten Teile mit einer Bedeutung heissen **Morpheme**.', tabs: [
  { titel: 'Die Bausteine', exponate: [
    { typ: 'bild', svg: bausteine([['un', 'V'], ['freund', 'S'], ['lich', 'N'], ['keit', 'N'], ['en', 'E']], 'Das Wort Unfreundlichkeiten in Morpheme zerlegt'), text: '**Un-freund-lich-keit-en**: ein Wort, fünf Bausteine.' },
    { typ: 'bloecke', bloecke: [{ liste: ['**Wortstamm:** der Kern des Wortes mit der Hauptbedeutung (freund, fahr, spiel).', '**Vorsilbe** (Präfix): steht vor dem Stamm und verändert die Bedeutung (un-, ver-, be-, ent-, zer-, miss-).', '**Nachsilbe** (Suffix): steht nach dem Stamm und bestimmt oft die Wortart (-ung, -heit, -keit, -lich, -bar, -ig).', '**Endung:** passt das Wort im Satz an (des Freund**es**, du spiel**st**).'] }] }
  ] },
  { titel: 'Wortfamilien', exponate: [{ typ: 'bloecke', bloecke: [
    'Wörter mit demselben **Wortstamm** gehören zu einer **Wortfamilie**: fahren, Fahrt, Fahrer, Abfahrt, gefährlich, Fähre.',
    { merke: 'Wortfamilien helfen bei der **Rechtschreibung**: Weil «fahren» ein h hat, schreibt man auch «Fahrt» und «Fahrer» mit h.' },
    'Aus zwei Stämmen entstehen **zusammengesetzte Wörter**: Haus + Tür = Haustür. Das hintere Wort (**Grundwort**) bestimmt den Artikel: **die** Haustür.'
  ] }] }
]};
const TH_M = { titel: 'Morpheme', bloecke: [{ liste: ['**Vorsilbe** + **Wortstamm** + **Nachsilbe** + **Endung**: ver-kauf-er-s', 'Nachsilben wie **-ung, -heit, -keit, -schaft, -nis** machen Nomen, **-lich, -ig, -bar, -isch, -sam** machen Adjektive.'] }] };
const TH_F = { titel: 'Wortfamilien und Zusammensetzungen', bloecke: ['Gleicher **Stamm** = gleiche **Wortfamilie**. Manchmal ändert sich der Vokal: fahren – fuhr – Fähre.', { merke: 'Bei Zusammensetzungen bestimmt das **Grundwort** (hinten) die Wortart und den Artikel: der Schnee + **der Mann** = **der** Schneemann.' }] };

M(1, 1, 'Bausteine', TH_M, 'Wörter zerlegen', [
  { typ: 'tabelle', frage: 'Zerlege die Wörter. Schreibe einen Strich (–), wenn es keinen Baustein gibt.', kopf: ['Wort', 'Vorsilbe', 'Wortstamm', 'Nachsilbe'], zeilen: [
    ['unklar', '[[un]]', '[[klar]]', '[[–/-]]'], ['Freiheit', '[[–/-]]', '[[frei]]', '[[heit]]'], ['verkäuflich', '[[ver]]', '[[käuf/kauf]]', '[[lich]]'], ['Bildung', '[[–/-]]', '[[bild]]', '[[ung]]']] },
  { typ: 'single', frage: 'Was ist ein Morphem?', optionen: ['*der kleinste Baustein eines Wortes, der eine Bedeutung trägt', 'eine Silbe beim Klatschen', 'ein einzelner Buchstabe', 'ein ganzer Satz'] }
]);
M(2, 1, 'Wortfamilien', TH_F, 'Die Familie «fahr»', [
  { typ: 'markieren', frage: 'Klicke alle Wörter an, die zur Wortfamilie «fahren» gehören.', hinweis: 'Es sind 6 Wörter.', text: 'Der [[Fahrer]] holte sein [[Fahrrad]] aus dem Keller. Er malte es mit roter Farbe an. Bei der [[Abfahrt]] war das Wetter fair. Die [[Fahrt]] mit der [[Fähre]] dauerte eine Stunde. Er ist schon oft [[gefahren]].' },
  { typ: 'kategorie', frage: 'Zu welcher Wortfamilie gehört das Wort?', kategorien: ['spiel', 'schreib', 'lauf'], items: [['Spielplatz', 'spiel'], ['Schrift', 'schreib'], ['Läufer', 'lauf'], ['verspielt', 'spiel'], ['beschreiben', 'schreib'], ['Verlauf', 'lauf'], ['Schreiber', 'schreib']] }
]);
M(3, 1, 'Bausteine', TH_M, 'Vorne oder hinten?', [
  { typ: 'kategorie', frage: 'Ist der Baustein eine Vorsilbe, eine Nachsilbe oder eine Endung?', kategorien: ['Vorsilbe', 'Nachsilbe', 'Endung (beim Verb)'], items: [['ver-', 'Vorsilbe'], ['-ung', 'Nachsilbe'], ['un-', 'Vorsilbe'], ['-lich', 'Nachsilbe'], ['ent-', 'Vorsilbe'], ['-heit', 'Nachsilbe'], ['-st (du spielst)', 'Endung (beim Verb)'], ['-en (wir lachen)', 'Endung (beim Verb)']] },
  { typ: 'luecke', frage: 'Welche Vorsilbe passt?', text: 'Das Glas ist {{*zer|ver|un}}brochen. Ich habe den Schlüssel {{*ver|zer|miss}}loren. Die Aufgabe ist {{*un|ent|be}}lösbar. Wir {{*ent|un|zer}}decken einen Schatz.' }
]);
M(4, 2, 'Wortbildung', TH_M, 'Neue Wörter bauen', [
  { typ: 'luecke', exakt: true, frage: 'Baue das neue Wort. Achtung: Nomen schreibst du gross!', text: 'frei + heit = [[Freiheit]]. freund + lich = [[freundlich]]. Kind + heit = [[Kindheit]]. heiter + keit = [[Heiterkeit]]. les + bar = [[lesbar]]. Freund + schaft = [[Freundschaft]].' },
  { typ: 'kategorie', frage: 'Welche Wortart entsteht durch die Nachsilbe?', kategorien: ['Nomen', 'Adjektiv'], items: [['Mein-ung', 'Nomen'], ['wolk-ig', 'Adjektiv'], ['Erleb-nis', 'Nomen'], ['trink-bar', 'Adjektiv'], ['Sauber-keit', 'Nomen'], ['spar-sam', 'Adjektiv'], ['Mann-schaft', 'Nomen'], ['kind-isch', 'Adjektiv']] }
]);
M(5, 2, 'Bausteine', TH_M, 'Bausteine zählen', [
  { typ: 'zahl', frage: 'Aus wie vielen Morphemen besteht «Unfreundlichkeit»? (un-freund-lich-keit)', antwort: 4, einheit: 'Morpheme' },
  { typ: 'zahl', frage: 'Aus wie vielen Morphemen besteht «verkaufst»?', antwort: 3, einheit: 'Morpheme' },
  { typ: 'reihenfolge', frage: 'Bring die Bausteine in die richtige Reihenfolge, damit das Wort «Unaufmerksamkeit» entsteht.', items: ['un', 'auf', 'merk', 'sam', 'keit'] }
]);
M(6, 2, 'Wortbildung', TH_M, 'Was Vorsilben bewirken', [
  { typ: 'zuordnen', frage: 'Was bewirkt die Vorsilbe?', paare: [['un-glücklich', 'macht das Gegenteil'], ['miss-verstehen', 'etwas geht falsch'], ['zer-reissen', 'etwas geht kaputt'], ['ent-fernen', 'etwas kommt weg'], ['vor-lesen', 'etwas geschieht für andere / vorher']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Die Vorsilbe «un-» kann ein Wort ins Gegenteil verkehren.', true], ['Jedes Wort hat eine Vorsilbe.', false, 'Viele Wörter bestehen nur aus Stamm und Endung, z. B. Hund, lachen.'], ['«ver-» in «verlaufen» ist eine Vorsilbe.', true]] }
]);
M(7, 3, 'Wortbildung', TH_F, 'Zusammengesetzte Wörter', [
  { typ: 'tabelle', frage: 'Zerlege die zusammengesetzten Nomen. Schreibe einen Strich (–), wenn es kein Fugenelement gibt.', kopf: ['Wort', 'Bestimmungswort', 'Fugenelement', 'Grundwort'], zeilen: [
    ['Geburtstag', '[[Geburt]]', '[[s]]', '[[Tag]]'], ['Hundehütte', '[[Hund]]', '[[e]]', '[[Hütte]]'], ['Schulhaus', '[[Schul/Schule]]', '[[–/-]]', '[[Haus]]'], ['Sonnenbrille', '[[Sonne]]', '[[n]]', '[[Brille]]']] },
  { typ: 'single', frage: 'Welcher Artikel gehört zu «Haustür»?', optionen: ['*die – denn das Grundwort «Tür» bestimmt den Artikel', 'das – denn «Haus» steht vorne', 'der – das ist eine Ausnahme', 'Man kann beide wählen.'] }
]);
M(8, 3, 'Wortfamilien', TH_F, 'Rechtschreibung mit Familie', [
  { typ: 'luecke', frage: 'Die Wortfamilie verrät dir die Schreibung. Wähle richtig.', text: 'fahren → die {{*Fahrt|Fart}}. Kälte kommt von {{*kalt|kelt}}, darum schreibt man {{*Kälte|Kelte}}. Häuser kommt von {{*Haus|Hous}}. Der {{*Bäcker|Becker}} backt Brot, denn das Wort kommt von backen. Das Gebäude kommt von {{*bauen|beuen}}.' },
  { typ: 'fehlersuche', frage: 'In diesen Wörtern hat es 4 Fehler. Die Bausteine helfen dir! Klicke die falschen Wörter an.', text: 'Das [[Gefärt>Gefährt]] stand in der Garage. Mein [[Fahrlerer>Fahrlehrer]] hat mir die [[Ferkehrsregeln>Verkehrsregeln]] erklärt. Er [[fehrt>fährt]] sehr vorsichtig.' }
]);
M(9, 3, 'Bausteine', TH_M, 'Wortbaumeister', [
  { typ: 'tabelle', frage: 'Bilde mit dem Stamm neue Wörter. Halte dich an die Wortart.', kopf: ['Stamm', 'Nomen', 'Adjektiv', 'Verb (Grundform)'], zeilen: [
    ['dank', '[[Dank/Dankbarkeit]]', '[[dankbar]]', '[[danken/bedanken]]'], ['glück', '[[Glück]]', '[[glücklich]]', '[[beglücken/glücken/verunglücken]]'], ['freund', '[[Freund/Freundschaft/Freundin]]', '[[freundlich]]', '[[befreunden/anfreunden]]']] },
  { typ: 'offen', frage: 'Erkläre, warum es beim Rechtschreiben hilft, wenn du die Bausteine eines Wortes kennst. Gib ein Beispiel.', zeilen: 4,
    muster: 'Wenn ich den Wortstamm kenne, weiss ich, wie er geschrieben wird, und kann das auf die ganze Wortfamilie übertragen. Beispiel: «fahren» hat ein h, also schreibe ich auch «Fahrt» und «Fahrer» mit h. Nachsilben wie -ung oder -heit zeigen mir ausserdem, dass ein Nomen entsteht, das ich gross schreibe.',
    stichworte: [['stamm', 'wortfamilie', 'familie'], ['gleich', 'übertragen', 'auch'], ['beispiel', 'fahr', 'z. b', 'zum beispiel'], ['nomen', 'gross', 'nachsilbe']] }
]);
})();
