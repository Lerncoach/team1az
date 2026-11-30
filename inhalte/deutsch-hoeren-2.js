/* ZoPAmP – Deutsch › Hören › Niveau 2 (Mittel)
   Hörverstehen mit Videos (etwa 5 Minuten, längere als Ausschnitt). */
(() => {
const H = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'hoeren', niveau: 2, ...a });

H({
  id: 'de-hoeren-2-sport', vorwissenBild: { src: 'assets/hoeren/schiedsrichterin.jpg', alt: 'Eine Schiedsrichterin im gestreiften Shirt mit der Pfeife im Mund.' }, vorwissen: 'Schiedsrichterinnen und Schiedsrichter', thema: 'Sport', titel: 'Silas, 14, an der Pfeife', art: 'Video (Reportage)',
  youtube: { id: 'zbAcjM6Vpqc', titel: 'Junge Schiedsrichter: Silas an der Linie', kanal: 'tagesschau', dauer: '5 Min.',
    hinweis: 'Schiri ist die Kurzform von Schiedsrichter. Achte auf Silas, seinen Mentor Andreas und die Zahlen.' },
  fragen: [
    { typ: 'single', frage: 'Worum geht es in der Reportage?', optionen: ['*Um einen 14-Jährigen, der als Schiedsrichter Fussballspiele leitet', 'Um einen 14-Jährigen, der Fussballprofi werden will', 'Um einen Trainer, der eine Juniorenmannschaft betreut', 'Um einen berühmten Schiedsrichter, der aufhört'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: 'Silas ist {{*14|16|12}} Jahre alt. Die Grundausbildung zum Schiedsrichter hat er schon mit {{*12|10|14}} gemacht. Sein Mentor Andreas ist {{*41|31|51}} Jahre alt. Das Spiel endet {{*5:3|3:5|2:2}} für den Tabellenführer.' },
    { typ: 'single', frage: 'Warum hat Silas mit dem Pfeifen angefangen – und warum macht er es heute?', optionen: ['*Zuerst, um etwas Geld zu verdienen – heute aus Leidenschaft.', 'Zuerst wegen seiner Eltern – heute wegen des Geldes.', 'Zuerst wegen einer Verletzung – heute, weil er muss.', 'Zuerst aus Leidenschaft – heute nur noch wegen des Geldes.'] },
    { typ: 'multi', frage: 'Was zeichnet Silas als Talent aus? Wähle alle richtigen Antworten.', optionen: ['*gute Kommunikation', '*ein starkes Urteil', '*Durchhaltevermögen bei unbequemen Entscheidungen', 'Er ist grösser als die Spieler.', 'Er pfeift besonders laut.', 'Er kennt alle Spieler persönlich.'] },
    { typ: 'single', frage: 'Wie sprechen die jungen Schiris während des Spiels mit Andreas?', optionen: ['*Über ein Headset', 'Mit Handzeichen', 'Per Handy-Nachricht', 'Gar nicht, erst nach dem Spiel'] },
    { typ: 'single', frage: 'Warum ist Schiedsrichter-Sein laut Andreas im Moment «cool»?', optionen: ['*Weil es viele Dokumentationen über Schiedsrichter gibt und die Leute sie besser verstehen.', 'Weil Schiedsrichter sehr viel Geld verdienen.', 'Weil man dabei berühmte Spieler trifft.', 'Weil es keine Beschimpfungen mehr gibt.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Beim SV Grünweiss Brauweiler hat Fussballstar Florian Wirtz als Kind angefangen.', true],
      ['Der Deutsche Fussball-Bund meldete letzte Saison weniger Schiedsrichter.', false, 'Er meldete seit langem wieder einen Zuwachs.'],
      ['Silas nimmt die Beschimpfungen persönlich.', false, 'Er weiss, dass die Leute einfach emotional sind.'],
      ['Seine Eltern finden, Silas sei selbstsicherer geworden.', true]] }
  ]
});

