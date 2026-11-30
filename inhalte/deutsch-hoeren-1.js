/* ZoPAmP – Deutsch › Hören › Niveau 1 (Einstieg)
   Hörverstehen mit kurzen Videos (höchstens 3 Minuten). */
(() => {
const H = a => window.ZOPAMP_AUFGABE({ fach: 'deutsch', kapitel: 'hoeren', niveau: 1, ...a });

H({
  id: 'de-hoeren-1-floorball', vorwissenBild: { src: 'assets/hoeren/unihockey.jpg', alt: 'Unihockeyspieler kämpfen vor dem Tor um den Ball, der Torhüter kniet am Boden.' }, vorwissen: 'Unihockey', thema: 'Sport', titel: 'Floorball-Schulcup in Berlin', art: 'Video (Sportbericht)',
  youtube: { id: 'jpZX9CdejEI', titel: 'Floorball-Schulcup: Bundesfinale in Berlin', dauer: '2½ Min.',
    hinweis: 'Floorball ist ein anderes Wort für Unihockey. Schau das Video zweimal an und achte auf die Zahlen.' },
  fragen: [
    { typ: 'single', frage: 'Worüber berichtet das Video?', optionen: ['*Über das Bundesfinale des Floorball-Schulcups in Berlin', 'Über eine Floorball-Weltmeisterschaft', 'Über ein Training einer Profimannschaft', 'Über einen neuen Floorball-Schläger'] },
    { typ: 'luecke', frage: 'Ergänze die Zahlen.', text: 'Beim Finale sind mehr als {{*300|30|3000}} Sportlerinnen und Sportler dabei. Es spielen {{*31|13|16}} Schulmannschaften aus {{*sechs|sechzehn|zwei}} Bundesländern. Die Kinder und Jugendlichen sind zwischen {{*8|10|12}} und {{*17|15|20}} Jahre alt.' },
    { typ: 'single', frage: 'Wie haben sich die Mannschaften für das Finale qualifiziert?', optionen: ['*In Ausscheidungen in ihrem Bundesland', 'Durch eine Verlosung', 'Ihre Lehrerin hat sie angemeldet.', 'Sie haben im Internet abgestimmt.'] },
    { typ: 'multi', frage: 'Was gefällt den Spielerinnen und Spielern an Floorball? Wähle alle richtigen Antworten.', optionen: ['*Es ist ein Teamsport.', '*der Ehrgeiz', '*das Teamgefühl', '*Es macht einfach Spass.', 'Man kann Geld gewinnen.', 'Man muss nie trainieren.'] },
    { typ: 'single', frage: 'Warum ist der Schulsport so wichtig für Floorball?', optionen: ['*Über die Schulen sollen Kinder für Floorball begeistert werden und in die Vereine kommen.', 'Weil man Floorball nur in der Schule spielen darf.', 'Weil die Schulen die Schläger bezahlen.', 'Weil es in Vereinen keine Trainer gibt.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Das Bundesfinale fand schon zum fünften Mal in Berlin statt.', true],
      ['Der Ausrüster hat seinen Vertrag um drei Jahre verlängert.', true],
      ['Schon alle 16 Bundesländer machen beim Schulcup mit.', false, 'Das ist erst das Ziel für die Zukunft – daran wird gearbeitet.'],
      ['Ohne die Lehrerinnen und Lehrer, die helfen, würde es nicht gehen.', true]] }
  ]
});

H({
  id: 'de-hoeren-1-sephora-kids', vorwissenBild: { src: 'assets/hoeren/hautpflege.jpg', alt: 'Ein Regal in einer Apotheke voller Cremes, Reinigungsgels und Sonnenschutzmittel.' }, vorwissen: 'Hautpflege', thema: 'Beauty', titel: 'Sephora Kids: Hautpflege schon mit 9?', art: 'Video (Bericht)',
  youtube: { id: 'YNAHL7f9atQ', titel: 'Sephora Kids – teure Kosmetik für Kinder', dauer: '3 Min.',
    hinweis: 'Schau das Video zweimal an. Achte beim zweiten Mal besonders auf das, was die Hautärztin sagt.' },
  fragen: [
    { typ: 'single', frage: 'Wer sind die «Sephora Kids»?', optionen: ['*Mädchen, manche erst 9 Jahre alt, die teure Kosmetik kaufen und online testen', 'Kinder, die in einem Kosmetikgeschäft arbeiten', 'Kinder von berühmten Influencern', 'Eine Musikband aus Südkorea'] },
    { typ: 'single', frage: 'Wo sind diese Videos vor allem zu sehen?', optionen: ['*Auf TikTok', 'Im Fernsehen', 'In Zeitschriften', 'Im Kino'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
      ['Karoline ist 14 Jahre alt und mit ihrer Mutter in Köln unterwegs.', true],
      ['Karoline sieht auf TikTok neue Produkte und will sie dann oft kaufen.', true],
      ['Viele Trends kommen aus Südkorea.', true],
      ['In Südkorea benutzen Skinfluencer nur ein einziges Produkt.', false, 'Sie benutzen bis zu zehn verschiedene Produkte übereinander.']] },
    { typ: 'multi', frage: 'Welche Folgen von aggressiver Kosmetik behandelt die Hautärztin bei Kindern?', optionen: ['*Entzündungen', '*Pigmentstörungen (Flecken auf der Haut)', 'Knochenbrüche', 'Haarausfall'] },
    { typ: 'single', frage: 'Warum sind viele Produkte für Kinder problematisch?', optionen: ['*Die Haut von Kindern ist anders – getestet wurden die Produkte aber mit Erwachsenen.', 'Weil sie zu billig sind.', 'Weil sie schlecht riechen.', 'Weil sie nur in Südkorea verkauft werden.'] },
    { typ: 'luecke', frage: 'Ergänze die Sätze.', text: 'In Schweden verkauft eine Apothekenkette bestimmte Produkte nur noch an über {{*15|12|18}}-Jährige. Die Hautärztin findet eine {{*Altersbeschränkung|Werbung|Pause}} sinnvoll. Trotzdem sieht sie vor allem die {{*Eltern|Lehrpersonen|Verkäufer}} in der Pflicht.' },
    { typ: 'single', frage: 'Wer profitiert laut Video vom Hype um Hautpflege?', optionen: ['*Die Kosmetikbranche – ihre Umsätze steigen stark.', 'Die Kinder, weil ihre Haut gesünder wird.', 'Die Hautärztinnen, weil sie weniger Arbeit haben.', 'Die Schulen.'] }
  ]
});

H({
  id: 'de-hoeren-1-gehirn', vorwissenBild: { src: 'assets/hoeren/zocken.jpg', alt: 'Ein Kind spielt an einer Konsole, eine Frau schaut ihm dabei zu.' }, vorwissen: 'Gamen und Bildschirmzeit', thema: 'Gaming', titel: 'Was passiert beim Gamen im Gehirn?', art: 'Video (Erklärvideo)',
  youtube: { id: '9QaI5_S_RzM', titel: 'Macht zu viel Zocken dumm?', dauer: '2 Min.',
    hinweis: 'Das Video ist kurz. Schau es zweimal an.' },
  fragen: [
    { typ: 'single', frage: 'Was sagt Oskars Mama über das Gamen?', optionen: ['*Zu viel Gaming verändert das Gehirn.', 'Gamen macht müde Augen.', 'Gamen ist zu teuer.', 'Gamen ist nur am Wochenende erlaubt.'] },
    { typ: 'zuordnen', frage: 'Welcher Stoff macht was? Ordne zu.', paare: [
      ['Adrenalin', 'Man erkennt Gefahren schnell und kann sie abwehren.'],
      ['Dopamin', 'Ein Belohnungshormon – wir fühlen uns wie Helden.']] },
    { typ: 'multi', frage: 'Wann produziert unser Gehirn Dopamin? Wähle alle Beispiele aus dem Video.', optionen: ['*wenn wir jemanden besiegt haben', '*wenn wir Erster geworden sind', '*wenn wir das nächste Level erreichen', 'wenn wir schlafen', 'wenn wir Zähne putzen'] },
    { typ: 'single', frage: 'Warum werden manche Kinder fast süchtig nach Online-Games?', optionen: ['*Der Körper will immer mehr Dopamin – vor allem, wenn sie sonst keine Heldenerlebnisse haben.', 'Weil die Games sehr billig sind.', 'Weil ihre Eltern es erlauben.', 'Weil sie sonst nichts lernen müssen.'] },
    { typ: 'multi', frage: 'Welche guten Seiten hat Gamen laut Joe? Wähle alle richtigen Antworten.', optionen: ['*Geschicklichkeitsspiele trainieren das räumliche Vorstellungsvermögen.', '*Bei Königreich-Spielen lernt man Verantwortung und Pläne schmieden.', '*Bei Wissensspielen lernt man viele Fakten.', '*Gamer haben vielleicht ein besseres Gefühl für Zahlen.', 'Gamer schlafen besser.', 'Gamer werden stärker.'] },
    { typ: 'single', frage: 'Was macht Oskar am Schluss?', optionen: ['*Er spielt öfter Fussball mit Joe.', 'Er hört ganz mit Gamen auf.', 'Er kauft ein neues Game.', 'Er spielt nur noch Wissensspiele.'] }
  ]
});

H({
  id: 'de-hoeren-1-himmel', vorwissenBild: { src: 'assets/hoeren/himmel.jpg', alt: 'Blauer Himmel mit feinen weissen Federwolken über einem Hügel.' }, vorwissen: 'die Farbe des Himmels', thema: 'Allgemeinwissen', titel: 'Warum ist der Himmel blau?', art: 'Video (Erklärvideo)',
  youtube: { id: 'qroU-0DTxE8', titel: 'Warum ist der Himmel blau? – Schlaue Frage, schlaue Antwort', kanal: 'KiWi', dauer: '2 Min.',
    hinweis: 'Schau das Video zweimal an. Achte beim zweiten Mal auf die «grossen» und «kleinen Schritte» der Farben.' },
  fragen: [
    { typ: 'single', frage: 'Wann ist der Himmel besonders schön blau?', optionen: ['*Wenn die Sonne scheint und keine Wolken zu sehen sind', 'Wenn es regnet', 'In der Nacht', 'Wenn es schneit'] },
    { typ: 'single', frage: 'Die Sonnenstrahlen sehen weiss aus. Woraus bestehen sie in Wirklichkeit?', optionen: ['*Aus ganz vielen verschiedenen Farben', 'Nur aus Blau', 'Aus kleinen Wassertropfen', 'Aus Luft'] },
    { typ: 'single', frage: 'Was ist die Erdatmosphäre?', optionen: ['*Die Lufthülle rund um die Erde aus vielen kleinen Luftteilchen', 'Eine Wolke über der Erde', 'Der Weltraum', 'Die Oberfläche der Sonne'] },
    { typ: 'kategorie', frage: 'Welche Farben machen grosse, welche kleine Schritte?', kategorien: ['grosse Schritte', 'kleine Schritte'], items: [['Rot', 'grosse Schritte'], ['Orange', 'grosse Schritte'], ['Blau', 'kleine Schritte']] },
    { typ: 'reihenfolge', frage: 'Warum ist der Himmel blau? Bringe die Schritte in die richtige Reihenfolge.', items: [
      'Die Sonnenstrahlen machen sich auf den Weg zur Erde.', 'Sie müssen durch die Lufthülle.', 'Das blaue Licht trifft oft auf Luftteilchen.', 'Es wird in alle Richtungen abgelenkt.', 'Aus allen Richtungen kommt blaues Licht in unser Auge.'] },
    { typ: 'single', frage: 'Im Experiment wird mit Tischtennisbällen gezeigt, was passiert. Wofür stehen die Tischtennisbälle?', optionen: ['*Für den blauen Teil des Sonnenlichts', 'Für die Wolken', 'Für die Sonne', 'Für die Erde'] }
  ]
});

H({
  id: 'de-hoeren-1-qr', vorwissenBild: { src: 'assets/hoeren/qr-code.jpg', alt: 'Aufbau eines QR-Codes: Die verschiedenen Bereiche des Musters sind farbig markiert.' }, vorwissen: 'QR-Codes', thema: 'Technik', titel: 'QR-Codes: praktisch, aber Vorsicht!', art: 'Video (logo!)',
  youtube: { id: 'YAPClzYEQlY', titel: 'QR-Code & Quishing – logo!', dauer: 'gut 1 Min.',
    hinweis: 'Das Video ist sehr kurz. Schau es zwei- oder dreimal an.' },
  fragen: [
    { typ: 'single', frage: 'Wer kann das komplizierte Muster lesen?', optionen: ['*Die Kamera von Malias Handy', 'Malia selbst', 'Nur ein Computer', 'Ein Polizist'] },
    { typ: 'multi', frage: 'Wofür kann Malia QR-Codes benutzen? Wähle alle Beispiele aus dem Video.', optionen: ['*um die Speisekarte im Restaurant zu sehen', '*um Infos zu einem neuen Spiel zu bekommen', '*um sich ins WLAN einzuloggen', 'um Hausaufgaben zu machen', 'um Geld abzuheben'] },
    { typ: 'reihenfolge', frage: 'Wie funktioniert das Scannen? Bringe in die richtige Reihenfolge.', items: [
      'Malia schaltet die Handykamera ein.', 'Die Kamera prüft die Begrenzungen.', 'Sie erkennt die Abstände zwischen Punkten und Strichen.', 'Malia kommt auf eine bestimmte Website.'] },
    { typ: 'single', frage: 'Was passiert, als Malia den QR-Code auf dem Plakat mit dem Gratis-Eis scannt?', optionen: ['*Sie landet auf einer gefälschten Website und soll Handynummer, Adresse und Bankdaten eingeben.', 'Sie bekommt sofort eine Kugel Eis.', 'Ihr Handy geht kaputt.', 'Sie muss ein Spiel spielen.'] },
    { typ: 'single', frage: 'Was wollen die Betrüger mit gefälschten QR-Codes?', optionen: ['*Wichtige Daten klauen', 'Eis verkaufen', 'Werbung für Restaurants machen', 'Das WLAN verbessern'] },
    { typ: 'multi', frage: 'Was macht Malia jetzt, um sich zu schützen?', optionen: ['*Sie prüft immer, ob ein QR-Code zu einer gefälschten Website führt.', '*Sie fragt einen Erwachsenen, wenn sie unsicher ist.', 'Sie scannt nie mehr einen QR-Code.', 'Sie gibt ihre Daten nur am Abend ein.'] }
  ]
});

H({
  id: 'de-hoeren-1-klassenchat', vorwissenBild: { src: 'assets/hoeren/chat.jpg', alt: 'Hände tippen auf einem Handy eine Chatnachricht mit vielen Emojis.' }, vorwissen: 'Klassenchats', thema: 'Social Media', titel: 'Regeln im Klassenchat', art: 'Video (Gespräch)',
  youtube: { id: 'QDQA52WDvpg', titel: 'Regeln im Klassenchat', dauer: 'kurz',
    hinweis: 'Das Video ist sehr kurz. Schau es zwei- oder dreimal an.' },
  fragen: [
    { typ: 'multi', frage: 'Welche Regeln gibt es in den Klassenchats der Jugendlichen? Wähle alle richtigen Antworten.', optionen: ['*keine Sticker schicken', '*nach 22 Uhr nichts mehr schreiben', '*keine verzerrten Bilder schicken', 'nur Hochdeutsch schreiben', 'die Lehrperson liest immer mit'] },
    { typ: 'single', frage: 'Wo stehen die Regeln im Chat?', optionen: ['*Sie sind angepinnt.', 'Sie hängen im Schulzimmer.', 'Die Lehrerin schickt sie jeden Tag.', 'Es gibt sie nur mündlich.'] },
    { typ: 'single', frage: 'Was ist einer Jugendlichen vor zwei Wochen passiert?', optionen: ['*Jemand hat ein Bild von ihr als Ratte in die Klassengruppe geschickt.', 'Sie wurde aus dem Chat geworfen.', 'Ihr Handy wurde gestohlen.', 'Sie hat nach 22 Uhr geschrieben.'] },
    { typ: 'single', frage: 'Was sollte es nach Meinung einer Jugendlichen geben, wenn jemand die Regeln bricht?', optionen: ['*Eine Strafe – sonst bringen die Regeln nichts.', 'Gar nichts.', 'Einen neuen Chat.', 'Eine Belohnung.'] },
    { typ: 'offen', frage: 'Welche Regel wäre dir in eurem Klassenchat am wichtigsten? Begründe in ein bis zwei Sätzen.',
      muster: 'Mir wäre am wichtigsten, dass niemand Bilder von anderen ohne Erlaubnis schickt, weil das sehr verletzend sein kann.',
      stichworte: [['regel', 'wichtig', 'wichtigsten'], ['weil', 'denn', 'darum', 'deshalb']] }
  ]
});
})();
