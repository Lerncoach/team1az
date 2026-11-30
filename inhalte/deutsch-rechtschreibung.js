/* ZoPAmP – Deutsch › Grammatik › Rechtschreibung
   Gross- und Kleinschreibung (4 Niveaus × 7), das oder dass (4 × 4),
   Weitere Übungen: i oder ie (6), s oder ss (9), Dehnungs-h (6). Schweizer Rechtschreibung (ss statt ß). */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const rs = de.themen.find(t => t.id === 'grammatik').unterkapitel.find(t => t.id === 'rechtschreibung');
const NIV4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'], NIV3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'];
const gk = rs.unterkapitel.find(t => t.id === 'grossklein'); gk.niveaus = NIV4;
const dd = rs.unterkapitel.find(t => t.id === 'dasdass'); dd.niveaus = NIV4;
const weitere = { id: 'weitere', titel: 'Weitere Übungen', niveaus: NIV3, aufgaben: [] };
rs.unterkapitel.push(weitere);
const U = (ordner, prefix) => (nr, niveau, thema, theorie, titel, fragen) => window.ZOPAMP_AUFGABE({ id: `de-rs-${prefix}-${nr}`, fach: 'deutsch', kapitel: `grammatik/rechtschreibung/${ordner}`, niveau, thema, titel, art: 'Übung', theorie, fragen });

/* =================== Gross- und Kleinschreibung =================== */
const GK = U('grossklein', 'gk');
const TH_NOMEN = { titel: 'Wann schreibe ich gross?', bloecke: [
  { liste: ['**Satzanfang:** Das erste Wort eines Satzes schreibt man gross.', '**Nomen:** Lebewesen, Dinge, Orte, Gefühle und Ideen (der __Hund__, die __Freude__). Mache die **Artikelprobe**: Passt «der, die, das» davor?', '**Namen:** Personen, Orte, Länder, Flüsse, Berge (__Lea__, __Bern__, die __Aare__).'] },
  { merke: 'Wochentage und Monate sind Nomen: am __Montag__, im __Mai__. Aber: __montags__ (Wann? → klein).' }
]};
const TH_NOMINAL = { titel: 'Aus Verben und Adjektiven werden Nomen', bloecke: [
  'Verben und Adjektive werden **gross**, wenn sie als Nomen gebraucht werden. Das erkennst du an einem **Begleiter** davor:',
  { tabelle: { kopf: ['Signalwort', 'Beispiel'], zeilen: [['Artikel: das, ein', 'das __Lesen__, ein lautes __Rufen__'], ['Präposition + Artikel: beim, zum, im, vom', 'beim __Schwimmen__, zum __Lachen__, im __Dunkeln__'], ['etwas, nichts, viel, wenig, alles', 'etwas __Neues__, nichts __Gutes__, alles __Liebe__'], ['Pronomen: mein, dein, dieses', 'mein __Singen__, dieses __Warten__']] } },
  { merke: 'Achtung: Der Superlativ mit «am» bleibt klein: am __schnellsten__, am __besten__ (Frage: Wie?).' }
]};
const TH_ZEIT = { titel: 'Zeitangaben', bloecke: [
  { tabelle: { kopf: ['gross (Nomen)', 'klein (Adverb)'], zeilen: [['am __Morgen__, heute __Abend__, gestern __Nachmittag__', '__morgens__, __abends__, __nachmittags__'], ['am __Montag__, am __Dienstagabend__', '__montags__, __dienstagabends__'], ['der nächste __Morgen__', '__morgen__ (= der Tag nach heute), __heute__, __gestern__']] } },
  { merke: 'Faustregel: Endet das Wort auf **-s** und beantwortet «Wann?», schreibst du es klein: abends, sonntags.' }
]};
const TH_ANREDE = { titel: 'Die Höflichkeitsform', bloecke: [
  'Wenn du jemanden **höflich mit «Sie»** ansprichst, schreibst du **Sie, Ihnen, Ihr, Ihre** gross – überall im Satz.',
  { merke: '«Können __Sie__ mir helfen?» (höflich) – aber: «Die Kinder spielen, __sie__ lachen.» (sie = die Kinder → klein)' }
]};
const TH_SPEZIAL = { titel: 'Knifflige Fälle', bloecke: [
  { tabelle: { kopf: ['Regel', 'Beispiele'], zeilen: [
    ['**Zahlwörter als Nomen** gross, sonst klein', 'eine __Drei__ in Mathe, als __Erster__ im Ziel – aber: um __drei__ Uhr, die __ersten__ drei'],
    ['**Herkunftswörter auf -er** gross', 'die __Berner__ Altstadt, der __Schweizer__ Käse'],
    ['**Adjektive auf -isch** klein (ausser in Namen)', 'die __schweizerischen__ Seen – aber: die __Schweizerischen__ Bundesbahnen'],
    ['**Adjektive in Namen** gross', 'das __Rote__ Meer, der __Grosse__ Wagen, das __Weisse__ Haus'],
    ['**Feste Wendungen**', 'im __Allgemeinen__, des __Weiteren__, das __Gleiche__'],
    ['**Bleiben klein**', 'die __beiden__, die __meisten__, am __besten__']
  ] } }
]};
const N1 = 'Satzanfang, Nomen und Namen', N2 = 'Nominalisierung', N3 = 'Zeitangaben und Anrede', N4 = 'Knifflige Fälle';

