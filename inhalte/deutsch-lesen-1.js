/* ZoPAmP – Deutsch › Lesen › Niveau 1 (Einstieg)
   Eigene Texte. Personen in Geschichten sind erfunden. */
(() => {
const L = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'lesen', niveau: 1, ...a });

L({
  id: 'de-lesen-1-sport', vorwissenBild: { src: 'assets/lesen/bouldern.jpg', alt: 'Ein Kletterer hängt an einer überhängenden Boulderwand mit farbigen Griffen.' }, thema: 'Sport', titel: 'Bouldern: Klettern ohne Seil', art: 'Sachtext', vorwissen: 'Bouldern und Klettern',
  lesetext: { titel: 'Bouldern: Klettern ohne Seil', absaetze: [
    'In vielen Städten gibt es heute Kletterhallen. Besonders beliebt bei Jugendlichen ist das Bouldern. Beim Bouldern klettert man ohne Seil und ohne Klettergurt. Die Wände sind deshalb nicht sehr hoch, meistens höchstens etwa vier Meter.',
    'Unter den Wänden liegen dicke, weiche Matten. Wenn man fällt oder herunterspringt, landet man darauf. Trotzdem muss man richtig fallen lernen: mit leicht gebeugten Knien und ohne sich mit den Händen abzustützen.',
    'An den Wänden sind viele bunte Griffe festgeschraubt. Griffe mit der gleichen Farbe gehören zu einer Route. Eine solche Route heisst «Boulder» oder «Problem». Man darf nur die Griffe dieser Farbe benutzen. Manche Routen sind leicht, andere sind sehr schwierig.',
    'Bouldern trainiert nicht nur die Arme. Man braucht auch kräftige Beine, eine gute Körperspannung und einen klugen Kopf. Oft muss man nämlich überlegen, welchen Griff man zuerst nimmt. Darum stehen Boulderer oft vor der Wand und planen ihren Weg.',
    'Ein grosser Vorteil: Man kann allein bouldern, braucht aber keine teure Ausrüstung. Spezielle Kletterschuhe kann man in der Halle mieten. Viele finden es aber am schönsten, mit Freunden zu gehen. Man feuert sich gegenseitig an und gibt sich Tipps.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Was ist beim Bouldern anders als beim normalen Klettern?', optionen: ['*Man klettert ohne Seil und ohne Klettergurt.', 'Man klettert nur draussen.', 'Man klettert immer zu zweit.', 'Man klettert nur mit den Armen.'] },
    { typ: 'zahl', frage: 'Wie hoch sind die Boulderwände meistens höchstens?', antwort: 4, einheit: 'Meter' },
    { typ: 'zuordnen', frage: 'Welche Überschrift passt zu welchem Abschnitt?', paare: [['Abschnitt 2', 'Richtig fallen'], ['Abschnitt 3', 'Farben zeigen den Weg'], ['Abschnitt 4', 'Kraft und Köpfchen'], ['Abschnitt 5', 'Wenig Ausrüstung, viel Spass']] },
    { typ: 'luecke', frage: 'Ergänze mit Wörtern aus dem Text.', text: 'Griffe mit der gleichen {{*Farbe|Grösse|Form}} gehören zu einer Route. Eine Route heisst auch «Boulder» oder «{{*Problem|Aufgabe|Weg}}».' },
    { typ: 'multi', frage: 'Was braucht man beim Bouldern laut Abschnitt 4? Wähle alle richtigen Antworten.', optionen: ['*Kräftige Beine', '*Körperspannung', '*Einen klugen Kopf', 'Ein langes Seil', 'Einen Helm'] },
    { typ: 'rf', frage: 'Stimmen diese Aussagen?', aussagen: [
      ['Man soll sich beim Fallen mit den Händen abstützen.', false],
      ['Kletterschuhe kann man in der Halle mieten.', true],
      ['Man darf bei einer Route alle Griffe benutzen.', false]
    ]},
    { typ: 'offen', frage: 'Warum stehen Boulderer oft vor der Wand, bevor sie klettern?', muster: 'Sie planen ihren Weg und überlegen, welchen Griff sie zuerst nehmen.', stichworte: [['planen', 'uberlegen', 'nachdenken', 'weg', 'griff']] }
  ]
});

