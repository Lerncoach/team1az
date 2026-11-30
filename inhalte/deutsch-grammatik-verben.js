/* ZoPAmP – Deutsch › Grammatik › Wortarten › Verben
   4 Aufgabentypen × 4 Niveaus. Eigene Übungen. */
(() => {
const G = (slug, thema, theorie) => (niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `de-gr-verben-${slug}-${niveau}`, fach: 'deutsch', kapitel: 'grammatik/wortarten/verben',
  niveau, thema, titel, art: 'Übung', theorie, fragen
});

/* ---------- 1. Verben erkennen ---------- */
const TH_ERK = { titel: 'So erkennst du Verben', bloecke: [
  'Verben (Tätigkeitswörter) sagen, was jemand tut oder was geschieht: laufen, denken, regnen, sein.',
  { liste: [
    '**Personalprobe:** Verben kann man konjugieren: ich lauf__e__, du lauf__st__, sie lauf__t__.',
    '**Zeitprobe:** Man kann sie in eine andere Zeit setzen: ich laufe → ich lief.',
    '**Mehrteilige Verben:** Auch Hilfsverben (haben, sein, werden) und Modalverben (können, müssen, wollen, dürfen, sollen, mögen) sind Verben: Sie __hat__ gestern Fussball __gespielt__. Ich __muss__ noch __lernen__.',
    '**Trennbare Verben:** Der Verbzusatz gehört zum Verb, auch wenn er am Satzende steht: Er __ruft__ seine Freundin __an__ (anrufen).'
  ]},
  { merke: 'Achtung: «das Lesen» oder «beim Schwimmen» sind Nomen! Und in «der lachende Junge» ist «lachende» ein Adjektiv.' }
]};
const erk = G('erkennen', 'Verben erkennen', TH_ERK);

erk(1, 'Bens Morgen', [
  { typ: 'markieren', frage: 'Klicke alle Verben an.', hinweis: 'Es sind 7 Verben.',
    text: 'Jeden Morgen [[klingelt]] der Wecker. Ben [[gähnt]] und [[streckt]] sich. Dann [[duscht]] er und [[isst]] ein Brot. Seine Schwester [[singt]] im Bad. Um sieben Uhr [[läuft]] Ben zur Schule.' },
  { typ: 'kategorie', frage: 'Verb oder kein Verb? Mach die Personalprobe (ich …, du …).', kategorien: ['Verb', 'kein Verb'], items: [['springen', 'Verb'], ['Sprung', 'kein Verb'], ['denken', 'Verb'], ['schnell', 'kein Verb'], ['regnen', 'Verb'], ['Regen', 'kein Verb']] }
]);

erk(2, 'Das grosse Spiel', [
  { typ: 'markieren', frage: 'Klicke alle Verben an – auch Hilfsverben und Modalverben.', hinweis: 'Es sind 10 Verben.',
    text: 'Am Samstag [[hat]] unsere Mannschaft ein wichtiges Spiel [[gewonnen]]. Wir [[mussten]] lange [[kämpfen]]. In der Pause [[hat]] der Trainer uns Mut [[gemacht]]. Am Schluss [[haben]] alle laut [[gejubelt]]. Nächste Woche [[wollen]] wir wieder [[siegen]].' },
  { typ: 'kategorie', frage: 'Hilfsverb, Modalverb oder Vollverb?', kategorien: ['Hilfsverb', 'Modalverb', 'Vollverb'], items: [['haben', 'Hilfsverb'], ['müssen', 'Modalverb'], ['spielen', 'Vollverb'], ['sein', 'Hilfsverb'], ['können', 'Modalverb'], ['kämpfen', 'Vollverb'], ['werden', 'Hilfsverb'], ['wollen', 'Modalverb']] }
]);

erk(3, 'Selins Tagebuch', [
  { typ: 'markieren', frage: 'Klicke alle Verben an – auch Verbzusätze von trennbaren Verben. Vorsicht vor nominalisierten Verben!', hinweis: 'Es sind 10 Wörter.',
    text: 'Beim Aufräumen [[fand]] Selin ihr altes Tagebuch. Sie [[schlug]] es [[auf]] und [[begann]] zu [[lesen]]. Das Lesen [[machte]] ihr so viel Spass, dass sie die Zeit [[vergass]]. Erst als ihre Mutter sie zum Essen [[rief]], [[legte]] sie das Buch [[weg]].' },
  { typ: 'luecke', exakt: true, frage: 'Schreibe den Infinitiv der trennbaren Verben.', text: 'Sie schlug das Buch auf. → [[aufschlagen]] · Sie legte das Buch weg. → [[weglegen]] · Er ruft mich an. → [[anrufen]]' }
]);

erk(4, 'Der verlorene Hund', [
  { typ: 'markieren', frage: 'Alles ist kleingeschrieben. Klicke alle Verben an. Achtung: Partizipien vor Nomen sind Adjektive, und «ein bellen» ist ein Nomen.', hinweis: 'Es sind 11 Verben.',
    text: 'der weinende junge [[hatte]] seinen hund [[verloren]]. eine vorbeigehende frau [[fragte]], ob sie ihm [[helfen]] [[könne]]. gemeinsam [[suchten]] sie im angrenzenden park. nach einer halben stunde [[hörten]] sie ein bellen. der hund [[hatte]] sich unter einer bank [[versteckt]] und [[kam]] freudig [[angerannt]].' },
  { typ: 'kategorie', frage: 'Welche Wortart ist das unterstrichene Wort?', kategorien: ['Verb', 'Nomen', 'Adjektiv'], items: [
    ['der __weinende__ Junge', 'Adjektiv'], ['Sie hörten ein __Bellen__.', 'Nomen'], ['Der Hund __bellte__ laut.', 'Verb'],
    ['Er hat den Hund __verloren__.', 'Verb'], ['der __verlorene__ Hund', 'Adjektiv'], ['beim __Suchen__', 'Nomen']
  ]},
  { typ: 'offen', frage: 'Erkläre, warum «versteckt» im Satz «Der Hund hatte sich versteckt» ein Verb ist, in «der versteckte Schatz» aber ein Adjektiv.', muster: 'Im ersten Satz bildet «versteckt» mit «hatte» die Zeitform (Plusquamperfekt) und gehört zum Verb. Im zweiten Fall steht «versteckte» zwischen Begleiter und Nomen und wird dekliniert – es beschreibt den Schatz wie ein Adjektiv.', stichworte: [['hatte', 'hilfsverb', 'zeitform', 'plusquamperfekt'], ['nomen', 'begleiter', 'vor', 'schatz'], ['dekliniert', 'endung', 'beschreibt', 'eigenschaft', 'adjektiv']], punkte: 3 }
]);

/* ---------- 2. Zeitformen ---------- */
const ZEIT_TAB = { tabelle: { kopf: ['Zeitform', 'spielen', 'gehen'], zeilen: [
  ['Präsens', 'ich spiele', 'ich gehe'],
  ['Präteritum', 'ich spielte', 'ich ging'],
  ['Perfekt', 'ich __habe__ gespielt', 'ich __bin__ gegangen'],
  ['Plusquamperfekt', 'ich __hatte__ gespielt', 'ich __war__ gegangen'],
  ['Futur I', 'ich __werde__ spielen', 'ich __werde__ gehen'],
  ['Futur II', 'ich __werde__ gespielt __haben__', 'ich __werde__ gegangen __sein__']
]}};
const TH_ZEIT = { titel: 'Die sechs Zeitformen', bloecke: [
  'Verben zeigen, **wann** etwas geschieht. Es gibt sechs Zeitformen:',
  ZEIT_TAB,
  { liste: [
    '**Perfekt** und **Plusquamperfekt** bildet man mit «haben» oder «sein» + Partizip II (gespielt, gegangen).',
    'Verben der **Bewegung** (gehen, fahren, rennen) und der **Veränderung** (einschlafen, wachsen) bilden das Perfekt meistens mit «sein».',
    '**Futur** bildet man mit «werden»: Futur I = werden + Infinitiv, Futur II = werden + Partizip II + haben/sein.',
    'Viele Verben sind **unregelmässig** (stark): gehen – ging – gegangen, finden – fand – gefunden.'
  ]}
]};
const TH_ZEIT_BEST = { titel: 'Zeitformen bestimmen', bloecke: [
  ...TH_ZEIT.bloecke.slice(0, 2),
  { liste: [
    'Nur ein Verbteil, Gegenwart → **Präsens** (ich spiele)',
    'Nur ein Verbteil, Vergangenheit → **Präteritum** (ich spielte, ich ging, ich war, ich hatte)',
    '«haben/sein» im Präsens + Partizip II → **Perfekt** (ich habe gespielt)',
    '«haben/sein» im Präteritum + Partizip II → **Plusquamperfekt** (ich hatte gespielt)',
    '«werden» + Infinitiv → **Futur I** (ich werde spielen)',
    '«werden» + Partizip II + haben/sein → **Futur II** (ich werde gespielt haben)'
  ]},
  { merke: 'Vorsicht: «Ich werde müde» ist Präsens – hier ist «werden» das Vollverb, es fehlt der Infinitiv!' }
]};
const setz = G('zeitform-setzen', 'Verben in eine Zeitform setzen', TH_ZEIT);

setz(1, 'Präsens und Präteritum', [
  { typ: 'luecke', exakt: true, frage: 'Setze das Verb in die verlangte Zeitform.', text: '(spielen, Präsens) Ich [[spiele]] Fussball. (machen, Präteritum) Wir [[machten]] eine Pause. (lachen, Präteritum) Die Kinder [[lachten]] laut. (wohnen, Präsens) Du [[wohnst]] in Uster. (kaufen, Präteritum) Mama [[kaufte]] Brot. (hören, Präsens) Ihr [[hört]] Musik.' },
  { typ: 'single', frage: 'In welcher Zeitform steht «Wir malten ein Bild»?', optionen: ['*Präteritum', 'Präsens', 'Perfekt', 'Futur I'] }
]);

setz(2, 'Das Perfekt mit haben oder sein', [
  { typ: 'luecke', exakt: true, frage: 'Setze das Verb ins Perfekt. Schreibe das Hilfsverb und das Partizip II in die beiden Lücken.', text: '(spielen) Ich [[habe]] gestern Tennis [[gespielt]]. (gehen) Wir [[sind]] ins Kino [[gegangen]]. (essen) Er [[hat]] eine Pizza [[gegessen]]. (fahren) Ihr [[seid]] nach Bern [[gefahren]]. (schreiben) Sie [[hat]] einen Brief [[geschrieben]].' },
  { typ: 'kategorie', frage: 'Bildet das Verb das Perfekt mit «haben» oder mit «sein»?', kategorien: ['haben', 'sein'], items: [['rennen', 'sein'], ['lesen', 'haben'], ['fliegen', 'sein'], ['trinken', 'haben'], ['einschlafen', 'sein'], ['lachen', 'haben']] }
]);

setz(3, 'Plusquamperfekt und Futur', [
  { typ: 'luecke', exakt: true, frage: 'Setze das Verb in die verlangte Zeitform.', text: '(finden, Präteritum) Lea [[fand]] einen Schlüssel. (gehen, Präteritum) Wir [[gingen]] nach Hause. (essen, Plusquamperfekt) Nachdem er [[gegessen]] [[hatte]], ging er schlafen. (abfahren, Plusquamperfekt) Als ich ankam, [[war]] der Zug schon [[abgefahren]]. (regnen, Futur I) Morgen [[wird]] es [[regnen]]. (helfen, Futur I) Ich [[werde]] dir [[helfen]].' },
  { typ: 'reihenfolge', frage: 'Bringe die Zeitformen in die richtige zeitliche Reihenfolge – vom Frühesten zum Spätesten.', items: ['Plusquamperfekt: Ich hatte gegessen.', 'Präteritum: Dann ging ich los.', 'Präsens: Jetzt bin ich hier.', 'Futur I: Morgen werde ich zurückkehren.'] }
]);

setz(4, 'Alle sechs Zeitformen', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die Tabelle aus. Du kannst das Pronomen (er/sie) mitschreiben oder weglassen.', kopf: ['Zeitform', 'schwimmen (er)', 'denken (sie)'], zeilen: [
    ['Präsens', '[[er schwimmt/schwimmt]]', '[[sie denkt/denkt]]'],
    ['Präteritum', '[[er schwamm/schwamm]]', '[[sie dachte/dachte]]'],
    ['Perfekt', '[[er ist geschwommen/ist geschwommen/er hat geschwommen/hat geschwommen]]', '[[sie hat gedacht/hat gedacht]]'],
    ['Plusquamperfekt', '[[er war geschwommen/war geschwommen/er hatte geschwommen/hatte geschwommen]]', '[[sie hatte gedacht/hatte gedacht]]'],
    ['Futur I', '[[er wird schwimmen/wird schwimmen]]', '[[sie wird denken/wird denken]]'],
    ['Futur II', '[[er wird geschwommen sein/wird geschwommen sein/er wird geschwommen haben/wird geschwommen haben]]', '[[sie wird gedacht haben/wird gedacht haben]]']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Setze ins Futur II.', text: '(beenden) Bis morgen [[wird]] sie das Buch [[beendet]] [[haben]]. (ankommen) Um acht Uhr [[werden]] wir in Genf [[angekommen]] [[sein]].' }
]);

