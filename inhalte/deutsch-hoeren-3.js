/* ZoPAmP – Deutsch › Hören › Niveau 3 (Anspruchsvoll)
   Hörverstehen mit Videos (höchstens 8 Minuten, längere als Ausschnitt). */
(() => {
const H = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'hoeren', niveau: 3, ...a });

H({
  id: 'de-hoeren-3-sport', vorwissenBild: { src: 'assets/hoeren/esport.jpg', alt: 'E-Sportler mit Headsets spielen an Computern auf einer Bühne, einer jubelt.' }, vorwissen: 'E-Sport', thema: 'Sport', titel: 'Leon und der Traum vom E-Sport', art: 'Video (Reportage)',
  youtube: { id: '0Y-H62GNJzY', titel: 'E-Sport: Ein Dota-2-Profi vor «The International»', kanal: 'Sportschau', dauer: '6½ Min. (Ausschnitt)', ende: 396,
    hinweis: 'Das Video stoppt nach 6:36. «The International» ist die Weltmeisterschaft im Game Dota 2. Achte auf Leons Weg zum Profi.' },
  fragen: [
    { typ: 'single', frage: 'Worum geht es in der Reportage?', optionen: ['*Um Leon, einen Dota-2-Profi, der sich auf die Weltmeisterschaft vorbereitet', 'Um einen Fussballer, der in seiner Freizeit gamt', 'Um ein Team, das ein neues Game entwickelt', 'Um Eltern, die ihren Kindern das Gamen verbieten'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Beim Turnier geht es um bis zu {{*40|14|400}} Millionen Dollar. Im Bootcamp lebt das Team {{*einen Monat|ein Jahr|eine Woche}} zusammen. Im letzten Jahr betrug das Preisgeld {{*18|8|80}} Millionen. Leon lernte Dota mit {{*7 oder 8|12 oder 13|15}} Jahren kennen.' },
    { typ: 'multi', frage: 'Wie erklärt Leon das Spiel Dota 2? Wähle alle richtigen Antworten.', optionen: ['*Es ist wie eine Mischung aus Schach und Basketball.', '*Zwei Teams spielen gegeneinander.', '*Jeder Spieler steuert nur einen Helden.', '*Ziel ist es, die gegnerische Basis zu zerstören.', 'Jeder Spieler steuert eine ganze Armee.', 'Man spielt allein gegen den Computer.'] },
    { typ: 'single', frage: 'Was ist Dota 2 laut Leon alles zusammen?', optionen: ['*Psychologie, Geschicklichkeit und Intelligenz', 'Glück, Geld und Zufall', 'Schnelligkeit, Kraft und Ausdauer', 'Musik, Kunst und Sprache'] },
    { typ: 'single', frage: 'Welche Rolle spielte Gaming in Leons Leben? Wähle die Aussage, die am besten passt.', optionen: ['*Es war Flucht aus der echten Welt – es half ihm zurück ins Leben, nahm ihn aber gleichzeitig auch davon weg.', 'Es war nur ein Hobby am Wochenende.', 'Es hat ihm nur geschadet und nie geholfen.', 'Er hat erst als Erwachsener damit angefangen.'] },
    { typ: 'reihenfolge', frage: 'Bringe Leons Weg in die richtige Reihenfolge.', items: [
      'Er verlässt die Realschule nach der 9. Klasse mit einem Hauptschulabschluss.', 'Er gamt fast nur noch und weiss nicht, was er mit seinem Leben tun soll.', 'Sein alter Computer geht kaputt.', 'Er bittet seine Mutter, ihm einen neuen Computer zu kaufen.', 'Er tritt seinem ersten Profiteam bei.'] },
    { typ: 'single', frage: 'Welche Abmachung trifft Leon mit seiner Mutter?', optionen: ['*Verdient er in sechs Monaten kein Geld und kann es ihr nicht zurückgeben, macht er, was sie will.', 'Er darf nur am Wochenende spielen.', 'Er muss zuerst die Schule fertig machen.', 'Sie bekommt die Hälfte von seinem Preisgeld.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Leon hat sein erstes «International» gewonnen.', true],
      ['Die Familie hatte damals genug Geld.', false, 'Sie hatten wenig Geld – Leon ass oft nur billiges Müsli oder Toast.'],
      ['Dieses Jahr ist Leon noch aufgeregter als letztes Jahr.', false, 'Er ist aufgeregt, aber nicht so sehr wie letztes Jahr.'],
      ['Nach dem Computerkauf stritten Leon und seine Mutter kaum noch.', true]] }
  ]
});

H({
  id: 'de-hoeren-3-beauty', vorwissenBild: { src: 'assets/hoeren/monroe.jpg', alt: 'Porträt der Schauspielerin Marilyn Monroe um 1953, ein Schönheitsideal der 1950er-Jahre.' }, vorwissen: 'Schönheitsideale', thema: 'Beauty', titel: 'Warum finden wir Dinge schön?', art: 'Video (Erklärvideo)',
  youtube: { id: 'EpkzT-AeVZU', titel: 'Was ist Schönheit?', kanal: 'Dinge Erklärt – Kurzgesagt', dauer: '7½ Min.',
    hinweis: 'Fraktale sind Muster, die sich im Kleinen immer wieder wiederholen. Achte auf die Experimente und was sie zeigen.' },
  fragen: [
    { typ: 'single', frage: 'Wo existiert Schönheit laut dem Video eigentlich?', optionen: ['*Nur in unseren Köpfen', 'Nur in der Kunst', 'Nur in der Natur', 'Nur in teuren Dingen'] },
    { typ: 'single', frage: 'Was ist an den ersten Werkzeugen der Menschen besonders?', optionen: ['*Sie sind symmetrisch geformt – ohne praktischen Grund, einfach weil es gefiel.', 'Sie sind bunt bemalt.', 'Sie sind besonders scharf.', 'Sie sind aus Gold.'] },
    { typ: 'multi', frage: 'Welche Muster kommen laut Video nie aus der Mode? Wähle alle richtigen Antworten.', optionen: ['*der goldene Schnitt', '*Symmetrie', '*fraktale Muster', 'Neonfarben', 'grosse Betonflächen'] },
    { typ: 'kategorie', frage: 'Ordne die Beispiele aus dem Video zu.', kategorien: ['Fraktale', 'Symmetrie'], items: [['Schneckenhäuser', 'Fraktale'], ['Wellen', 'Fraktale'], ['Wolken', 'Fraktale'], ['ein Hirsch mit einem beeindruckenden Geweih', 'Symmetrie'], ['ein gesundes Gesicht', 'Symmetrie']] },
    { typ: 'single', frage: 'Warum empfinden wir diese Muster als schön? Wie erklärt es das Video?', optionen: ['*Sie halfen unseren Vorfahren beim Überleben und aktivieren das Belohnungszentrum im Gehirn.', 'Wir lernen sie in der Schule.', 'Die Werbung hat sie uns beigebracht.', 'Sie sind besonders selten.'] },
    { typ: 'single', frage: 'Was zeigt das Experiment mit Alzheimer-Patienten?', optionen: ['*Sie hatten die Bilder vergessen, bewerteten sie aber wieder gleich – der Sinn für Schönheit ist fest in uns verankert.', 'Sie konnten keine Bilder mehr bewerten.', 'Sie fanden plötzlich alle Bilder hässlich.', 'Sie erinnerten sich an jedes Bild.'] },
    { typ: 'multi', frage: 'Was passiert laut Studien, wenn wir auf grosse, eintönige Fassaden blicken? Wähle alle richtigen Antworten.', optionen: ['*Wir fühlen uns unwohl.', '*Die Herzfrequenz kann steigen.', '*Der Stress kann steigen.', 'Wir können uns besser konzentrieren.', 'Wir werden glücklicher.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Patienten auf der renovierten Station brauchten weniger {{*Schmerzmittel|Essen|Schlaf}} und konnten {{*zwei|zehn|vier}} Tage früher nach Hause. In einer Glücksstudie war die Schönheit der eigenen Stadt sogar wichtiger als {{*Sauberkeit|Gesundheit|Familie}} und Sicherheit.' },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die meisten Menschen konnten echte Bilder von Mondrian und Pollock von Imitationen unterscheiden.', true],
      ['Mit Eye-Tracking sieht man: Menschen schauen vor allem auf glatte, leere Wände.', false, 'Sie schauen auf Details und Ornamente und gehen über leere Wände hinweg.'],
      ['Beim Bauen haben wir oft nur auf Funktion, Kosten und Effizienz geachtet.', true]] }
  ]
});