L({
  id: 'de-lesen-1-mode', vorwissenBild: { src: 'assets/lesen/secondhand.jpg', alt: 'Eine grosse Halle mit Kisten voller Second-Hand-Kleider und Kleidern an der Wand.' }, thema: 'Mode & Beauty', titel: 'Neuer Look aus zweiter Hand', art: 'Sachtext', vorwissen: 'Second-Hand-Kleider',
  lesetext: { titel: 'Neuer Look aus zweiter Hand', absaetze: [
    'Elena ist 14 Jahre alt und liebt Mode. Trotzdem kauft sie fast nie neue Kleider. Ihre Lieblingsjacke hat sie in einem Brockenhaus gefunden. Sie hat nur zwölf Franken gekostet. «Niemand sonst hat genau diese Jacke», sagt Elena stolz.',
    'Kleider, die schon jemand anderes getragen hat, nennt man Second-Hand-Kleider. Man findet sie in Brockenhäusern, in Second-Hand-Läden, auf Flohmärkten oder in Apps, in denen Leute ihre Sachen verkaufen.',
    'Second Hand hat viele Vorteile. Erstens spart man Geld. Zweitens ist es gut für die Umwelt. Für die Herstellung von neuen Kleidern braucht es viel Wasser, Energie und oft auch Chemikalien. Wenn ein Kleidungsstück länger getragen wird, muss weniger neu produziert werden.',
    'Drittens findet man besondere Stücke. In normalen Geschäften hängen oft hundert gleiche T-Shirts. Second-Hand-Läden haben dagegen viele Einzelstücke.',
    'Elena hat noch eine Idee: Einmal im Monat organisiert sie mit ihren Freundinnen einen Kleidertausch. Alle bringen Kleider mit, die sie nicht mehr tragen. Dann darf jede mitnehmen, was ihr gefällt. Was am Schluss übrig bleibt, bringen sie in eine Kleidersammlung.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Wo hat Elena ihre Lieblingsjacke gefunden?', optionen: ['*In einem Brockenhaus', 'In einer App', 'Auf einem Flohmarkt', 'Bei einem Kleidertausch'] },
    { typ: 'zahl', frage: 'Wie viel hat die Jacke gekostet?', antwort: 12, einheit: 'Franken' },
    { typ: 'single', frage: 'Was sind Second-Hand-Kleider?', optionen: ['*Kleider, die schon jemand anderes getragen hat', 'Kleider, die nur eine Saison modern sind', 'Kleider aus zweiter Wahl mit kleinen Fehlern', 'Kleider, die man selbst näht'] },
    { typ: 'zuordnen', frage: 'Welcher Vorteil wird wie erklärt?', paare: [['Geld sparen', 'Second-Hand-Kleider sind günstig.'], ['Umwelt schützen', 'Es muss weniger neu produziert werden.'], ['Besondere Stücke', 'Es gibt viele Einzelstücke.']] },
    { typ: 'multi', frage: 'Was braucht es laut Abschnitt 3 für die Herstellung neuer Kleider?', optionen: ['*Viel Wasser', '*Energie', '*Chemikalien', 'Plastikflaschen', 'Holz'] },
    { typ: 'reihenfolge', frage: 'Wie läuft Elenas Kleidertausch ab?', items: ['Alle bringen Kleider mit, die sie nicht mehr tragen.', 'Jede nimmt mit, was ihr gefällt.', 'Was übrig bleibt, kommt in eine Kleidersammlung.'] },
    { typ: 'offen', frage: 'Warum ist Elena stolz auf ihre Jacke?', muster: 'Niemand sonst hat genau diese Jacke – sie ist ein Einzelstück.', stichworte: [['niemand', 'einzel', 'einzigartig', 'nur sie', 'besonder']] }
  ]
});

