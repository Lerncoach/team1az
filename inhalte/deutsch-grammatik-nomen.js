/* ZoPAmP – Deutsch › Grammatik › Wortarten › Nomen
   5 Aufgabentypen × 4 Niveaus. Eigene Übungen. */
(() => {
const G = (slug, thema, theorie) => (niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `de-gr-nomen-${slug}-${niveau}`, fach: 'deutsch', kapitel: 'grammatik/wortarten/nomen',
  niveau, thema, titel, art: 'Übung', theorie, fragen
});

/* ---------- 1. Nomen erkennen ---------- */
const TH_ERKENNEN = { titel: 'So erkennst du Nomen', bloecke: [
  'Nomen (Namenwörter) bezeichnen Lebewesen (__Hund__, __Lehrerin__), Gegenstände (__Tisch__), Orte (__Zürich__) und auch Dinge, die man nicht anfassen kann: Gefühle, Ideen, Zeiten (__Freude__, __Freundschaft__, __Woche__).',
  { liste: [
    '**Artikelprobe:** Kann man «der», «die» oder «das» davorsetzen? → der Hund, die Freude, das Glück',
    '**Grossschreibung:** Nomen schreibt man gross. Aber Achtung: Auch jedes Wort am **Satzanfang** ist gross – «Heute» oder «Sie» sind trotzdem keine Nomen.',
    '**Nominalisierung:** Auch Verben und Adjektive werden zu Nomen, wenn ein Begleiter davorsteht: __das__ Lesen, __beim__ Schwimmen, __etwas__ Neues, __im__ Dunkeln, __alles__ Gute.'
  ]},
  { merke: 'Nomen haben ein Geschlecht (der/die/das), eine Zahl (Singular/Plural) und stehen immer in einem Fall.' }
]};
const erkennen = G('erkennen', 'Nomen erkennen', TH_ERKENNEN);

erkennen(1, 'Ein Morgen im Park', [
  { typ: 'markieren', frage: 'Klicke alle Nomen im Text an.', hinweis: 'Es sind 13 Nomen. Auch Namen sind Nomen.',
    text: 'Am [[Morgen]] geht [[Lara]] mit ihrem [[Hund]] in den [[Park]]. Die [[Sonne]] scheint, und auf der [[Wiese]] spielen [[Kinder]] mit einem [[Ball]]. Der [[Hund]] bellt laut, als er eine [[Katze]] auf einem [[Baum]] entdeckt. [[Lara]] lacht und wirft ihm einen [[Stock]].' },
  { typ: 'single', frage: 'Mit welcher Probe findest du am sichersten heraus, ob ein Wort ein Nomen ist?', optionen: ['*Artikelprobe: «der», «die» oder «das» davorsetzen', 'Prüfen, ob das Wort lang ist', 'Prüfen, ob das Wort am Satzanfang steht', 'Prüfen, ob man das Wort anfassen kann'] },
  { typ: 'kategorie', frage: 'Nomen oder kein Nomen?', kategorien: ['Nomen', 'kein Nomen'], items: [['Freude', 'Nomen'], ['laufen', 'kein Nomen'], ['Woche', 'Nomen'], ['grün', 'kein Nomen'], ['Freundschaft', 'Nomen'], ['schnell', 'kein Nomen'], ['Angst', 'Nomen'], ['und', 'kein Nomen']] }
]);

erkennen(2, 'Ein Brief nach Lugano', [
  { typ: 'markieren', frage: 'Klicke alle Nomen an. Vorsicht: Nicht jedes grossgeschriebene Wort ist ein Nomen!', hinweis: 'Es sind 10 Nomen.',
    text: 'Heute schreibt [[Nino]] einen [[Brief]] an seine [[Grossmutter]]. Sie wohnt in [[Lugano]]. Dort ist das [[Wetter]] oft wärmer als in [[Zürich]]. Gestern hat [[Nino]] seine [[Freunde]] gefragt, was er schreiben soll. Viele hatten eine [[Idee]]: Er soll von den [[Ferien]] erzählen.' },
  { typ: 'kategorie', frage: 'Nomen oder kein Nomen? Mach bei jedem Wort die Artikelprobe.', kategorien: ['Nomen', 'kein Nomen'], items: [['Mut', 'Nomen'], ['mutig', 'kein Nomen'], ['Hoffnung', 'Nomen'], ['hoffen', 'kein Nomen'], ['Wut', 'Nomen'], ['ängstlich', 'kein Nomen'], ['Zeit', 'Nomen'], ['gestern', 'kein Nomen']] },
  { typ: 'offen', frage: 'Im Text steht «Heute» und «Dort» gross. Warum sind es trotzdem keine Nomen?', muster: 'Sie stehen am Satzanfang und werden deshalb gross geschrieben. Man kann keinen Artikel davorsetzen (nicht «das Heute schreibt …»).', stichworte: [['satzanfang', 'am anfang', 'beginn'], ['artikel', 'der die das', 'begleiter', 'artikelprobe']], punkte: 2 }
]);

erkennen(3, 'Ein Nachmittag ohne Grossbuchstaben', [
  { typ: 'markieren', frage: 'In diesem Text ist alles kleingeschrieben. Klicke alle Nomen an.', hinweis: 'Es sind 12 Nomen. Mach im Kopf die Artikelprobe.',
    text: 'an einem regnerischen [[nachmittag]] sass [[mia]] in ihrem [[zimmer]] und las ein spannendes [[buch]]. draussen hörte sie den [[wind]] und das [[klopfen]] der [[tropfen]] am [[fenster]]. ihr [[bruder]] spielte in der [[küche]] mit seinem neuen [[spielzeug]]. plötzlich klingelte das [[telefon]].' },
  { typ: 'luecke', exakt: true, frage: 'Gross oder klein? Schreibe das Wort in der Klammer richtig in die Lücke.', text: 'Das [[Lesen]] (lesen) macht mir Spass. Wir [[lesen]] (lesen) jeden Abend. Beim [[Kochen]] (kochen) hilft mein Bruder. Ich wünsche dir alles [[Gute]] (gut).' },
  { typ: 'single', frage: 'Warum ist «klopfen» im Text ein Nomen?', optionen: ['*Davor steht der Begleiter «das».', 'Es beschreibt ein Geräusch.', 'Es steht nach dem Komma.', 'Es ist ein Verb.'] }
]);

erkennen(4, 'Nominalisierungen aufspüren', [
  { typ: 'markieren', frage: 'Klicke alle Nomen an – auch nominalisierte Verben und Adjektive.', hinweis: 'Es sind 13 Nomen. Achte auf Begleiter wie «das», «beim», «im», «etwas».',
    text: 'beim [[warten]] auf den [[bus]] erzählte [[jonas]] von seinem [[wochenende]]. das [[beste]] daran sei das [[klettern]] in der [[halle]] gewesen. etwas [[aufregenderes]] habe er lange nicht erlebt. seine [[schwester]] finde das zwar langweilig, aber im [[grossen]] und [[ganzen]] sei sie auch zufrieden gewesen. am [[abend]] hätten alle noch etwas [[leckeres]] gegessen.' },
  { typ: 'kategorie', frage: 'Ist das unterstrichene Wort ein Nomen?', kategorien: ['Nomen', 'kein Nomen'], items: [
    ['Ich gehe __heute__ schwimmen.', 'kein Nomen'], ['Das __Schwimmen__ tut mir gut.', 'Nomen'],
    ['Beim __Lesen__ vergesse ich die Zeit.', 'Nomen'], ['Wir __lesen__ ein Buch.', 'kein Nomen'],
    ['Sie wünscht ihm alles __Gute__.', 'Nomen'], ['Das ist eine __gute__ Idee.', 'kein Nomen'],
    ['Am __Montag__ habe ich frei.', 'Nomen'], ['Ich trainiere __montags__.', 'kein Nomen']
  ]},
  { typ: 'offen', frage: 'Erkläre, woran du in «etwas Leckeres» erkennst, dass «Leckeres» ein Nomen ist.', muster: 'Vor dem Adjektiv steht der Begleiter «etwas». Dadurch wird das Adjektiv nominalisiert und gross geschrieben.', stichworte: [['etwas', 'begleiter', 'davor'], ['nominal', 'gross', 'wird zum nomen']], punkte: 2 }
]);

/* ---------- 2. Fälle bestimmen ---------- */
const FAELLE_TABELLE = { tabelle: { kopf: ['Fall', 'Frage', 'Beispiel'], zeilen: [
  ['Nominativ (1. Fall)', 'Wer oder was?', '__Der Hund__ bellt.'],
  ['Genitiv (2. Fall)', 'Wessen?', 'Das ist der Napf __des Hundes__.'],
  ['Dativ (3. Fall)', 'Wem?', 'Ich gebe __dem Hund__ Futter.'],
  ['Akkusativ (4. Fall)', 'Wen oder was?', 'Ich sehe __den Hund__.']
]}};
const TH_FAELLE = { titel: 'Die vier Fälle', bloecke: [
  'Nomen stehen im Satz immer in einem bestimmten **Fall** (Kasus). Den Fall findest du mit der passenden Frage:',
  FAELLE_TABELLE,
  { merke: 'Tipp: Frag immer zusammen mit dem Verb: «__Wem__ gebe ich Futter?» → dem Hund → Dativ.' }
]};
const TH_FAELLE_PLUS = { titel: 'Die vier Fälle – und was Präpositionen damit zu tun haben', bloecke: [
  ...TH_FAELLE.bloecke,
  'Auch **Präpositionen** (Verhältniswörter) bestimmen den Fall:',
  { liste: [
    'mit, nach, bei, von, zu, aus, seit → **Dativ**',
    'für, durch, gegen, ohne, um → **Akkusativ**',
    'wegen, trotz, während → **Genitiv**',
    'in, an, auf, über, unter, vor, hinter, neben, zwischen → **Wo?** = Dativ, **Wohin?** = Akkusativ'
  ]},
  'Nach «sein» und «werden» steht der **Nominativ**: Mein Onkel ist __ein Koch__.'
]};
const F4 = ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'];

G('faelle', 'Fälle bestimmen', TH_FAELLE)(1, 'Wer, wen, wem?', [
  { typ: 'kategorie', frage: 'In welchem Fall steht das unterstrichene Nomen?', kategorien: F4, items: [
    ['__Der Hund__ schläft im Korb.', 'Nominativ'], ['Ich streichle __den Hund__.', 'Akkusativ'], ['Lena gibt __dem Hund__ einen Knochen.', 'Dativ'],
    ['__Die Lehrerin__ erklärt die Aufgabe.', 'Nominativ'], ['Wir besuchen __die Grossmutter__.', 'Akkusativ'], ['Ich schenke __der Grossmutter__ Blumen.', 'Dativ']
  ]},
  { typ: 'zuordnen', frage: 'Welche Frage gehört zu welchem Fall?', paare: [['Nominativ', 'Wer oder was?'], ['Genitiv', 'Wessen?'], ['Dativ', 'Wem?'], ['Akkusativ', 'Wen oder was?']] }
]);

G('faelle', 'Fälle bestimmen', TH_FAELLE_PLUS)(2, 'Fälle im Alltag', [
  { typ: 'kategorie', frage: 'In welchem Fall steht das unterstrichene Nomen?', kategorien: F4, items: [
    ['Nach der Schule fahre ich mit __dem Velo__ nach Hause.', 'Dativ'], ['Tim hilft __seinem Bruder__ bei den Hausaufgaben.', 'Dativ'],
    ['Ich brauche __einen neuen Bleistift__.', 'Akkusativ'], ['__Mein bester Freund__ wohnt in Bern.', 'Nominativ'],
    ['Das Geschenk ist für __meine Mutter__.', 'Akkusativ'], ['Wir danken __dem Hauswart__.', 'Dativ'],
    ['Am Abend ruft __die Trainerin__ an.', 'Nominativ'], ['Ohne __meinen Schlüssel__ komme ich nicht ins Haus.', 'Akkusativ']
  ]},
  { typ: 'single', frage: 'Welcher Fall folgt auf die Präposition «mit»?', optionen: ['*Dativ', 'Akkusativ', 'Genitiv', 'Nominativ'] }
]);

G('faelle', 'Fälle bestimmen', TH_FAELLE_PLUS)(3, 'Auch der Genitiv ist dabei', [
  { typ: 'kategorie', frage: 'In welchem Fall steht das unterstrichene Nomen?', kategorien: F4, items: [
    ['Das Velo __meiner Schwester__ ist rot.', 'Genitiv'], ['Wegen __des Regens__ fällt das Spiel aus.', 'Genitiv'],
    ['Der Hund __des Nachbarn__ bellt jeden Morgen.', 'Genitiv'], ['Ich erzähle __meinen Freunden__ von den Ferien.', 'Dativ'],
    ['Während __der Pause__ essen wir einen Apfel.', 'Genitiv'], ['Die Klasse besucht __ein Museum__.', 'Akkusativ'],
    ['__Das Ende__ des Films war spannend.', 'Nominativ'], ['Sie wartet auf __den Bus__.', 'Akkusativ']
  ]},
  { typ: 'zuordnen', frage: 'Welchen Fall verlangt die Präposition?', paare: [['wegen', 'Genitiv'], ['mit', 'Dativ'], ['für', 'Akkusativ']] }
]);

G('faelle', 'Fälle bestimmen', TH_FAELLE_PLUS)(4, 'Knifflige Fälle', [
  { typ: 'kategorie', frage: 'In welchem Fall steht das unterstrichene Nomen?', kategorien: F4, items: [
    ['Wir gehen in __den Park__.', 'Akkusativ'], ['Wir spielen im __Park__.', 'Dativ'],
    ['Mein Onkel ist __ein bekannter Koch__.', 'Nominativ'], ['Er legt das Buch auf __den Tisch__.', 'Akkusativ'],
    ['Das Buch liegt auf __dem Tisch__.', 'Dativ'], ['Trotz __des Lärms__ konnte ich schlafen.', 'Genitiv'],
    ['Ich treffe Herrn Keller, __unseren neuen Lehrer__.', 'Akkusativ'], ['__Den ganzen Tag__ hat es geregnet.', 'Akkusativ']
  ]},
  { typ: 'offen', frage: 'Erkläre den Unterschied: «Wir gehen in den Park» – «Wir spielen im Park».', muster: 'Im ersten Satz fragt man «Wohin?» → Akkusativ (den Park). Im zweiten Satz fragt man «Wo?» → Dativ (im = in dem Park).', stichworte: [['wohin'], ['wo?', ' wo ', 'wo →', 'wo,', 'wo-'], ['akkusativ'], ['dativ']], punkte: 3 }
]);

/* ---------- 3. Nomen in die Fälle setzen ---------- */
const TH_DEKL = { titel: 'Nomen in die Fälle setzen (deklinieren)', bloecke: [
  'Wenn sich der Fall ändert, verändert sich vor allem der **Begleiter** (Artikel). Manchmal verändert sich auch das Nomen selbst (des Hund__es__, den Hund__en__).',
  { tabelle: { kopf: ['Fall', 'männlich', 'weiblich', 'sächlich', 'Plural'], zeilen: [
    ['Nominativ', 'der Hund', 'die Katze', 'das Pferd', 'die Hunde'],
    ['Genitiv', 'des Hundes', 'der Katze', 'des Pferdes', 'der Hunde'],
    ['Dativ', 'dem Hund', 'der Katze', 'dem Pferd', 'den Hunden'],
    ['Akkusativ', 'den Hund', 'die Katze', 'das Pferd', 'die Hunde']
  ]}},
  { merke: 'Im Dativ Plural bekommen die meisten Nomen ein -n: den Hunde__n__, den Kinder__n__.' },
  'Einige männliche Nomen bekommen in allen Fällen ausser dem Nominativ ein **-(e)n**: der Junge → des Jungen, dem Jungen, den Jungen (ebenso: der Mensch, der Nachbar, der Herr, der Elefant).'
]};
const setzen = G('setzen', 'Nomen in die Fälle setzen', TH_DEKL);

setzen(1, 'Den richtigen Begleiter wählen', [
  { typ: 'luecke', frage: 'Wähle die richtige Form.', text: 'Ich sehe {{*den Hund|der Hund|dem Hund}}. {{*Die Katze|Der Katze|Den Katze}} schläft. Ich gebe {{*dem Pferd|das Pferd|den Pferd}} einen Apfel. Wir besuchen {{*die Tante|der Tante|den Tante}}. Das ist die Jacke {{*des Lehrers|dem Lehrer|den Lehrer}}.' },
  { typ: 'single', frage: 'In welchem Fall steht «dem Pferd» im Satz «Ich gebe dem Pferd einen Apfel»?', optionen: ['*Dativ', 'Akkusativ', 'Nominativ', 'Genitiv'] }
]);

setzen(2, 'Schreib die richtige Form', [
  { typ: 'luecke', exakt: true, frage: 'Setze das Nomen in der Klammer in den richtigen Fall.', text: '(der Lehrer) Wir fragen [[den Lehrer]]. (die Freundin) Ich helfe [[der Freundin]]. (das Kind) [[Das Kind]] spielt draussen. (der Ball) Tim schiesst [[den Ball]] ins Tor. (die Katze) Mia gibt [[der Katze]] Milch. (das Fenster) Wer hat [[das Fenster]] geöffnet?' },
  { typ: 'luecke', exakt: true, frage: 'Ergänze den Begleiter im Dativ Plural – und vergiss das -n beim Nomen nicht!', text: 'Ich spiele mit [[den Kindern]] (die Kinder). Wir danken [[den Lehrern]] (die Lehrer).' }
]);

setzen(3, 'Deklinationstabelle', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die Tabelle aus.', kopf: ['Fall', 'der Baum', 'die Blume', 'das Haus'], zeilen: [
    ['Nominativ', 'der Baum', 'die Blume', 'das Haus'],
    ['Genitiv', '[[des Baumes/des Baums]]', '[[der Blume]]', '[[des Hauses]]'],
    ['Dativ', '[[dem Baum]]', '[[der Blume]]', '[[dem Haus]]'],
    ['Akkusativ', '[[den Baum]]', '[[die Blume]]', '[[das Haus]]']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Setze das Nomen in den Genitiv.', text: '(die Lehrerin) Das ist das Pult [[der Lehrerin]]. (das Kind) Das Lachen [[des Kindes]] ist ansteckend. (der Film) Der Titel [[des Films/des Filmes]] ist lang.' }
]);

