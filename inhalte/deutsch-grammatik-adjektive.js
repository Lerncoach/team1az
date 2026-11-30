/* ZoPAmP – Deutsch › Grammatik › Wortarten › Adjektive
   3 Aufgabentypen × 4 Niveaus. Eigene Übungen. */
(() => {
const G = (slug, thema, theorie) => (niveau, titel, fragen) => window.ZOPAMP_AUFGABE({
  id: `de-gr-adjektive-${slug}-${niveau}`, fach: 'deutsch', kapitel: 'grammatik/wortarten/adjektive',
  niveau, thema, titel, art: 'Übung', theorie, fragen
});

/* ---------- 1. Adjektiv oder Adverb? ---------- */
const TH_ADV = { titel: 'Adjektiv oder Adverb?', bloecke: [
  '**Adjektive** (Eigenschaftswörter) sagen, wie jemand oder etwas ist: gross, schnell, laut, freundlich.',
  '**Adverbien** sagen, wo, wann oder wie etwas geschieht: heute, dort, hier, sehr, fast, leider, vielleicht, immer, draussen. In der Schweizer Schulgrammatik gehören sie zu den **Partikeln**: Sie sind unveränderlich.',
  { tabelle: { kopf: ['Probe', 'Adjektiv', 'Adverb'], zeilen: [
    ['Kann ich das Wort steigern?', 'laut – lauter – am lautesten ✓', 'heute – ? ✗'],
    ['Kann ich es zwischen Begleiter und Nomen setzen?', 'das __laute__ Lied ✓', 'das __heute__ Lied ✗']
  ]}},
  { merke: 'Achtung: Ein Adjektiv bleibt ein Adjektiv, auch wenn es beim Verb steht: Sie singt __laut__. (lauter, am lautesten → Adjektiv)' }
]};
const adv = G('adverb', 'Adjektiv oder Adverb?', TH_ADV);
const AA = ['Adjektiv', 'Adverb'];

adv(1, 'Die Steigerungsprobe', [
  { typ: 'kategorie', frage: 'Ist das unterstrichene Wort ein Adjektiv oder ein Adverb?', kategorien: AA, items: [
    ['Das ist ein __grosses__ Haus.', 'Adjektiv'], ['Wir gehen __heute__ ins Kino.', 'Adverb'], ['Der Hund ist __müde__.', 'Adjektiv'],
    ['Die Katze sitzt __dort__.', 'Adverb'], ['Ich habe ein __neues__ Velo.', 'Adjektiv'], ['Wir wohnen __hier__.', 'Adverb']
  ]},
  { typ: 'single', frage: 'Mit welcher Probe erkennst du ein Adjektiv am einfachsten?', optionen: ['*Steigerungsprobe: Kann ich es steigern?', 'Artikelprobe: Kann ich «der» davorsetzen?', 'Zeitprobe: Kann ich es in die Vergangenheit setzen?', 'Längenprobe: Hat es mehr als fünf Buchstaben?'] }
]);

adv(2, 'Beim Verb – trotzdem Adjektiv?', [
  { typ: 'kategorie', frage: 'Adjektiv oder Adverb? Mach bei jedem Wort die Steigerungsprobe.', kategorien: AA, items: [
    ['Sie singt __laut__.', 'Adjektiv'], ['Sie singt __immer__.', 'Adverb'], ['Lena rennt __schnell__.', 'Adjektiv'], ['Lena rennt __sehr__ schnell.', 'Adverb'],
    ['Er spricht __leise__.', 'Adjektiv'], ['Er spricht __leider__ nicht viel.', 'Adverb'], ['Der Film war __spannend__.', 'Adjektiv'], ['Wir sehen den Film __morgen__.', 'Adverb']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Beweise mit der Steigerungsprobe, dass es Adjektive sind: Schreibe den Komparativ.', text: 'laut → [[lauter]] · schnell → [[schneller]] · leise → [[leiser]]' }
]);

adv(3, 'Gemischte Sätze', [
  { typ: 'kategorie', frage: 'Adjektiv oder Adverb?', kategorien: AA, items: [
    ['Die Aufgabe war __schwierig__.', 'Adjektiv'], ['Wir haben __fast__ alles gelöst.', 'Adverb'], ['Draussen ist es __kalt__.', 'Adjektiv'],
    ['__Draussen__ ist es kalt.', 'Adverb'], ['Sie arbeitet __gründlich__.', 'Adjektiv'], ['Er kommt __vielleicht__ mit.', 'Adverb'],
    ['Das Wasser ist __warm__.', 'Adjektiv'], ['Ich war __schon__ dort.', 'Adverb'], ['Der Hund bellt __wütend__.', 'Adjektiv'], ['Das Paket kommt __sofort__.', 'Adverb']
  ]},
  { typ: 'offen', frage: 'Beweise mit zwei Proben, dass «schnell» im Satz «Er rennt schnell» ein Adjektiv ist.', muster: 'Steigerungsprobe: schnell – schneller – am schnellsten. Einsetzprobe: der schnelle Läufer. Beides geht, also ist es ein Adjektiv.', stichworte: [['schneller', 'am schnellsten', 'steiger'], ['der schnelle', 'die schnelle', 'das schnelle', 'vor ein nomen', 'vor das nomen', 'begleiter']], punkte: 2 }
]);

adv(4, 'Knifflige Fälle', [
  { typ: 'kategorie', frage: 'Adjektiv oder Adverb? Achtung, hier wird es knifflig.', kategorien: AA, items: [
    ['Das Essen ist __kalt__.', 'Adjektiv'], ['Das Haus ist __ziemlich__ gross.', 'Adverb'], ['Das ist ein __riesig__ grosses Haus.', 'Adjektiv'],
    ['Er wohnt __oben__.', 'Adverb'], ['Er wohnt im __oberen__ Stock.', 'Adjektiv'], ['Das ist __vielleicht__ richtig.', 'Adverb'],
    ['Das ist eine __fast__ leere Flasche.', 'Adverb'], ['Die Lösung ist __richtig__.', 'Adjektiv'], ['Wir waren __gestern__ im Kino.', 'Adverb'], ['Das __gestrige__ Spiel war langweilig.', 'Adjektiv']
  ]},
  { typ: 'offen', frage: '«oben» ist ein Adverb, «oberen» ein Adjektiv. Erkläre den Unterschied mit einer Probe.', muster: '«obere» kann man zwischen Begleiter und Nomen setzen und verändern (der obere Stock, im oberen Stock). «oben» bleibt immer gleich und passt nicht vor ein Nomen (der oben Stock ✗).', stichworte: [['nomen', 'begleiter', 'vor', 'stock'], ['verander', 'unverander', 'bleibt gleich', 'gleich']], punkte: 2 }
]);

/* ---------- 2. Steigerung ---------- */
const TH_STEIG = { titel: 'Adjektive steigern', bloecke: [
  'Die meisten Adjektive kann man steigern (vergleichen). Es gibt drei Stufen:',
  { tabelle: { kopf: ['Positiv (Grundstufe)', 'Komparativ (Vergleichsstufe)', 'Superlativ (Höchststufe)'], zeilen: [
    ['klein', 'klein__er__', 'am klein__sten__ / der klein__ste__'],
    ['alt', '__ä__lt__er__', 'am __ä__lt__esten__'],
    ['gut', 'besser', 'am besten'],
    ['viel', 'mehr', 'am meisten']
  ]}},
  { liste: [
    'Viele kurze Adjektive bekommen einen **Umlaut**: alt – älter, jung – jünger, gross – grösser.',
    'Nach s, ss, z, t, d heisst die Endung im Superlativ **-esten**: am heissesten, am kürzesten, am ältesten.',
    '**Unregelmässig:** gut – besser – am besten, viel – mehr – am meisten, hoch – höher – am höchsten, nah – näher – am nächsten.',
    'Vergleiche: gleich gross → **so … wie** (Tim ist so gross wie Mia). Ungleich → **Komparativ + als** (Lea ist grösser als Tim).',
    'Manche Adjektive kann man nicht steigern: tot, einzig, golden, dreieckig.'
  ]}
]};
const steig = G('steigerung', 'Steigerungsformen', TH_STEIG);
const KOPF = ['Positiv', 'Komparativ', 'Superlativ'];

steig(1, 'Regelmässige Steigerung', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die Tabelle aus. Schreibe den Superlativ mit «am».', kopf: KOPF, zeilen: [
    ['klein', '[[kleiner]]', '[[am kleinsten]]'], ['schnell', '[[schneller]]', '[[am schnellsten]]'], ['laut', '[[lauter]]', '[[am lautesten]]'], ['schön', '[[schöner]]', '[[am schönsten]]']
  ]},
  { typ: 'zuordnen', frage: 'Welche Stufe ist das?', paare: [['lustig', 'Positiv'], ['lustiger', 'Komparativ'], ['am lustigsten', 'Superlativ']] }
]);

steig(2, 'Mit Umlaut und -esten', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die Tabelle aus. Achtung: Umlaute und die Endung -esten!', kopf: KOPF, zeilen: [
    ['alt', '[[älter]]', '[[am ältesten]]'], ['jung', '[[jünger]]', '[[am jüngsten]]'], ['kurz', '[[kürzer]]', '[[am kürzesten]]'],
    ['heiss', '[[heisser]]', '[[am heissesten]]'], ['kalt', '[[kälter]]', '[[am kältesten]]'], ['nett', '[[netter]]', '[[am nettesten]]']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Ergänze «als» oder «wie».', text: 'Lea ist grösser [[als]] Tim. Tim ist so gross [[wie]] Mia. Der Zug ist schneller [[als]] das Velo. Heute ist es genauso kalt [[wie]] gestern.' }
]);

