/* ZoPAmP – Deutsch › Grammatik › Wortarten › Partikeln
   4 Aufgabentypen × 4 Niveaus. Eigene Übungen. Schweizer Schulgrammatik (5 Wortarten). */
(() => {
const G = (slug, thema, theorie) => (niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `de-gr-partikeln-${slug}-${niveau}`, fach: 'deutsch', kapitel: 'grammatik/wortarten/partikeln',
  niveau, thema, titel, art: 'Übung', theorie, fragen
});

const GRUPPEN = [
  '**Partikeln** sind Wörter, die sich **nie verändern**: Man kann sie nicht konjugieren, nicht deklinieren und (fast) nicht steigern. Es gibt drei grosse Gruppen:',
  { tabelle: { kopf: ['Gruppe', 'Was sie tut', 'Beispiele', 'So erkennst du sie'], zeilen: [
    ['**Präpositionen** (Verhältniswörter)', 'zeigen ein Verhältnis (Ort, Zeit, Grund …) und stehen vor einem Nomen oder Pronomen', 'auf, in, mit, nach, für, ohne, wegen, trotz', 'Sie bestimmen den Fall: __mit dem__ Velo (Dativ), __für den__ Freund (Akkusativ).'],
    ['**Konjunktionen** (Bindewörter)', 'verbinden Wörter, Satzteile oder Sätze', 'und, oder, aber, denn, sondern · weil, dass, obwohl, wenn, als, damit, ob', 'Sie stehen zwischen den Teilen, die sie verbinden. Nach «weil», «dass» usw. steht das Verb am Ende.'],
    ['**Adverbien** (Umstandswörter)', 'sagen, wo, wann, wie oder warum etwas geschieht', 'hier, dort, heute, bald, sehr, gern, leider, deshalb', 'Sie können allein vor dem Verb am Satzanfang stehen: __Heute__ gehen wir schwimmen.']
  ]}},
  { merke: 'Probe für Adverbien: Kann das Wort allein vor das Verb an den Satzanfang? «__Dort__ wohne ich.» ✓ – «__Mit__ wohne ich.» ✗ Dann ist es kein Adverb.' }
];

/* ---------- 1. Partikeln unterscheiden ---------- */
const TH_UNT = { titel: 'Partikeln: Präpositionen, Konjunktionen, Adverbien', bloecke: [...GRUPPEN,
  'Manche Wörter können je nach Satz zu verschiedenen Gruppen gehören: __Seit__ dem Sommer (Präposition) – __Seit__ sie hier wohnt, … (Konjunktion).'
]};
const unt = G('unterscheiden', 'Partikeln unterscheiden', TH_UNT);
const PKA = ['Präposition', 'Konjunktion', 'Adverb'];

unt(1, 'Drei Gruppen', [
  { typ: 'kategorie', frage: 'Zu welcher Gruppe gehört das unterstrichene Wort?', kategorien: PKA, items: [
    ['Ich gehe __mit__ Lea ins Kino.', 'Präposition'], ['Tim __und__ Lea lachen.', 'Konjunktion'], ['Wir kommen __morgen__.', 'Adverb'],
    ['Das Buch liegt __auf__ dem Tisch.', 'Präposition'], ['Ich bleibe zu Hause, __weil__ ich krank bin.', 'Konjunktion'], ['Sie wohnt __dort__.', 'Adverb']
  ]},
  { typ: 'single', frage: 'Was haben alle Partikeln gemeinsam?', optionen: ['*Sie verändern sich nie.', 'Sie stehen immer am Satzanfang.', 'Sie werden gross geschrieben.', 'Sie haben einen Artikel.'] }
]);

unt(2, 'Gemischte Sätze', [
  { typ: 'kategorie', frage: 'Präposition, Konjunktion oder Adverb?', kategorien: PKA, items: [
    ['__Nach__ der Schule spiele ich Fussball.', 'Präposition'], ['Ich lerne, __damit__ ich die Prüfung bestehe.', 'Konjunktion'],
    ['Wir waren __gestern__ im Zoo.', 'Adverb'], ['Er kommt vorbei, __oder__ er ruft an.', 'Konjunktion'],
    ['__Trotz__ des Regens spielen wir.', 'Präposition'], ['Ich habe __leider__ keine Zeit.', 'Adverb'],
    ['Sie lacht, __obwohl__ sie traurig ist.', 'Konjunktion'], ['Das Geschenk ist __für__ dich.', 'Präposition']
  ]},
  { typ: 'single', frage: 'Welcher Satz zeigt mit der Umstellprobe, dass «leider» ein Adverb ist?', optionen: ['*Leider habe ich keine Zeit.', 'Ich habe keine Zeit leider.', 'Leider, leider!', 'Ich habe leider keine Zeit.'] }
]);

unt(3, 'Ein Ausflug nach Bern', [
  { typ: 'markieren', frage: 'Klicke alle Partikeln an (Präpositionen, Konjunktionen und Adverbien).', hinweis: 'Es sind 11 Partikeln.',
    text: '[[Gestern]] fuhr ich [[mit]] meiner Schwester [[nach]] Bern. [[Weil]] es regnete, gingen wir [[zuerst]] [[in]] ein Museum. [[Danach]] assen wir Pizza [[und]] tranken Tee. [[Abends]] waren wir [[sehr]] müde, [[aber]] glücklich.' },
  { typ: 'kategorie', frage: 'Ordne die Partikeln aus dem Text ihrer Gruppe zu.', kategorien: PKA, items: [
    ['Gestern', 'Adverb'], ['mit', 'Präposition'], ['Weil', 'Konjunktion'], ['zuerst', 'Adverb'], ['in', 'Präposition'], ['und', 'Konjunktion'], ['sehr', 'Adverb'], ['aber', 'Konjunktion']
  ]}
]);

unt(4, 'Doppelrollen', [
  { typ: 'kategorie', frage: 'Diese Wörter können mehrere Rollen haben. Bestimme die Gruppe im jeweiligen Satz.', kategorien: PKA, items: [
    ['__Seit__ dem Sommer spiele ich Tennis.', 'Präposition'], ['__Seit__ sie hier wohnt, ist sie glücklich.', 'Konjunktion'],
    ['__Während__ der Pause essen wir.', 'Präposition'], ['__Während__ sie schlief, regnete es.', 'Konjunktion'],
    ['__Da__ steht mein Velo.', 'Adverb'], ['__Da__ es regnet, bleiben wir drinnen.', 'Konjunktion'],
    ['Es regnet, __trotzdem__ gehen wir hinaus.', 'Adverb'], ['Wir gehen hinaus, __obwohl__ es regnet.', 'Konjunktion'],
    ['Wir bleiben, __denn__ es regnet.', 'Konjunktion'], ['Es regnet, __deshalb__ bleiben wir.', 'Adverb']
  ]},
  { typ: 'offen', frage: '«trotzdem» und «obwohl» bedeuten fast dasselbe. Erkläre, warum «trotzdem» ein Adverb und «obwohl» eine Konjunktion ist. Achte auf die Stellung des Verbs.', muster: 'Nach «trotzdem» folgt direkt das Verb (trotzdem gehen wir) – «trotzdem» besetzt wie ein Satzglied die Stelle vor dem Verb, also ist es ein Adverb. «obwohl» leitet einen Nebensatz ein, das Verb steht am Ende (obwohl es regnet) – das ist typisch für eine Konjunktion.', stichworte: [['verb'], ['ende', 'am schluss', 'nebensatz'], ['direkt', 'danach', 'vor dem verb', 'zweite stelle', 'satzglied']], punkte: 3 }
]);

/* ---------- 2. Präpositionen ---------- */
const TH_PRAEP = { titel: 'Präpositionen', bloecke: [...GRUPPEN,
  '**Präpositionen bestimmen den Fall** des folgenden Nomens:',
  { tabelle: { kopf: ['Fall', 'Präpositionen', 'Beispiel'], zeilen: [
    ['Dativ', 'mit, nach, bei, von, zu, aus, seit', 'mit __dem__ Bus'],
    ['Akkusativ', 'für, durch, gegen, ohne, um', 'für __den__ Freund'],
    ['Genitiv', 'wegen, trotz, während, innerhalb', 'wegen __des__ Regens'],
    ['Wechselpräpositionen', 'in, an, auf, über, unter, vor, hinter, neben, zwischen', 'Wo? → Dativ (im Park) · Wohin? → Akkusativ (in den Park)']
  ]}},
  'Oft verschmelzen Präposition und Artikel: zum = zu dem, im = in dem, ins = in das, am = an dem, beim = bei dem, vom = von dem.'
]};
const praep = G('praepositionen', 'Präpositionen', TH_PRAEP);

praep(1, 'Wo ist die Maus?', [
  { typ: 'markieren', frage: 'Klicke alle Präpositionen an.', hinweis: 'Es sind 5 Präpositionen.',
    text: 'Die Katze springt [[auf]] den Tisch. [[Unter]] dem Tisch liegt der Hund. [[Neben]] dem Hund steht eine Schüssel [[mit]] Wasser. [[Hinter]] dem Sofa versteckt sich die Maus.' },
  { typ: 'luecke', frage: 'Wähle die passende Präposition.', text: 'Das Bild hängt {{*an|unter|durch}} der Wand. Der Ball rollt {{*unter|an|seit}} das Bett. Ich fahre {{*mit|ohne|gegen}} dem Velo zur Schule.' }
]);

praep(2, 'Welcher Fall?', [
  { typ: 'luecke', frage: 'Wähle die richtige Form. Die Präposition bestimmt den Fall.', text: 'Ich fahre mit {{*dem|den}} Bus. Das ist für {{*meinen|meinem}} Bruder. Wir gehen durch {{*den|dem}} Wald. Nach {{*dem|das}} Essen schlafe ich. Ohne {{*meine|meiner}} Jacke friere ich. Ich wohne bei {{*meiner|meine}} Tante.' },
  { typ: 'kategorie', frage: 'Welchen Fall verlangt die Präposition?', kategorien: ['Dativ', 'Akkusativ'], items: [['mit', 'Dativ'], ['für', 'Akkusativ'], ['ohne', 'Akkusativ'], ['bei', 'Dativ'], ['gegen', 'Akkusativ'], ['aus', 'Dativ'], ['durch', 'Akkusativ'], ['von', 'Dativ']] }
]);

praep(3, 'Wo oder wohin?', [
  { typ: 'luecke', exakt: true, frage: 'Wechselpräpositionen: Wohin? → Akkusativ, Wo? → Dativ. Ergänze den Artikel.', text: 'Ich lege das Buch auf [[den]] Tisch. Das Buch liegt auf [[dem]] Tisch. Wir gehen in [[die]] Stadt. Wir sind in [[der]] Stadt. Ich hänge das Bild an [[die]] Wand. Das Bild hängt an [[der]] Wand.' },
  { typ: 'zuordnen', frage: 'Welche Präposition und welcher Artikel stecken in der Kurzform?', paare: [['zum', 'zu dem'], ['im', 'in dem'], ['ins', 'in das'], ['beim', 'bei dem'], ['am', 'an dem']] }
]);

praep(4, 'Genitiv und feste Verbindungen', [
  { typ: 'luecke', exakt: true, frage: 'Diese Präpositionen verlangen den Genitiv. Ergänze den Artikel.', text: 'Wegen [[des]] Sturms fällt der Zug aus. Trotz [[des]] Regens spielen wir. Während [[der]] Ferien schlafe ich lange. Innerhalb [[eines]] Tages war alles erledigt.' },
  { typ: 'luecke', exakt: true, frage: 'Viele Verben und Nomen haben eine feste Präposition. Ergänze sie.', text: 'Ich warte [[auf]] den Bus. Sie freut sich [[über]] das Geschenk. Er denkt [[an]] seine Freundin. Ich interessiere mich [[für]] Musik. Sie hat Angst [[vor]] Spinnen.' },
  { typ: 'fehlersuche', frage: 'Fehlerdetektiv: Drei Präpositionen sind falsch.', text: 'Ich warte [[für>auf]] meine Freundin. Sie hat Angst [[von>vor]] dem Hund. Wir fahren mit dem Zug nach Basel. Ich interessiere mich [[über>für]] Geschichte.' }
]);

/* ---------- 3. Konjunktionen ---------- */
const TH_KONJ = { titel: 'Konjunktionen', bloecke: [...GRUPPEN,
  { tabelle: { kopf: ['Art', 'Beispiele', 'Stellung des Verbs'], zeilen: [
    ['**beiordnend** – verbinden Gleichrangiges', 'und, oder, aber, denn, sondern', 'Das Verb bleibt an 2. Stelle: Ich bleibe zu Hause, __denn__ ich __bin__ krank.'],
    ['**unterordnend** – leiten einen Nebensatz ein', 'weil, dass, obwohl, wenn, als, damit, ob, nachdem, während', 'Das Verb steht am Ende: Ich bleibe zu Hause, __weil__ ich krank __bin__.']
  ]}},
  { liste: [
    'Vor **aber, denn, sondern** steht immer ein Komma.',
    'Ein **Nebensatz** wird immer mit Komma abgetrennt: Ich weiss, dass du recht hast.',
    'Verbinden **und / oder** nur einzelne Wörter, steht kein Komma: Äpfel und Birnen.',
    'Achtung: **dass** (Konjunktion) ≠ **das** (Artikel oder Pronomen). Probe: Kann man «dieses» oder «welches» einsetzen? Dann «das».'
  ]}
]};
const konj = G('konjunktionen', 'Konjunktionen', TH_KONJ);

konj(1, 'Wörter und Sätze verbinden', [
  { typ: 'markieren', frage: 'Klicke alle Konjunktionen an.', hinweis: 'Es sind 4 Konjunktionen.',
    text: 'Lea [[und]] Tim gehen ins Kino, [[aber]] Mia bleibt zu Hause, [[weil]] sie krank ist. Sie liest ein Buch [[oder]] hört Musik.' },
  { typ: 'luecke', frage: 'Wähle die passende Konjunktion.', text: 'Ich mag Äpfel {{*und|weil|ob}} Birnen. Möchtest du Tee {{*oder|dass|weil}} Kaffee? Ich komme mit, {{*aber|und|oder}} nur kurz.' }
]);

konj(2, 'Die richtige Konjunktion', [
  { typ: 'luecke', frage: 'Wähle die Konjunktion, die vom Sinn her passt.', text: 'Ich bleibe drinnen, {{*weil|obwohl|und}} es regnet. Wir gehen hinaus, {{*obwohl|weil|denn}} es regnet. Ich glaube, {{*dass|das|ob}} er recht hat. Er ist nicht krank, {{*sondern|aber|oder}} nur müde. Ich weiss nicht, {{*ob|dass|weil}} sie kommt.' },
  { typ: 'kategorie', frage: 'Beiordnend oder unterordnend?', kategorien: ['beiordnend', 'unterordnend'], items: [['und', 'beiordnend'], ['weil', 'unterordnend'], ['aber', 'beiordnend'], ['dass', 'unterordnend'], ['oder', 'beiordnend'], ['obwohl', 'unterordnend'], ['denn', 'beiordnend'], ['wenn', 'unterordnend']] }
]);

konj(3, 'Das Verb wandert ans Ende', [
  { typ: 'reihenfolge', frage: 'Bringe den Nebensatz in die richtige Reihenfolge: «Ich gehe nach Hause, …»', items: ['weil', 'ich', 'sehr', 'müde', 'bin'] },
  { typ: 'reihenfolge', frage: 'Bringe den Nebensatz in die richtige Reihenfolge: «Lea freut sich, …»', items: ['dass', 'ihre', 'Freundin', 'kommt'] },
  { typ: 'luecke', frage: 'das oder dass? Mach die Probe mit «dieses» oder «welches».', text: 'Ich hoffe, {{*dass|das}} du kommst. {{*Das|Dass}} Velo ist neu. Das ist das Buch, {{*das|dass}} ich suche. Er sagt, {{*dass|das}} er müde ist.' },
  { typ: 'single', frage: 'In welchem Satz steht das Verb richtig?', optionen: ['*Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil ich bin krank.', 'Ich bleibe zu Hause, weil bin ich krank.', 'Ich bleibe zu Hause, bin weil ich krank.'] }
]);

konj(4, 'Konjunktionen und Kommas', [
  { typ: 'kategorie', frage: 'Braucht es an der markierten Stelle ( ‸ ) ein Komma?', kategorien: ['Komma', 'kein Komma'], items: [
    ['Ich komme ‸ wenn ich Zeit habe.', 'Komma'], ['Ich mag Hunde ‸ und Katzen.', 'kein Komma'], ['Er ist klein ‸ aber stark.', 'Komma'],
    ['Sie fragt ‸ ob du mitkommst.', 'Komma'], ['Wir essen Brot ‸ oder Reis.', 'kein Komma'], ['Nicht er ‸ sondern sie hat gewonnen.', 'Komma'], ['Ich weiss ‸ dass du recht hast.', 'Komma']
  ]},
  { typ: 'reihenfolge', frage: 'Bringe den Nebensatz in die richtige Reihenfolge: «Er war enttäuscht, …»', items: ['obwohl', 'er', 'nicht', 'kommen', 'konnte'] },
  { typ: 'offen', frage: '«Ich bleibe zu Hause, denn ich bin krank» und «Ich bleibe zu Hause, weil ich krank bin» bedeuten dasselbe. Erkläre den grammatischen Unterschied.', muster: '«denn» ist beiordnend: Danach folgt ein Hauptsatz, das Verb steht an zweiter Stelle (ich bin). «weil» ist unterordnend: Es leitet einen Nebensatz ein, das Verb steht am Ende (krank bin).', stichworte: [['beiordnend', 'hauptsatz'], ['unterordnend', 'nebensatz'], ['verb'], ['ende', 'zweite', '2.']], punkte: 4 }
]);

/* ---------- 4. Adverbien ---------- */
const TH_ADV = { titel: 'Adverbien', bloecke: [...GRUPPEN,
  { tabelle: { kopf: ['Art', 'Frage', 'Beispiele'], zeilen: [
    ['Ort', 'Wo? Wohin? Woher?', 'hier, dort, oben, unten, draussen, überall, hinaus'],
    ['Zeit', 'Wann? Wie oft? Wie lange?', 'heute, gestern, morgen, bald, jetzt, immer, nie, oft, dann'],
    ['Art und Weise', 'Wie? Wie sehr?', 'gern, sehr, so, fast, kaum, leider, vielleicht'],
    ['Grund', 'Warum?', 'deshalb, darum, trotzdem, nämlich']
  ]}},
  'Wörter wie **darauf, damit, dafür, daran, worauf** heissen **Pronominaladverbien**. Sie ersetzen eine Präposition mit Nomen: Ich warte auf den Bus. → Ich warte __darauf__.',
  { merke: 'Ausnahme: Einige Adverbien kann man trotzdem steigern: gern – lieber – am liebsten, oft – öfter.' }
]};
const adv = G('adverbien', 'Adverbien', TH_ADV);

adv(1, 'Regenwetter', [
  { typ: 'markieren', frage: 'Klicke alle Adverbien an.', hinweis: 'Es sind 9 Adverbien.',
    text: '[[Heute]] bleibe ich [[drinnen]]. [[Draussen]] regnet es [[sehr]] stark. [[Morgen]] scheint [[vielleicht]] [[wieder]] die Sonne. [[Dann]] gehen wir [[hinaus]].' },
  { typ: 'single', frage: 'Was sagt das Adverb «draussen»?', optionen: ['*Wo etwas geschieht', 'Wann etwas geschieht', 'Warum etwas geschieht', 'Wem etwas gehört'] }
]);

adv(2, 'Wo, wann, wie, warum?', [
  { typ: 'kategorie', frage: 'Welche Art von Adverb ist das?', kategorien: ['Ort', 'Zeit', 'Art und Weise', 'Grund'], items: [
    ['hier', 'Ort'], ['gestern', 'Zeit'], ['gern', 'Art und Weise'], ['deshalb', 'Grund'], ['oben', 'Ort'],
    ['bald', 'Zeit'], ['sehr', 'Art und Weise'], ['darum', 'Grund'], ['draussen', 'Ort'], ['immer', 'Zeit']
  ]},
  { typ: 'luecke', frage: 'Wähle das Adverb, das zur Frage passt.', text: 'Wo? Die Katze schläft {{*unten|morgen|deshalb}}. Wann? Wir fahren {{*bald|dort|sehr}} weg. Warum? Es ist kalt, {{*darum|hier|oft}} ziehe ich eine Jacke an.' }
]);

adv(3, 'Die Umstellprobe', [
  { typ: 'single', frage: 'Welcher Satz beweist mit der Umstellprobe, dass «heute» ein Adverb ist?', optionen: ['*Heute gehen wir schwimmen.', 'Wir gehen heute schwimmen.', 'Wir gehen schwimmen heute.', 'Heute ist ein schöner Tag, heute.'] },
  { typ: 'kategorie', frage: 'Ist das unterstrichene Wort ein Adverb? Mach die Umstellprobe: Kann es allein vor dem Verb stehen?', kategorien: ['Adverb', 'kein Adverb'], items: [
    ['Wir spielen __oft__ Karten.', 'Adverb'], ['Wir spielen __mit__ Karten.', 'kein Adverb'], ['Ich bin __gern__ hier.', 'Adverb'], ['Ich bin hier, __weil__ es schön ist.', 'kein Adverb'],
    ['Sie wartet __draussen__.', 'Adverb'], ['Sie wartet __vor__ der Tür.', 'kein Adverb'], ['Er ist __leider__ krank.', 'Adverb'], ['Er ist krank, __aber__ fröhlich.', 'kein Adverb']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Stelle das Adverb an den Satzanfang. Schreibe den Satz neu.', text: 'Wir fahren morgen nach Bern. → [[Morgen fahren wir nach Bern./Morgen fahren wir nach Bern]] · Ich habe leider keine Zeit. → [[Leider habe ich keine Zeit./Leider habe ich keine Zeit]]' }
]);

adv(4, 'Pronominaladverbien und Fallen', [
  { typ: 'luecke', exakt: true, frage: 'Ersetze Präposition + Nomen durch ein Pronominaladverb.', text: 'Ich warte auf den Bus. → Ich warte [[darauf]]. · Ich spiele mit dem Ball. → Ich spiele [[damit]]. · Ich denke an die Ferien. → Ich denke [[daran]]. · Ich freue mich über das Geschenk. → Ich freue mich [[darüber]].' },
  { typ: 'kategorie', frage: 'Welche Wortart ist das unterstrichene Wort?', kategorien: ['Adverb', 'Konjunktion', 'Präposition', 'Adjektiv'], items: [
    ['Es regnet, __trotzdem__ gehen wir.', 'Adverb'], ['__Obwohl__ es regnet, gehen wir.', 'Konjunktion'], ['__Trotz__ des Regens gehen wir.', 'Präposition'],
    ['Ich freue mich __darauf__.', 'Adverb'], ['Sie singt __schön__.', 'Adjektiv'], ['Sie singt __gern__.', 'Adverb'],
    ['__Deshalb__ bin ich hier.', 'Adverb'], ['Ich bin hier, __weil__ ich dich sehen will.', 'Konjunktion']
  ]},
  { typ: 'offen', frage: '«schön» in «Sie singt schön» ist ein Adjektiv, «gern» in «Sie singt gern» ein Adverb. Erkläre den Unterschied mit einer Probe.', muster: '«schön» kann man zwischen Begleiter und Nomen setzen und deklinieren (das schöne Lied). «gern» geht nicht vor ein Nomen (das gerne Lied ✗) – es ist unveränderlich, also ein Adverb.', stichworte: [['nomen', 'begleiter', 'vor', 'lied'], ['dekli', 'verander', 'unverander', 'endung'], ['adjektiv', 'adverb']], punkte: 3 }
]);
})();