const best = G('zeitform-bestimmen', 'Zeitform bestimmen', TH_ZEIT_BEST);
const Z6 = ['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II'];

best(1, 'Gegenwart oder Vergangenheit?', [
  { typ: 'kategorie', frage: 'In welcher Zeitform steht der Satz?', kategorien: Z6.slice(0, 3), items: [
    ['Ich spiele Gitarre.', 'Präsens'], ['Wir spielten draussen.', 'Präteritum'], ['Sie hat ein Bild gemalt.', 'Perfekt'],
    ['Der Hund bellt.', 'Präsens'], ['Ihr lachtet laut.', 'Präteritum'], ['Ich bin nach Hause gegangen.', 'Perfekt']
  ]},
  { typ: 'single', frage: 'Woran erkennst du das Perfekt?', optionen: ['*«haben» oder «sein» + Partizip II', 'Nur ein Verbteil mit -te', '«werden» + Infinitiv', 'Das Verb steht am Satzanfang'] }
]);

best(2, 'Vier Zeitformen', [
  { typ: 'kategorie', frage: 'In welcher Zeitform steht der Satz?', kategorien: ['Präsens', 'Präteritum', 'Perfekt', 'Futur I'], items: [
    ['Er las ein Buch.', 'Präteritum'], ['Wir werden morgen wandern.', 'Futur I'], ['Sie ist früh aufgestanden.', 'Perfekt'], ['Das Kind schläft.', 'Präsens'],
    ['Ich trank Wasser.', 'Präteritum'], ['Ihr werdet staunen.', 'Futur I'], ['Du hast gewonnen.', 'Perfekt'], ['Wir fahren nach Basel.', 'Präsens']
  ]},
  { typ: 'zuordnen', frage: 'Ordne die Bauweise der Zeitform zu.', paare: [['werden + Infinitiv', 'Futur I'], ['haben/sein + Partizip II', 'Perfekt'], ['ein Verbteil in der Vergangenheit', 'Präteritum']] }
]);