L({
  id: 'de-lesen-1-gaming', vorwissenBild: { src: 'assets/lesen/minecraft.jpg', alt: 'Spielszene aus Minecraft: eine Landschaft aus Blöcken mit Fluss, Bäumen und einem Holzschwert.' }, thema: 'Gaming', titel: 'Bauen ohne Ende', art: 'Sachtext', vorwissen: 'Sandbox-Spiele wie Minecraft',
  lesetext: { titel: 'Bauen ohne Ende', untertitel: 'Was sind Sandbox-Spiele?', absaetze: [
    'Stell dir einen riesigen Sandkasten vor. Du kannst darin bauen, was du willst: eine Burg, einen Tunnel oder eine ganze Stadt. Genau so funktionieren Sandbox-Spiele. «Sandbox» ist das englische Wort für Sandkasten.',
    'In den meisten Spielen gibt es ein klares Ziel. Man muss ein Level schaffen, einen Gegner besiegen oder ein Rennen gewinnen. In einem Sandbox-Spiel ist das anders. Es gibt oft kein festes Ziel. Die Spielerinnen und Spieler entscheiden selbst, was sie machen wollen.',
    'Das bekannteste Sandbox-Spiel ist Minecraft. Es wurde in Schweden entwickelt und ist seit 2011 offiziell erhältlich. Die Welt in Minecraft besteht aus Würfeln, den sogenannten Blöcken. Man kann Blöcke abbauen und an einem anderen Ort wieder aufbauen.',
    'Sandbox-Spiele werden sogar in Schulen benutzt. Schülerinnen und Schüler bauen zum Beispiel historische Gebäude nach oder lernen, wie Stromkreise funktionieren. Dabei müssen sie planen, rechnen und im Team arbeiten.',
    'Ein Nachteil: Weil es kein Ende gibt, kann man sehr lange spielen, ohne es zu merken. Darum ist es gut, sich vorher ein Ziel für die Spielzeit zu setzen. Zum Beispiel: «Heute baue ich das Dach fertig, dann höre ich auf.»'
  ]},
  fragen: [
    { typ: 'single', frage: 'Was bedeutet das englische Wort «Sandbox»?', optionen: ['*Sandkasten', 'Sandburg', 'Spielkiste', 'Baustelle'] },
    { typ: 'single', frage: 'Was ist der grösste Unterschied zwischen Sandbox-Spielen und anderen Spielen?', optionen: ['*Es gibt oft kein festes Ziel.', 'Man spielt immer allein.', 'Man braucht keinen Computer.', 'Sie sind immer gratis.'] },
    { typ: 'luecke', frage: 'Ergänze die Informationen zu Minecraft.', text: 'Minecraft wurde in {{*Schweden|Norwegen|Amerika}} entwickelt. Es ist seit {{*2011|2001|2021}} erhältlich. Die Welt besteht aus Würfeln, den {{*Blöcken|Steinen|Kisten}}.' },
    { typ: 'multi', frage: 'Was lernen Schülerinnen und Schüler laut Abschnitt 4 mit Sandbox-Spielen?', optionen: ['*Planen', '*Rechnen', '*Im Team arbeiten', 'Programmieren', 'Fremdsprachen'] },
    { typ: 'zuordnen', frage: 'Welche Überschrift passt zu welchem Abschnitt?', paare: [['Abschnitt 1', 'Ein riesiger Sandkasten'], ['Abschnitt 2', 'Kein festes Ziel'], ['Abschnitt 4', 'Lernen mit Blöcken'], ['Abschnitt 5', 'Vorsicht: kein Ende']] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['In Sandbox-Spielen kann man Blöcke abbauen und woanders wieder aufbauen.', true],
      ['Sandbox-Spiele werden nie in Schulen verwendet.', false],
      ['Man merkt bei Sandbox-Spielen immer genau, wie lange man gespielt hat.', false]
    ]},
    { typ: 'offen', frage: 'Welchen Tipp gibt der Text gegen zu langes Spielen?', muster: 'Man soll sich vorher ein Ziel für die Spielzeit setzen, zum Beispiel: «Heute baue ich das Dach fertig, dann höre ich auf.»', stichworte: [['ziel', 'vorher', 'plan', 'aufhoren']] }
  ]
});