steig(3, 'Unregelmässige Adjektive', [
  { typ: 'tabelle', exakt: true, frage: 'Diese Adjektive werden unregelmässig oder mit Umlaut gesteigert. Fülle die Tabelle aus.', kopf: KOPF, zeilen: [
    ['gut', '[[besser]]', '[[am besten]]'], ['viel', '[[mehr]]', '[[am meisten]]'], ['gesund', '[[gesünder]]', '[[am gesündesten]]'],
    ['hoch', '[[höher]]', '[[am höchsten]]'], ['nah', '[[näher]]', '[[am nächsten]]'], ['gross', '[[grösser]]', '[[am grössten]]']
  ]},
  { typ: 'luecke', exakt: true, frage: 'Setze das Adjektiv in der richtigen Form ein. Achte auf die Endung!', text: '(hoch, Superlativ) Das ist das [[höchste]] Haus der Stadt. (gut, Komparativ) Ich habe einen [[besseren]] Plan. (schnell, Superlativ) Sie ist die [[schnellste]] Läuferin. (alt, Komparativ) Mein [[älterer]] Bruder wohnt in Bern.' }
]);

steig(4, 'Profi-Steigerung', [
  { typ: 'tabelle', exakt: true, frage: 'Fülle die fehlenden Formen aus – manchmal fehlt auch der Positiv.', kopf: KOPF, zeilen: [
    ['[[gut]]', 'besser', '[[am besten]]'], ['[[viel]]', '[[mehr]]', 'am meisten'], ['dunkel', '[[dunkler]]', '[[am dunkelsten]]'],
    ['teuer', '[[teurer]]', '[[am teuersten]]'], ['nah', '[[näher]]', '[[am nächsten]]']
  ]},
  { typ: 'kategorie', frage: 'Kann man das Adjektiv steigern?', kategorien: ['steigerbar', 'nicht steigerbar'], items: [
    ['tot', 'nicht steigerbar'], ['schön', 'steigerbar'], ['einzig', 'nicht steigerbar'], ['müde', 'steigerbar'],
    ['golden', 'nicht steigerbar'], ['schwierig', 'steigerbar'], ['dreieckig', 'nicht steigerbar'], ['wichtig', 'steigerbar']
  ]},
  { typ: 'fehlersuche', frage: 'Fehlerdetektiv: Hier sind drei typische Steigerungsfehler versteckt.', text: 'Das war die [[optimalste>optimale]] Lösung. Mein Bruder ist [[grösser wie>grösser als]] ich. Das ist der [[einzigste>einzige]] Fehler im Test. Lea rennt am schnellsten.' }
]);