best(3, 'Mit Plusquamperfekt', [
  { typ: 'kategorie', frage: 'In welcher Zeitform stehen die unterstrichenen Verben?', kategorien: Z6.slice(0, 5), items: [
    ['Wir __hatten__ schon __gegessen__.', 'Plusquamperfekt'], ['Sie __war__ nach Hause __gegangen__.', 'Plusquamperfekt'], ['Er __ist__ krank __gewesen__.', 'Perfekt'],
    ['Ich __werde__ dich __anrufen__.', 'Futur I'], ['Der Zug __kam__ pünktlich an.', 'Präteritum'], ['Wir __spielen__ morgen Fussball.', 'Präsens'],
    ['Du __warst__ gestern müde.', 'Präteritum'], ['Ihr __habt__ das gut __gemacht__.', 'Perfekt']
  ]},
  { typ: 'offen', frage: '«Wir spielen morgen Fussball» spricht von der Zukunft. Trotzdem ist es Präsens. Erkläre.', muster: 'Die Zeitform richtet sich nach der Verbform, nicht nach dem Zeitpunkt. «spielen» ist eine einteilige Gegenwartsform, also Präsens. Dass es um die Zukunft geht, zeigt nur das Wort «morgen».', stichworte: [['verbform', 'form', 'einteilig', 'kein werden', 'ohne werden'], ['morgen', 'zeitangabe', 'wort']], punkte: 2 }
]);

