/* ZoPAmP – Deutsch › Hören › Niveau 4 (Profi)
   Hörverstehen mit längeren Videos (etwa 10 Minuten, längere als Ausschnitt). */
(() => {
const H = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'hoeren', niveau: 4, ...a });

H({
  id: 'de-hoeren-4-sport', vorwissenBild: { src: 'assets/hoeren/eiskunstlauf.jpg', alt: 'Eine junge Eiskunstläuferin an den Olympischen Jugendspielen 2020 in Lausanne.' }, vorwissen: 'Leistungssport bei Jugendlichen', thema: 'Sport', titel: 'Ohne Eltern keine Karriere?', art: 'Video (Reportage)',
  youtube: { id: '80pfeL07_Dw', titel: 'Eltern im Leistungssport', kanal: 'BR24', dauer: '10½ Min. (Ausschnitt)', start: 35, ende: 668,
    hinweis: 'Das Video läuft von 0:35 bis 11:08. Du lernst zwei junge Leistungssportler kennen: Alex (Fussball) und Lotte (Schwimmen). Halte auseinander, wer was sagt.' },
  fragen: [
    { typ: 'single', frage: 'Welche Frage steht im Zentrum der Reportage?', optionen: ['*Welche Rolle die Eltern für junge Leistungssportler spielen', 'Wie man Profifussballer wird', 'Ob Schwimmen gesünder ist als Fussball', 'Wie viel Geld junge Sportler verdienen'] },
    { typ: 'kategorie', frage: 'Gehört die Aussage zu Alex oder zu Lotte?', kategorien: ['Alex', 'Lotte'], items: [
      ['ist 17 und neu in der U19-Mannschaft', 'Alex'], ['zog mit 15 von Fürth nach Unterhaching', 'Alex'], ['muss eine wichtige Matheprüfung schreiben', 'Alex'], ['wartete nach einer Handverletzung bis in die Nacht allein im Spital', 'Alex'],
      ['ist 13 und trainiert achtmal pro Woche', 'Lotte'], ['nennt ihre Eltern «meine Sekretäre»', 'Lotte'], ['hat mit fünf Jahren mit dem Leistungssport angefangen', 'Lotte']] },
    { typ: 'luecke', frage: 'Ergänze die Angaben zu Alex’ Mutter Claudia.', text: 'Claudia war selbst Leistungssportlerin und {{*15|5|50}} Mal Deutsche Meisterin. Mit {{*14|18|10}} Jahren zog sie ins Sportinternat nach {{*Hannover|München|Berlin}}. Beim letzten Spiel ihres Sohnes war sie vor {{*sechs|zwei|zehn}} Wochen.' },
    { typ: 'single', frage: 'Welche Haltung vertritt Hermann Hummels, der Vater von Weltmeister Mats Hummels?', optionen: ['*Eltern sollen unterstützen, aber nicht versuchen, ihre eigene Geschichte durch das Kind zu schreiben.', 'Eltern sollen ihr Kind möglichst streng antreiben.', 'Eltern sollen sich ganz aus dem Sport heraushalten.', 'Eltern sollen selbst Trainer ihres Kindes werden.'] },
    { typ: 'multi', frage: 'Was macht Lottes Mutter Olga an einem normalen Morgen? Wähle alle richtigen Antworten.', optionen: ['*Sie steht meist um 4.30 Uhr auf.', '*Sie schaut Wetter, Stau und Nachrichten nach.', '*Sie macht das Frühstück und packt das Mittagessen ein.', '*Sie fragt manchmal noch Vokabeln ab.', 'Sie trainiert selbst im Schwimmbad.', 'Sie geht danach wieder schlafen.'] },
    { typ: 'single', frage: 'Was hat Olga laut der Sportpsychologin «alles richtig gemacht»?', optionen: ['*Sie unterstützt Lotte in deren eigenen Zielen und verzichtet darauf, ihr Kind immer sehen zu wollen.', 'Sie begleitet Lotte zu jedem Training.', 'Sie hat Lotte zum Schwimmen gezwungen.', 'Sie hat ihren eigenen Beruf aufgegeben.'] },
    { typ: 'single', frage: 'Was wurde Alex nach dem langen Abend im Spital klar?', optionen: ['*Dass er jetzt wirklich auf sich allein gestellt ist', 'Dass er mit Fussball aufhören will', 'Dass er wieder nach Hause ziehen will', 'Dass seine Hand gebrochen ist'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Claudia hat ihren Sohn selbst entscheiden lassen, wohin er geht.', true],
      ['Alex’ Mannschaft gewinnt das Spiel am Sonntag.', false, 'In der 88. Minute führt der Gegner – herausgekommen ist nichts.'],
      ['Olga sagt, sie vermisse eigentlich nichts, weil Lotte aufblühe.', true],
      ['Laut der Expertin sollte die Familie den Leistungsgedanken zu Hause auch einmal ruhen lassen.', true]] }
  ]
});