L({
  id: 'de-lesen-1-natur', vorwissenBild: { src: 'assets/lesen/biber.jpg', alt: 'Ein Biber sitzt auf einem Felsen am Wasser und frisst Rüebli und Äpfel.' }, thema: 'Natur & Tiere', titel: 'Der Biber ist zurück', art: 'Sachtext', vorwissen: 'Biber',
  lesetext: { titel: 'Der Biber ist zurück', absaetze: [
    'Vor etwa 200 Jahren gab es in der Schweiz keine Biber mehr. Die Menschen hatten sie gejagt, weil sie ihr Fell und ihr Fleisch wollten. Im Jahr 1956 wurden die ersten Biber wieder in der Schweiz ausgesetzt. Heute leben wieder mehrere tausend Biber an unseren Flüssen und Seen.',
    'Der Biber ist das grösste Nagetier Europas. Er kann über einen Meter lang und bis zu 30 Kilogramm schwer werden. Typisch für ihn ist sein flacher, breiter Schwanz, die sogenannte Kelle. Mit ihr steuert er beim Schwimmen.',
    'Biber haben sehr starke, orange Zähne. Mit ihnen können sie sogar dicke Bäume fällen. Die Zähne nutzen sich beim Nagen ab, aber sie wachsen ihr ganzes Leben lang nach.',
    'Biber sind Vegetarier. Im Sommer fressen sie Gräser, Kräuter und Blätter. Im Winter fressen sie vor allem die Rinde von Bäumen.',
    'Biber sind auch Baumeister. Sie bauen Dämme aus Ästen, Steinen und Schlamm. So stauen sie das Wasser. Der Eingang zu ihrer Wohnung, der Biberburg, liegt unter Wasser. So sind sie vor Feinden geschützt. Die Dämme helfen auch anderen Tieren, denn es entstehen neue Teiche für Fische, Frösche und Libellen.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Warum gab es vor etwa 200 Jahren keine Biber mehr in der Schweiz?', optionen: ['*Die Menschen hatten sie wegen Fell und Fleisch gejagt.', 'Es war zu kalt.', 'Die Flüsse waren ausgetrocknet.', 'Eine Krankheit hatte sie getötet.'] },
    { typ: 'zahl', frage: 'In welchem Jahr wurden die ersten Biber wieder ausgesetzt?', antwort: 1956 },
    { typ: 'luecke', frage: 'Ergänze die Steckbrief-Angaben.', text: 'Grösstes {{*Nagetier|Raubtier|Säugetier}} Europas · bis zu {{*30|13|50}} Kilogramm schwer · der flache Schwanz heisst {{*Kelle|Flosse|Ruder}}' },
    { typ: 'zuordnen', frage: 'Was frisst der Biber wann?', paare: [['Im Sommer', 'Gräser, Kräuter und Blätter'], ['Im Winter', 'vor allem Baumrinde']] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Die Zähne des Bibers wachsen ein Leben lang nach.', true],
      ['Biber fressen auch Fische.', false],
      ['Der Eingang zur Biberburg liegt unter Wasser.', true]
    ]},
    { typ: 'multi', frage: 'Woraus baut der Biber seine Dämme?', optionen: ['*Äste', '*Steine', '*Schlamm', 'Plastik', 'Sand'] },
    { typ: 'offen', frage: 'Wie helfen die Biberdämme anderen Tieren?', muster: 'Es entstehen neue Teiche, in denen Fische, Frösche und Libellen leben können.', stichworte: [['teich', 'wasser', 'lebensraum'], ['fisch', 'frosch', 'libell', 'tiere']] }
  ]
});