/* ----- Niveau 1 ----- */
GK(1, 1, N1, TH_NOMEN, 'Ein Tag im Zoo', [
  { typ: 'fehlersuche', frage: 'Der Fehlerteufel hat 8 Wörter fälschlicherweise klein geschrieben. Klicke sie an.', text: 'Am Samstag besuchte unsere [[klasse>Klasse]] den [[zoo>Zoo]] in Zürich. Zuerst sahen wir die [[elefanten>Elefanten]]. Ein junger Elefant spritzte mit seinem [[rüssel>Rüssel]] Wasser. Dann gingen wir zu den [[pinguinen>Pinguinen]]. [[sie>Sie]] watschelten lustig über die Steine. Am Mittag assen wir unsere [[sandwiches>Sandwiches]] beim [[spielplatz>Spielplatz]].' },
  { typ: 'single', frage: 'Warum schreibt man «Sie» im Satz «Sie watschelten lustig» gross?', optionen: ['*Es steht am Satzanfang.', 'Es ist die Höflichkeitsform.', 'Es ist ein Nomen.', 'Pinguine schreibt man immer gross.'] }
]);
GK(2, 1, N1, TH_NOMEN, 'Die Artikelprobe', [
  { typ: 'kategorie', frage: 'Passt «der, die oder das» davor? Dann ist es ein Nomen und wird gross geschrieben.', kategorien: ['gross (Nomen)', 'klein'], items: [['hund', 'gross (Nomen)'], ['laufen', 'klein'], ['freude', 'gross (Nomen)'], ['schön', 'klein'], ['fenster', 'gross (Nomen)'], ['angst', 'gross (Nomen)'], ['schnell', 'klein'], ['freundschaft', 'gross (Nomen)']] },
  { typ: 'luecke', frage: 'Wähle die richtige Schreibweise.', text: 'Meine {{*Katze|katze}} schläft gern auf dem {{*Sofa|sofa}}. Sie ist sehr {{*faul|Faul}} und {{*frisst|Frisst}} viel.' }
]);
GK(3, 1, N1, TH_NOMEN, 'Grüsse aus der Schweiz', [
  { typ: 'markieren', frage: 'In dieser Postkarte ist alles klein geschrieben. Klicke alle Wörter an, die man gross schreiben muss.', hinweis: 'Es sind 12 Wörter: Satzanfänge, Nomen und Namen.', text: '[[liebe]] [[oma]], [[wir]] sind in [[luzern]]. [[gestern]] sind wir mit dem [[schiff]] über den [[see]] gefahren. [[am]] [[abend]] gab es [[fondue]]. [[viele]] [[grüsse]]' },
  { typ: 'single', frage: 'Welche Wörter schreibt man in jedem Fall gross?', optionen: ['*Nomen, Namen und Satzanfänge', 'alle langen Wörter', 'nur Namen', 'alle Wörter nach einem Komma'] }
]);
GK(4, 1, N1, TH_NOMEN, 'Namen-Detektiv', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe das Wort in der Klammer richtig in die Lücke.', text: 'Der Rhein fliesst durch [[Basel]] (basel). Auf dem [[Pilatus]] (pilatus) war es kalt. Meine Freundin [[Nora]] (nora) wohnt in [[Italien]] (italien). Wir baden in der [[Aare]] (aare).' },
  { typ: 'kategorie', frage: 'Was für ein Name ist das?', kategorien: ['Ort oder Land', 'Gewässer', 'Berg'], items: [['Genf', 'Ort oder Land'], ['Rhone', 'Gewässer'], ['Matterhorn', 'Berg'], ['Österreich', 'Ort oder Land'], ['Bodensee', 'Gewässer'], ['Säntis', 'Berg']] }
]);
GK(5, 1, N3, TH_ZEIT, 'Wochentage und Monate', [
  { typ: 'luecke', frage: 'Gross oder klein?', text: 'Am {{*Montag|montag}} habe ich Turnen. Im {{*Juli|juli}} beginnen die Sommerferien. {{*Sonntags|sonntags}} schlafe ich lange. Wir treffen uns {{*dienstags|Dienstags}} im Jugendtreff.' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Wochentage und Monate sind Nomen und werden gross geschrieben.', true], ['«montags» schreibt man gross, weil Montag ein Nomen ist.', false, '«montags» beantwortet die Frage «Wann?» und wird klein geschrieben.'], ['«Im Dezember» schreibt man gross.', true]] }
]);
GK(6, 1, N1, TH_NOMEN, 'Gefühle sind auch Nomen', [
  { typ: 'markieren', frage: 'Klicke die Nomen an, die man nicht anfassen kann (Gefühle, Ideen, Zeiten).', hinweis: 'Es sind 5 Wörter.', text: 'Als Ben die Prüfung zurückbekam, spürte er grosse [[Freude]]. Seine [[Angst]] war weg. Er hatte viel [[Zeit]] mit Lernen verbracht. Jetzt hatte er wieder [[Mut]] und [[Hoffnung]] für die nächste Probe.' },
  { typ: 'single', frage: 'Ist «Mut» ein Nomen?', optionen: ['*Ja – man kann «der Mut» sagen.', 'Nein – man kann Mut nicht anfassen.', 'Nein – es ist ein Adjektiv.', 'Nur am Satzanfang.'] }
]);
GK(7, 1, N1, TH_NOMEN, 'Die Klassenzeitung', [
  { typ: 'fehlersuche', frage: 'In diesem Artikel sind 6 Wörter falsch geschrieben. Finde sie. Achtung: Auch zu gross geschriebene Wörter sind Fehler!', text: 'Unsere Klasse hat einen neuen [[computer>Computer]] bekommen. Alle [[Waren>waren]] begeistert. Herr Keller zeigte uns, wie man [[texte>Texte]] schreibt. Ich habe einen Bericht über meinen Hamster geschrieben. Er heisst [[krümel>Krümel]] und frisst am liebsten Nüsse. Mein Text war [[Lustig>lustig]], und alle haben [[Gelacht>gelacht]].' },
  { typ: 'single', frage: 'Warum schreibt man «waren» im Satz «Alle waren begeistert» klein?', optionen: ['*Es ist ein Verb.', 'Es ist ein Nomen.', 'Es steht am Satzanfang.', 'Es ist ein Name.'] }
]);
/* ----- Niveau 2 ----- */
GK(8, 2, N2, TH_NOMINAL, 'Beim Schwimmen', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe das Verb in der Klammer richtig. Achte auf den Begleiter!', text: 'Beim [[Schwimmen]] (schwimmen) trage ich eine Brille. Wir [[schwimmen]] (schwimmen) jeden Mittwoch. Das [[Tauchen]] (tauchen) macht mir am meisten Spass. Zum [[Ausruhen]] (ausruhen) legen wir uns in die Sonne.' },
  { typ: 'kategorie', frage: 'Wird das Verb hier zum Nomen?', kategorien: ['Nomen (gross)', 'Verb (klein)'], items: [['beim ___ (essen)', 'Nomen (gross)'], ['wir ___ (essen) Pizza', 'Verb (klein)'], ['das laute ___ (lachen)', 'Nomen (gross)'], ['sie ___ (lachen) laut', 'Verb (klein)'], ['zum ___ (malen)', 'Nomen (gross)'], ['ich kann gut ___ (malen)', 'Verb (klein)']] }
]);
GK(9, 2, N2, TH_NOMINAL, 'Signalwörter finden', [
  { typ: 'markieren', frage: 'Klicke die Signalwörter an, die ein Verb zum Nomen machen.', hinweis: 'Es sind 5 Signalwörter.', text: 'Mia übt jeden Tag. [[Das]] Geigenspielen ist ihr Hobby. [[Beim]] Üben vergisst sie die Zeit. [[Zum]] Ausruhen trinkt sie Tee. [[Ihr]] Singen hört man im ganzen Haus. Doch [[das]] Aufräumen mag sie gar nicht.' },
  { typ: 'single', frage: 'Was bedeutet «beim»?', optionen: ['*bei dem (Präposition + Artikel)', 'bei einem Mann', 'ein Verb', 'ein Adjektiv'] }
]);
GK(10, 2, N3, TH_ANREDE, 'Ein Brief an Frau Huber', [
  { typ: 'luecke', frage: 'Gross oder klein? Du schreibst einen höflichen Brief.', text: 'Sehr geehrte Frau Huber, ich danke {{*Ihnen|ihnen}} für {{*Ihre|ihre}} Hilfe beim Projekt. Haben {{*Sie|sie}} am Freitag Zeit? Meine Eltern lassen grüssen, {{*sie|Sie}} haben sich sehr gefreut.' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['In der höflichen Anrede schreibt man «Sie» immer gross.', true], ['«sie» ist immer gross, wenn es mehrere Personen meint.', false, 'Meint «sie» andere Personen (z. B. meine Eltern), schreibt man es klein.'], ['«Ihr Hund ist süss» (zu einer Lehrerin gesagt) – «Ihr» schreibt man gross.', true]] }
]);
GK(11, 2, N3, TH_ZEIT, 'Morgens oder am Morgen?', [
  { typ: 'luecke', frage: 'Gross oder klein?', text: 'Am {{*Morgen|morgen}} frühstücke ich. Ich trinke {{*morgens|Morgens}} Kakao. Heute {{*Abend|abend}} gehe ich ins Kino. Wir sehen uns {{*morgen|Morgen}} wieder. Das Spiel ist am {{*Nachmittag|nachmittag}}.' },
  { typ: 'kategorie', frage: 'Gross oder klein?', kategorien: ['gross', 'klein'], items: [['heute ___ (abend)', 'gross'], ['Ich lese ___ (abends).', 'klein'], ['am ___ (mittag)', 'gross'], ['gestern ___ (morgen)', 'gross'], ['Wir sehen uns ___ (morgen) wieder.', 'klein']] }
]);
GK(12, 2, N2, TH_NOMINAL, 'Alles Gute!', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe das Adjektiv in der Klammer richtig.', text: 'Ich wünsche dir alles [[Gute]] (gut). Gibt es etwas [[Neues]] (neu)? Im Fernsehen kam nichts [[Spannendes]] (spannend). Dieses Kleid ist sehr [[schön]] (schön).' },
  { typ: 'single', frage: 'Warum schreibt man «schön» im letzten Satz klein?', optionen: ['*Es ist ein normales Adjektiv ohne Signalwort davor.', 'Weil «sehr» davor steht und das ein Signalwort ist.', 'Weil es am Satzende steht.', 'Weil Kleider klein geschrieben werden.'] }
]);
GK(13, 2, N1, TH_NOMEN, 'Der Fehlerteufel im Rezept', [
  { typ: 'fehlersuche', frage: 'Im Rezept sind 7 Fehler. Klicke sie an.', text: 'Für den [[teig>Teig]] brauchst du Mehl, [[eier>Eier]] und Milch. Zuerst [[Mischst>mischst]] du alles in einer [[schüssel>Schüssel]]. Beim [[rühren>Rühren]] darfst du nicht zu [[Schnell>schnell]] sein. Dann backst du die [[pfannkuchen>Pfannkuchen]] in der Pfanne.' },
  { typ: 'single', frage: 'Warum schreibt man «Rühren» gross?', optionen: ['*Davor steht «beim» – das Verb wird zum Nomen.', 'Es ist ein wichtiges Wort.', 'Weil man es in der Küche macht.', 'Es steht am Satzanfang.'] }
]);
GK(14, 2, N1, TH_NOMEN, 'Ein Satz – viele Möglichkeiten', [
  { typ: 'zuordnen', frage: 'Welche Regel erklärt die Grossschreibung des unterstrichenen Wortes?', paare: [['__Heute__ regnet es.', 'Satzanfang'], ['Der __Regen__ ist kalt.', 'Nomen'], ['Wir fahren nach __Chur__.', 'Name'], ['Das __Warten__ dauert lange.', 'nominalisiertes Verb'], ['Haben __Sie__ einen Schirm?', 'Höflichkeitsform']] }
]);
/* ----- Niveau 3 ----- */
GK(15, 3, N2, TH_NOMINAL, 'Etwas Neues, nichts Gutes', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Wörter in der Klammer richtig.', text: 'Im Museum sahen wir viel [[Interessantes]] (interessant). Ich habe wenig [[Neues]] (neu) gelernt, aber das [[Wichtigste]] (wichtig) habe ich verstanden. Am [[besten]] (beste) gefiel mir der Dino. Er war am [[grössten]] (gross).' },
  { typ: 'kategorie', frage: 'Gross oder klein?', kategorien: ['gross', 'klein'], items: [['etwas ___ (lustig)', 'gross'], ['am ___ (lustigsten)', 'klein'], ['das ___ (schönste) am Tag', 'gross'], ['nichts ___ (besonders)', 'gross'], ['sehr ___ (besonders)', 'klein'], ['im ___ (dunkeln)', 'gross']] }
]);
GK(16, 3, N2, TH_NOMINAL, 'Der Lesetext ohne Grossbuchstaben', [
  { typ: 'markieren', frage: 'Klicke alle Wörter an, die gross geschrieben werden müssen.', hinweis: 'Es sind 11 Wörter – auch nominalisierte Verben und Adjektive!', text: '[[beim]] [[wandern]] in den [[bergen]] erlebten wir etwas [[unglaubliches]]. [[auf]] einem [[felsen]] sass ein [[steinbock]]. [[sein]] ruhiges [[liegen]] beeindruckte alle. [[das]] [[schönste]] war, dass er uns nicht beachtete.' },
  { typ: 'single', frage: 'Welches Signalwort macht «unglaubliches» zum Nomen?', optionen: ['*etwas', 'erlebten', 'wir', 'in'] }
]);
GK(17, 3, N3, TH_ZEIT, 'Der Terminkalender', [
  { typ: 'luecke', frage: 'Gross oder klein?', text: 'Am {{*Dienstagabend|dienstagabend}} habe ich Training. {{*Freitags|freitags}} gehe ich zur Oma. Wir treffen uns {{*heute|Heute}} um vier. Gestern {{*Mittag|mittag}} hat es geregnet. Ich übe {{*nachmittags|Nachmittags}} Klavier.' },
  { typ: 'fehlersuche', frage: 'Hier sind 4 Fehler. Klicke sie an.', text: 'Jeden [[sonntag>Sonntag]] backen wir einen Zopf. Wir schauen [[Abends>abends]] oft einen Film. Am [[montagmorgen>Montagmorgen]] bin ich immer müde. Heute [[nacht>Nacht]] hat es geschneit.' }
]);
GK(18, 3, N3, TH_ANREDE, 'Die E-Mail an den Trainer', [
  { typ: 'fehlersuche', frage: 'In dieser E-Mail an den Fussballtrainer stecken 5 Fehler in der Anrede.', text: 'Sehr geehrter Herr Meier, darf ich [[sie>Sie]] etwas fragen? Ich kann am Samstag leider nicht an [[ihrem>Ihrem]] Training teilnehmen. Meine Eltern haben Geburtstag, und [[Sie>sie]] feiern ein Fest. Können [[sie>Sie]] mir sagen, wann das nächste Spiel ist? Ich danke [[ihnen>Ihnen]] für die Antwort. Freundliche Grüsse, Luca' },
  { typ: 'single', frage: 'Warum schreibt man im Satz «Meine Eltern …, und sie feiern» das Wort «sie» klein?', optionen: ['*«sie» meint die Eltern, nicht Herrn Meier.', 'Weil es mitten im Satz steht und das immer klein ist.', 'Weil Eltern keine Erwachsenen sind.', 'Es ist ein Tippfehler.'] }
]);
GK(19, 3, N4, TH_SPEZIAL, 'Zahlen und Ziffern', [
  { typ: 'luecke', frage: 'Gross oder klein?', text: 'In Mathe habe ich eine {{*Fünf|fünf}} geschrieben. Wir treffen uns um {{*fünf|Fünf}} Uhr. Lara kam als {{*Erste|erste}} ins Ziel. Die {{*ersten|Ersten}} drei Tage waren sonnig. Er war der {{*Dritte|dritte}} im Wettrennen.' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Zahlwörter schreibt man gross, wenn sie als Nomen gebraucht werden (eine Sechs würfeln).', true], ['Bei Uhrzeiten schreibt man Zahlen gross: um Sieben Uhr.', false, 'Richtig ist: um sieben Uhr.'], ['«Er war der Erste» – Erste ist gross, weil «der» davorsteht.', true]] }
]);
GK(20, 3, N2, TH_NOMINAL, 'Gross oder klein? Begründe!', [
  { typ: 'zuordnen', frage: 'Welche Begründung passt?', paare: [['das __Gute__ am Ferienende', 'Adjektiv mit Artikel → gross'], ['am __schnellsten__ rennen', 'Superlativ mit «am» → klein'], ['viel __Schönes__ erleben', 'Adjektiv nach «viel» → gross'], ['er ist __schnell__', 'normales Adjektiv → klein'], ['beim __Aufwachen__', 'Verb nach «beim» → gross']] },
  { typ: 'offen', frage: 'Erkläre den Unterschied zwischen «Wir essen.» und «Das Essen ist fertig.»', muster: 'Im ersten Satz ist «essen» ein Verb, es beschreibt eine Tätigkeit, darum wird es klein geschrieben. Im zweiten Satz steht der Artikel «das» davor. Dadurch wird es zum Nomen und wird gross geschrieben.', stichworte: [['verb', 'tätigkeit', 'tun'], ['artikel', 'das', 'begleiter', 'signalwort'], ['nomen', 'nominal']] }
]);
GK(21, 3, N1, TH_NOMEN, 'Der Text von Lukas', [
  { typ: 'fehlersuche', frage: 'Lukas hat einen Text über sein Hobby geschrieben. Finde die 9 Fehler.', text: 'Mein grösstes Hobby ist das [[klettern>Klettern]]. [[jeden>Jeden]] Mittwoch gehe ich in die Kletterhalle in [[winterthur>Winterthur]]. Beim [[sichern>Sichern]] muss man sehr [[Vorsichtig>vorsichtig]] sein. Am liebsten klettere ich an überhängenden Wänden. Letzten [[sommer>Sommer]] war ich sogar am [[fels>Fels]]. Das war etwas [[besonderes>Besonderes]]. Ich [[Freue>freue]] mich schon auf die nächste Tour.' }
]);
/* ----- Niveau 4 ----- */
GK(22, 4, N4, TH_SPEZIAL, 'Berner Altstadt und Rotes Meer', [
  { typ: 'luecke', frage: 'Gross oder klein?', text: 'Wir besuchten die {{*Berner|berner}} Altstadt. Die {{*schweizerischen|Schweizerischen}} Seen sind sauber. Mit den {{*Schweizerischen|schweizerischen}} Bundesbahnen fuhren wir nach Genf. Im {{*Roten|roten}} Meer kann man tauchen. Er kaufte einen {{*roten|Roten}} Pullover.' },
  { typ: 'kategorie', frage: 'Gross oder klein?', kategorien: ['gross', 'klein'], items: [['die ___ (zürcher) Bahnhofstrasse', 'gross'], ['die ___ (italienische) Küche', 'klein'], ['der ___ (grosse) Wagen (Sternbild)', 'gross'], ['ein ___ (grosser) Wagen', 'klein'], ['das ___ (weisse) Haus in Washington', 'gross']] }
]);
GK(23, 4, N4, TH_SPEZIAL, 'Feste Wendungen', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Wörter in der Klammer richtig.', text: 'Im [[Allgemeinen]] (allgemeinen) bin ich pünktlich. Des [[Weiteren]] (weiteren) möchte ich mich bedanken. Wir haben das [[Gleiche]] (gleiche) T-Shirt. Die [[beiden]] (beiden) kamen zu spät. Die [[meisten]] (meisten) Kinder mögen Ferien.' },
  { typ: 'single', frage: 'Welche Wörter bleiben klein, obwohl ein Artikel davorsteht?', optionen: ['*die beiden, die meisten', 'das Gleiche, das Beste', 'im Allgemeinen, des Weiteren', 'das Lesen, das Schreiben'] }
]);
GK(24, 4, N2, TH_NOMINAL, 'Versteckte Nominalisierungen', [
  { typ: 'markieren', frage: 'Klicke alle Wörter an, die gross geschrieben werden müssen. Achtung: Manchmal steht ein Adjektiv zwischen Signalwort und Nomen (das ständige …).', hinweis: 'Es sind 10 Wörter.', text: 'Gestern war im Stadion ein lautes [[jubeln]] zu hören. Das ständige [[pfeifen]] des Schiedsrichters nervte die Fans. Nach langem [[warten]] fiel endlich ein Tor. [[jung]] und [[alt]] jubelte. Das war etwas [[unvergessliches]]. Zum [[feiern]] gingen alle auf den Platz. Beim [[heimgehen]] sangen sie noch. Ihr [[singen]] hörte man bis zum Bahnhof.' },
  { typ: 'single', frage: 'Warum schreibt man «Jung und Alt» gross?', optionen: ['*Es ist eine feste Paarformel für Personen (= alle Menschen).', 'Weil es am Satzanfang steht.', 'Weil Adjektive immer gross sind.', 'Weil «und» ein Signalwort ist.'] }
]);
GK(25, 4, N3, TH_ZEIT, 'Morgen am Morgen', [
  { typ: 'luecke', frage: 'Ein kniffliger Satz: Gross oder klein?', text: '{{*Morgen|morgen}} früh fahren wir los. Wir treffen uns {{*morgen|Morgen}} am {{*Morgen|morgen}} beim Bahnhof. {{*Abends|abends}} sind wir zurück. Am nächsten {{*Morgen|morgen}} schlafen wir aus.' },
  { typ: 'offen', frage: 'Erkläre, warum im Satz «Wir treffen uns morgen am Morgen» das gleiche Wort einmal klein und einmal gross geschrieben wird.', muster: 'Das erste «morgen» ist ein Adverb. Es bedeutet «am nächsten Tag» und beantwortet die Frage «Wann?», darum klein. Das zweite «Morgen» ist ein Nomen (der Morgen = Tageszeit). Davor steht «am» (an dem), darum wird es gross geschrieben.', stichworte: [['adverb', 'wann', 'nächsten tag', 'nächster tag'], ['nomen', 'tageszeit', 'der morgen'], ['am', 'an dem', 'artikel', 'signalwort', 'begleiter']] }
]);
GK(26, 4, N4, TH_SPEZIAL, 'Der grosse Fehlertext', [
  { typ: 'fehlersuche', frage: 'In diesem Zeitungsartikel stecken 11 Fehler. Finde möglichst alle.', text: 'Am letzten [[samstagabend>Samstagabend]] fand in der [[luzerner>Luzerner]] Altstadt ein Fest statt. [[jung>Jung]] und [[alt>Alt]] feierten bis spät in die Nacht. Für das leibliche Wohl sorgten viele Stände. Besonders beliebt war das [[grillieren>Grillieren]] am Seeufer. Die Organisatoren hatten an alles gedacht: Es gab sogar etwas [[süsses>Süsses]] für die Kinder. Um [[Zehn>zehn]] Uhr startete das Feuerwerk. Viele fanden es am [[Schönsten>schönsten]], als die Musik spielte. Im [[allgemeinen>Allgemeinen]] war das Fest ein grosser Erfolg. Die [[Meisten>meisten]] Gäste wollen [[Nächstes>nächstes]] Jahr wiederkommen.' },
  { typ: 'single', frage: 'Warum schreibt man «am schönsten» klein?', optionen: ['*Es ist ein Superlativ mit «am» (Frage: Wie?).', 'Weil davor kein Artikel steht.', 'Weil «am» kein Signalwort ist.', 'Weil Gefühle klein geschrieben werden.'] }
]);
GK(27, 4, N2, TH_NOMINAL, 'Eigene Sätze bauen', [
  { typ: 'tabelle', frage: 'Bilde aus dem Wort ein Nomen mit dem angegebenen Signalwort. Schreibe nur die zwei Wörter (z. B. «das Lesen»).', kopf: ['Wort', 'Signalwort', 'Nomen'], zeilen: [['lachen', 'das', '[[das Lachen]]'], ['neu', 'etwas', '[[etwas Neues]]'], ['schwimmen', 'beim', '[[beim Schwimmen]]'], ['gut', 'alles', '[[alles Gute]]'], ['dunkel', 'im', '[[im Dunkeln]]']], exakt: true },
  { typ: 'offen', frage: 'Schreibe einen eigenen Satz, in dem «laufen» einmal als Verb und einmal als Nomen vorkommt.', muster: 'Wir laufen jeden Morgen in den Wald, denn das Laufen macht uns fit.', stichworte: [['laufen'], ['das laufen', 'beim laufen', 'zum laufen', 'vom laufen', 'im laufen']] }
]);
GK(28, 4, N4, TH_SPEZIAL, 'Die Profi-Prüfung', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe jedes Wort in der Klammer richtig.', text: 'Am [[Freitagnachmittag]] (freitagnachmittag) trafen sich [[Gross]] (gross) und [[Klein]] (klein) auf dem Pausenplatz. Es gab [[etwas]] (etwas) [[Leckeres]] (leckeres) zu essen. Die Kinder rannten um die [[Wette]] (wette), und Mia war die [[Schnellste]] (schnellste). Sie lief am [[schnellsten]] (schnellsten). Um [[vier]] (vier) Uhr war das Fest vorbei.' },
  { typ: 'single', frage: 'Welche Gruppe ist ganz richtig geschrieben?', optionen: ['*die Schnellste sein – am schnellsten laufen – Gross und Klein', 'die schnellste sein – am Schnellsten laufen – gross und klein', 'die Schnellste sein – am Schnellsten laufen – Gross und Klein', 'die schnellste sein – am schnellsten laufen – gross und Klein'] }
]);