H({
  id: 'de-hoeren-4-beauty', vorwissen: 'Körperideale im Fitnessstudio', thema: 'Beauty', titel: 'Nie zufrieden: Muskeln und Selbstbild', art: 'Video (Reportage)',
  youtube: { id: 'fIn0XXovRzg', titel: 'Bodybuilding: Wann ist zu viel Training zu viel?', kanal: 'reporter', dauer: '9½ Min. (Ausschnitt)', ende: 580,
    hinweis: 'Das Video stoppt nach 9:40. Anabolika sind verbotene Mittel für schnelleres Muskelwachstum («stoffen»). Achte auf den Unterschied zwischen Andreas und dem Experten.' },
  fragen: [
    { typ: 'single', frage: 'Was ist Andreas’ grosses Ziel?', optionen: ['*Ein Oberarmumfang von 45 Zentimetern', 'Ein Profivertrag im Fussball', '100 Kilo beim Bankdrücken', 'Ein eigener Fitness-Kanal'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Andreas ist {{*17|21|15}} Jahre alt und trainiert von Montag bis {{*Samstag|Freitag|Sonntag}}. Eine Trainingseinheit dauert {{*zwei|vier|eine}} Stunden. Er isst etwa {{*4000|2000|8000}} Kalorien am Tag.' },
    { typ: 'single', frage: 'Was gefällt Andreas am Krafttraining besser als am Fussball?', optionen: ['*Man sieht die Veränderungen am eigenen Körper.', 'Man ist nicht allein.', 'Es ist günstiger.', 'Man kann Turniere gewinnen.'] },
    { typ: 'single', frage: 'Wie steht Andreas zu Anabolika?', optionen: ['*Im Moment nicht – er ist zu jung. Er würde es nur tun, wenn er in den Profibereich wollte.', 'Er nimmt sie schon regelmässig.', 'Er lehnt sie für immer ab.', 'Er weiss nicht, was das ist.'] },
    { typ: 'single', frage: 'Was erschreckt den Reporter an Andreas?', optionen: ['*Andreas ist nicht stolz auf seine Muskeln, sondern denkt vor allem daran, wie weit er noch vom Ideal entfernt ist.', 'Andreas trainiert viel zu wenig.', 'Andreas trinkt viel Alkohol.', 'Andreas will mit dem Training aufhören.'] },
    { typ: 'single', frage: 'Was versteht man unter dem «Adonis-Komplex» (Muskeldysmorphie)?', optionen: ['*Man hält sich für zu dünn, obwohl man viel muskulöser ist als die meisten.', 'Man trainiert nur einen einzigen Muskel.', 'Man hat Angst vor dem Fitnessstudio.', 'Man isst zu wenig Eiweiss.'] },
    { typ: 'multi', frage: 'Welche Gefahren beschreibt der Sportwissenschaftler Stephan Geisler? Wähle alle richtigen Antworten.', optionen: ['*ein verzerrtes Selbstbild', '*nur noch Kontakt zu Menschen in derselben «Bubble»', '*depressive Verstimmungen aus Angst, Muskeln zu verlieren', 'Man wird zu schnell zu stark.', 'Man verliert das Interesse am Essen.'] },
    { typ: 'single', frage: 'Geisler zitiert Paracelsus: «Die Dosis macht das Gift.» Was meint er damit?', optionen: ['*Sport ist gesund – wird es aber zu viel, schadet es dem Körper und der Seele.', 'Man soll Nahrungsergänzungsmittel genau dosieren.', 'Wenig Sport ist gefährlich.', 'Anabolika sind in kleinen Mengen ungefährlich.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Laut Studien hat etwa jeder fünfte regelmässige Gym-Sportler schon Anabolika genommen.', true],
      ['Geisler kennt diese Phase aus eigener Erfahrung.', true],
      ['Von der Muskeldysmorphie sind nur Männer betroffen.', false, 'Auch Frauen können betroffen sein.'],
      ['Der Reporter will das Training verteufeln.', false, 'Ihm geht es um eine Einordnung, was es mit der Psyche machen kann.'],
      ['Je mehr muskulöse Körper man auf Instagram sieht, desto kritischer wird man mit sich selbst.', true]] }
  ]
});

H({
  id: 'de-hoeren-4-gaming', vorwissenBild: { src: 'assets/hoeren/gratis-game.jpg', alt: 'Szene aus einem Gratis-Handygame: bunte Tierfiguren rennen um die Wette.' }, vorwissen: 'Gratis-Games und In-App-Käufe', thema: 'Gaming', titel: 'Die Tricks der Gratis-Games', art: 'Video (Erklärvideo)',
  youtube: { id: 'UhUzyTVpaVA', titel: 'Mikrotransaktionen: Wie Games uns abzocken', kanal: 'Simplicissimus', dauer: '9½ Min. (Ausschnitt)', start: 108, ende: 669,
    hinweis: 'Das Video läuft von 1:48 bis 11:09. Mikrotransaktionen sind kleine Käufe im Spiel. Achte auf die Fachbegriffe und was sie bedeuten.' },
  fragen: [
    { typ: 'single', frage: 'Warum sind viele Games zuerst gratis?', optionen: ['*Der Einstieg soll leicht sein – das Geld holen die Firmen später über Käufe im Spiel herein.', 'Weil die Entwicklung nichts kostet.', 'Weil der Staat die Games bezahlt.', 'Weil Werbung verboten ist.'] },
    { typ: 'single', frage: 'Warum findet das Video kaufbare Outfits wie bei «Path of Exile» «ziemlich okay»?', optionen: ['*Man weiss genau, was man kauft und was es kostet, und alle haben die gleichen Chancen.', 'Weil sie besonders günstig sind.', 'Weil sie das Spiel einfacher machen.', 'Weil man sie weiterverkaufen kann.'] },
    { typ: 'single', frage: 'Welche Frage stellen sich Entwickler laut Video heute oft?', optionen: ['*Wie muss das Spiel gebaut sein, damit es möglichst viel Geld bringt?', 'Wie wird das Spiel möglichst lustig?', 'Wie wird das Spiel möglichst kurz?', 'Wie kann man das Spiel gratis machen?'] },
    { typ: 'single', frage: 'Warum gibt es In-Game-Währungen wie Gems und Splitter?', optionen: ['*Der echte Preis in Euro wird verschleiert – so gibt man leichter Geld aus.', 'Weil Euro im Spiel verboten sind.', 'Damit Kinder rechnen lernen.', 'Damit man im Ausland spielen kann.'] },
    { typ: 'kategorie', frage: 'Ordne die Beschreibungen den Fachbegriffen zu.', kategorien: ['Pay-to-Win', 'Pay-to-Progress', 'Anchoring', 'Hot State'], items: [
      ['Wer extra bezahlt, hat im Spiel einen Vorteil.', 'Pay-to-Win'], ['Plötzlich geht alles langsam: 30 Minuten warten oder zwei Euro zahlen.', 'Pay-to-Progress'], ['Zuerst absurd hohe Preise, dann ein «günstiges» Angebot.', 'Anchoring'], ['Das Bezahlangebot kommt genau dann, wenn man am frustriertesten ist.', 'Hot State']] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'In «Pokémon UNITE» braucht man für ein voll ausgerüstetes Pokémon entweder {{*498|98|49}} Tage Spielzeit oder {{*120|12|1200}} Euro. Mit den Team-Modi macht EA fast {{*30|3|60}} Prozent seines Umsatzes.' },
    { typ: 'single', frage: 'Warum vergleicht das Video Lootboxen mit einem Spielautomaten («Einarmiger Bandit»)?', optionen: ['*Die psychologischen Mechanismen sind die gleichen, z. B. «knapp daneben» und die Illusion von Kontrolle.', 'Weil man beide nur im Casino findet.', 'Weil beide gleich aussehen.', 'Weil man bei beiden immer gewinnt.'] },
    { typ: 'single', frage: 'Was kritisiert der Forscher David Zendle an den neuen «Preview Packs»?', optionen: ['*Sie sind wohl nur ein Trick, um Regeln zu umgehen – man wettet einfach auf das nächste Pack.', 'Sie sind zu teuer.', 'Man sieht gar nichts.', 'Sie gibt es nur in Belgien.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Der Handy-Spielemarkt ist der grösste Teil der Games-Industrie.', true],
      ['Diese Geschäftsmodelle gibt es nur bei Handyspielen.', false, 'Sie erreichen längst auch Konsolen und PCs.'],
      ['Belgien hat Lootboxen verboten.', true],
      ['Bei FIFA Ultimate Team sind die richtig guten Spieler leicht zu bekommen.', false, 'Sie sind sehr selten – man muss viel spielen oder viel bezahlen.']] }
  ]
});