L({
  id: 'de-lesen-1-technik', vorwissenBild: { src: 'assets/lesen/stecker.jpg', alt: 'Ein Stecker mit drei Stiften neben einer Steckdose.' }, thema: 'Technik', titel: 'Wie kommt der Strom in die Steckdose?', art: 'Sachtext', vorwissen: 'Strom und Kraftwerke',
  lesetext: { titel: 'Wie kommt der Strom in die Steckdose?', absaetze: [
    'Handy laden, Licht anmachen, Musik hören: Ohne Strom geht fast nichts. Aber wo kommt der Strom eigentlich her?',
    'Strom wird in Kraftwerken hergestellt. In der Schweiz kommt mehr als die Hälfte des Stroms aus Wasserkraft. In den Bergen gibt es grosse Stauseen. Das Wasser fliesst aus den Stauseen durch Rohre nach unten. Dort treibt es eine Turbine an, ein grosses Rad. Die Turbine dreht einen Generator, und der Generator erzeugt Strom.',
    'Ein weiterer grosser Teil des Schweizer Stroms kommt aus Kernkraftwerken. Immer wichtiger werden auch Solaranlagen auf Dächern und Windräder.',
    'Vom Kraftwerk aus fliesst der Strom durch dicke Leitungen. Die grossen Stromleitungen hängen an hohen Masten. In diesen Leitungen hat der Strom eine sehr hohe Spannung. So geht auf dem langen Weg weniger Energie verloren.',
    'Für unsere Steckdosen ist diese Spannung aber viel zu hoch. Darum gibt es Transformatoren. Sie verringern die Spannung Schritt für Schritt. In der Steckdose zu Hause kommen schliesslich 230 Volt an.',
    'Wichtig: Strom ist gefährlich. Man darf nie an Steckdosen basteln oder in der Nähe von Stromleitungen klettern.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Woher kommt in der Schweiz mehr als die Hälfte des Stroms?', optionen: ['*Aus Wasserkraft', 'Aus Kernkraftwerken', 'Aus Solaranlagen', 'Aus Windrädern'] },
    { typ: 'reihenfolge', frage: 'Wie entsteht Strom in einem Wasserkraftwerk? Ordne.', items: ['Das Wasser fliesst aus dem Stausee nach unten.', 'Das Wasser treibt eine Turbine an.', 'Die Turbine dreht einen Generator.', 'Der Generator erzeugt Strom.'] },
    { typ: 'multi', frage: 'Welche weiteren Stromquellen nennt Abschnitt 3?', optionen: ['*Kernkraftwerke', '*Solaranlagen', '*Windräder', 'Kohlekraftwerke', 'Batterien'] },
    { typ: 'single', frage: 'Warum hat der Strom in den grossen Leitungen eine sehr hohe Spannung?', optionen: ['*Damit auf dem langen Weg weniger Energie verloren geht', 'Damit er schneller fliesst', 'Damit niemand die Leitungen berührt', 'Damit es billiger ist'] },
    { typ: 'luecke', frage: 'Ergänze.', text: '{{*Transformatoren|Generatoren|Turbinen}} verringern die Spannung. In der Steckdose kommen {{*230|23|2300}} Volt an.' },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Eine Turbine ist ein grosses Rad.', true],
      ['Für die Steckdose kann man die Spannung aus der grossen Leitung direkt nutzen.', false],
      ['Man darf in der Nähe von Stromleitungen klettern, wenn man vorsichtig ist.', false]
    ]},
    { typ: 'offen', frage: 'Welche zwei Regeln zur Sicherheit nennt der letzte Abschnitt?', muster: 'Nie an Steckdosen basteln und nie in der Nähe von Stromleitungen klettern.', stichworte: [['steckdose', 'basteln'], ['leitung', 'klettern']], punkte: 2 }
  ]
});