H({
  id: 'de-hoeren-2-beauty', vorwissenBild: { src: 'assets/hoeren/strand.jpg', alt: 'Ein Sandstrand mit vielen Menschen in der Sonne, im Hintergrund die Golden Gate Bridge im Nebel.' }, vorwissen: 'Sonnenschutz', thema: 'Beauty', titel: 'Sonnenschutz im Test', art: 'Video (Verbrauchertest)',
  youtube: { id: 'ziR1xfvsYeM', titel: 'Sonnenschutzmittel im Test', kanal: 'Hessischer Rundfunk', dauer: '5 Min.',
    hinweis: 'Ein Weichmacher ist ein chemischer Stoff, der Kunststoffe weich macht. Achte auf die Zahlen und die Testurteile.' },
  fragen: [
    { typ: 'single', frage: 'Was wird im Video getestet?', optionen: ['*20 Sonnenschutzmittel: Sprays, Cremes und Gele', '20 Sonnenbrillen', '20 Gesichtscremes für den Winter', '20 After-Sun-Lotionen'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Die Mittel kosten zwischen {{*1,58|15,80|0,58}} und {{*42|24|12}} Euro pro 100 ml. Die Lichtschutzfaktoren reichen von {{*30|10|20}} bis 50 plus. {{*Zehn|Zwei|Alle}} Produkte enthalten den UV-Filter DHHB.' },
    { typ: 'kategorie', frage: 'Was bewirkt welche Strahlung?', kategorien: ['UVA-Strahlung', 'UVB-Strahlung'], items: [['frühzeitige Hautalterung', 'UVA-Strahlung'], ['Sonnenbrand', 'UVB-Strahlung']] },
    { typ: 'single', frage: 'In wie vielen der zehn Produkte mit DHHB wurde der Weichmacher gefunden?', optionen: ['*In 4', 'In 6', 'In allen 10', 'In keinem'] },
    { typ: 'single', frage: 'Warum bekommen die vier Produkte mit Weichmacher trotzdem «befriedigend»?', optionen: ['*Weil sie den versprochenen UV-Schutz sehr gut einhalten.', 'Weil sie sehr billig sind.', 'Weil der Weichmacher gesund ist.', 'Weil sie besonders gut riechen.'] },
    { typ: 'single', frage: 'Warum bekommen sechs Produkte das Urteil «mangelhaft»?', optionen: ['*Sie halten beim UV-Schutz nicht, was auf der Packung steht.', 'Sie enthalten alle Weichmacher.', 'Sie sind zu teuer.', 'Sie sind schlecht verpackt.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die gefundenen Weichmacher-Mengen sind laut Fachleuten ein akutes Gesundheitsrisiko.', false, 'Die Mengen sind sehr gering – es besteht kein akutes Risiko.'],
      ['Die zwei Testsieger sind Sprays und kosten wenig.', true],
      ['Teure Produkte schneiden immer besser ab.', false, 'Der Preis sagt nichts über die Qualität aus.'],
      ['Trotz aller Kritik: Sonnenschutz ist unverzichtbar.', true]] }
  ]
});

H({
  id: 'de-hoeren-2-gaming', vorwissenBild: { src: 'assets/hoeren/lootbox.jpg', alt: 'Eine geöffnete Schatztruhe, aus der leuchtende Karten, Münzen und Edelsteine fliegen.' }, vorwissen: 'Lootboxen in Games', thema: 'Gaming', titel: 'Lootboxen: Glück oder Abzocke?', art: 'Video (Fernsehbericht)',
  youtube: { id: 'XUZuf6CYumA', titel: 'Lootboxen und Extras in Games', dauer: '2½ Min.',
    hinweis: 'Achte auf Robert, die Beträge in Euro und die Länder, die genannt werden.' },
  fragen: [
    { typ: 'single', frage: 'Welches Spiel spielt Robert am liebsten?', optionen: ['*Fortnite', 'Minecraft', 'FIFA', 'Roblox'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: 'Robert ist {{*16|14|18}} Jahre alt. Das neue Outfit kostet {{*8|80|18}} Euro. Pro Jahr gibt er etwa {{*220|22|2200}} Euro für Extras aus. Mädchen spielen pro Tag knapp {{*zwei|drei|eine}} Stunden, Jungen eine {{*halbe|ganze|Viertel-}} Stunde mehr.' },
    { typ: 'single', frage: 'Was bringt das gekaufte Outfit im Spiel?', optionen: ['*Nichts fürs Spiel – man sieht nur cooler aus.', 'Man wird schneller.', 'Man bekommt mehr Leben.', 'Man kann besser zielen.'] },
    { typ: 'single', frage: 'Was ist eine Lootbox?', optionen: ['*Eine Überraschungsbox: Man gewinnt etwas Tolles – oder geht leer aus.', 'Eine Box, in der man immer das Beste bekommt.', 'Ein Paket, das per Post nach Hause kommt.', 'Ein kostenloses Geschenk zum Geburtstag.'] },
    { typ: 'multi', frage: 'In welchen Ländern sind Lootboxen verboten? Wähle alle richtigen Antworten.', optionen: ['*Belgien', '*Niederlande', 'Deutschland', 'Schweiz', 'Frankreich'] },
    { typ: 'single', frage: 'Warum sind Lootboxen laut Fachleuten gefährlich?', optionen: ['*Sie sind wie Glücksspiel und können süchtig machen.', 'Sie machen den Computer kaputt.', 'Sie sind schlecht für die Augen.', 'Sie verlangsamen das Internet.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Das Spiel kostet eigentlich nichts.', true],
      ['Jungen sind stärker gefährdet als Mädchen.', true],
      ['Robert gibt sein ganzes Taschengeld für das Spiel aus.', false, 'Er gibt nur einen Teil aus und hat sich im Griff.'],
      ['Eine Studie der Krankenkasse DAK warnt vor dem Suchtpotenzial.', true]] }
  ]
});

H({
  id: 'de-hoeren-2-wissen', vorwissenBild: { src: 'assets/hoeren/tunnel.jpg', alt: 'Eine Bahnlinie führt in einen Eisenbahntunnel in einer steilen Felswand.' }, vorwissen: 'den Gotthard-Basistunnel', thema: 'Allgemeinwissen', titel: 'Der Gotthard-Basistunnel', art: 'Video (Reportage)',
  youtube: { id: 'ZUCnu8WtNsk', titel: 'Gotthard-Basistunnel: Durchbruch durch die Alpen', dauer: '4½ Min.',
    hinweis: 'Fracht sind Güter, die transportiert werden. Achte auf Zahlen, Orte und die Ziele des Tunnels.' },
  fragen: [
    { typ: 'single', frage: 'Was ist gerade geschafft, als das Video beginnt?', optionen: ['*Das Gotthardmassiv ist durchbrochen.', 'Der erste Zug ist durch den Tunnel gefahren.', 'Ein neuer Pass ist eröffnet.', 'Ein Skigebiet ist fertig.'] },
    { typ: 'luecke', frage: 'Ergänze.', text: '{{*17|7|27}} Jahre lang haben {{*2400|240|24 000}} Menschen am Tunnel gearbeitet. Er liegt zwischen {{*Erstfeld|Andermatt|Luzern}} im Norden und {{*Bodio|Lugano|Airolo}} im Süden. Jeden Tag sollen {{*325|125|525}} Züge durch den Tunnel fahren.' },
    { typ: 'single', frage: 'Was ist das wichtigste Ziel des Tunnels?', optionen: ['*Güter von der Strasse auf die Schiene bringen – den Alpen zuliebe', 'Mehr Touristen in die Städte bringen', 'Den Autoverkehr schneller machen', 'Strom für die Schweiz erzeugen'] },
    { typ: 'single', frage: 'Was braucht es laut dem Kanton Uri noch, damit der Plan funktioniert?', optionen: ['*Die Zufahrtslinien in Deutschland und Italien', 'Eine zweite Autobahn', 'Mehr Lastwagen', 'Einen Flughafen in Uri'] },
    { typ: 'reihenfolge', frage: 'Die neue Nord-Süd-Verbindung: Bringe die Stationen von Norden nach Süden in die richtige Reihenfolge.', items: ['Häfen in Rotterdam', 'Deutschland', 'Schweiz', 'Genua in Italien'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die Bohrer stammen von einem deutschen Maschinenbauer.', true],
      ['Pro Jahr sollen 40 Millionen Tonnen Fracht per Zug transportiert werden.', true],
      ['Uri ist der wirtschaftlich stärkste Kanton der Schweiz.', false, 'Uri ist der wirtschaftlich schwächste Kanton.'],
      ['Personenzüge fahren mit bis zu 250 km/h durch den Tunnel.', true],
      ['Oben in den Bergen sind schon alle Apartments verkauft.', false, 'Erst ein Viertel ist verkauft.']] }
  ]
});

H({
  id: 'de-hoeren-2-technik', vorwissenBild: { src: 'assets/hoeren/akku.jpg', alt: 'Ein Handy mit fast leerem Akku wird an einem Kabel aufgeladen.' }, vorwissen: 'Handy-Akkus', thema: 'Technik', titel: 'Brandgefahr: Steckdosenleiste und Handy-Akku', art: 'Video (Experiment)',
  youtube: { id: 'TyncRONUsgg', titel: 'Wie gefährlich sind Mehrfachsteckdosen?', kanal: 'PUR+', dauer: '5½ Min. (Ausschnitt)', ende: 335,
    hinweis: 'Schau nur bis 5:35 (das Video stoppt dort). Achte auf die Versuche und die Tipps am Schluss jedes Versuchs.' },
  fragen: [
    { typ: 'single', frage: 'Wo finden die Versuche statt?', optionen: ['*In einem Labor für Explosions- und Brandschutz', 'In einer Küche', 'Bei der Feuerwehr', 'In einem Elektrogeschäft'] },
    { typ: 'single', frage: 'Wie viele Brände in Deutschland haben eine elektrische Ursache?', optionen: ['*Ungefähr jeder dritte', 'Fast alle', 'Jeder zehnte', 'Keiner'] },
    { typ: 'single', frage: 'Welche Geräte hängen im ersten Versuch an der Steckdosenleiste?', optionen: ['*Zwei Wasserkocher und eine Kochplatte', 'Ein Fernseher und ein Laptop', 'Drei Handyladegeräte', 'Ein Föhn und ein Staubsauger'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: 'Das Kabel erwärmt sich auf etwa {{*35|65|100}} Grad. Als Richtwert sollte man nicht mehr als {{*3500|350|35 000}} Watt an eine Leiste hängen. Der Handy-Akku fängt bei fast {{*200|50|1000}} Grad Feuer.' },
    { typ: 'single', frage: 'Was passiert, als die Steckdosenleiste mit Küchentüchern abgedeckt wird?', optionen: ['*Die Hitze kann nicht entweichen und die Tücher fangen an zu brennen.', 'Die Leiste schaltet sich automatisch aus.', 'Nichts – die Tücher schützen die Leiste.', 'Die Geräte werden schneller heiss.'] },
    { typ: 'multi', frage: 'Welche Tipps für Steckdosenleisten gibt das Video? Wähle alle richtigen Antworten.', optionen: ['*Eine geprüfte Leiste nehmen', '*Keine uralte oder beschädigte Leiste benutzen', '*Nicht zu viele Geräte anschliessen', '*Die Leiste nie abdecken', 'Die Leiste unter den Teppich legen', 'Möglichst viele Geräte an eine Leiste hängen'] },
    { typ: 'single', frage: 'Wodurch kann ein Handy-Akku beschädigt werden?', optionen: ['*Zum Beispiel durch einen Sturz', 'Durch zu viele Apps', 'Durch Musikhören', 'Durch helles Licht'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Dass ein Handy beim Laden brennt, passiert sehr oft.', false, 'Es passiert extrem selten.'],
      ['Das Handy steht innerhalb von einer Sekunde in Flammen.', true],
      ['Man sollte das Handy nicht auf einer leicht brennbaren Unterlage wie dem Bett laden.', true]] }
  ]
});

H({
  id: 'de-hoeren-2-social', vorwissenBild: { src: 'assets/hoeren/algorithmus.jpg', alt: 'Schema aus einer Fachpublikation: Ein Algorithmus berechnet Schritt für Schritt ein Labyrinth.' }, vorwissen: 'Algorithmen in Social Media', thema: 'Social Media', titel: 'Wie Social Media Wahlen beeinflussen kann', art: 'Video (Bericht)',
  youtube: { id: 'dv_5tHdZcF8', titel: 'Social Media im Wahlkampf', dauer: '4½ Min.', ende: 284,
    hinweis: 'Das Video stoppt nach 4:44. Achte auf die Begriffe Filterblase, Echokammer, Trolle, Social Bots und Microtargeting.' },
  fragen: [
    { typ: 'single', frage: 'Wer ist Simon Hegelich?', optionen: ['*Der erste Professor für Politik und Datenwissenschaften in Deutschland', 'Ein Politiker im Wahlkampf', 'Ein bekannter YouTuber', 'Der Chef eines sozialen Netzwerks'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: 'Fast {{*80|50|95}} Prozent der Deutschen sind im Internet. Knapp {{*60|30|90}} Prozent haben ein Smartphone.' },
    { typ: 'single', frage: 'Mit welcher Erfindung vergleicht Hegelich den Wandel durch das Internet?', optionen: ['*Mit dem Buchdruck', 'Mit dem Telefon', 'Mit dem Fernsehen', 'Mit der Eisenbahn'] },
    { typ: 'single', frage: 'Warum findet Hegelich den Begriff «Filterblase» nicht passend?', optionen: ['*Er klingt, als sei man darin gefangen – dabei kommunizieren die Leute auf ganz unterschiedlichen Kanälen.', 'Weil es im Internet keine Filter gibt.', 'Weil nur ältere Leute in Filterblasen sind.', 'Weil der Begriff zu lang ist.'] },
    { typ: 'single', frage: 'Was ist mit einer «Echokammer» gemeint?', optionen: ['*Die eigene Meinung wird verstärkt, weil man sich vor allem mit Gleichgesinnten austauscht.', 'Ein Raum, in dem man laut diskutiert.', 'Eine App, die Sprachnachrichten wiederholt.', 'Ein Ort, an dem man alle Meinungen hört.'] },
    { typ: 'kategorie', frage: 'Ordne die Beschreibungen den Begriffen zu.', kategorien: ['Trolle', 'Social Bots', 'Microtargeting'], items: [
      ['Sehr aktive Nutzer stören Diskussionen mit Provokationen und Beleidigungen.', 'Trolle'],
      ['Jemand sitzt eineinhalb Jahre lang acht Stunden pro Tag am Computer und liked alles von bestimmten Seiten.', 'Trolle'],
      ['Ein Programm steuert tausende Profile und teilt gezielt Inhalte.', 'Social Bots'],
      ['Algorithmen werten Likes und Posts aus, um Wählerinnen und Wähler gezielt anzusprechen.', 'Microtargeting']] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Hinter jedem Like oder Kommentar steht eine echte Person.', false, 'Es kann auch ein Programm sein, ein Social Bot.'],
      ['In Russland und den USA gibt es sogenannte Trollfarmen.', true],
      ['In den USA und Frankreich gehört Microtargeting schon zum Wahlkampf.', true]] }
  ]
});

})();