H({
  id: 'de-hoeren-4-wissen', vorwissenBild: { src: 'assets/hoeren/gehirn.jpg', alt: 'Ein Gehirn (von einem Schimpansen) in einem Glas in einem Museum.' }, vorwissen: 'das menschliche Gedächtnis', thema: 'Allgemeinwissen', titel: 'Wie Erinnerungen entstehen – und sich verändern', art: 'Video (Erklärvideo)',
  youtube: { id: 'Wphnald81yo', titel: 'Wie Erinnerungen funktionieren', kanal: 'Dinge Erklärt – Kurzgesagt', dauer: '7½ Min. (Ausschnitt)', start: 313, ende: 760,
    hinweis: 'Das Video startet bei 5:13 (ohne Werbung) und stoppt bei 12:40. Ein Zellverbund ist eine Gruppe von Nervenzellen, die gleichzeitig aktiv sind. Der Hippocampus ist das Erinnerungszentrum im Gehirn.' },
  fragen: [
    { typ: 'single', frage: 'Mehrere Zellverbünde kämpfen um die Vorherrschaft. Was passiert mit dem, der gewinnt?', optionen: ['*Wir nehmen ihn bewusst wahr, und das Gehirn bildet daraus eine neue Erinnerung.', 'Er wird sofort gelöscht.', 'Er wird im Schlaf vergessen.', 'Er steuert unsere Muskeln.'] },
    { typ: 'multi', frage: 'Was passiert, wenn eine neue Erinnerung entsteht? Wähle alle richtigen Antworten.', optionen: ['*Chemische Stoffe machen die Neuronen formbar.', '*Die Synapsen werden gestärkt.', '*Der Hippocampus entwirft eine Art Bauplan des Zellverbundes.', 'Es wächst eine neue Gehirnhälfte.', 'Die Erinnerung wird als Foto gespeichert.'] },
    { typ: 'single', frage: 'Warum vergessen wir das meiste, z. B. den Kaffee an einem Montag vor 43 Wochen?', optionen: ['*Die Erinnerung wird nicht verstärkt – der Zellverbund schwindet und die Synapsen werden schwächer.', 'Weil das Gehirn voll ist.', 'Weil Kaffee das Gedächtnis schwächt.', 'Weil wir alles absichtlich vergessen.'] },
    { typ: 'multi', frage: 'Was hilft einer Erinnerung, gespeichert zu werden? Wähle alle richtigen Antworten.', optionen: ['*Neuheit', '*die Erinnerung immer wieder aktivieren (wiederholen, erzählen)', '*starke Gefühle', '*genug Schlaf', 'Langeweile', 'Müdigkeit'] },
    { typ: 'single', frage: 'Warum sind viele unserer stärksten Erinnerungen voller Gefühle?', optionen: ['*Bei starken Gefühlen hält das uralte Gehirn den Moment für überlebenswichtig.', 'Weil Gefühle im Hippocampus entstehen.', 'Weil wir sie öfter fotografieren.', 'Weil sie immer lustig sind.'] },
    { typ: 'reihenfolge', frage: 'Was passiert beim Erinnern? Bringe die Schritte in die richtige Reihenfolge.', items: [
      'Ein Auslöser, z. B. ein Geruch oder ein Bild, taucht auf.', 'Der Hippocampus findet den gespeicherten Zellverbund und aktiviert ihn.', 'Die Erinnerung wird durch die Aufmerksamkeit wieder formbar wie weiches Wachs.', 'Der neue Kontext fliesst in die Erinnerung ein.', 'Die Erinnerung erstarrt in ihrer neuen Form.'] },
    { typ: 'single', frage: 'Das Video nennt es «ironisch»: Je öfter man sich erinnert, desto … Was?', optionen: ['*… weniger bleibt von der echten Erfahrung.', '… genauer wird die Erinnerung.', '… schneller vergisst man sie.', '… langweiliger wird sie.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Wenn man sich gut an etwas erinnert, ist die Erinnerung sicher richtig.', false, 'Sie kann einfach sehr stark und lebendig sein – und trotzdem falsch.'],
      ['Das Gedächtnis soll eine exakte Kopie der Welt sein.', false, 'Es wird durch neue Erfahrungen und Informationen ständig aktualisiert.'],
      ['Im Schlaf aktiviert der Hippocampus Erinnerungen immer wieder und macht sie stärker.', true],
      ['Therapie kann helfen, weil man schmerzhafte Erinnerungen in einem sicheren Umfeld verändern kann.', true]] }
  ]
});