best(4, 'Alle sechs – mit Fallen', [
  { typ: 'kategorie', frage: 'In welcher Zeitform stehen die unterstrichenen Verben?', kategorien: Z6, items: [
    ['Bis Freitag __wird__ er die Arbeit __beendet haben__.', 'Futur II'], ['Sie __wird__ wohl schon __angekommen sein__.', 'Futur II'],
    ['Er __hatte__ keine Zeit.', 'Präteritum'], ['Er __hatte__ keine Zeit __gehabt__.', 'Plusquamperfekt'],
    ['Morgen __beginnen__ die Ferien.', 'Präsens'], ['Wir __wurden__ müde.', 'Präteritum'],
    ['Ich __werde__ müde.', 'Präsens'], ['Ihr __seid__ zu spät __gekommen__.', 'Perfekt']
  ]},
  { typ: 'offen', frage: 'Warum ist «Ich werde müde» kein Futur I?', muster: 'Für das Futur I braucht es «werden» + Infinitiv. Hier fehlt der Infinitiv; «werden» ist das Vollverb im Präsens (= müde werden).', stichworte: [['infinitiv', 'kein zweites verb', 'fehlt'], ['vollverb', 'hauptverb', 'prasens']], punkte: 2 }
]);

/* ---------- 3. Konjunktiv I und II ---------- */
const TH_KONJ = { titel: 'Konjunktiv I und Konjunktiv II', bloecke: [
  'Der **Indikativ** ist die normale Wirklichkeitsform: Sie __ist__ krank.',
  'Den **Konjunktiv I** braucht man vor allem für die **indirekte Rede**, also wenn man wiedergibt, was jemand gesagt hat: Lea sagt, sie __sei__ krank. Man bildet ihn vom Stamm des Infinitivs + e: er komm__e__, sie hab__e__, er könn__e__. Besonders: sein → er __sei__.',
  'Den **Konjunktiv II** braucht man für **Wünsche**, **Vorstellungen** (was nicht wirklich ist) und **höfliche Bitten**: Ich __wäre__ gern am Meer. Wenn ich Zeit __hätte__, __käme__ ich mit. __Könntest__ du mir helfen? Man bildet ihn vom Präteritum, oft mit Umlaut: kam → käme. Häufig nimmt man **würde + Infinitiv**: ich __würde__ gehen.',
  { tabelle: { kopf: ['Infinitiv', 'Indikativ (er/sie)', 'Konjunktiv I', 'Konjunktiv II'], zeilen: [
    ['sein', 'ist', 'sei', 'wäre'], ['haben', 'hat', 'habe', 'hätte'], ['kommen', 'kommt', 'komme', 'käme'],
    ['können', 'kann', 'könne', 'könnte'], ['wissen', 'weiss', 'wisse', 'wüsste'], ['gehen', 'geht', 'gehe', 'ginge / würde gehen']
  ]}},
  { merke: 'Ist der Konjunktiv I gleich wie der Indikativ (sie haben → sie haben), nimmt man in der indirekten Rede den Konjunktiv II: Sie sagen, sie __hätten__ keine Zeit.' }
]};
const konj = G('konjunktiv', 'Konjunktiv I und II', TH_KONJ);