/* ---------- 3. Adjektive erkennen ---------- */
const TH_ERK = { titel: 'So erkennst du Adjektive', bloecke: [
  'Adjektive sagen, wie jemand oder etwas ist. Sie können an drei Stellen stehen:',
  { liste: [
    'vor einem Nomen: das __rote__ Velo (dann verändern sie sich: ein rot__es__ Velo, mit dem rot__en__ Velo)',
    'beim Verb «sein» oder «werden»: Das Velo ist __rot__.',
    'beim Verb: Sie fährt __schnell__.'
  ]},
  { liste: ['**Steigerungsprobe:** schnell – schneller – am schnellsten', '**Einsetzprobe:** Passt es zwischen Begleiter und Nomen? der __schnelle__ Läufer'] },
  'Auch **Partizipien** können Adjektive sein: das __lachende__ Kind, das __gebrochene__ Bein.',
  { merke: 'Achtung: «das Schöne» oder «etwas Neues» sind Nomen (nominalisierte Adjektive). «sehr», «heute» oder «leider» sind Adverbien.' }
]};
const erk = G('erkennen', 'Adjektive erkennen', TH_ERK);

erk(1, 'Im Garten', [
  { typ: 'markieren', frage: 'Klicke alle Adjektive an.', hinweis: 'Es sind 6 Adjektive. Sie stehen alle vor einem Nomen.',
    text: 'Im [[grossen]] Garten steht ein [[alter]] Baum. Darunter sitzt eine [[kleine]] Katze mit [[weichem]] Fell. Sie beobachtet einen [[bunten]] Vogel auf dem [[langen]] Ast.' },
  { typ: 'luecke', frage: 'Ergänze ein passendes Adjektiv.', text: 'Der Himmel ist {{*blau|Himmel|fliegt}}. Das ist ein {{*spannendes|Spannung|spannen}} Buch.' }
]);