L({
  id: 'de-lesen-1-internet', vorwissenBild: { src: 'assets/lesen/emoji-psst.png', alt: 'Ein gelbes Emoji, das einen Finger vor den Mund hält.' }, thema: 'Internet & Social Media', titel: 'Kleine Bilder, grosse Gefühle', art: 'Sachtext', vorwissen: 'Emojis',
  lesetext: { titel: 'Kleine Bilder, grosse Gefühle', untertitel: 'Die Geschichte der Emojis', absaetze: [
    'Ein lachendes Gesicht, ein Herz, ein Daumen nach oben: Emojis benutzen wir jeden Tag. Aber woher kommen diese kleinen Bilder?',
    'Die ersten Emojis wurden 1999 in Japan erfunden. Ein Designer namens Shigetaka Kurita zeichnete 176 einfache Bildchen für Handys. Sie waren sehr klein und hatten nur wenige Pixel. Das Wort «Emoji» kommt aus dem Japanischen. «E» bedeutet Bild und «moji» bedeutet Schriftzeichen.',
    'Heute gibt es mehrere tausend Emojis. Eine Organisation namens Unicode entscheidet, welche neuen Emojis dazukommen. Jeder Mensch kann Vorschläge machen. Darum gibt es heute zum Beispiel Emojis mit verschiedenen Hautfarben und viele neue Essen und Tiere.',
    'Emojis helfen uns, Gefühle zu zeigen. In einer Nachricht sieht man nämlich das Gesicht der anderen Person nicht. Der Satz «Du bist lustig» kann nett oder frech gemeint sein. Mit einem lachenden Emoji wird klar, wie man es meint.',
    'Aber Achtung: Nicht alle verstehen Emojis gleich. Ein Emoji kann auf jedem Handy etwas anders aussehen. Und manche Emojis haben für Jugendliche eine andere Bedeutung als für Erwachsene. Wenn man unsicher ist, schreibt man es besser in Worten.'
  ]},
  fragen: [
    { typ: 'luecke', frage: 'Ergänze die Fakten.', text: 'Die ersten Emojis entstanden im Jahr {{*1999|1989|2009}} in {{*Japan|China|Amerika}}. Der Designer zeichnete {{*176|76|1760}} Bildchen.' },
    { typ: 'zuordnen', frage: 'Was bedeuten die Teile des Wortes «Emoji»?', paare: [['e', 'Bild'], ['moji', 'Schriftzeichen']] },
    { typ: 'single', frage: 'Wer entscheidet, welche neuen Emojis dazukommen?', optionen: ['*Eine Organisation namens Unicode', 'Die Handyfirmen allein', 'Der Designer Shigetaka Kurita', 'Die Regierung von Japan'] },
    { typ: 'single', frage: 'Warum helfen Emojis in Nachrichten?', optionen: ['*Man sieht das Gesicht der anderen Person nicht; Emojis zeigen, wie etwas gemeint ist.', 'Sie machen Nachrichten kürzer.', 'Sie sind schneller zu tippen als Buchstaben.', 'Sie ersetzen die Rechtschreibung.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Jeder Mensch kann Vorschläge für neue Emojis machen.', true],
      ['Ein Emoji sieht auf allen Handys genau gleich aus.', false],
      ['Die ersten Emojis waren sehr gross und detailreich.', false]
    ]},
    { typ: 'zuordnen', frage: 'Welche Überschrift passt zu welchem Abschnitt?', paare: [['Abschnitt 2', 'Alles begann in Japan'], ['Abschnitt 3', 'Wer bestimmt neue Emojis?'], ['Abschnitt 4', 'Gefühle zeigen'], ['Abschnitt 5', 'Missverständnisse vermeiden']] },
    { typ: 'offen', frage: 'Was soll man tun, wenn man unsicher ist, ob ein Emoji richtig verstanden wird?', muster: 'Man schreibt es besser in Worten.', stichworte: [['worte', 'wort', 'schreiben', 'ausschreiben']] }
  ]
});

