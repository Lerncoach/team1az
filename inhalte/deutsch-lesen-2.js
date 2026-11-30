/* ZoPAmP – Deutsch › Lesen › Niveau 2 (Mittel)
   Eigene Texte. Personen in Geschichten sind erfunden. */
(() => {
const L = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'lesen', niveau: 2, ...a });

L({
  id: 'de-lesen-2-sport', vorwissenBild: { src: 'assets/lesen/muskelkater.jpg', alt: 'Ein junger Mann hält sich mit schmerzverzerrtem Gesicht den Oberarm.' }, thema: 'Sport', titel: 'Muskelkater: Was wirklich dahintersteckt', art: 'Sachtext', vorwissen: 'Muskelkater',
  lesetext: { titel: 'Muskelkater: Was wirklich dahintersteckt', absaetze: [
    'Gestern zum ersten Mal Ski gefahren, heute tut jeder Schritt weh: Fast alle kennen dieses Gefühl. Muskelkater entsteht vor allem dann, wenn man eine Bewegung macht, die der Körper nicht gewohnt ist, oder wenn man sich zu stark anstrengt.',
    'Lange glaubte man, Muskelkater entstehe durch Milchsäure, die sich im Muskel sammelt. Diese Erklärung gilt heute als widerlegt. Die Milchsäure ist nämlich schon wenige Stunden nach dem Sport wieder abgebaut, der Muskelkater kommt aber erst später.',
    'Heute weiss man: Beim Muskelkater entstehen winzige Risse in den Muskelfasern. Der Körper repariert diese Mikroverletzungen. Dabei entstehen kleine Entzündungen und Schwellungen, und genau die spüren wir als Schmerz. Der Muskelkater beginnt meist 12 bis 24 Stunden nach dem Training und ist nach ein bis drei Tagen am stärksten. Nach etwa einer Woche ist er in der Regel verschwunden.',
    'Besonders stark wird der Muskelkater bei Bewegungen, bei denen der Muskel bremsen muss. Das ist zum Beispiel beim Bergabgehen oder beim Treppensteigen nach unten der Fall. Darum haben viele Wanderer nach dem Abstieg mehr Muskelkater als nach dem Aufstieg.',
    'Was hilft? Leichte Bewegung wie Spazieren oder lockeres Velofahren fördert die Durchblutung. Auch Wärme, zum Beispiel ein warmes Bad, tut gut. Dehnen hilft dagegen kaum. Wer starke Schmerzen hat, sollte den Muskel schonen und nicht wieder voll trainieren, sonst können grössere Verletzungen entstehen.',
    'Die gute Nachricht: Der Körper passt sich an. Wer regelmässig trainiert und die Belastung langsam steigert, bekommt deutlich seltener Muskelkater.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Welche frühere Erklärung für Muskelkater gilt heute als widerlegt?', optionen: ['*Muskelkater entsteht durch Milchsäure.', 'Muskelkater entsteht durch kleine Risse in den Muskelfasern.', 'Muskelkater entsteht durch zu wenig Wasser.', 'Muskelkater entsteht durch Kälte.'] },
    { typ: 'single', frage: 'Mit welchem Argument wird die Milchsäure-Theorie widerlegt?', optionen: ['*Die Milchsäure ist nach wenigen Stunden abgebaut, der Muskelkater kommt aber später.', 'Milchsäure gibt es im Körper gar nicht.', 'Milchsäure macht keine Schmerzen.', 'Nur Profisportler haben Milchsäure.'] },
    { typ: 'luecke', frage: 'Ergänze die Angaben aus Abschnitt 3.', text: 'Muskelkater beginnt meist [[12]] bis 24 Stunden nach dem Training. Am stärksten ist er nach ein bis [[drei/3]] Tagen. Nach etwa einer [[Woche]] ist er verschwunden.' },
    { typ: 'reihenfolge', frage: 'Wie entsteht der Schmerz? Ordne.', items: ['Man macht eine ungewohnte Bewegung.', 'In den Muskelfasern entstehen winzige Risse.', 'Der Körper repariert die Mikroverletzungen.', 'Kleine Entzündungen und Schwellungen entstehen.', 'Wir spüren Schmerzen.'] },
    { typ: 'single', frage: 'Warum haben Wanderer nach dem Abstieg oft mehr Muskelkater?', optionen: ['*Beim Bergabgehen muss der Muskel bremsen.', 'Der Abstieg ist länger.', 'Beim Abstieg ist es wärmer.', 'Man geht beim Abstieg schneller.'] },
    { typ: 'zuordnen', frage: 'Was hilft bei Muskelkater – und was nicht?', paare: [['Leichte Bewegung', 'hilft, fördert die Durchblutung'], ['Warmes Bad', 'hilft, Wärme tut gut'], ['Dehnen', 'hilft kaum'], ['Voll trainieren trotz starker Schmerzen', 'gefährlich, grössere Verletzungen möglich']] },
    { typ: 'offen', frage: 'Was ist «die gute Nachricht» im letzten Abschnitt? Erkläre sie.', muster: 'Der Körper passt sich an: Wer regelmässig trainiert und die Belastung langsam steigert, bekommt seltener Muskelkater.', stichworte: [['anpass', 'passt sich', 'gewohn', 'gewöhn'], ['regelmass', 'langsam', 'steiger', 'oft trainier']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-mode', vorwissenBild: { src: 'assets/lesen/jeans.jpg', alt: 'Sechs Personen in weiten Hosen, die meisten in Jeans, manche mit grossen Rissen.' }, thema: 'Mode & Beauty', titel: 'Die Reise einer Jeans', art: 'Sachtext', vorwissen: 'Fast Fashion und Jeans',
  lesetext: { titel: 'Die Reise einer Jeans', untertitel: 'Warum billige Mode teuer sein kann', absaetze: [
    'Eine Jeans gehört für viele zur Grundausstattung im Kleiderschrank. Doch bevor sie im Laden hängt, hat sie oft eine weite Reise hinter sich. Die Baumwolle wird zum Beispiel in Indien oder den USA angebaut, in China zu Stoff verarbeitet, in Bangladesch genäht und schliesslich in Europa verkauft. Insgesamt kann eine Jeans so Tausende Kilometer zurücklegen.',
    'Besonders viel Wasser braucht der Anbau der Baumwolle. Wie viel genau, hängt davon ab, wo und wie sie angebaut wird. Häufig wird geschätzt, dass für eine einzige Jeans rund 8000 Liter Wasser nötig sind. Dazu kommen Farbstoffe und Chemikalien, die beim Färben und Bearbeiten des Stoffes eingesetzt werden. Wenn das Abwasser nicht gereinigt wird, gelangen sie in Flüsse.',
    'Ein weiteres Problem sind die Arbeitsbedingungen. In manchen Fabriken arbeiten die Näherinnen sehr lange für einen Lohn, der kaum zum Leben reicht.',
    'Dass Kleider trotzdem so günstig sind, hat mit «Fast Fashion» zu tun. So nennt man ein Geschäftsmodell, bei dem Modeketten sehr schnell neue Kollektionen herausbringen, manchmal alle paar Wochen. Die Kleider sollen billig sein und nur kurz getragen werden. Laut Schätzungen hat sich die weltweite Kleiderproduktion zwischen 2000 und 2014 ungefähr verdoppelt.',
    'Was kann man selbst tun? Die einfachste Antwort lautet: weniger kaufen und länger tragen. Wer Kleider pflegt, flickt oder Second Hand kauft, schont die Umwelt. Auch das Waschen bei niedrigen Temperaturen spart Energie. Und wer etwas Neues kauft, kann auf Labels achten, die faire Arbeitsbedingungen und umweltfreundlichere Herstellung versprechen.'
  ]},
  fragen: [
    { typ: 'zuordnen', frage: 'Wo passiert laut dem Beispiel in Abschnitt 1 was?', paare: [['Indien oder USA', 'Baumwolle wird angebaut'], ['China', 'Baumwolle wird zu Stoff verarbeitet'], ['Bangladesch', 'Die Jeans wird genäht'], ['Europa', 'Die Jeans wird verkauft']] },
    { typ: 'zahl', frage: 'Wie viele Liter Wasser sind laut häufiger Schätzung für eine Jeans nötig?', antwort: 8000, einheit: 'Liter' },
    { typ: 'single', frage: 'Warum sagt der Text «häufig wird geschätzt» und nennt keine genaue Zahl?', optionen: ['*Der Wasserverbrauch hängt davon ab, wo und wie die Baumwolle angebaut wird.', 'Niemand hat das je untersucht.', 'Die Zahl ist geheim.', 'Jede Jeans braucht genau gleich viel Wasser.'] },
    { typ: 'luecke', frage: 'Erkläre «Fast Fashion» mit Wörtern aus dem Text.', text: 'Modeketten bringen sehr schnell neue [[Kollektionen/Kollektion]] heraus. Die Kleider sollen [[billig/günstig]] sein und nur kurz [[getragen]] werden.' },
    { typ: 'multi', frage: 'Welche Probleme der Jeans-Herstellung nennt der Text?', optionen: ['*Hoher Wasserverbrauch', '*Chemikalien im Abwasser', '*Schlechte Arbeitsbedingungen', 'Zu wenig Baumwolle auf der Welt', 'Zu teure Transporte'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
      ['Die Kleiderproduktion hat sich zwischen 2000 und 2014 ungefähr verdoppelt.', true],
      ['Laut Text sollte man auf neue Kleider ganz verzichten.', false, 'Man soll weniger kaufen; wer kauft, kann auf Labels achten.'],
      ['Waschen bei niedrigen Temperaturen spart Energie.', true]
    ]},
    { typ: 'offen', frage: 'Erkläre den Untertitel «Warum billige Mode teuer sein kann».', zeilen: 4, muster: 'Die Kleider sind im Laden billig, aber Umwelt und Menschen bezahlen einen hohen Preis: viel Wasser, Chemikalien in Flüssen und schlechte Löhne.', stichworte: [['umwelt', 'wasser', 'chemikal', 'fluss'], ['arbeit', 'lohn', 'naherin', 'menschen']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-gaming', vorwissenBild: { src: 'assets/lesen/tetris.svg', alt: 'Ein Tetris-Spielfeld mit farbigen Blöcken und einem fallenden Spielstein.' }, thema: 'Gaming', titel: 'Tetris: Das Spiel aus Moskau', art: 'Sachtext', vorwissen: 'Tetris',
  lesetext: { titel: 'Tetris: Das Spiel aus Moskau', absaetze: [
    'Es ist eines der bekanntesten Videospiele der Welt, dabei besteht es nur aus fallenden Steinen. Die Geschichte von Tetris beginnt 1984 in Moskau, der Hauptstadt der damaligen Sowjetunion.',
    'Der Computerwissenschaftler Alexei Paschitnow arbeitete an der Akademie der Wissenschaften. Eigentlich sollte er dort neue Computer testen. In seiner Freizeit programmierte er kleine Spiele. Inspiriert wurde er von einem Legespiel, bei dem man Figuren aus Quadraten zu Formen zusammensetzt.',
    'Der Name Tetris setzt sich aus zwei Wörtern zusammen. «Tetra» ist griechisch und bedeutet «vier», denn jeder Stein besteht aus vier Quadraten. Der Rest des Namens stammt von Tennis, Paschitnows Lieblingssport.',
    'Das Spielprinzip ist einfach: Sieben verschiedene Steine fallen von oben herab. Man kann sie drehen und verschieben. Ist eine Reihe lückenlos gefüllt, verschwindet sie. Das Spiel endet, wenn die Steine bis ganz nach oben gestapelt sind. Weil die Steine mit der Zeit immer schneller fallen, wird es immer schwieriger.',
    'Damals gehörten Erfindungen in der Sowjetunion dem Staat. Paschitnow verdiente deshalb zunächst nichts an seinem Spiel, obwohl es sich über Freunde und Kollegen schnell verbreitete. Weltberühmt wurde Tetris 1989, als es zusammen mit dem tragbaren Game Boy verkauft wurde. Erst viele Jahre später erhielt Paschitnow die Rechte an seinem Spiel und verdiente daran.',
    'Bis heute wird Tetris gespielt, auf Handys, Konsolen und sogar in Meisterschaften. Manche Forschende meinen, dass das Spiel das räumliche Denken trainieren kann.'
  ]},
  fragen: [
    { typ: 'luecke', frage: 'Ergänze die Fakten.', text: 'Tetris wurde [[1984]] in [[Moskau]] erfunden. Der Erfinder heisst Alexei [[Paschitnow]].' },
    { typ: 'zuordnen', frage: 'Woher kommt der Name «Tetris»?', paare: [['Tetra', 'griechisch für «vier»'], ['-is', 'von Tennis, dem Lieblingssport des Erfinders']] },
    { typ: 'single', frage: 'Warum passt «Tetra» zum Spiel?', optionen: ['*Jeder Stein besteht aus vier Quadraten.', 'Es gibt vier Level.', 'Man spielt zu viert.', 'Das Spiel hat vier Farben.'] },
    { typ: 'zahl', frage: 'Wie viele verschiedene Steine gibt es im Spiel?', antwort: 7 },
    { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
      ['Paschitnow sollte an der Akademie eigentlich Spiele entwickeln.', false, 'Er sollte neue Computer testen; die Spiele programmierte er in der Freizeit.'],
      ['Eine lückenlos gefüllte Reihe verschwindet.', true],
      ['Paschitnow wurde mit Tetris sofort reich.', false, 'Erfindungen gehörten dem Staat; er verdiente erst viele Jahre später daran.']
    ]},
    { typ: 'single', frage: 'Was machte Tetris 1989 weltberühmt?', optionen: ['*Es wurde zusammen mit dem Game Boy verkauft.', 'Es gewann einen Preis.', 'Es kam ins Fernsehen.', 'Es wurde verfilmt.'] },
    { typ: 'offen', frage: 'Warum wird das Spiel mit der Zeit schwieriger? Und wann endet es?', muster: 'Die Steine fallen immer schneller. Das Spiel endet, wenn die Steine bis ganz nach oben gestapelt sind.', stichworte: [['schneller'], ['oben', 'gestapelt', 'voll']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-natur', vorwissenBild: { src: 'assets/lesen/biene.jpg', alt: 'Eine Honigbiene fliegt auf eine blühende Rosmarinpflanze zu.' }, thema: 'Natur & Tiere', titel: 'Tanzen statt reden', art: 'Sachtext', vorwissen: 'Bienen',
  lesetext: { titel: 'Tanzen statt reden', untertitel: 'Wie Honigbienen einander den Weg zeigen', absaetze: [
    'Eine Honigbiene hat eine Wiese voller Blumen entdeckt, zwei Kilometer vom Bienenstock entfernt. Wie kann sie den anderen Bienen erklären, wo diese Wiese liegt? Bienen können nicht sprechen, aber sie können tanzen.',
    'Herausgefunden hat das der österreichische Forscher Karl von Frisch. Er beobachtete jahrzehntelang Bienen und entschlüsselte ihre «Tanzsprache». Für seine Forschung erhielt er 1973 den Nobelpreis.',
    'Liegt das Futter nahe beim Stock, tanzt die Biene einen Rundtanz. Sie läuft im Kreis, einmal nach links, einmal nach rechts. Das bedeutet: «Futter in der Nähe, sucht in der Umgebung!» Die anderen Bienen riechen am Duft, der an der Tänzerin haftet, welche Blüten sie suchen müssen.',
    'Liegt das Futter weiter weg, tanzt die Biene den Schwänzeltanz. Dabei läuft sie ein Stück geradeaus und wackelt kräftig mit dem Hinterleib. Dann läuft sie im Bogen zurück und beginnt von vorn. Der Tanz findet auf den senkrechten Waben im dunklen Stock statt.',
    'Das Geniale: Die Richtung des geraden Laufs zeigt die Richtung zum Futter. Läuft die Biene senkrecht nach oben, heisst das: «Fliegt direkt in Richtung Sonne!» Läuft sie zum Beispiel etwas nach rechts geneigt, liegt das Futter um den gleichen Winkel rechts von der Sonne. Und wie weit ist es? Das zeigt die Dauer des Schwänzelns: Je länger die Biene wackelt, desto weiter entfernt liegt das Futter.',
    'Die anderen Bienen folgen der Tänzerin dicht und spüren ihre Bewegungen. Dann fliegen sie los und finden die Blumenwiese oft erstaunlich genau.'
  ]},
  fragen: [
    { typ: 'luecke', frage: 'Ergänze.', text: 'Die Tanzsprache der Bienen entschlüsselte der Forscher Karl von [[Frisch]]. Er bekam dafür [[1973]] den [[Nobelpreis]].' },
    { typ: 'zuordnen', frage: 'Welcher Tanz bedeutet was?', paare: [['Rundtanz', 'Das Futter liegt in der Nähe.'], ['Schwänzeltanz', 'Das Futter liegt weiter weg.']] },
    { typ: 'single', frage: 'Woher wissen die Bienen beim Rundtanz, welche Blüten sie suchen müssen?', optionen: ['*Am Duft, der an der Tänzerin haftet', 'An der Farbe der Tänzerin', 'Am Summen der Tänzerin', 'Sie wissen es nicht.'] },
    { typ: 'zuordnen', frage: 'Was zeigt welcher Teil des Schwänzeltanzes?', paare: [['Richtung des geraden Laufs', 'Richtung zum Futter im Verhältnis zur Sonne'], ['Dauer des Schwänzelns', 'Entfernung zum Futter']] },
    { typ: 'single', frage: 'Eine Biene läuft beim Schwänzeltanz senkrecht nach oben. Was bedeutet das?', optionen: ['*Direkt in Richtung Sonne fliegen', 'Direkt von der Sonne weg fliegen', 'Nach oben in den Himmel fliegen', 'Im Stock bleiben'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
      ['Je kürzer die Biene schwänzelt, desto weiter weg liegt das Futter.', false, 'Je länger sie schwänzelt, desto weiter weg liegt es.'],
      ['Der Schwänzeltanz findet auf den senkrechten Waben im dunklen Stock statt.', true],
      ['Karl von Frisch beobachtete die Bienen nur wenige Wochen lang.', false, 'Er beobachtete sie jahrzehntelang.']
    ]},
    { typ: 'offen', frage: 'Wie können die anderen Bienen den Tanz im dunklen Stock «lesen»? Erkläre mit Abschnitt 6.', muster: 'Sie folgen der Tänzerin dicht und spüren ihre Bewegungen.', stichworte: [['folgen', 'dicht', 'nah'], ['spuren', 'fuhlen', 'tasten']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-technik', vorwissenBild: { src: 'assets/lesen/handyantenne.jpg', alt: 'Ein Mast mit Handyantennen steht hinter Büschen auf einem Feld.' }, thema: 'Technik', titel: 'Wie weiss mein Handy, wo ich bin?', art: 'Sachtext', vorwissen: 'GPS und Navigation',
  lesetext: { titel: 'Wie weiss mein Handy, wo ich bin?', absaetze: [
    'Karten-App öffnen, und schon zeigt ein blauer Punkt, wo man steht, oft auf wenige Meter genau. Möglich macht das ein Netz aus Satelliten, die die Erde umkreisen. Das bekannteste System heisst GPS. Es gehört den USA und besteht aus rund 30 Satelliten. Europa hat ein eigenes System namens Galileo.',
    'Die Satelliten fliegen in etwa 20 000 Kilometern Höhe. Jeder von ihnen sendet ununterbrochen ein Funksignal aus. Darin steht vereinfacht: «Ich bin Satellit Nummer so und so, ich bin gerade hier, und es ist genau so spät.» Für diese genaue Zeitangabe haben die Satelliten Atomuhren an Bord, die extrem präzise sind.',
    'Das Handy empfängt diese Signale. Weil die Signale eine kleine Zeit unterwegs sind, kommen sie etwas verspätet an. Aus dieser Verspätung berechnet das Handy, wie weit es von jedem Satelliten entfernt ist. Kennt es die Entfernung zu mehreren Satelliten, kann es seinen Standort ausrechnen. Man braucht dafür die Signale von mindestens vier Satelliten: Drei sind nötig für die Position, der vierte hilft, die Uhr im Handy zu korrigieren, die viel ungenauer ist als eine Atomuhr.',
    'Wichtig zu wissen: Das Handy sendet dabei nichts an die Satelliten. Es empfängt nur. Die Satelliten wissen also nicht, wo du bist. Aber Apps auf deinem Handy können deinen Standort speichern und weitergeben, wenn du es erlaubst.',
    'In Gebäuden oder engen Strassen funktioniert GPS schlechter, weil Mauern die Signale abschwächen. Dann helfen WLAN-Netze und Handyantennen in der Nähe, den Standort trotzdem zu bestimmen.'
  ]},
  fragen: [
    { typ: 'luecke', frage: 'Ergänze die Fakten.', text: 'GPS gehört den [[USA/Vereinigten Staaten]] und besteht aus rund [[30/dreissig]] Satelliten. Das europäische System heisst [[Galileo]]. Die Satelliten fliegen in etwa [[20000/20 000/20\'000/zwanzigtausend]] Kilometern Höhe.' },
    { typ: 'multi', frage: 'Was steht vereinfacht im Signal eines Satelliten?', optionen: ['*Welcher Satellit es ist', '*Wo der Satellit gerade ist', '*Die genaue Uhrzeit', 'Wo das Handy ist', 'Wie das Wetter ist'] },
    { typ: 'reihenfolge', frage: 'Wie bestimmt das Handy seinen Standort? Ordne.', items: ['Satelliten senden Signale mit genauer Uhrzeit.', 'Das Handy empfängt die Signale etwas verspätet.', 'Aus der Verspätung berechnet es die Entfernung zu jedem Satelliten.', 'Aus mehreren Entfernungen rechnet es den Standort aus.'] },
    { typ: 'zahl', frage: 'Von wie vielen Satelliten braucht das Handy mindestens Signale?', antwort: 4 },
    { typ: 'single', frage: 'Wozu braucht es den vierten Satelliten?', optionen: ['*Um die ungenaue Uhr im Handy zu korrigieren', 'Als Ersatz, falls einer ausfällt', 'Um die Höhe über Meer zu messen', 'Um das Signal zu verstärken'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
      ['Die Satelliten wissen, wo sich dein Handy befindet.', false, 'Das Handy empfängt nur und sendet nichts an die Satelliten.'],
      ['Apps können deinen Standort weitergeben, wenn du es erlaubst.', true],
      ['In Gebäuden funktioniert GPS besser als im Freien.', false, 'Mauern schwächen die Signale ab.']
    ]},
    { typ: 'offen', frage: 'Wie bestimmt das Handy den Standort, wenn GPS in einem Gebäude schlecht funktioniert?', muster: 'Es nutzt WLAN-Netze und Handyantennen in der Nähe.', stichworte: [['wlan', 'wifi'], ['antenne', 'mobilfunk', 'handyantenne']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-internet', vorwissenBild: { src: 'assets/lesen/cybermobbing.png', alt: 'Piktogramm: Auf einem Bildschirm bedroht eine Figur eine andere, die die Hände hebt.' }, thema: 'Internet & Social Media', titel: 'Wenn der Chat zur Falle wird', art: 'Ratgeber', vorwissen: 'Cybermobbing',
  lesetext: { titel: 'Wenn der Chat zur Falle wird', untertitel: 'Cybermobbing erkennen und handeln', absaetze: [
    'Gemeine Kommentare unter einem Foto, eine Gruppe, in der über jemanden gelästert wird, ein peinliches Video, das ohne Erlaubnis geteilt wird: Wenn jemand über das Internet absichtlich und wiederholt fertiggemacht wird, spricht man von Cybermobbing.',
    'Cybermobbing ist oft noch belastender als Mobbing auf dem Pausenplatz. Es hört nämlich nicht auf, wenn die Schule vorbei ist. Das Handy ist immer dabei, auch abends im Bett. Ausserdem sehen oft sehr viele Menschen zu, und einmal verbreitete Inhalte lassen sich kaum mehr ganz löschen. Manchmal wissen die Betroffenen nicht einmal, wer dahintersteckt.',
    'Was können Betroffene tun? Erstens: nicht zurückschlagen. Wer selbst gemein antwortet, macht die Situation meist schlimmer. Zweitens: Beweise sichern. Screenshots mit Datum und Namen sind wichtig, falls man später Hilfe holt. Drittens: Die Personen blockieren und die Beiträge bei der Plattform melden. Und viertens, das Wichtigste: mit jemandem reden, dem man vertraut, zum Beispiel mit Eltern, einer Lehrperson oder der Schulsozialarbeit.',
    'Wer mit niemandem aus dem Umfeld sprechen möchte, kann sich auch an die Beratung 147 von Pro Juventute wenden. Sie ist für Kinder und Jugendliche gratis und vertraulich, per Telefon, SMS oder Chat.',
    'Auch Zuschauerinnen und Zuschauer haben eine wichtige Rolle. Wer gemeine Beiträge liked oder weiterleitet, macht mit. Wer dagegen der betroffenen Person schreibt, dass sie nicht allein ist, oder die Beiträge meldet, kann viel bewirken.',
    'Übrigens: Auch wenn es im Internet passiert, ist nicht alles erlaubt. Drohungen, Erpressung oder das Verbreiten von Nacktbildern können strafbar sein.'
  ]},
  fragen: [
    { typ: 'multi', frage: 'Welche Beispiele für Cybermobbing nennt Abschnitt 1?', optionen: ['*Gemeine Kommentare unter einem Foto', '*Eine Gruppe, in der über jemanden gelästert wird', '*Ein peinliches Video ohne Erlaubnis teilen', 'Eine Freundschaftsanfrage ablehnen', 'Einen Streit im Schulzimmer'] },
    { typ: 'single', frage: 'Welche zwei Merkmale gehören laut Abschnitt 1 zur Definition von Cybermobbing?', optionen: ['*Absichtlich und wiederholt', 'Laut und öffentlich', 'Anonym und einmalig', 'Lustig und harmlos'] },
    { typ: 'multi', frage: 'Warum ist Cybermobbing oft belastender als Mobbing auf dem Pausenplatz?', optionen: ['*Es hört nach der Schule nicht auf.', '*Oft sehen sehr viele Menschen zu.', '*Inhalte lassen sich kaum ganz löschen.', '*Manchmal weiss man nicht, wer dahintersteckt.', 'Es ist immer strafbar.'] },
    { typ: 'reihenfolge', frage: 'Bringe die vier Tipps in die Reihenfolge, in der sie im Text stehen.', items: ['Nicht zurückschlagen', 'Beweise sichern', 'Blockieren und melden', 'Mit einer Vertrauensperson reden'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Die Beratung von Pro Juventute hat die Nummer [[147]]. Sie ist gratis und [[vertraulich]] und funktioniert per Telefon, SMS oder [[Chat]].' },
    { typ: 'zuordnen', frage: 'Was bewirkt das Verhalten der Zuschauenden?', paare: [['Gemeine Beiträge liken oder weiterleiten', 'Man macht beim Mobbing mit.'], ['Der betroffenen Person schreiben', 'Sie merkt, dass sie nicht allein ist.'], ['Beiträge melden', 'Die Plattform kann sie entfernen.']] },
    { typ: 'offen', frage: 'Warum ist es wichtig, Screenshots zu machen, bevor man blockiert oder meldet?', zeilen: 3, muster: 'Screenshots mit Datum und Namen sind Beweise. Man braucht sie, wenn man später Hilfe holt – sonst sind die Inhalte vielleicht gelöscht.', stichworte: [['beweis'], ['hilfe', 'spater', 'zeigen', 'geloscht']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-2-geschichte', vorwissenBild: { src: 'assets/lesen/ausflug-museum.jpg', alt: 'Eine grosse Schülergruppe sitzt auf einem Ausflug in einem Museum zwischen riesigen Tierskeletten.' }, thema: 'Geschichten', titel: 'Funkloch', art: 'Kurzgeschichte', vorwissen: 'Klassenlager ohne Handy',
  lesetext: { titel: 'Funkloch', absaetze: [
    '«Kein Netz», sagte Mira und hielt ihr Handy in die Luft. Sie drehte sich einmal um sich selbst. «Hier gibt es echt null Empfang.» Die Klasse 2b war gerade im Lagerhaus angekommen, einem alten Bauernhaus am Ende eines Tals. Fünf Tage Klassenlager lagen vor ihnen.',
    'Herr Sutter grinste. «Willkommen im Funkloch. Wer telefonieren muss, kann das Festnetz in der Küche benutzen.» Ein Raunen ging durch die Gruppe. Ein Festnetz? Manche wussten nicht einmal, wie man so ein Telefon bedient.',
    'Der erste Abend war seltsam. Nach dem Essen sassen alle im Aufenthaltsraum und wussten nicht recht, was sie tun sollten. Mira zog immer wieder ihr Handy aus der Tasche, nur um es gleich wieder wegzustecken. Es fühlte sich an, als würde ihr etwas fehlen.',
    'Dann holte Leandro ein altes Kartenspiel aus einem Schrank. «Kennt jemand Jass?», fragte er. Zwei Mädchen meldeten sich, die anderen lachten. Eine Stunde später sassen zwölf Leute um zwei Tische und stritten lautstark darüber, wer welchen Trumpf ausgespielt hatte.',
    'Am dritten Tag bemerkte Mira, dass sie ihr Handy seit dem Frühstück nicht mehr angeschaut hatte. Sie hatte mit Selin, mit der sie in der Schule kaum ein Wort sprach, eine Hütte aus Ästen gebaut. Am Abend hatten sie zu viert Sterne beobachtet. So viele Sterne hatte Mira noch nie gesehen.',
    'Am letzten Morgen, im Bus zurück in die Stadt, kam irgendwo in einer Kurve plötzlich wieder Netz. Die Handys vibrierten und piepten, eins nach dem anderen. Achtundvierzig neue Nachrichten, las Mira. Sie öffnete keine einzige. Stattdessen drehte sie sich zu Selin um. «Spielen wir nächste Woche wieder Jass?»'
  ]},
  fragen: [
    { typ: 'single', frage: 'Wo spielt die Geschichte?', optionen: ['*In einem Lagerhaus am Ende eines Tals', 'In einem Hotel in der Stadt', 'In der Schule', 'Auf einem Campingplatz am See'] },
    { typ: 'single', frage: 'Was meint Herr Sutter mit «Funkloch»?', optionen: ['*Einen Ort ohne Handyempfang', 'Ein Loch im Dach', 'Einen kaputten Funk', 'Eine Höhle in der Nähe'] },
    { typ: 'zuordnen', frage: 'Wie verändert sich Mira? Ordne die Situationen ihrem Verhalten zu.', paare: [['Ankunft', 'Sie sucht mit dem Handy in der Luft nach Netz.'], ['Erster Abend', 'Sie zieht immer wieder das Handy hervor.'], ['Dritter Tag', 'Sie hat das Handy seit dem Frühstück nicht angeschaut.'], ['Rückfahrt im Bus', 'Sie öffnet keine Nachricht und spricht mit Selin.']] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Leandro findet ein altes [[Kartenspiel/Jass]] in einem Schrank. Mira baut mit [[Selin]] eine Hütte aus Ästen. Im Bus hat Mira [[48/achtundvierzig]] neue Nachrichten.' },
    { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
      ['Mira und Selin waren schon vor dem Lager gute Freundinnen.', false, 'In der Schule sprach Mira kaum ein Wort mit Selin.'],
      ['Am ersten Abend wussten viele nicht recht, was sie tun sollten.', true],
      ['Mira liest im Bus sofort alle Nachrichten.', false, 'Sie öffnet keine einzige.']
    ]},
    { typ: 'single', frage: 'Was zeigt Miras Frage am Schluss: «Spielen wir nächste Woche wieder Jass?»', optionen: ['*Die Freundschaft und die Erlebnisse ohne Handy sind ihr jetzt wichtiger.', 'Sie will beim Jassen gewinnen.', 'Sie hat Langeweile im Bus.', 'Sie mag Selin nicht.'] },
    { typ: 'offen', frage: 'Was ist die Botschaft der Geschichte? Begründe mit einer Stelle aus dem Text.', zeilen: 4, muster: 'Ohne Handy erlebt man mehr und findet neue Freundschaften, z. B. baut Mira mit Selin eine Hütte und beobachtet Sterne; am Schluss sind ihr die Nachrichten egal.', stichworte: [['ohne handy', 'kein netz', 'handy', 'offline'], ['freund', 'gemeinsam', 'erleb', 'zusammen'], ['selin', 'jass', 'sterne', 'hutte', 'nachrichten']], punkte: 3 }
  ]
});
})();