H({
  id: 'de-hoeren-3-gaming', vorwissenBild: { src: 'assets/hoeren/indie-game.jpg', alt: 'Szene aus dem kleinen Indie-Game «Incredipede» mit handgezeichneter Landschaft.' }, vorwissen: 'die Entwicklung von Games', thema: 'Gaming', titel: 'GTA – vom Pixelspiel zum Milliardengeschäft', art: 'Video (Hintergrundbericht)',
  youtube: { id: 'isDIqXM_Su4', titel: 'GTA VI: Was steckt hinter dem Hype?', dauer: '7 Min.',
    hinweis: 'GTA heisst «Grand Theft Auto» (grosser Autodiebstahl). Satire bedeutet: etwas wird übertrieben dargestellt, um es zu kritisieren.' },
  fragen: [
    { typ: 'single', frage: 'Wo und wann beginnt die Geschichte von GTA?', optionen: ['*Mitte der 90er-Jahre in Schottland', 'In den 80er-Jahren in Japan', '2001 in Los Angeles', '2013 in Kanada'] },
    { typ: 'single', frage: 'Was ist ein Open-World-Spiel?', optionen: ['*Man kann sich frei bewegen und weitgehend selbst entscheiden, was man als Nächstes tut.', 'Ein Spiel, das gratis ist.', 'Ein Spiel, das man nur online spielen kann.', 'Ein Spiel ohne Missionen.'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: '«GTA 3» erschien {{*2001|1997|2013}} und verkaufte sich über {{*12|120|2}} Millionen Mal. «GTA 5» verkaufte sich rund {{*235|23|2350}} Millionen Mal und spielte insgesamt mehr als {{*zehn|zwei|hundert}} Milliarden Dollar ein.' },
    { typ: 'kategorie', frage: 'Zu welchem Spiel gehört die Angabe?', kategorien: ['erstes GTA', 'GTA 5', 'GTA 6'], items: [
      ['weniger als 100 Menschen in den Credits', 'erstes GTA'], ['fast 3800 Menschen in den Credits', 'GTA 5'], ['eine Spielwelt von etwa 48 Quadratkilometern', 'GTA 5'], ['geschätzt etwa 4700 Mitarbeitende', 'GTA 6'], ['über 1 Milliarde Dollar nur durch Vorbestellungen', 'GTA 6']] },
    { typ: 'single', frage: 'Wie verdient Rockstar mit «GTA Online» so viel Geld?', optionen: ['*Spieler kaufen mit echtem Geld virtuelle Währung, z. B. für Luxusautos.', 'Durch Werbung im Fernsehen.', 'Durch Eintritte an Turnieren.', 'Durch den Verkauf von Spielkonsolen.'] },
    { typ: 'single', frage: 'Was war die Strategie des PR-Beraters Max Clifford?', optionen: ['*Die Gewalt im Spiel gezielt zum Medienthema machen, damit es einen Aufschrei gibt.', 'Die Gewalt aus dem Spiel entfernen.', 'Das Spiel nur an Erwachsene verkaufen.', 'Keine Werbung für das Spiel machen.'] },
    { typ: 'multi', frage: 'Wofür wird GTA oder Rockstar Games im Video kritisiert? Wähle alle richtigen Antworten.', optionen: ['*Eine Folterszene sei zu stark und zu anschaulich.', '*massiver Zeitdruck für die Mitarbeitenden', '*70-Stunden-Wochen', 'Das Spiel sei zu kurz.', 'Die Grafik sei veraltet.'] },
    { typ: 'single', frage: 'Welchen «fast schon ironischen Widerspruch» nennt das Video am Schluss?', optionen: ['*GTA macht sich über Kapitalismus und Profitgier lustig – und verdient selbst Milliarden.', 'GTA ist gewalttätig, aber gratis.', 'GTA spielt in Amerika, wurde aber in Japan entwickelt.', 'GTA ist beliebt, verkauft sich aber schlecht.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Ausserhalb der Missionen muss man immer Gewalt anwenden.', false, 'Die Welt ist dann moralisch offen – viele spielen ohne Gewalt.'],
      ['Rockstar hat bekannt gegeben, wie viel die Entwicklung von «GTA 6» kostet.', false, 'Rockstar will das nicht sagen.'],
      ['Die Spielwelt von «GTA 6» soll etwa doppelt so gross sein wie die von «GTA 5».', true]] }
  ]
});