/* =================== das oder dass =================== */
const DD = U('dasdass', 'dd');
const TH_DD = { titel: 'das oder dass?', bloecke: [
  { tabelle: { kopf: ['Wort', 'Wortart', 'Ersatzprobe', 'Beispiel'], zeilen: [
    ['**das**', 'Artikel', 'Nomen folgt: das Haus', '__Das__ Haus ist alt.'],
    ['**das**', 'Relativpronomen', 'lässt sich durch **welches** ersetzen', 'Das Haus, __das__ (welches) dort steht, ist alt.'],
    ['**das**', 'Demonstrativpronomen', 'lässt sich durch **dieses / dies** ersetzen', '__Das__ (Dies) glaube ich nicht.'],
    ['**dass**', 'Konjunktion', 'lässt sich **nicht** durch welches/dieses ersetzen', 'Ich hoffe, __dass__ du kommst.']
  ] } },
  { merke: '**Ersatzprobe:** Kannst du «dieses», «dies» oder «welches» einsetzen? → **das**. Sonst → **dass**. «dass» leitet einen Nebensatz ein, oft nach Verben wie sagen, hoffen, wissen, glauben.' }
]};
const D1 = 'das oder dass einsetzen', D2 = 'Die Ersatzprobe', D3 = 'Texte korrigieren', D4 = 'Wortarten bestimmen';
DD(1, 1, D1, TH_DD, 'Das Haustier', [
  { typ: 'luecke', frage: 'das oder dass?', text: '{{*Das|Dass}} Kaninchen heisst Flocke. Ich freue mich, {{*dass|das}} es so zahm ist. {{*Das|Dass}} Futter steht im Schrank. Mama sagt, {{*dass|das}} ich es jeden Tag füttern muss.' },
  { typ: 'single', frage: 'Welche Probe hilft dir bei «das» oder «dass»?', optionen: ['*die Ersatzprobe mit «dieses» oder «welches»', 'die Artikelprobe mit «der»', 'laut lesen', 'die Wörter zählen'] }
]);
DD(2, 1, D2, TH_DD, 'Welches oder dieses?', [
  { typ: 'kategorie', frage: 'Kann man das unterstrichene Wort durch «welches» oder «dieses» ersetzen?', kategorien: ['ja → das', 'nein → dass'], items: [['Das Buch, __d…__ ich lese, ist spannend.', 'ja → das'], ['Ich weiss, __d…__ du recht hast.', 'nein → dass'], ['__D…__ Fahrrad ist neu.', 'ja → das'], ['Er hofft, __d…__ es nicht regnet.', 'nein → dass'], ['__D…__ hast du gut gemacht!', 'ja → das']] }
]);
DD(3, 1, D1, TH_DD, 'Ein Tag am See', [
  { typ: 'luecke', frage: 'das oder dass?', text: 'Am Samstag war {{*das|dass}} Wetter herrlich. Wir merkten schnell, {{*dass|das}} {{*das|dass}} Wasser noch kalt war. Trotzdem sprang Tim ins Boot, {{*das|dass}} am Steg lag. Es war klar, {{*dass|das}} wir bald nass sein würden.' }
]);
DD(4, 1, D4, TH_DD, 'Artikel oder Konjunktion?', [
  { typ: 'zuordnen', frage: 'Was ist das unterstrichene Wort?', paare: [['__Das__ Kino ist voll.', 'Artikel'], ['Ich glaube, __dass__ er kommt.', 'Konjunktion'], ['Das Lied, __das__ du singst, ist schön.', 'Relativpronomen']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['«dass» schreibt man mit zwei s, wenn es einen Nebensatz einleitet und nicht ersetzt werden kann.', true], ['Nach einem Komma steht immer «dass».', false, 'Auch das Relativpronomen «das» steht nach einem Komma: das Lied, das du singst.']] }
]);
DD(5, 2, D1, TH_DD, 'Die Geburtstagsüberraschung', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe «das» oder «dass» in die Lücken.', text: 'Lena wusste nicht, [[dass]] ihre Freunde eine Party planten. [[Das]] Geschenk, [[das]] sie bekam, war riesig. Sie war so überrascht, [[dass]] sie kein Wort sagte. [[Das]] war der schönste Tag des Jahres.' },
  { typ: 'single', frage: 'Im Satz «Das war der schönste Tag» ist «das» …', optionen: ['*ein Demonstrativpronomen (ersetzbar durch «dies»)', 'ein Artikel', 'eine Konjunktion', 'ein Relativpronomen'] }
]);
DD(6, 2, D2, TH_DD, 'Ersatzprobe Schritt für Schritt', [
  { typ: 'tabelle', frage: 'Schreibe das passende Ersatzwort (welches, dieses oder dies). Wenn keines passt, schreibe «keines».', kopf: ['Satz', 'Ersatzwort', 'Lösung'], zeilen: [['Das Velo, d… dort steht, gehört mir.', '[[welches]]', '[[das]]'], ['Ich hoffe, d… du gewinnst.', '[[keines/keins]]', '[[dass]]'], ['D… weiss ich schon lange.', '[[dies/dieses]]', '[[das]]'], ['Es ist schön, d… du da bist.', '[[keines/keins]]', '[[dass]]']], exakt: true }
]);
DD(7, 2, D3, TH_DD, 'Die WhatsApp-Nachricht', [
  { typ: 'fehlersuche', frage: 'In dieser Nachricht sind 4 Fehler. Klicke sie an.', text: 'Hey Nina, hast du gehört, [[das>dass]] morgen kein Turnen ist? [[Dass>Das]] finde ich super! Ich hoffe, [[das>dass]] wir stattdessen ins Kino gehen. Das Buch, [[dass>das]] du mir geliehen hast, bringe ich mit.' },
  { typ: 'single', frage: 'Warum schreibt man «Das Buch, das du mir geliehen hast» zweimal mit einem s?', optionen: ['*Das erste ist ein Artikel, das zweite ein Relativpronomen (= welches).', 'Weil beide am Satzanfang stehen.', 'Weil Bücher sächlich sind.', 'Das zweite müsste «dass» heissen.'] }
]);
DD(8, 2, D4, TH_DD, 'Wortarten sortieren', [
  { typ: 'kategorie', frage: 'Welche Wortart ist das unterstrichene «das» oder «dass»?', kategorien: ['Artikel', 'Relativpronomen', 'Demonstrativpronomen', 'Konjunktion'], items: [['__Das__ Pferd galoppiert.', 'Artikel'], ['Das Pferd, __das__ galoppiert, ist schnell.', 'Relativpronomen'], ['__Das__ hätte ich nicht gedacht.', 'Demonstrativpronomen'], ['Ich sehe, __dass__ das Pferd galoppiert.', 'Konjunktion'], ['Er sagt, __dass__ er müde ist.', 'Konjunktion'], ['Kennst du __das__ Lied?', 'Artikel']] }
]);
DD(9, 3, D1, TH_DD, 'Eine Fabel', [
  { typ: 'luecke', frage: 'das oder dass?', text: 'Ein Fuchs sah, {{*dass|das}} ein Rabe ein Stück Käse im Schnabel hielt. «{{*Das|Dass}} ist aber ein schöner Vogel», rief er. «Ich bin sicher, {{*dass|das}} dein Gesang noch schöner ist.» Der Rabe öffnete den Schnabel, und {{*das|dass}} Stück Käse fiel herunter. {{*Das|Dass}} hatte der Fuchs gewollt.' },
  { typ: 'offen', frage: 'Erkläre, warum im Satz «Ich bin sicher, dass dein Gesang schöner ist» «dass» steht.', muster: 'Man kann «dass» nicht durch «welches» oder «dieses» ersetzen. Es ist eine Konjunktion und leitet einen Nebensatz ein.', stichworte: [['ersetzen', 'ersatzprobe', 'welches', 'dieses'], ['konjunktion', 'bindewort', 'nebensatz']] }
]);
DD(10, 3, D3, TH_DD, 'Der Schulbericht', [
  { typ: 'fehlersuche', frage: 'Im Bericht sind 5 Fehler. Klicke sie an.', text: 'Am Dienstag besuchte unsere Klasse [[dass>das]] Landesmuseum. Wir lernten, [[das>dass]] die Schweiz früher ganz anders aussah. [[Dass>Das]] Modell, [[dass>das]] die Stadt Zürich im Mittelalter zeigt, fanden alle toll. Unsere Lehrerin meinte, [[das>dass]] wir sehr gut zugehört hätten.' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Ich finde es toll, dass das Museum gratis ist.', 'Ich finde es toll, das dass Museum gratis ist.', 'Ich finde es toll, dass dass Museum gratis ist.', 'Ich finde es toll, das das Museum gratis ist.'] }
]);
DD(11, 3, D2, TH_DD, 'Sätze verbinden', [
  { typ: 'tabelle', frage: 'Verbinde die beiden Sätze mit «das» oder «dass». Schreibe nur das Verbindungswort.', kopf: ['Satz 1', 'Satz 2', 'Verbindungswort'], zeilen: [['Ich weiss es.', 'Du hast Geburtstag.', '[[dass]]'], ['Das ist das Haus.', 'Es gehört meiner Tante.', '[[das]]'], ['Mama freut sich.', 'Ich helfe ihr.', '[[dass]]'], ['Ich lese das Buch.', 'Es hat 300 Seiten.', '[[das]]']], exakt: true },
  { typ: 'single', frage: 'Was haben die Sätze mit «das» gemeinsam?', optionen: ['*Das Verbindungswort bezieht sich auf ein sächliches Nomen (das Haus, das Buch).', 'Sie stehen alle in der Vergangenheit.', 'Sie haben alle ein Verb am Anfang.', 'Sie sind alle Fragen.'] }
]);
DD(12, 3, D4, TH_DD, 'Was folgt nach «dass»?', [
  { typ: 'multi', frage: 'Nach welchen Verben folgt oft ein Nebensatz mit «dass»?', optionen: ['*sagen', '*hoffen', '*glauben', '*wissen', 'rennen', 'schlafen'] },
  { typ: 'luecke', frage: 'das oder dass?', text: 'Ich glaube, {{*dass|das}} {{*das|dass}} stimmt. Er sagte, {{*dass|das}} {{*das|dass}} Spiel ausfällt. Wir hoffen, {{*dass|das}} {{*das|dass}} Wetter hält.' }
]);
DD(13, 4, D3, TH_DD, 'Der lange Fehlertext', [
  { typ: 'fehlersuche', frage: 'In diesem Text stecken 7 Fehler. Klicke sie an – aber nur die falschen!', text: 'Es ist bekannt, [[das>dass]] Bienen sehr wichtig sind. [[Dass>Das]] Bienenvolk, [[dass>das]] im Garten meines Grossvaters lebt, hat über 30 000 Bienen. Er erzählte mir, [[das>dass]] eine Königin bis zu 2000 Eier am Tag legt. [[Dass>Das]] hätte ich nicht gedacht! Ich hoffe, dass ich bald selbst Honig ernten darf. Das Glas, [[dass>das]] er mir geschenkt hat, ist schon fast leer. Schade, [[das>dass]] es so schnell ging.' },
  { typ: 'zahl', frage: 'Wie oft kommt im korrigierten Text «dass» vor?', antwort: 4, einheit: 'mal' }
]);
DD(14, 4, D4, TH_DD, 'Wortarten-Profi', [
  { typ: 'kategorie', frage: 'Bestimme jedes «das» oder «dass».', kategorien: ['Artikel', 'Relativpronomen', 'Demonstrativpronomen', 'Konjunktion'], items: [['__Das__, was du sagst, stimmt.', 'Demonstrativpronomen'], ['Es ist gut, __dass__ du anrufst.', 'Konjunktion'], ['Das Kind, __das__ weint, hat Hunger.', 'Relativpronomen'], ['Ich wusste, dass __das__ Spiel schwierig wird.', 'Artikel'], ['__Dass__ du kommst, freut mich.', 'Konjunktion'], ['Ist __das__ dein Rucksack?', 'Demonstrativpronomen']] },
  { typ: 'single', frage: 'Im Satz «Dass du kommst, freut mich» steht «Dass» am Satzanfang. Warum mit ss?', optionen: ['*Es leitet einen Nebensatz ein und lässt sich nicht durch dieses/welches ersetzen.', 'Am Satzanfang schreibt man immer dass.', 'Weil «du» folgt.', 'Das ist falsch – es müsste «Das» heissen.'] }
]);
DD(15, 4, D2, TH_DD, 'Sätze umbauen', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe «das» oder «dass» in die Lücken.', text: 'Er rannte so schnell, [[dass]] er stolperte. Sie war so müde, [[dass]] sie sofort einschlief. Das Lied, [[das]] im Radio lief, kannte ich. Ich verstehe nicht, wie [[das]] passieren konnte. Wichtig ist nur, [[dass]] niemand verletzt wurde.' },
  { typ: 'single', frage: 'Welche Schreibweise ist richtig?', optionen: ['*Es regnete, sodass das Spiel ausfiel.', 'Es regnete, sodas das Spiel ausfiel.', 'Es regnete, sodass dass Spiel ausfiel.', 'Es regnete, so das das Spiel ausfiel.'] }
]);
DD(16, 4, D1, TH_DD, 'Schreibe selbst', [
  { typ: 'offen', frage: 'Schreibe einen Satz, in dem «das» als Artikel, «das» als Relativpronomen und «dass» als Konjunktion vorkommen.', muster: 'Ich weiss, dass das Buch, das auf dem Tisch liegt, dir gehört.', stichworte: [['dass'], ['das buch', 'das haus', 'das velo', 'das spiel', 'das kind', 'das'], [', das ', ',das ']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['«Ich hoffe, dass das klappt.» ist richtig geschrieben.', true], ['«Das Auto, dass vor der Tür steht, ist rot.» ist richtig geschrieben.', false, 'Richtig: Das Auto, das (welches) vor der Tür steht …'], ['«Das das so schnell geht, hätte ich nicht gedacht.» ist richtig geschrieben.', false, 'Richtig: Dass das so schnell geht, …']] }
]);

