/* ZoPAmP – Deutsch › Grammatik › Wortarten › Pronomen
   2 Aufgabentypen × 4 Niveaus. Eigene Übungen.
   Nach Schweizer Schulgrammatik (5 Wortarten): Artikel zählen zu den Pronomen (Begleiter). */
(() => {
const G = (slug, thema, theorie) => (niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `de-gr-pronomen-${slug}-${niveau}`, fach: 'deutsch', kapitel: 'grammatik/wortarten/pronomen',
  niveau, thema, titel, art: 'Übung', theorie, fragen
});

const TH_PRON = { titel: 'Pronomen: Stellvertreter und Begleiter', bloecke: [
  '**Pronomen** (Fürwörter) stehen anstelle eines Nomens oder begleiten ein Nomen.',
  { tabelle: { kopf: ['Art', 'Beispiele'], zeilen: [
    ['Personalpronomen', 'ich, du, er, sie, es, wir, ihr, sie · mich, dir, ihn, uns, euch, ihnen …'],
    ['Possessivpronomen', 'mein, dein, sein, ihr, unser, euer'],
    ['Demonstrativpronomen', 'dieser, jener, derselbe · der, die, das (betont: «__Das__ stimmt!»)'],
    ['Relativpronomen', 'der, die, das, welcher (Das Velo, __das__ ich gekauft habe, …)'],
    ['Fragepronomen', 'wer, was, welcher, wessen'],
    ['Indefinitpronomen', 'man, jemand, niemand, alle, etwas, nichts, kein, jeder, viele'],
    ['Artikel', 'der, die, das, ein, eine']
  ]}},
  'In der Schweizer Schulgrammatik zählen auch die **Artikel** zu den Pronomen. Sie sind immer Begleiter.',
  { merke: '**Begleiter** stehen vor einem Nomen: __mein__ Hund, __dieses__ Buch. **Stellvertreter** stehen allein, anstelle eines Nomens: __Er__ bellt. __Dieses__ gefällt mir.' }
]};

/* ---------- 1. Pronomen erkennen ---------- */
const erk = G('erkennen', 'Pronomen erkennen', TH_PRON);

erk(1, 'Das Baumhaus', [
  { typ: 'markieren', frage: 'Klicke alle Personalpronomen an (ich, du, er, sie, es, wir, ihr … und ihre Formen wie ihm, uns).', hinweis: 'Es sind 5 Personalpronomen.',
    text: 'Lara und Tim spielen im Garten. [[Sie]] bauen ein Baumhaus. Tim holt Bretter, und Lara hilft [[ihm]]. Am Abend ruft die Mutter: «Kommt [[ihr]] essen? [[Ich]] habe Pizza gemacht!» Sofort rennen [[sie]] ins Haus.' },
  { typ: 'zuordnen', frage: 'Für wen oder was steht das Pronomen? Ordne zu.', paare: [['Sie bauen ein Baumhaus.', 'Lara und Tim'], ['Lara hilft ihm.', 'Tim'], ['Ich habe Pizza gemacht.', 'die Mutter']] }
]);

erk(2, 'Bello und seine Freunde', [
  { typ: 'markieren', frage: 'Klicke alle Personal- und Possessivpronomen an.', hinweis: 'Es sind 9 Pronomen. Possessivpronomen zeigen, wem etwas gehört (mein, dein, unser …).',
    text: '[[Mein]] Bruder und [[ich]] haben einen Hund. [[Er]] heisst Bello. Jeden Morgen gehe [[ich]] mit [[ihm]] spazieren. [[Unsere]] Nachbarin hat auch einen Hund. [[Ihr]] Hund und [[unser]] Hund sind beste Freunde. Manchmal spielen [[sie]] stundenlang zusammen.' },
  { typ: 'kategorie', frage: 'Personalpronomen oder Possessivpronomen?', kategorien: ['Personalpronomen', 'Possessivpronomen'], items: [['ich', 'Personalpronomen'], ['mein', 'Possessivpronomen'], ['uns', 'Personalpronomen'], ['unser', 'Possessivpronomen'], ['ihm', 'Personalpronomen'], ['sein', 'Possessivpronomen']] }
]);

erk(3, 'Der Klassenausflug', [
  { typ: 'markieren', frage: 'Klicke alle Pronomen an – auch die Artikel!', hinweis: 'Es sind 11 Pronomen.',
    text: '[[Die]] Klasse plant [[einen]] Ausflug. [[Jemand]] schlägt [[den]] Zoo vor, aber [[das]] finden [[viele]] langweilig. [[Dieser]] Vorschlag gefällt [[mir]] besser: [[Wir]] fahren an [[einen]] See. Dort kann [[man]] baden.' },
  { typ: 'kategorie', frage: 'Welche Art von Pronomen ist das unterstrichene Wort?', kategorien: ['Personalpronomen', 'Demonstrativpronomen', 'Indefinitpronomen', 'Artikel'], items: [
    ['__Jemand__ schlägt den Zoo vor.', 'Indefinitpronomen'], ['__Dieser__ Vorschlag gefällt mir.', 'Demonstrativpronomen'], ['Der Vorschlag gefällt __mir__.', 'Personalpronomen'],
    ['Die Klasse plant __einen__ Ausflug.', 'Artikel'], ['Dort kann __man__ baden.', 'Indefinitpronomen'], ['__Wir__ fahren an einen See.', 'Personalpronomen']
  ]}
]);

erk(4, 'Das kaputte Velo', [
  { typ: 'markieren', frage: 'Klicke alle Pronomen an – auch Artikel und Relativpronomen.', hinweis: 'Es sind 15 Pronomen.',
    text: '[[Das]] Velo, [[das]] [[ich]] letzte Woche gekauft habe, ist schon kaputt. [[Wer]] hätte [[das]] gedacht? [[Der]] Verkäufer, [[dem]] [[ich]] [[es]] gezeigt habe, meinte, [[niemand]] könne [[etwas]] dafür. [[Ich]] glaube [[ihm]] nicht ganz. [[Meine]] Freundin, [[deren]] Velo seit Jahren hält, lacht nur.' },
  { typ: 'kategorie', frage: 'Das Wort «das» kann Verschiedenes sein. Bestimme die Art.', kategorien: ['Artikel', 'Relativpronomen', 'Demonstrativpronomen'], items: [
    ['__Das__ Velo ist kaputt.', 'Artikel'], ['Das Velo, __das__ ich gekauft habe, ist kaputt.', 'Relativpronomen'], ['Wer hätte __das__ gedacht?', 'Demonstrativpronomen'],
    ['__Das__ Buch liegt auf dem Tisch.', 'Artikel'], ['Ich glaube, __das__ stimmt nicht.', 'Demonstrativpronomen'], ['Das ist das Lied, __das__ ich mag.', 'Relativpronomen']
  ]},
  { typ: 'offen', frage: 'Wie erkennst du ein Relativpronomen? Erkläre es am Satz «Das Velo, das ich gekauft habe, ist kaputt».', muster: 'Das Relativpronomen leitet einen Nebensatz (Relativsatz) ein, der durch Kommas abgetrennt ist. Es bezieht sich auf ein Nomen davor (das Velo), und das Verb steht am Ende (habe).', stichworte: [['nebensatz', 'relativsatz', 'komma'], ['bezieht', 'velo', 'nomen davor', 'vorher'], ['verb am ende', 'am schluss', 'ende']], punkte: 3 }
]);

/* ---------- 2. Stellvertreter oder Begleiter? ---------- */
const sb = G('stellvertreter-begleiter', 'Stellvertreter oder Begleiter?', TH_PRON);
const SB = ['Begleiter', 'Stellvertreter'];

sb(1, 'Allein oder mit Nomen?', [
  { typ: 'kategorie', frage: 'Ist das unterstrichene Pronomen ein Begleiter oder ein Stellvertreter?', kategorien: SB, items: [
    ['__Mein__ Hund ist klein.', 'Begleiter'], ['__Er__ ist klein.', 'Stellvertreter'], ['__Dieses__ Buch ist spannend.', 'Begleiter'],
    ['__Wir__ lesen gern.', 'Stellvertreter'], ['__Deine__ Jacke liegt hier.', 'Begleiter'], ['Ich sehe __dich__.', 'Stellvertreter']
  ]},
  { typ: 'single', frage: 'Woran erkennst du einen Begleiter?', optionen: ['*Er steht vor einem Nomen.', 'Er steht immer am Satzanfang.', 'Er ist immer kurz.', 'Er steht allein.'] }
]);

sb(2, 'Gleiches Wort, andere Aufgabe', [
  { typ: 'kategorie', frage: 'Begleiter oder Stellvertreter?', kategorien: SB, items: [
    ['__Das__ Velo ist neu.', 'Begleiter'], ['__Das__ stimmt nicht.', 'Stellvertreter'], ['__Dieser__ gefällt mir.', 'Stellvertreter'], ['Ich nehme __diesen__ Pullover.', 'Begleiter'],
    ['__Unser__ Lehrer ist nett.', 'Begleiter'], ['Ist das __deins__?', 'Stellvertreter'], ['__Keiner__ hat gewonnen.', 'Stellvertreter'], ['Ich habe __keine__ Zeit.', 'Begleiter']
  ]},
  { typ: 'luecke', frage: 'Wähle das passende Pronomen.', text: 'Wem gehört die Mütze? – Das ist {{*meine|mein|meiner}}. Ich habe {{*meine|meins|meiner}} Mütze vergessen.' }
]);

sb(3, 'Viele Pronomen, zwei Aufgaben', [
  { typ: 'kategorie', frage: 'Begleiter oder Stellvertreter?', kategorien: SB, items: [
    ['__Welches__ Buch liest du?', 'Begleiter'], ['__Welches__ gefällt dir?', 'Stellvertreter'], ['__Ein__ Vogel singt.', 'Begleiter'], ['Da sitzt __einer__ auf dem Dach.', 'Stellvertreter'],
    ['__Alle__ Kinder lachen.', 'Begleiter'], ['__Alle__ lachen.', 'Stellvertreter'], ['__Jemand__ klopft.', 'Stellvertreter'], ['__Jede__ Schülerin bekommt ein Blatt.', 'Begleiter'],
    ['Ich kenne __jeden__ hier.', 'Stellvertreter'], ['__Manche__ Tage sind lang.', 'Begleiter']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Ersetze das unterstrichene Nomen durch ein Pronomen (Stellvertreter).', text: '__Der Lehrer__ erklärt die Aufgabe. → [[Er]] erklärt die Aufgabe. · Ich helfe __meiner Schwester__. → Ich helfe [[ihr]]. · Wir besuchen __die Grosseltern__. → Wir besuchen [[sie]].' }
]);

sb(4, 'Relativ, demonstrativ, knifflig', [
  { typ: 'kategorie', frage: 'Begleiter oder Stellvertreter? Achtung bei «den», «dem» und den Relativpronomen.', kategorien: SB, items: [
    ['Das ist der Film, __den__ ich meine.', 'Stellvertreter'], ['__Den__ Film kenne ich.', 'Begleiter'], ['__Den__ kenne ich nicht.', 'Stellvertreter'],
    ['__Meins__ ist rot.', 'Stellvertreter'], ['__Wer__ hat das gesagt?', 'Stellvertreter'], ['Das Haus, in __dem__ ich wohne, ist alt.', 'Stellvertreter'],
    ['__Dem__ Mann gehört das Auto.', 'Begleiter'], ['Ich gebe es __dem__, der zuerst kommt.', 'Stellvertreter']
  ]},
  { typ: 'offen', frage: 'Erkläre, wie du beim Wort «den» entscheidest, ob es Begleiter oder Stellvertreter ist. Verwende zwei Beispiele.', muster: 'Folgt direkt ein Nomen, ist es ein Begleiter: «den Film». Steht «den» allein und ersetzt ein Nomen, ist es ein Stellvertreter: «Den kenne ich nicht» oder «der Film, den ich meine».', stichworte: [['nomen', 'folgt', 'danach', 'vor'], ['allein', 'ersetzt', 'anstelle', 'statt'], ['film', 'kenne', 'beispiel']], punkte: 3 }
]);
})();