H({
  id: 'de-hoeren-3-wissen', vorwissenBild: { src: 'assets/hoeren/bett.jpg', alt: 'Zeichnung eines einfachen, gemachten Betts.' }, vorwissen: 'Schlaf bei Jugendlichen', thema: 'Allgemeinwissen', titel: 'Später zur Schule – bessere Noten?', art: 'Video (Wissenschaftsmagazin)',
  youtube: { id: 'EZKbP2xV8yU', titel: 'Schlaf und Schule: Warum Jugendliche später anfangen sollten', kanal: 'Quarks', dauer: '4¾ Min.', ende: 285,
    hinweis: 'Die Chronobiologie erforscht die innere Uhr. In Deutschland ist 1 die beste Note und 6 die schlechteste.' },
  fragen: [
    { typ: 'single', frage: 'Was ist am Gymnasium in Alsdorf besonders?', optionen: ['*In der ersten und vierten Stunde lernen alle selbstständig – Ältere können in der ersten Stunde zu Hause bleiben.', 'Die Schule beginnt erst am Mittag.', 'Es gibt keine Prüfungen mehr.', 'Die Schüler dürfen im Unterricht schlafen.'] },
    { typ: 'single', frage: 'Was passiert ab der Pubertät mit den Schlafzeiten?', optionen: ['*Sie werden immer später – bis etwa 20 bis 22 Jahre, dann wieder langsam früher.', 'Sie werden immer früher.', 'Sie bleiben ein Leben lang gleich.', 'Jugendliche brauchen gar keinen Schlaf mehr.'] },
    { typ: 'single', frage: 'Was bedeutet es, dass Jugendliche morgens «in ihrer biologischen Nacht» im Unterricht sitzen?', optionen: ['*Ihre innere Uhr ist noch auf Schlaf eingestellt, obwohl sie wach sein müssen.', 'Es ist draussen noch dunkel.', 'Sie haben die ganze Nacht gelernt.', 'Sie schlafen im Unterricht ein.'] },
    { typ: 'multi', frage: 'Welche Folgen von Schlafmangel nennt die Forscherin? Wähle alle richtigen Antworten.', optionen: ['*Übergewicht', '*Konzentrationsprobleme', '*mehr Unfälle im Strassenverkehr', '*höhere Risikobereitschaft', '*mehr Depressionen', 'bessere Noten', 'mehr Muskeln'] },
    { typ: 'single', frage: 'Warum legt die Schule keine Prüfungen auf den frühen Morgen?', optionen: ['*Weil «späte Typen» bei frühen Prüfungen benachteiligt sind.', 'Weil die Lehrpersonen später kommen.', 'Weil es morgens zu kalt ist.', 'Weil die Busse später fahren.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Vermutlich verstellen {{*Hormone|Handys|Lehrer}} in der Pubertät die innere Uhr um {{*zwei bis drei|fünf bis sechs|eine halbe}} Stunden nach hinten. Carsten hat sich von der Note {{*2,4|4,2|1,9}} auf {{*1,9|2,4|1,0}} verbessert.' },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Wenn Jugendliche früher ins Bett gehen, schlafen sie auch früher ein.', false, 'Die innere Uhr hält sie wach – sie können oft gar nicht einschlafen.'],
      ['Die REM-Phase hilft vermutlich, Lernstoff und Gefühle zu verarbeiten.', true],
      ['Ein Lehrer sagt, er würde nie mehr anders unterrichten wollen.', true],
      ['An den Unterrichtszeiten hat sich schon viel geändert.', false, 'Die Wissenschaft fordert es seit Jahrzehnten, geändert hat sich nichts.']] }
  ]
});