erk(2, 'Ein heisser Tag', [
  { typ: 'markieren', frage: 'Klicke alle Adjektive an – auch die, die nicht vor einem Nomen stehen.', hinweis: 'Es sind 7 Adjektive.',
    text: 'Der Tag war [[heiss]]. Die Kinder spielten [[fröhlich]] im [[kühlen]] Wasser. Lena schwamm [[schnell]] zum [[flachen]] Ufer. Am Abend waren alle [[müde]], aber [[glücklich]].' },
  { typ: 'kategorie', frage: 'Wo steht das unterstrichene Adjektiv?', kategorien: ['vor einem Nomen', 'beim Verb «sein»', 'bei einem anderen Verb'], items: [
    ['Die Kinder spielten im __kühlen__ Wasser.', 'vor einem Nomen'], ['Der Tag war __heiss__.', 'beim Verb «sein»'], ['Lena schwamm __schnell__.', 'bei einem anderen Verb'], ['Alle waren __müde__.', 'beim Verb «sein»']
  ]}
]);

erk(3, 'Ausflug mit Stolpersteinen', [
  { typ: 'markieren', frage: 'Klicke alle Adjektive an. Vorsicht vor nominalisierten Adjektiven und Adverbien!', hinweis: 'Es sind 5 Adjektive.',
    text: 'Das Schönste am Ausflug war die [[steile]] Wanderung. Oben genossen wir die [[herrliche]] Aussicht. Leider war es sehr [[windig]], und die Kleinen froren. Trotzdem war es ein [[gelungener]] Tag mit [[lustigen]] Momenten.' },
  { typ: 'kategorie', frage: 'Welche Wortart ist das unterstrichene Wort?', kategorien: ['Adjektiv', 'Nomen', 'Adverb'], items: [
    ['__Das Schönste__ am Ausflug war die Wanderung.', 'Nomen'], ['Es war sehr __windig__.', 'Adjektiv'], ['Es war __sehr__ windig.', 'Adverb'],
    ['__Die Kleinen__ froren.', 'Nomen'], ['ein __gelungener__ Tag', 'Adjektiv'], ['__Leider__ war es kalt.', 'Adverb']
  ]}
]);

erk(4, 'Das grosse Rennen', [
  { typ: 'markieren', frage: 'Klicke alle Adjektive an – auch gesteigerte Formen und Partizipien.', hinweis: 'Es sind 9 Adjektive.',
    text: 'Der [[schnellste]] Läufer der Klasse heisst Amir. Er trainiert [[täglich]] und isst [[gesünder]] als vor einem Jahr. Beim [[letzten]] Rennen überholte er einen [[erschöpften]] Gegner [[kurz]] vor dem Ziel. Das Publikum jubelte [[begeistert]], denn so ein [[spannendes]] Finale hatte man [[selten]] gesehen. Für Amir war es das Grösste.' },
  { typ: 'offen', frage: 'Im letzten Satz steht «das Grösste». Warum ist «Grösste» hier kein Adjektiv?', muster: 'Vor «Grösste» steht der Begleiter «das» und kein Nomen folgt. Das Adjektiv ist nominalisiert, also ein Nomen, und wird gross geschrieben.', stichworte: [['das', 'begleiter', 'artikel'], ['nomen', 'nominal'], ['gross', 'kein nomen folgt', 'allein']], punkte: 2 },
  { typ: 'luecke', exakt: true, frage: 'Bilde aus dem Verb ein Adjektiv (Partizip) und setze es ein.', text: '(lachen) das [[lachende]] Kind · (brechen) das [[gebrochene]] Bein · (singen) die [[singenden]] Vögel' }
]);
})();