konj(1, 'Wünsche und Bitten', [
  { typ: 'kategorie', frage: 'Indikativ oder Konjunktiv II?', kategorien: ['Indikativ', 'Konjunktiv II'], items: [
    ['Ich __bin__ müde.', 'Indikativ'], ['Ich __wäre__ gern ein Vogel.', 'Konjunktiv II'], ['Wir __haben__ Hunger.', 'Indikativ'],
    ['Wenn ich Geld __hätte__, würde ich reisen.', 'Konjunktiv II'], ['__Könntest__ du mir helfen?', 'Konjunktiv II'], ['Er __kann__ gut schwimmen.', 'Indikativ']
  ]},
  { typ: 'single', frage: 'Welcher Satz drückt einen Wunsch aus?', optionen: ['*Ich hätte gern einen Hund.', 'Ich habe einen Hund.', 'Ich hatte einen Hund.', 'Ich werde einen Hund haben.'] },
  { typ: 'luecke', exakt: true, frage: 'Formuliere die Bitte höflicher mit dem Konjunktiv II.', text: 'Kannst du das Fenster öffnen? → [[Könntest]] du das Fenster öffnen? · Hast du kurz Zeit? → [[Hättest]] du kurz Zeit?' }
]);

konj(2, 'Indirekte Rede erkennen', [
  { typ: 'tabelle', exakt: true, frage: 'Ergänze die Formen von «sein» im Konjunktiv I.', kopf: ['Person', 'Konjunktiv I von «sein»'], zeilen: [
    ['ich', '[[sei]]'], ['du', '[[seist/seiest]]'], ['er/sie/es', '[[sei]]'], ['wir', '[[seien]]'], ['ihr', '[[seiet]]'], ['sie', '[[seien]]']
  ]},
  { typ: 'kategorie', frage: 'Indikativ, Konjunktiv I oder Konjunktiv II?', kategorien: ['Indikativ', 'Konjunktiv I', 'Konjunktiv II'], items: [
    ['Sie sagt, sie __sei__ krank.', 'Konjunktiv I'], ['Er meint, er __habe__ keine Zeit.', 'Konjunktiv I'], ['Ich __wäre__ gern dabei.', 'Konjunktiv II'],
    ['Er __ist__ krank.', 'Indikativ'], ['Sie behauptet, sie __komme__ später.', 'Konjunktiv I'], ['Wenn ich __könnte__, würde ich fliegen.', 'Konjunktiv II']
  ]}
]);