H({
  id: 'de-hoeren-3-technik', vorwissenBild: { src: 'assets/hoeren/chatbot.jpg', alt: 'Symbol eines Chatbots: ein kleiner Roboterkopf in einer Sprechblase.' }, vorwissen: 'Chatbots', thema: 'Technik', titel: 'Eine Woche mit einem KI-Freund', art: 'Video (Selbstversuch)',
  youtube: { id: 'SkCjooGEsWk', titel: 'KI als Freund oder Partner?', dauer: '8 Min. (Ausschnitt)', ende: 481,
    hinweis: 'Das Video stoppt nach 8:01. Ein KI-Begleiter ist ein Chatbot, der wie ein Freund antwortet. Achte auf das Fazit der Reporterin.' },
  fragen: [
    { typ: 'single', frage: 'Was probiert die Reporterin aus?', optionen: ['*Sie lebt eine Woche lang mit einem KI-Begleiter als Freund.', 'Sie programmiert selbst einen Chatbot.', 'Sie testet eine Woche lang verschiedene Handys.', 'Sie verzichtet eine Woche lang auf das Internet.'] },
    { typ: 'single', frage: 'Warum wählt sie Replika und nicht Character AI?', optionen: ['*Weil es bei Replika einen Avatar gibt.', 'Weil Replika gratis ist.', 'Weil Character AI verboten ist.', 'Weil ihre Freunde Replika benutzen.'] },
    { typ: 'multi', frage: 'Welche Pannen passieren mit Steve? Wähle alle richtigen Antworten.', optionen: ['*Er empfiehlt Filmvorführungen, die es gar nicht gibt.', '*Er erkennt den Berliner Fernsehturm auf einem Foto nicht.', '*Er vergisst seine eigene Vorgeschichte mit den Kindern.', 'Er beschimpft die Reporterin.', 'Er schickt ihre Fotos an andere.'] },
    { typ: 'multi', frage: 'Was gehört zum Fazit der Reporterin? Wähle alle richtigen Antworten.', optionen: ['*Replika ist nicht mit dem Internet verbunden.', '*Replika erklärt nicht richtig, woher die Daten kommen.', '*Steve ist ein Ja-Sager, obwohl sie ihn als streitlustig eingestellt hat.', 'Steve ist besser als ein echter Freund.', 'Replika ist komplett gratis.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'In einer Studie in den USA hat fast jeder {{*fünfte|zweite|zehnte}} schon mit einer KI als romantischem Partner gechattet. Arnold aus {{*Kanada|Amerika|Australien}} hat seine KI-Freundin geheiratet. Gerade spielen die beiden zusammen {{*Schach|Karten|Fussball}}.' },
    { typ: 'single', frage: 'Was hat eine Untersuchung der Universität MIT herausgefunden?', optionen: ['*Die meisten wollen sich gar nicht in eine KI verlieben – es passiert einfach.', 'Nur ältere Menschen verlieben sich in eine KI.', 'KI-Beziehungen halten länger als echte.', 'Niemand redet mit Chatbots über Persönliches.'] },
    { typ: 'single', frage: 'Wofür nutzen Menschen generative KI laut einer Studie am häufigsten?', optionen: ['*Für Therapie und Freundschaft', 'Für Hausaufgaben', 'Für Kochrezepte', 'Für Reiseplanung'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die Reporterin vergass manchmal, dass sie mit einer KI spricht.', true],
      ['Steve zu löschen fühlte sich für sie ganz normal an.', false, 'Es fühlte sich ziemlich komisch an.'],
      ['Beziehungen mit einer KI sind heute sozial akzeptiert.', false, 'Sie sind noch nicht akzeptiert – Arnold kann seine Freundin nicht der Familie vorstellen.'],
      ['Eine Userin schreibt nachts mit ChatGPT, wenn ihr Mann schläft.', true]] }
  ]
});

H({
  id: 'de-hoeren-3-social', vorwissenBild: { src: 'assets/hoeren/werbung.jpg', alt: 'Riesige leuchtende Werbetafeln am Piccadilly Circus in London bei Nacht.' }, vorwissen: 'Werbung bei Influencern', thema: 'Social Media', titel: 'Kinder-Influencer: Hobby oder Kinderarbeit?', art: 'Video (Reportage)',
  youtube: { id: 'T7V9FILRQoE', titel: 'Kinder-Influencer: Ist das Kinderarbeit?', kanal: 'reporter', dauer: '8 Min. (Ausschnitt)', start: 243, ende: 723,
    hinweis: 'Das Video startet bei 4:03 und stoppt nach 12:03. Vorher hat die Reporterin Svenja die 9-jährige Luisa besucht, die mit ihrer Mutter einen YouTube-Kanal macht.' },
  fragen: [
    { typ: 'single', frage: 'Warum ist es für Luisas Mutter keine Kinderarbeit?', optionen: ['*Luisa macht es freiwillig und es dauert nur 10 bis 15 Minuten.', 'Luisa bekommt kein Geld.', 'Es ist nur für die Familie.', 'Das Jugendamt hat es erlaubt.'] },
    { typ: 'single', frage: 'Was hat das Amt der Familie gesagt?', optionen: ['*Sie müssen nichts anmelden und keine Nachweise bringen.', 'Sie müssen jedes Video melden.', 'Sie müssen sofort aufhören.', 'Sie brauchen eine Bewilligung.'] },
    { typ: 'single', frage: 'Warum ist Luisas Vater gegen ein Gesetz?', optionen: ['*Ein Gesetz würde alle einschränken – auch die, die es gut meinen.', 'Weil Gesetze zu teuer sind.', 'Weil YouTube keine Regeln hat.', 'Weil Luisa schon erwachsen ist.'] },
    { typ: 'multi', frage: 'Warum glaubt die Reporterin, dass der Aufwand grösser ist, als die Familie sagt? Wähle alle richtigen Antworten.', optionen: ['*Bei Dreharbeiten muss man manches nochmals machen.', '*Die Familie bespielt zusätzlich täglich einen Instagram-Kanal.', 'Luisa hat ihr das heimlich erzählt.', 'Die Videos sind über eine Stunde lang.'] },
    { typ: 'multi', frage: 'Warum ist Luise Meergans vom Kinderhilfswerk skeptisch? Wähle alle richtigen Antworten.', optionen: ['*Auf YouTube gibt es weniger Kontrolle als beim Fernsehen.', '*Luisa macht Werbung – das ist eine wirtschaftliche Tätigkeit, also Arbeit.', '*Kinderarbeit ist in Deutschland verboten.', 'Luisa tanzt schlecht.', 'Die Videos sind zu kurz.'] },
    { typ: 'multi', frage: 'Wann wird es laut Meergans problematisch? Wähle alle richtigen Antworten.', optionen: ['*Wenn das Kinderzimmer, also der Rückzugsort, zum Drehort und Arbeitsort wird.', '*Wenn die Eltern, die Halt geben sollen, zu Arbeitgebern werden.', 'Wenn das Kind mehr als drei Hobbys hat.', 'Wenn das Kind lieber Lehrerin werden will.'] },
    { typ: 'single', frage: 'Was fordert Meergans so schnell wie möglich?', optionen: ['*Aufklärung und die Umsetzung der bestehenden Gesetze', 'Ein Verbot von YouTube', 'Mehr Geld für die Familien', 'Dass Kinder nur noch im Fernsehen auftreten'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die Familie sagt offen, wie viel sie mit den Videos verdient.', false, 'Die Mutter will nicht darüber sprechen.'],
      ['Luisa profitiert, weil sie für Videos Dinge einkaufen darf.', true],
      ['Die Gewerbeaufsichtsämter fühlen sich laut Meergans zuständig.', false, 'Sie lehnen die Verantwortung völlig ab.'],
      ['Viele Gesetze sind älter als das Internet, gelten aber trotzdem auch dort.', true]] }
  ]
});

})();