setzen(4, 'Besondere Nomen deklinieren', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die Tabelle aus. Achtung: «Junge» und «Mensch» gehören zur n-Deklination.', kopf: ['Fall', 'der Junge', 'der Mensch', 'die Kinder (Plural)'], zeilen: [
    ['Nominativ', 'der Junge', 'der Mensch', 'die Kinder'],
    ['Genitiv', '[[des Jungen]]', '[[des Menschen]]', '[[der Kinder]]'],
    ['Dativ', '[[dem Jungen]]', '[[dem Menschen]]', '[[den Kindern]]'],
    ['Akkusativ', '[[den Jungen]]', '[[den Menschen]]', '[[die Kinder]]']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Setze das Nomen in den richtigen Fall.', text: '(der Nachbar) Ich helfe [[dem Nachbarn]]. (der Name) Ich kenne die Bedeutung [[des Namens]] nicht. (der Herr) Wir begrüssen [[den Herrn]]. (der Elefant) Das Kind füttert [[den Elefanten]]. (die Bücher) Ich lese in [[den Büchern]].' },
  { typ: 'fehlersuche', frage: 'Fehlerdetektiv: In diesen Sätzen sind drei Nomen falsch dekliniert.', text: 'Ich gebe dem [[Elefant>Elefanten]] eine Banane. Der Hund des Nachbarn bellt. Wir spielen mit den [[Kinder>Kindern]] im Garten. Ich frage den [[Polizist>Polizisten]] nach dem Weg.' }
]);