L({
  id: 'de-lesen-1-geschichte', vorwissenBild: { src: 'assets/lesen/fundkiste.jpg', alt: 'Eine Kiste mit der Aufschrift «Lost and Found» voller vergessener Mützen, Schals und Bücher.' }, thema: 'Geschichten', titel: 'Der Schlüssel im Schnee', art: 'Kurzgeschichte', vorwissen: 'Etwas Wichtiges verlieren',
  lesetext: { titel: 'Der Schlüssel im Schnee', absaetze: [
    'Es war Dienstag, kurz nach vier Uhr. Jonas stand vor der Haustür und suchte in seiner Jackentasche. Nichts. Er suchte in der Hosentasche. Wieder nichts. Sein Schlüssel war weg.',
    'Seine Eltern arbeiteten beide bis sieben Uhr. Draussen schneite es, und Jonas hatte kalte Finger. «Denk nach», sagte er zu sich selbst. «Wo hattest du ihn zuletzt?»',
    'Am Morgen hatte er den Schlüssel noch. Das wusste er genau, denn er hatte die Tür abgeschlossen. Dann war er mit dem Velo zur Schule gefahren. In der Pause hatte er mit Ayla eine Schneeballschlacht gemacht. Er hatte sich in den Schnee geworfen, um einem Schneeball auszuweichen.',
    'Jonas rannte zurück zur Schule. Auf dem Pausenplatz war niemand mehr. Der Schnee war zertrampelt. Wie sollte er hier einen kleinen Schlüssel finden?',
    'Da hörte er eine Stimme hinter sich. Es war Herr Moser, der Hauswart. «Suchst du vielleicht das hier?», fragte er und hielt einen Schlüssel mit einem grünen Anhänger hoch. Es war ein kleiner Dinosaurier aus Gummi. «Den habe ich beim Schneeschaufeln gefunden.»',
    'Jonas strahlte. «Danke! Sie haben mich gerettet!» Am Abend erzählte er seinen Eltern alles. Seitdem hängt der Schlüssel an einem langen Band in seiner Schultasche.'
  ]},
  fragen: [
    { typ: 'single', frage: 'Welches Problem hat Jonas am Anfang der Geschichte?', optionen: ['*Er findet seinen Hausschlüssel nicht.', 'Er hat sein Velo verloren.', 'Er hat die Schule verpasst.', 'Er hat sich verletzt.'] },
    { typ: 'zahl', frage: 'Bis wie viel Uhr arbeiten seine Eltern?', antwort: 7, einheit: 'Uhr' },
    { typ: 'reihenfolge', frage: 'Bringe die Ereignisse des Tages in die richtige Reihenfolge.', items: ['Jonas schliesst am Morgen die Tür ab.', 'Er fährt mit dem Velo zur Schule.', 'In der Pause macht er eine Schneeballschlacht.', 'Am Nachmittag merkt er, dass der Schlüssel fehlt.', 'Er rennt zurück zur Schule.', 'Herr Moser gibt ihm den Schlüssel.'] },
    { typ: 'single', frage: 'Wie hat Jonas den Schlüssel wahrscheinlich verloren?', optionen: ['*Als er sich in den Schnee geworfen hat', 'Beim Velofahren', 'Im Schulzimmer', 'Vor der Haustür'] },
    { typ: 'luecke', frage: 'Ergänze.', text: 'Herr Moser ist der {{*Hauswart|Lehrer|Nachbar}}. Am Schlüssel hängt ein kleiner {{*Dinosaurier|Bär|Fussball}} aus Gummi. Herr Moser hat den Schlüssel beim {{*Schneeschaufeln|Aufräumen|Spazieren}} gefunden.' },
    { typ: 'zuordnen', frage: 'Wie fühlt sich Jonas in welchem Moment?', paare: [['Vor der Haustür ohne Schlüssel', 'verzweifelt und kalt'], ['Auf dem leeren Pausenplatz', 'ratlos'], ['Als Herr Moser den Schlüssel zeigt', 'erleichtert und glücklich']] },
    { typ: 'offen', frage: 'Was hat Jonas aus dem Erlebnis gelernt? Woran merkt man das?', muster: 'Er passt jetzt besser auf seinen Schlüssel auf: Er hängt ihn an ein langes Band in der Schultasche.', stichworte: [['band', 'schultasche', 'aufpassen', 'befestigt', 'angebunden']] }
  ]
});
})();