konj(3, 'Direkte in indirekte Rede', [
  { typ: 'luecke', exakt: true, frage: 'Setze die direkte Rede in die indirekte Rede. Verwende den Konjunktiv I.', text: 'Mia sagt: «Ich bin müde.» → Mia sagt, sie [[sei]] müde. · Tim sagt: «Ich habe keine Lust.» → Tim sagt, er [[habe]] keine Lust. · Die Lehrerin sagt: «Der Test ist einfach.» → Die Lehrerin sagt, der Test [[sei]] einfach. · Jonas sagt: «Ich komme morgen.» → Jonas sagt, er [[komme]] morgen. · Lea sagt: «Ich kann nicht schwimmen.» → Lea sagt, sie [[könne]] nicht schwimmen.' },
  { typ: 'luecke', exakt: true, frage: 'Ergänze den Konjunktiv II.', text: '(sein) Ich [[wäre]] jetzt gern am Strand. (haben) Wenn wir mehr Zeit [[hätten]], würden wir länger bleiben. (wissen) Wenn ich die Antwort [[wüsste]], würde ich sie dir sagen.' }
]);

konj(4, 'Ersatzformen und Wenn-Sätze', [
  { typ: 'luecke', exakt: true, frage: 'Setze in die indirekte Rede. Achtung: Wenn der Konjunktiv I gleich aussieht wie der Indikativ, nimm den Konjunktiv II!', text: 'Die Kinder sagen: «Wir haben Hunger.» → Die Kinder sagen, sie [[hätten]] Hunger. · Meine Eltern sagen: «Wir wissen es nicht.» → Meine Eltern sagen, sie [[wüssten]] es nicht. · Die Spieler sagen: «Wir können nicht kommen.» → Die Spieler sagen, sie [[könnten]] nicht kommen. · Er sagt: «Ich habe Hunger.» → Er sagt, er [[habe]] Hunger.' },
  { typ: 'luecke', exakt: true, frage: 'Ergänze die Wenn-Sätze mit dem Konjunktiv II.', text: 'Wenn ich ein Vogel [[wäre]], [[würde]] ich über die Alpen fliegen. [[Hätte]] ich das gewusst, [[wäre]] ich früher gekommen.' },
  { typ: 'offen', frage: 'Erkläre, warum es heisst «Sie sagen, sie hätten keine Zeit» und nicht «Sie sagen, sie haben keine Zeit».', muster: 'Der Konjunktiv I von «haben» in der 3. Person Plural lautet «sie haben» und sieht gleich aus wie der Indikativ. Damit man die indirekte Rede erkennt, nimmt man den Konjunktiv II «hätten» als Ersatz.', stichworte: [['gleich', 'identisch', 'sieht aus wie', 'nicht unterscheid'], ['indikativ', 'konjunktiv i'], ['ersatz', 'konjunktiv ii', 'indirekte rede', 'erkennen']], punkte: 3 }
]);
})();