/* ---------- 4. Artikel setzen ---------- */
const TH_ARTIKEL = { titel: 'Der, die oder das?', bloecke: [
  'Jedes Nomen hat ein grammatisches Geschlecht: **männlich** (der), **weiblich** (die) oder **sächlich** (das). Mit dem natürlichen Geschlecht hat das oft nichts zu tun: __das__ Mädchen.',
  'Einige Endungen verraten den Artikel:',
  { tabelle: { kopf: ['Endung', 'Artikel', 'Beispiele'], zeilen: [
    ['-ung, -heit, -keit, -schaft, -ion', 'die', 'die Zeitung, die Freiheit, die Nation'],
    ['-chen, -lein', 'das', 'das Häuschen, das Büchlein'],
    ['-ling', 'der', 'der Frühling, der Lehrling'],
    ['-ment, -um', 'meistens das', 'das Instrument, das Museum']
  ]}},
  '**Zusammengesetzte Nomen:** Das letzte Wort bestimmt den Artikel: das Haus + __die__ Tür → __die__ Haustür.',
  { merke: 'Im Zweifel: im Wörterbuch nachschlagen!' }
]};
const artikel = G('artikel', 'Den richtigen Artikel setzen', TH_ARTIKEL);
const DDD = ['der', 'die', 'das'];