/* =================== Weitere Übungen =================== */
const W = U('weitere', 'we');
const TH_IE = { titel: 'i oder ie?', bloecke: [
  { liste: ['**Langes i** schreibt man meistens **ie**: der Sp__ie__gel, v__ie__l, der Br__ie__f, l__ie__gen.', '**Kurzes i** schreibt man **i**: das K__i__nd, das B__i__ld, der W__i__nd, f__i__nden.', 'Verben auf **-ieren**: spaz__ie__ren, telefon__ie__ren, prob__ie__ren.'] },
  { merke: '**Ausnahmen** mit langem i, aber ohne e: mir, dir, wir, der Igel, das Kino, der Tiger, die Maschine, das Krokodil, der Biber – und **ih**: ihm, ihn, ihr, ihnen.' }
]};
const TH_SS = { titel: 's oder ss?', bloecke: [
  'In der Schweiz gibt es kein ß – wir schreiben **ss**.',
  { liste: ['Nach einem **kurzen Vokal** schreibt man meist **ss**: der Fl__uss__, k__üss__en, das W__ass__er.', 'Nach einem **langen Vokal** oder **ei, au, eu**: Mache die **Verlängerungsprobe**! Klingt das s **weich (summend)**, schreibst du **s**: Gras → Gräser, Haus → Häuser. Klingt es **scharf (zischend)**, schreibst du **ss**: Fuss → Füsse, heiss → heisser.'] },
  { merke: 'Wörter auf **-nis** haben nur ein s, im Plural aber ss: das Zeugnis → die Zeugni__ss__e. Auch: der Bus, die Ananas, der Globus.' }
]};
const TH_H = { titel: 'Das Dehnungs-h', bloecke: [
  'Manchmal zeigt ein **h** an, dass der Vokal davor **lang** ist. Es steht oft vor **l, m, n, r**: die Za__h__l, ne__h__men, der So__h__n, die U__h__r.',
  { merke: 'Aber: Viele Wörter haben einen langen Vokal **ohne h**: das Tal, der Name, die Schule, der Plan, die Krone. Diese Wörter muss man sich merken! Wortfamilien helfen: fahren → Fahrer, Fahrt, Fähre.' },
  'Achtung, nicht verwechseln: Beim **silbentrennenden h** hört man das h fast: ge-hen, se-hen, ru-hig.'
]};
const I = 'i oder ie', S = 's oder ss', H = 'Dehnungs-h';
W(1, 1, I, TH_IE, 'Lang oder kurz?', [
  { typ: 'kategorie', frage: 'Hörst du ein langes oder ein kurzes i? Sprich das Wort laut.', kategorien: ['langes i → ie', 'kurzes i → i'], items: [['Sp…gel', 'langes i → ie'], ['K…nd', 'kurzes i → i'], ['v…l', 'langes i → ie'], ['W…nd', 'kurzes i → i'], ['Br…f', 'langes i → ie'], ['B…ld', 'kurzes i → i'], ['l…gen', 'langes i → ie'], ['f…nden', 'kurzes i → i']] }
]);
W(2, 1, I, TH_IE, 'Wörter ergänzen', [
  { typ: 'luecke', frage: 'i oder ie?', text: 'Wir sp{{*ie|i}}len im Garten. Der W{{*i|ie}}nd ist stark. Mein L{{*ie|i}}blingsbuch l{{*ie|i}}gt auf dem T{{*i|ie}}sch. Das K{{*i|ie}}no ist voll.' }
]);
W(3, 2, I, TH_IE, 'Die Ausnahmen', [
  { typ: 'kategorie', frage: 'Langes i mit oder ohne e?', kategorien: ['mit ie', 'ohne e (Ausnahme)'], items: [['T…ger', 'ohne e (Ausnahme)'], ['Z…gel', 'mit ie'], ['Masch…ne', 'ohne e (Ausnahme)'], ['Krokod…l', 'ohne e (Ausnahme)'], ['Fl…ge', 'mit ie'], ['w…r (wir)', 'ohne e (Ausnahme)'], ['W…se', 'mit ie']] },
  { typ: 'luecke', exakt: true, frage: 'Schreibe das fehlende i, ie oder ih.', text: 'Ich gebe [[ih]]m das Buch. W[[i]]r gehen ins K[[i]]no. Der [[I]]gel schläft. Wir spaz[[ie]]ren durch den Park.' }
]);
W(4, 2, I, TH_IE, 'Der Brief aus den Ferien', [
  { typ: 'fehlersuche', frage: 'In diesem Brief sind 6 i/ie-Fehler. Klicke sie an.', text: 'Liebe Mia, [[wier>wir]] sind im Tessin. Es ist [[vil>viel]] zu heiss. Gestern haben wir [[Tieger>Tiger]] im Zoo gesehen. Abends gehen wir oft ins [[Kieno>Kino]]. Mein Bruder [[spilt>spielt]] den ganzen Tag. Ich schreibe dir einen langen [[Brif>Brief]]. Viele Grüsse, Lena' }
]);
W(5, 3, I, TH_IE, 'Wortfamilien', [
  { typ: 'tabelle', frage: 'Ergänze die Verbform. Achte auf i oder ie!', kopf: ['Grundform', 'er/sie … (heute)', 'er/sie … (gestern)'], zeilen: [['spielen', '[[spielt]]', '[[spielte]]'], ['schreiben', '[[schreibt]]', '[[schrieb]]'], ['schwimmen', '[[schwimmt]]', '[[schwamm]]'], ['bitten', '[[bittet]]', '[[bat]]'], ['schieben', '[[schiebt]]', '[[schob]]']], exakt: true },
  { typ: 'luecke', frage: 'Verben auf -ieren: Wähle richtig.', text: 'Wir telefon{{*ieren|iren}} jeden Abend. Ich prob{{*iere|ire}} das neue Rezept. Sie gratul{{*ieren|iren}} dir zum Geburtstag.' }
]);
W(6, 3, I, TH_IE, 'Der i-Profi', [
  { typ: 'luecke', exakt: true, frage: 'Schreibe die Wörter vollständig. Achte auf i, ie und ih.', text: 'Der B[[i]]ber baut einen Damm. Wir g[[ie]]ssen die Blumen. Ich habe [[ih]]nen geholfen. Die Masch[[i]]ne ist laut. D[[ie]] L[[i]]n[[ie]] ist gerade.' },
  { typ: 'offen', frage: 'Erkläre deiner Banknachbarin, wann man «ie» schreibt und wann «i».', muster: 'Hört man ein langes i, schreibt man meistens ie (Spiegel, viel). Bei einem kurzen i schreibt man i (Kind, Bild). Es gibt Ausnahmen mit langem i ohne e, z. B. mir, dir, wir, Kino, Tiger, Maschine – und ih bei ihm, ihr, ihnen.', stichworte: [['lang'], ['kurz'], ['ausnahme', 'mir', 'kino', 'tiger', 'maschine', 'wir'], ['ih', 'ihm', 'ihr']] }
]);
W(7, 1, S, TH_SS, 'Kurz und scharf', [
  { typ: 'luecke', frage: 's oder ss?', text: 'Der Flu{{*ss|s}} ist breit. Ich trinke Wa{{*ss|s}}er. Das Gra{{*s|ss}} ist grün. Wir kü{{*ss|s}}en uns zum Abschied. Das Hau{{*s|ss}} ist alt.' }
]);
W(8, 1, S, TH_SS, 'Die Verlängerungsprobe', [
  { typ: 'tabelle', frage: 'Verlängere das Wort (Mehrzahl oder Steigerung). Schreibe dann das Wort richtig.', kopf: ['Wort', 'verlängert', 'richtig geschrieben'], zeilen: [['Gra…', 'Gräser', '[[Gras]]'], ['Fu…', 'Füsse', '[[Fuss]]'], ['Gla…', 'Gläser', '[[Glas]]'], ['hei…', 'heisser', '[[heiss]]'], ['Mau…', 'Mäuse', '[[Maus]]']], exakt: true }
]);
W(9, 1, S, TH_SS, 'Weich oder scharf?', [
  { typ: 'kategorie', frage: 'Wie klingt das s in der verlängerten Form?', kategorien: ['weich → s', 'scharf → ss'], items: [['Häuser (Haus)', 'weich → s'], ['Strassen (Strasse)', 'scharf → ss'], ['Preise (Preis)', 'weich → s'], ['grösser (gross)', 'scharf → ss'], ['Kreise (Kreis)', 'weich → s'], ['Grüsse (Gruss)', 'scharf → ss']] }
]);
W(10, 2, S, TH_SS, 'Verben mit s und ss', [
  { typ: 'tabelle', frage: 'Ergänze die Verbformen (ohne Pronomen).', kopf: ['Grundform', 'er/sie … (heute)', 'er/sie … (gestern)'], zeilen: [['essen', '[[isst]]', '[[ass]]'], ['lesen', '[[liest]]', '[[las]]'], ['wissen', '[[weiss]]', '[[wusste]]'], ['schliessen', '[[schliesst]]', '[[schloss]]']], exakt: true }
]);
W(11, 2, S, TH_SS, 'Der Ausflug ans Wasser', [
  { typ: 'fehlersuche', frage: 'Finde die 6 s/ss-Fehler.', text: 'Am Samstag fuhren wir mit dem [[Buss>Bus]] an den Rhein. Die Sonne war [[heis>heiss]]. Wir [[asen>assen]] Würste und tranken Wasser. Mein Bruder fiel ins [[Grass>Gras]]. Auf dem Heimweg sahen wir ein grosses [[Schlos>Schloss]] und viele [[Mäusse>Mäuse]].' },
  { typ: 'single', frage: 'Warum schreibt man «Bus» mit nur einem s, obwohl das u kurz ist?', optionen: ['*Es ist eine Ausnahme, die man sich merken muss.', 'Weil man es verlängert: Büsser.', 'Weil das u lang ist.', 'Weil es ein Fremdwort mit ss ist.'] }
]);
W(12, 2, S, TH_SS, 'Wortfamilien mit ss', [
  { typ: 'markieren', frage: 'Klicke alle Wörter an, die zur Wortfamilie «schliessen» gehören.', hinweis: 'Es sind 5 Wörter.', text: 'Der Hauswart [[schloss]] am Abend das [[Schloss]] der Tür ab. Zum [[Schluss]] prüfte er, ob alles [[geschlossen]] war. Den [[Schlüssel]] hängte er an den Haken. Dann ging er nach Hause.' },
  { typ: 'luecke', frage: 's oder ss?', text: 'Das Zeugni{{*s|ss}} – die Zeugni{{*ss|s}}e. Das Ergebni{{*s|ss}} – die Ergebni{{*ss|s}}e. Das Geheimni{{*s|ss}} – die Geheimni{{*ss|s}}e.' }
]);
W(13, 3, S, TH_SS, 'Der s-Laut-Diktat', [
  { typ: 'luecke', exakt: true, frage: 'Ergänze s oder ss.', text: 'Der Fu[[ss]]ballplatz ist na[[ss]]. Wir le[[s]]en ein spannendes Buch. Die Stra[[ss]]e ist gro[[ss]]. Das Gla[[s]] ist zerbrochen. Er wei[[ss]] die Antwort. Die Rei[[s]]e war lang.' },
  { typ: 'offen', frage: 'Erkläre mit der Verlängerungsprobe, warum man «Preis» mit s und «Fuss» mit ss schreibt.', muster: 'Verlängert man die Wörter, hört man den Unterschied: «Preise» – das s klingt weich und summend, darum s. «Füsse» – das s klingt scharf und zischend, darum ss.', stichworte: [['verläng', 'mehrzahl', 'plural', 'preise', 'füsse'], ['weich', 'summ', 'stimmhaft'], ['scharf', 'zisch', 'stimmlos']] }
]);
W(14, 3, S, TH_SS, 'Knifflige s-Wörter', [
  { typ: 'kategorie', frage: 's oder ss?', kategorien: ['s', 'ss'], items: [['der Glob…', 's'], ['die Anana…', 's'], ['der Gru…', 'ss'], ['das Erlebni…', 's'], ['die Erlebni…e', 'ss'], ['der Ku…', 'ss'], ['der Kürbi…', 's'], ['bi…chen', 'ss']] }
]);
W(15, 3, S, TH_SS, 'Die Zeitungsmeldung', [
  { typ: 'fehlersuche', frage: 'Ein Journalist hat 7 s/ss-Fehler gemacht. Finde sie.', text: 'Ein grosser Hund ist in Basel in den Rhein gesprungen. Er wollte einem Ball nach. Die Strömung des [[Fluses>Flusses]] war stark. Ein [[Pasant>Passant]] sah das und rief die Polizei. Mit einem Boot holte sie das [[nase>nasse]] Tier aus dem Wasser. Der Hund hat den [[Spas>Spass]] [[gewis>gewiss]] nicht bereut. Sein Besitzer war froh, dass alles gut ausging. Zum [[Schlus>Schluss]] gab es eine Wurst für den [[Ausreiser>Ausreisser]].' }
]);
W(16, 1, H, TH_H, 'Mit oder ohne h?', [
  { typ: 'luecke', frage: 'Wähle die richtige Schreibweise.', text: 'Wir {{*fahren|faren}} mit dem Zug. Die {{*Uhr|Ur}} zeigt acht. Mein Bruder ist zwölf {{*Jahre|Jare}} alt. Wir wohnen in einem {{*Tal|Tahl}}. Mein {{*Name|Nahme}} ist Lea.' }
]);
W(17, 1, H, TH_H, 'Sortieren', [
  { typ: 'kategorie', frage: 'Mit oder ohne Dehnungs-h?', kategorien: ['mit h', 'ohne h'], items: [['Za…l', 'mit h'], ['Schu…le', 'ohne h'], ['Stu…l', 'mit h'], ['Pla…n', 'ohne h'], ['So…n', 'mit h'], ['Kro…ne', 'ohne h'], ['Bo…ne', 'mit h'], ['Ta…l', 'ohne h']] }
]);
W(18, 2, H, TH_H, 'Wortfamilien helfen', [
  { typ: 'tabelle', frage: 'Ergänze das Nomen aus derselben Wortfamilie (ohne Artikel). Das h bleibt!', kopf: ['Wort', 'Artikel', 'verwandtes Nomen'], zeilen: [['fahren', 'der', '[[Fahrer]]'], ['zählen', 'die', '[[Zahl]]'], ['wohnen', 'die', '[[Wohnung]]'], ['fühlen', 'das', '[[Gefühl]]'], ['lehren', 'der', '[[Lehrer]]']], exakt: true }
]);
W(19, 2, H, TH_H, 'Das Rezept', [
  { typ: 'fehlersuche', frage: 'In diesem Rezept fehlen oder stören 7 h. Klicke die falschen Wörter an.', text: 'Für den Kuchen brauchst du [[Mel>Mehl]], Zucker und Rahm. Stelle die [[Schahle>Schale]] auf den Tisch. Rühre den Teig etwa zwei Minuten. Backe ihn eine halbe Stunde. Lass den Kuchen auf einem [[külen>kühlen]] Brett abkühlen. Dann kannst du ihn mit Beeren verzieren. Lade deine Freunde ein und [[zäle>zähle]] die Stücke. Die [[Krohne>Krone]] auf dem Kuchen ist eine Erdbeere. Er schmeckt auch deinem [[Son>Sohn]].' },
  { typ: 'single', frage: 'Vor welchen Buchstaben steht das Dehnungs-h meistens?', optionen: ['*vor l, m, n, r', 'vor b, d, g', 'am Wortanfang', 'vor s und ss'] }
]);
W(20, 3, H, TH_H, 'Dehnungs-h oder silbentrennendes h?', [
  { typ: 'kategorie', frage: 'Welches h ist es?', kategorien: ['Dehnungs-h (stumm, vor l, m, n, r)', 'silbentrennendes h (ge-hen)'], items: [['Zahn', 'Dehnungs-h (stumm, vor l, m, n, r)'], ['gehen', 'silbentrennendes h (ge-hen)'], ['Ohr', 'Dehnungs-h (stumm, vor l, m, n, r)'], ['sehen', 'silbentrennendes h (ge-hen)'], ['Kohle', 'Dehnungs-h (stumm, vor l, m, n, r)'], ['ruhig', 'silbentrennendes h (ge-hen)'], ['Schuhe', 'silbentrennendes h (ge-hen)']] },
  { typ: 'single', frage: '«Er geht» schreibt man mit h, weil …', optionen: ['*… man in «ge-hen» das h hört.', '… vor t immer ein h steht.', '… das e lang ist und vor l steht.', '… es eine Ausnahme ist.'] }
]);
W(21, 3, H, TH_H, 'Der h-Profi', [
  { typ: 'luecke', frage: 'Mit oder ohne h? Wähle die richtige Schreibweise.', text: 'Der {{*Hahn|Han}} kräht. Die {{*Schale|Schahle}} ist leer. Ich {{*nehme|neme}} den Zug. Die {{*Rose|Rohse}} blüht. Das {{*Mehl|Mel}} ist weiss. Der {{*Plan|Plahn}} ist fertig. Die {{*Bahn|Ban}} fährt ab. Die {{*Krone|Krohne}} glänzt.' },
  { typ: 'offen', frage: 'Warum kann man beim Dehnungs-h nicht einfach eine Regel anwenden, sondern muss viele Wörter lernen?', muster: 'Das Dehnungs-h zeigt zwar einen langen Vokal an, aber viele Wörter mit langem Vokal haben kein h, zum Beispiel Tal, Name oder Schule. Man hört den Unterschied nicht. Darum muss man sich die Wörter merken oder über die Wortfamilie (fahren – Fahrt) herleiten.', stichworte: [['lang'], ['ohne h', 'kein h', 'tal', 'name', 'schule'], ['hört', 'hören', 'gleich'], ['merken', 'lernen', 'wortfamilie']] }
]);
/* =================== Disclaimer (Einleitungen) =================== */
const C = { rot: '#d42a1f', gold: '#e0a800', tinte: '#111', grau: '#6b6b6b', hell: '#f6f3ec', gruen: '#3f9a52' };
const svg = (w, h, inhalt, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit">${inhalt}</svg>`;
const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke || 'none'}" stroke-width="2"/>`;
const t = (x, y, txt, size = 16, col = C.tinte, w = 400, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${col}" style="font-size:${size}px;font-weight:${w}">${txt}</text>`;
const pfeil = (x1, y1, x2, y2, col = C.tinte) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="2.5"/><path d="M${x2} ${y2}l-7 -12h14z" fill="${col}" transform="rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90} ${x2} ${y2})"/>`;
/* Wort mit hervorgehobenem Teil: teile = [['Za',0],['h',1],['l',0]] */
const wort = (x, y, teile, size = 26) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;font-weight:600">${teile.map(([z, h]) => `<tspan fill="${h ? C.rot : C.tinte}"${h ? ' text-decoration="underline"' : ''}>${z}</tspan>`).join('')}</text>`;

/* das / dass: Entscheidungsbaum */
const ddBaum = svg(640, 300,
  box(170, 10, 300, 56, C.hell, C.tinte) + t(320, 34, 'Ich schreibe «das» oder «dass»?', 16, C.tinte, 600) + t(320, 56, 'Mache die Ersatzprobe', 14, C.grau) +
  pfeil(320, 66, 320, 96) +
  box(120, 98, 400, 56, '#fff', C.gold) + t(320, 122, 'Kann ich «dieses», «dies» oder «welches»', 15, C.tinte, 600) + t(320, 143, 'einsetzen?', 15, C.tinte, 600) +
  pfeil(240, 154, 150, 196) + pfeil(400, 154, 490, 196) + t(165, 168, 'ja', 15, C.gruen, 700) + t(485, 168, 'nein', 15, C.rot, 700) +
  box(30, 198, 240, 92, C.tinte) + t(150, 232, 'das', 30, C.gold, 700) + t(150, 256, 'Artikel oder Pronomen', 13, '#fff') + t(150, 276, 'Das Buch, das (welches) …', 13, '#ddd') +
  box(370, 198, 240, 92, C.tinte) + t(490, 232, 'dass', 30, C.gold, 700) + t(490, 256, 'Konjunktion (Bindewort)', 13, '#fff') + t(490, 276, 'Ich hoffe, dass du kommst.', 13, '#ddd'),
  'Entscheidungsbaum: Ersatzprobe für das oder dass');
const ddArten = svg(640, 250,
  [['Artikel', 'Das Velo ist neu.', '… vor einem Nomen', 'das'], ['Relativpronomen', 'Das Velo, das dort steht …', '= welches', 'das'], ['Demonstrativpronomen', 'Das glaube ich nicht.', '= dies / dieses', 'das'], ['Konjunktion', 'Ich weiss, dass es regnet.', 'nicht ersetzbar', 'dass']]
    .map(([a, b, c, d], i) => box(10, 10 + i * 60, 620, 50, i === 3 ? C.tinte : C.hell) + t(30, 41 + i * 60, a, 15, i === 3 ? C.gold : C.tinte, 700, 'start') + t(230, 41 + i * 60, b, 15, i === 3 ? '#fff' : C.tinte, 400, 'start') + t(610, 41 + i * 60, c, 13, i === 3 ? '#ddd' : C.grau, 400, 'end')).join(''),
  'Die vier Arten von das und dass');
dd.einleitung = { titel: 'das oder dass?', text: '«das» und «dass» klingen gleich, haben aber ganz andere Aufgaben im Satz. Mit der Ersatzprobe findest du immer die richtige Schreibweise.', tabs: [
  { titel: 'Die Ersatzprobe', exponate: [{ typ: 'bild', svg: ddBaum, text: 'Passt **dieses, dies** oder **welches**, schreibst du **das**. Passt keines, ist es die Konjunktion **dass**. Sie leitet einen Nebensatz ein – oft nach Verben wie sagen, hoffen, wissen, glauben.' }] },
  { titel: 'Vier Möglichkeiten', exponate: [{ typ: 'bild', svg: ddArten, text: 'Drei Mal **das**, nur einmal **dass**. Tipp: «dass» steht fast immer nach einem Komma – aber nicht jedes Wort nach einem Komma ist «dass» (Das Velo, **das** dort steht).' }] }
]};

/* i oder ie */
const ieLaenge = svg(640, 230,
  t(160, 30, 'kurzes i → i', 18, C.tinte, 700) + t(480, 30, 'langes i → ie', 18, C.tinte, 700) +
  [['K', 'i', 'nd'], ['B', 'i', 'ld'], ['f', 'i', 'nden']].map(([a, b, c], k) => wort(110, 80 + k * 50, [[a, 0], [b, 1], [c, 0]]) + `<rect x="190" y="${64 + k * 50}" width="24" height="12" rx="6" fill="${C.gold}"/>`).join('') +
  [['Sp', 'ie', 'gel'], ['v', 'ie', 'l'], ['l', 'ie', 'gen']].map(([a, b, c], k) => wort(430, 80 + k * 50, [[a, 0], [b, 1], [c, 0]]) + `<rect x="520" y="${64 + k * 50}" width="80" height="12" rx="6" fill="${C.gold}"/>`).join('') +
  `<path d="M320 15V195" stroke="#ccc" stroke-width="2"/>` + t(320, 222, 'Der gelbe Balken zeigt, wie lange du das i sprichst.', 13, C.grau),
  'Kurzes i und langes i im Vergleich');
const ieAusnahmen = svg(640, 200,
  box(10, 10, 300, 180, C.hell) + t(160, 40, 'langes i ohne e', 16, C.tinte, 700) +
  ['mir · dir · wir', 'Kino · Tiger · Igel', 'Maschine · Biber', 'Krokodil · Benzin'].map((w, k) => t(160, 75 + k * 32, w, 18, C.tinte, 600)).join('') +
  box(330, 10, 300, 180, C.hell) + t(480, 40, 'mit ih', 16, C.tinte, 700) +
  ['ihm · ihn', 'ihr · ihnen', 'ihre · ihrem'].map((w, k) => t(480, 80 + k * 36, w, 18, C.rot, 600)).join('') + t(480, 180, 'nur bei Pronomen!', 13, C.grau),
  'Ausnahmen beim langen i');
/* s oder ss */
const ssProbe = svg(640, 230,
  t(160, 30, 'weich, summend → s', 17, C.tinte, 700) + t(480, 30, 'scharf, zischend → ss', 17, C.tinte, 700) +
  [['Gras', 'Gräser'], ['Haus', 'Häuser'], ['Preis', 'Preise']].map(([a, b], k) => wort(80, 85 + k * 50, [[a.slice(0, -1), 0], ['s', 1]], 22) + pfeil(118, 78 + k * 50, 168, 78 + k * 50, C.grau) + wort(235, 85 + k * 50, [[b.replace(/s(e|er)$/, ''), 0], ['s', 1], [b.match(/s(e|er)$/)[1], 0]], 22)).join('') +
  [['Fuss', 'Füsse'], ['heiss', 'heisser'], ['Gruss', 'Grüsse']].map(([a, b], k) => wort(400, 85 + k * 50, [[a.slice(0, -2), 0], ['ss', 1]], 22) + pfeil(445, 78 + k * 50, 495, 78 + k * 50, C.grau) + wort(565, 85 + k * 50, [[b.replace(/ss(e|er)$/, ''), 0], ['ss', 1], [b.match(/ss(e|er)$/)[1], 0]], 22)).join('') +
  `<path d="M320 15V195" stroke="#ccc" stroke-width="2"/>` + t(320, 222, 'Verlängere das Wort (Mehrzahl, Steigerung) und hör genau hin.', 13, C.grau),
  'Verlängerungsprobe für s und ss');
const ssKurz = svg(640, 150,
  box(10, 10, 620, 130, C.hell) + t(320, 42, 'Kurzer Vokal → meistens ss', 17, C.tinte, 700) +
  [['Fl', 'u', 'ss'], ['W', 'a', 'sser'], ['k', 'ü', 'ssen'], ['e', '', 'ssen']].map(([a, b, c], k) => wort(95 + k * 150, 95, [[a, 0], [b, 0], [c.slice(0, 2), 1], [c.slice(2), 0]], 26)).join('') +
  t(320, 128, 'Ausnahmen: der Bus, die Ananas, der Globus, das Zeugnis (aber: die Zeugnisse)', 13, C.grau),
  'Nach kurzem Vokal steht ss');
/* Dehnungs-h */
const hWoerter = svg(640, 230,
  t(320, 28, 'Das Dehnungs-h steht oft vor l, m, n, r', 17, C.tinte, 700) +
  [['l', 'Za', 'l'], ['m', 'ne', 'men'], ['n', 'So', 'n'], ['r', 'U', 'r']].map(([b, a, c], k) => box(15 + k * 155, 45, 145, 100, C.hell) + t(87 + k * 155, 70, `vor ${b}`, 14, C.grau) + wort(87 + k * 155, 115, [[a, 0], ['h', 1], [c, 0]], 28)).join('') +
  box(15, 160, 610, 60, '#fff', C.gold) + t(320, 185, 'Langer Vokal ohne h – auch das gibt es oft:', 14, C.grau) + t(320, 208, 'Tal · Name · Schule · Plan · Krone · Schal · Ware', 17, C.tinte, 600),
  'Wörter mit und ohne Dehnungs-h');
const hSilbe = svg(640, 150,
  box(10, 10, 300, 130, C.hell) + t(160, 40, 'Dehnungs-h (stumm)', 16, C.tinte, 700) + wort(160, 90, [['Za', 0], ['h', 1], ['n', 0]], 28) + t(160, 125, 'Das h hört man nicht.', 13, C.grau) +
  box(330, 10, 300, 130, C.hell) + t(480, 40, 'silbentrennendes h', 16, C.tinte, 700) + wort(480, 90, [['ge', 0], ['-', 0], ['h', 1], ['en', 0]], 28) + t(480, 125, 'Bei langsamem Sprechen hört man es.', 13, C.grau),
  'Dehnungs-h und silbentrennendes h');
weitere.einleitung = { titel: 'Weitere Rechtschreibregeln', text: 'Hier übst du drei typische Stolpersteine. Fast immer hilft dasselbe: das Wort langsam sprechen und genau hinhören, ob der Vokal kurz oder lang ist.', tabs: [
  { titel: 'i oder ie', exponate: [
    { typ: 'bild', svg: ieLaenge, text: 'Hörst du ein **langes i**, schreibst du meistens **ie**. Ein **kurzes i** schreibst du mit **i**. Auch die Verben auf **-ieren** haben ie: spazieren, telefonieren.' },
    { typ: 'bild', svg: ieAusnahmen, text: 'Diese **Ausnahmen** musst du dir merken.' }
  ]},
  { titel: 's oder ss', exponate: [
    { typ: 'bild', svg: ssKurz, text: 'In der Schweiz gibt es **kein ß** – wir schreiben immer **ss**.' },
    { typ: 'bild', svg: ssProbe, text: 'Bei langem Vokal oder nach **ei, au, eu** hilft die **Verlängerungsprobe**.' }
  ]},
  { titel: 'Dehnungs-h', exponate: [
    { typ: 'bild', svg: hWoerter, text: 'Das **Dehnungs-h** zeigt einen langen Vokal an. Weil es viele Wörter **ohne h** gibt, musst du dir die Wörter merken. Die **Wortfamilie** hilft: fahren → Fahrer, Fahrt.' },
    { typ: 'bild', svg: hSilbe, text: 'Nicht verwechseln: Das **silbentrennende h** steht zwischen zwei Vokalen (gehen, sehen, Schuhe).' }
  ]}
]};
})();