H({
  id: 'de-hoeren-4-technik', vorwissenBild: { src: 'assets/hoeren/ki-astronaut.jpg', alt: 'Mit künstlicher Intelligenz erzeugtes Bild: ein Astronaut reitet auf einem Pferd über den Mond.', hinweis: 'Achtung: Dieses Bild ist nicht echt. Es wurde mit KI erzeugt.' }, vorwissen: 'Deepfakes', thema: 'Technik', titel: 'KI-Videos: Können wir unseren Augen noch trauen?', art: 'Video (Medienmagazin)',
  youtube: { id: 'tXsORfMcVyw', titel: 'KI-Videos überschwemmen unsere Feeds', kanal: 'ZAPP (NDR)', dauer: '10½ Min. (Ausschnitt)', ende: 633,
    hinweis: 'Das Video stoppt nach 10:33. Ein Deepfake ist ein mit KI gefälschtes Bild oder Video. Kennzeichnen heisst: klar markieren, dass etwas KI ist.' },
  fragen: [
    { typ: 'single', frage: 'Womit beginnt das Video?', optionen: ['*Mit einer KI-Version der Moderatorin', 'Mit einem Interview mit Google', 'Mit einem Unfall', 'Mit einem Will-Smith-Film'] },
    { typ: 'single', frage: 'Was zeigt der Test mit den Passantinnen und Passanten?', optionen: ['*Es ist sehr schwierig, echte und KI-Videos zu unterscheiden – viele lagen falsch.', 'Alle erkannten die KI-Videos sofort.', 'Niemand wollte mitmachen.', 'Nur ältere Menschen lagen falsch.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Rund ein {{*Viertel|Zehntel|Drittel}} der Inhalte unter den beliebtesten TikTok-Hashtags ist KI-generiert. Angefangen hat der Trend {{*2023|2013|2020}}. Auf TikTok war nur die {{*Hälfte|Mehrheit|Hundertstel}} der untersuchten KI-Videos gekennzeichnet, auf Instagram sogar nur {{*23|53|3}} Prozent.' },
    { typ: 'multi', frage: 'Woran konnte man frühere KI-Videos erkennen? Wähle alle richtigen Antworten.', optionen: ['*zu viele Finger', '*groteske Gesichter', '*seltsame Bewegungen', 'zu laute Musik', 'Schwarz-Weiss-Bilder'] },
    { typ: 'single', frage: 'Der KI-Forscher sagt, es gebe ein «Problem in beide Richtungen». Was meint er?', optionen: ['*Fakes werden geglaubt – und echte Bildbeweise kann man als «KI» abtun.', 'KI-Videos sind zu teuer und zu langsam.', 'Junge und alte Menschen verstehen KI nicht.', 'Plattformen löschen echte und falsche Videos.'] },
    { typ: 'single', frage: 'Was wurde bei den gefälschten Bildern vom Anschlag auf Trump verändert?', optionen: ['*Dem Sicherheitsteam wurde ein Lächeln ins Gesicht gesetzt – so wirkte die Szene wie gespielt.', 'Trumps Gesicht wurde ausgetauscht.', 'Das ganze Bild wurde neu erfunden.', 'Die Farben wurden verändert.'] },
    { typ: 'multi', frage: 'Was erfährt man über den KI-Creator hinter «Hakim»? Wähle alle richtigen Antworten.', optionen: ['*Er will anonym bleiben.', '*Er hat in seiner Bio geschrieben, dass Hakim ein KI-Charakter ist.', '*Er findet, KI-Creator tragen eine besondere Verantwortung.', '*Er greift Vorurteile und Stereotype mit Humor auf.', 'Er braucht für ein Video nur wenige Minuten.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Leon ist {{*31|21|41}} Jahre alt. Einen seiner Prompts zu erstellen, brauchte über {{*100|10|1000}} Stunden. In drei Monaten erreichten seine Videos fast {{*18|8|80}} Millionen Menschen.' },
    { typ: 'single', frage: 'Warum warnt der Forscher, Kennzeichnungen könnten wie Cookie-Warnungen werden?', optionen: ['*Wenn man sie einfach wegklickt, weil sie immer kommen, verpufft ihre Wirkung.', 'Weil Cookies ungesund sind.', 'Weil sie zu klein geschrieben sind.', 'Weil sie Geld kosten.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Für KI-Modelle ist es schwierig, die gleiche Figur immer wieder gleich zu erzeugen.', true],
      ['Die EU wollte ab August 2026 eine Kennzeichnungspflicht einführen.', true],
      ['Neun von zehn Nachrichten an Leon beginnen mit «Hey Hakim».', true]] }
  ]
});

H({
  id: 'de-hoeren-4-social', vorwissenBild: { src: 'assets/hoeren/social-tasten.jpg', alt: 'Eine Tastatur, auf deren Tasten die Logos verschiedener Social-Media-Apps kleben.' }, vorwissen: 'Sportlerinnen und Sportler auf Social Media', thema: 'Social Media', titel: 'Sportstars auf Instagram: echt oder inszeniert?', art: 'Video (Sportmagazin)',
  youtube: { id: 'zA5METGR6Xg', titel: 'Social Media im Sport: Fluch oder Segen?', kanal: 'sportstudio (ZDF)', dauer: '8 Min.', ende: 486,
    hinweis: 'Authentisch heisst echt, ungekünstelt. Achte darauf, welche Sportlerin und welcher Experte welche Meinung vertritt.' },
  fragen: [
    { typ: 'single', frage: 'Wozu nutzt die Turnerin Sarah Voss Social Media?', optionen: ['*Sie will ihre Fans in Training und Wettkampf mitnehmen und etwas von ihrer Persönlichkeit zeigen.', 'Nur für private Fotos mit Freunden.', 'Sie nutzt es gar nicht.', 'Um andere Sportlerinnen zu kritisieren.'] },
    { typ: 'single', frage: 'Was wünscht sich Karate-Weltmeisterin Jasmin Jüttner?', optionen: ['*Mehr Ehrlichkeit – auch zeigen, dass es manchmal schlecht läuft.', 'Mehr Werbung für ihre Sportart.', 'Ein Verbot von Instagram.', 'Mehr perfekte Bilder.'] },
    { typ: 'single', frage: 'Was sagt der Kommunikationsexperte über das «rosige Leben» der Sportler im Netz?', optionen: ['*Es ist ein Trugbild – viele müssen sich selbst vermarkten, um über die Runden zu kommen.', 'Es ist genau so, wie es aussieht.', 'Nur Fussballer haben ein rosiges Leben.', 'Sportler dürfen keine Sorgen zeigen.'] },
    { typ: 'single', frage: 'Welches Problem beschreibt Lisa Mayer?', optionen: ['*Wenn sie verletzt ist oder frei hat und die Konkurrenz beim Training sieht, setzt sie das unter Druck.', 'Sie hat zu wenige Follower.', 'Ihr Handy ist oft kaputt.', 'Sie darf nichts über ihr Training posten.'] },
    { typ: 'single', frage: 'Worauf achten manche Sponsoren laut Video mehr als auf die Leistung?', optionen: ['*Auf die Zahl der Follower, also die Reichweite', 'Auf die Medaillen', 'Auf das Alter', 'Auf die Sportart'] },
    { typ: 'single', frage: 'Was bedeutet die «Inszenierung von Authentizität»?', optionen: ['*Etwas wirkt echt und spontan, ist aber geplant – oft wegen Werbeverträgen.', 'Sportler zeigen nur ehrliche Bilder.', 'Sportler drehen Theaterstücke.', 'Fans dürfen die Posts bestimmen.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Lisa Mayer lässt auf einen Werbepost {{*zwei|fünf|keine}} normale Posts folgen. Agenturen verkaufen für ein paar Euro {{*10 000|100|1 000 000}} Likes. Ab ungefähr {{*13 000|1300|130 000}} Likes kann eine Art «Take-off» beginnen.' },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die Sporthilfe bot eine Schulung an, bei der es vor allem um Zeitmanagement ging.', true],
      ['Adidas hat vor der Kamera über die Werbeposts gesprochen.', false, 'Das Unternehmen wollte sich nicht äussern.'],
      ['Gekaufte Likes kann man von aussen leicht erkennen.', false, 'Man hat kaum eine Chance, den Betrug zu sehen.'],
      ['Likes und Zuspruch lösen Dopamin aus – Ablehnung kann deshalb heftig wirken.', true]] }
  ]
});

})();