artikel(1, 'Alltägliche Nomen', [
  { typ: 'luecke', frage: 'Wähle den richtigen Artikel.', text: '{{*der|die|das}} Tisch · {{der|*die|das}} Lampe · {{der|die|*das}} Buch · {{*der|die|das}} Hund · {{der|*die|das}} Sonne · {{der|die|*das}} Auto · {{*der|die|das}} Baum · {{der|*die|das}} Blume' },
  { typ: 'single', frage: 'Welcher Artikel gehört zu «Mädchen»?', optionen: ['*das', 'die', 'der'] }
]);

artikel(2, 'In der Küche', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe den richtigen Artikel (der, die oder das).', text: '[[die]] Butter · [[das]] Sofa · [[der]] Käse · [[die]] Gabel · [[das]] Messer · [[der]] Löffel · [[der]] Teller · [[die]] Tasse · [[der]] Schrank' },
  { typ: 'kategorie', frage: 'Ordne die Nomen nach ihrem Artikel.', kategorien: DDD, items: [['Stuhl', 'der'], ['Pfanne', 'die'], ['Glas', 'das'], ['Herd', 'der'], ['Schüssel', 'die'], ['Brot', 'das']] }
]);

artikel(3, 'Endungen verraten den Artikel', [
  { typ: 'kategorie', frage: 'Bestimme den Artikel mithilfe der Endung.', kategorien: DDD, items: [
    ['Zeitung', 'die'], ['Freiheit', 'die'], ['Häuschen', 'das'], ['Lehrling', 'der'], ['Instrument', 'das'],
    ['Nation', 'die'], ['Gemeinschaft', 'die'], ['Büchlein', 'das'], ['Zwilling', 'der'], ['Übung', 'die']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Zusammengesetzte Nomen: Schreibe den richtigen Artikel.', text: '[[die]] Haustür · [[der]] Schulweg · [[das]] Fussballfeld · [[der]] Handschuh · [[die]] Turnhalle · [[das]] Kinderzimmer' }
]);

artikel(4, 'Gleiches Wort, anderer Artikel', [
  { typ: 'kategorie', frage: 'Manche Nomen haben je nach Bedeutung einen anderen Artikel. Wähle den richtigen.', kategorien: DDD, items: [
    ['__See__ (Binnengewässer, z. B. Zürichsee)', 'der'], ['__See__ (Meer, z. B. Nordsee)', 'die'],
    ['__Leiter__ (Chef einer Gruppe)', 'der'], ['__Leiter__ (zum Hinaufsteigen)', 'die'],
    ['__Band__ (Musikgruppe)', 'die'], ['__Band__ (Schnur, z. B. Geschenkband)', 'das'],
    ['__Steuer__ (Lenkrad)', 'das'], ['__Steuer__ (Abgabe an den Staat)', 'die'],
    ['__Kiefer__ (Nadelbaum)', 'die'], ['__Kiefer__ (Knochen im Gesicht)', 'der']
  ]},
  { typ: 'offen', frage: 'Erkläre, warum es «das Mädchen» heisst, obwohl ein Mädchen weiblich ist.', muster: 'Das grammatische Geschlecht richtet sich hier nach der Endung -chen. Nomen auf -chen sind immer sächlich (das).', stichworte: [['chen', 'endung'], ['sachlich', 'das', 'grammatisch']], punkte: 2 }
]);

/* ---------- 5. Plural ---------- */
const TH_PLURAL = { titel: 'Den Plural bilden', bloecke: [
  'Im Deutschen gibt es fünf Arten, den Plural (die Mehrzahl) zu bilden:',
  { tabelle: { kopf: ['Pluralendung', 'Beispiele'], zeilen: [
    ['-e (oft mit Umlaut)', 'der Hund – die Hund__e__, der Baum – die B__ä__um__e__'],
    ['-er (oft mit Umlaut)', 'das Kind – die Kind__er__, das Buch – die B__ü__ch__er__'],
    ['-n / -en', 'die Blume – die Blume__n__, die Frau – die Frau__en__'],
    ['-s', 'das Auto – die Auto__s__, das Sofa – die Sofa__s__'],
    ['ohne Endung (manchmal Umlaut)', 'der Lehrer – die Lehrer, der Apfel – die __Ä__pfel']
  ]}},
  { merke: 'Der Artikel im Plural ist immer «die».' },
  'Manche Fremdwörter haben besondere Formen: das Museum – die Museen, das Thema – die Themen.'
]};
const plural = G('plural', 'Den Plural bilden', TH_PLURAL);

plural(1, 'Eins und viele', [
  { typ: 'luecke', frage: 'Wähle die richtige Pluralform.', text: 'der Hund – die {{*Hunde|Hunds|Hunden}} · das Auto – die {{*Autos|Autoe|Autoen}} · die Blume – die {{*Blumen|Blumes|Blume}} · das Kind – die {{*Kinder|Kinde|Kinds}} · der Ball – die {{*Bälle|Balls|Ballen}} · die Katze – die {{*Katzen|Katzes|Kätze}}' },
  { typ: 'single', frage: 'Welcher Artikel steht im Plural immer?', optionen: ['*die', 'der', 'das', 'den'] }
]);

plural(2, 'Plural mit und ohne Umlaut', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Pluralform.', text: 'der Baum – die [[Bäume]] · das Kind – die [[Kinder]] · das Auto – die [[Autos]] · die Frau – die [[Frauen]] · der Apfel – die [[Äpfel]] · die Maus – die [[Mäuse]] · das Buch – die [[Bücher]] · der Lehrer – die [[Lehrer]]' },
  { typ: 'multi', frage: 'Bei welchen Wörtern bekommt der Plural einen Umlaut?', optionen: ['*Baum', '*Apfel', '*Maus', '*Buch', 'Frau', 'Auto', 'Kind'] }
]);

plural(3, 'Pluralendungen ordnen', [
  { typ: 'kategorie', frage: 'Mit welcher Endung wird der Plural gebildet?', kategorien: ['-e', '-er', '-n / -en', '-s', 'ohne Endung'], items: [
    ['der Tag – die Tage', '-e'], ['das Glas – die Gläser', '-er'], ['die Uhr – die Uhren', '-n / -en'], ['das Kino – die Kinos', '-s'],
    ['das Messer – die Messer', 'ohne Endung'], ['der Stuhl – die Stühle', '-e'], ['das Bild – die Bilder', '-er'], ['der Vogel – die Vögel', 'ohne Endung']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Pluralform. Achtung, Umlaut!', text: 'die Hand – die [[Hände]] · der Zahn – die [[Zähne]] · das Haus – die [[Häuser]] · der Bruder – die [[Brüder]] · die Nacht – die [[Nächte]]' }
]);

plural(4, 'Fremdwörter und Spezialfälle', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Pluralform dieser Fremdwörter.', text: 'das Museum – die [[Museen]] · das Thema – die [[Themen]] · das Virus – die [[Viren]] · der Globus – die [[Globen/Globusse]] · der Kaktus – die [[Kakteen/Kaktusse]] · das Praktikum – die [[Praktika]] · das Datum – die [[Daten]]' },
  { typ: 'zuordnen', frage: 'Gleiches Wort, andere Bedeutung, anderer Plural. Ordne zu.', paare: [['die Bank (zum Sitzen)', 'die Bänke'], ['die Bank (Geldinstitut)', 'die Banken'], ['die Mutter (Frau mit Kind)', 'die Mütter'], ['die Mutter (zur Schraube)', 'die Muttern']] },
  { typ: 'kategorie', frage: 'Gibt es das Nomen nur im Singular, nur im Plural oder in beiden Formen?', kategorien: ['nur Singular', 'nur Plural', 'Singular und Plural'], items: [
    ['Milch', 'nur Singular'], ['Ferien', 'nur Plural'], ['Eltern', 'nur Plural'], ['Obst', 'nur Singular'], ['Leute', 'nur Plural'], ['Hund', 'Singular und Plural'], ['Gepäck', 'nur Singular'], ['Tisch', 'Singular und Plural']
  ]}
]);
})();
