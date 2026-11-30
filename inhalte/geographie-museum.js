/* ZoPAmP – Geographie › Planet, Erde, Wetter
   Virtuelles Museum mit 6 Räumen, je 3 Übungen (Entdecken, Forschen, Meistern).
   Grundlage: Dossier «Planet Erde» der Lehrperson. Klimawerte gerundet (Beispielwerte). */
(() => {
const geo = window.ZOPAMP_FAECHER.find(f => f.id === 'geographie');
const kap = geo.themen.find(t => t.id === 'planet-erde-wetter');
kap.niveaus = ['Entdecken', 'Forschen', 'Meistern'];

/* ---------- Klimadaten (gerundete Beispielwerte; Wetzikon aus dem Dossier) ---------- */
const KLIMA = {
  wetzikon: { ort: 'Wetzikon', hoehe: 537, t: [-0.2, 1.2, 4.6, 8.2, 12.4, 15.7, 18, 17.3, 14.4, 9.7, 4.2, 1], n: [63, 69, 68, 89, 109, 134, 127, 135, 96, 74, 83, 76] },
  manaus: { ort: 'Manaus (Brasilien)', hoehe: 70, t: [26, 26, 26, 26, 26, 27, 27, 28, 28, 28, 27, 27], n: [260, 290, 320, 300, 260, 110, 90, 60, 80, 120, 180, 220] },
  kairo: { ort: 'Kairo (Ägypten)', hoehe: 75, t: [14, 15, 18, 21, 25, 27, 28, 28, 26, 24, 19, 15], n: [5, 4, 4, 1, 0, 0, 0, 0, 0, 1, 3, 6] },
  moskau: { ort: 'Moskau (Russland)', hoehe: 155, t: [-6, -6, -1, 6, 13, 17, 19, 17, 11, 5, -1, -5], n: [50, 40, 35, 40, 50, 80, 85, 80, 65, 60, 50, 50] },
  rom: { ort: 'Rom (Italien)', hoehe: 20, t: [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9], n: [70, 65, 55, 65, 45, 20, 15, 30, 70, 105, 110, 85] },
  bamako: { ort: 'Bamako (Mali)', hoehe: 380, t: [25, 28, 30, 32, 31, 28, 26, 26, 26, 27, 27, 25], n: [0, 0, 5, 15, 55, 135, 215, 290, 180, 55, 5, 0] },
  tundra: { ort: 'Utqiaġvik (Alaska)', hoehe: 10, t: [-25, -27, -26, -18, -6, 2, 5, 4, 0, -9, -18, -23], n: [5, 4, 4, 4, 4, 8, 25, 25, 16, 10, 6, 5] }
};

/* ---------- Die Ausstellung ---------- */
kap.ausstellung = {
  titel: 'Museum Planet Erde',
  untertitel: 'Sechs Räume, ein Planet. Sammle alle Stempel für deinen Museumspass.',
  professor: 'Prof. Dr. Ignaz Isobar',
  begruessung: 'Ich bin **Prof. Dr. Ignaz Isobar**. Seit 31 Jahren erforsche ich diesen Planeten – und unterrichte ihn. Sechs Räume, 18 Prüfungen. Wer alle besteht, verlässt mein Museum als **Junior-Isobar**. Wer nicht … nun, wir werden sehen.',
  niveauText: '★ Entdecken · ★★ Forschen · ★★★ Meistern.',
  raeume: [
    {
      id: 'erde-entstehung', symbol: 'planet', nr: 1, kurz: 'Urknall-Saal', farbe: '#d42a1f',
      titel: 'Die Entstehung von Erde und Mond und die Kontinente',
      untertitel: 'Von der glühenden Gaswolke bis zu sieben Kontinenten',
      intro: 'Vor **4,5 Milliarden Jahren** war hier nur glühendes Chaos. Steig in meine Zeitmaschine.',
      exponate: [
        { typ: 'zeitmaschine', titel: 'Die Zeitmaschine', anleitung: 'Klick dich mit «Weiter» durch die Geschichte.', schritte: [
          { zeit: 'vor ca. 4,6 Milliarden Jahren', szene: 'nebel', titel: 'Eine riesige Wolke', text: 'Um die junge Sonne kreist eine Wolke aus **Gas und Staub**. Die Teilchen ballen sich zu immer grösseren Brocken.' },
          { zeit: 'vor ca. 4,5 Milliarden Jahren', szene: 'gluehend', titel: 'Ein glühender Ball', text: 'Die Brocken verbinden sich zur jungen Erde: eine **glühend heisse** Kugel aus geschmolzenem Gestein.' },
          { zeit: 'danach', szene: 'kruste', titel: 'Die Erde kühlt ab', text: 'Die Oberfläche kühlt ab, eine feste **Kruste** bildet sich. Darunter bleibt es heiss.' },
          { zeit: 'kurz danach', szene: 'einschlag', titel: 'Der grosse Knall', text: 'Ein Himmelskörper, so gross wie der **Mars**, prallt auf die junge Erde.' },
          { zeit: 'kurz danach', szene: 'truemmer', titel: 'Ein Ring aus Trümmern', text: 'Gestein wird ins All geschleudert und bildet einen **Ring aus Trümmern** um die Erde.' },
          { zeit: 'einige Zeit später', szene: 'mond', titel: 'Der Mond entsteht', text: 'Die Trümmer ballen sich zum **Mond** zusammen. Er umkreist die Erde in etwa **27 Tagen**.' },
          { zeit: 'heute', szene: 'heute', titel: 'Der blaue Planet', text: 'Ozeane, Kontinente und eine schützende **Atmosphäre**: Dank ihr ist es im Schnitt etwa **15 °C** warm.' }
        ]},
        { typ: 'zahlen', titel: 'Die Erde in Zahlen', zahlen: [
          { zahl: '4,5 Mrd.', text: 'Jahre alt ist die Erde (4500 Millionen Jahre).' },
          { zahl: '70,7 %', text: 'der Erdoberfläche sind **Wasser**.' },
          { zahl: '29,3 %', text: 'der Erdoberfläche sind **Land**.' },
          { zahl: '27 Tage', text: 'braucht der Mond für eine Runde um die Erde.' },
          { zahl: '15 °C', text: 'beträgt die Durchschnittstemperatur – dank der Atmosphäre.' }
        ] },
        { typ: 'bloecke', titel: 'Kontinente und Ozeane', bloecke: [
          'Das Land der Erde ist auf **sieben Kontinente** verteilt:',
          { liste: ['Nordamerika', 'Südamerika (mit Mittelamerika)', 'Europa', 'Asien', 'Afrika', 'Australien und Ozeanien', 'Antarktis'] },
          'Dazu kommen die drei grossen **Ozeane**: der **Pazifik** (der grösste), der **Atlantik** und der **Indische Ozean**. Das Mittelmeer ist kein Ozean, sondern ein **Meer**.',
          { merke: 'Der **Äquator** teilt die Erde in eine Nord- und eine Südhalbkugel. Auf der **Nordhalbkugel** liegt deutlich mehr Land als auf der Südhalbkugel.' }
        ]}
      ],
      tipp: 'Eselsbrücke: «**N**ur **S**chlaue **E**ulen **A**ssen **A**pfelkuchen **A**m **A**bend» – Nord- und Südamerika, Europa, Asien, Afrika, Australien, Antarktis.',
      links: [
        { art: 'Text', quelle: 'DLR next', titel: 'Wie ist der Mond entstanden?', text: 'Das Deutsche Zentrum für Luft- und Raumfahrt erklärt die Einschlag-Theorie.', url: 'https://www.dlr.de/de/next/raumfahrt/sonnensystem/mission-apollo-11-mond-special/was-man-ueber-den-mond-wissen-sollte/wie-ist-der-mond-entstanden' },
        { art: 'Text', quelle: 'Planet Wissen', titel: 'Wie ist der Mond entstanden?', text: 'Verschiedene Theorien im Vergleich.', url: 'https://www.planet-wissen.de/natur/weltall/mond/pwiewieistdermondentstanden100.html' },
        { art: 'Text', quelle: 'DLR next', titel: 'Erde: der richtige Abstand zur Sonne', text: 'Warum gerade auf der Erde Leben möglich ist.', url: 'https://www.dlr.de/de/next/schule-und-ausbildung/lernmodule/sonnensystem/erde-der-richtige-abstand-zur-sonne' }
      ]
    },
    {
      id: 'erde-bewegungen', symbol: 'achse', nr: 2, kurz: 'Karussell-Halle', farbe: '#f2c200',
      titel: 'Die Bewegungen der Erde',
      untertitel: 'Rotation, Revolution, Jahreszeiten und Zeitzonen',
      intro: 'Du sitzt auf einem schiefen Karussell: **24 Stunden** pro Drehung, **ein Jahr** pro Runde um die Sonne. Ohne die Schieflage gäbe es keine Jahreszeiten.',
      exponate: [
        { typ: 'bloecke', titel: 'Zwei Bewegungen', bloecke: [
          { tabelle: { kopf: ['', 'Rotation', 'Revolution'], zeilen: [
            ['Was passiert?', 'Die Erde dreht sich um ihre eigene Achse.', 'Die Erde läuft auf einer Ellipse um die Sonne.'],
            ['Wie lange?', '24 Stunden', '365 Tage und knapp 6 Stunden'],
            ['Richtung', 'gegen den Uhrzeigersinn (von Norden gesehen)', 'gegen den Uhrzeigersinn (von Norden gesehen)'],
            ['Folge', '**Tag und Nacht**', '**Jahreszeiten** (wegen der schiefen Achse)']
          ]}},
          { merke: 'Erdachse: **23,5°** geneigt. Die knapp 6 Extra-Stunden pro Jahr ergeben alle vier Jahre ein **Schaltjahr**.' }
        ]},
        { typ: 'jahreslauf', titel: 'Der Jahreslauf-Projektor', anleitung: 'Wähle ein Datum. Roter Punkt: Hier steht die Sonne mittags senkrecht.' },
        { typ: 'bloecke', titel: 'Polartag und Polarnacht', bloecke: [
          'Am **Polarkreis** (66,5°) dauern Polartag und Polarnacht je einen Tag, am **Pol** je ein **halbes Jahr**.'
        ]},
        { typ: 'zeitzonen', titel: 'Die Weltzeit-Uhrenwand', anleitung: '**24 Zeitzonen**. Stell die Zürcher Zeit und die Jahreszeit ein.' }
      ],
      tipp: 'Im Januar ist die Erde der Sonne am nächsten. Die Jahreszeiten kommen also nicht vom Abstand, sondern von der schiefen Achse.',
      links: [
        { art: 'Video', quelle: 'ESO', titel: 'Wie entstehen die Jahreszeiten?', text: 'Kurzes Erklärvideo der Europäischen Südsternwarte (deutsch).', url: 'https://eso.org/public/sweden/videos/005-didaktische-sequenz-jahreszeiten-de-4k' },
        { art: 'Text + Video', quelle: 'studyflix', titel: 'Jahreszeiten einfach erklärt', url: 'https://studyflix.de/erdkunde/jahreszeiten-3628' },
        { art: 'Text', quelle: 'DLR next', titel: 'Die Bahn der Erde um die Sonne', url: 'https://www.dlr.de/de/next/schule-und-ausbildung/lernmodule/erde-sonne-und-mond/die-bahn-der-erde-um-die-sonne' }
      ]
    },
    {
      id: 'klimazonen', symbol: 'zonen', nr: 3, kurz: 'Gewächshaus', farbe: '#2e8b57',
      titel: 'Die Klimazonen',
      untertitel: 'Vom tropischen Regenwald bis zur Tundra',
      intro: 'Warum schwitzt man am Äquator und friert am Pol? Nimm die Taschenlampe. Dann reden wir.',
      exponate: [
        { typ: 'taschenlampe', titel: 'Das Taschenlampen-Experiment', anleitung: 'Schiebe den Regler vom Äquator Richtung Pol. Gleich viel Licht – aber auf wie viel Fläche?' },
        { typ: 'bloecke', titel: 'Vier Klimazonen, acht Landschaften', bloecke: [
          { tabelle: { kopf: ['Klimazone', 'Vegetationszone', 'Pflanzen (Beispiele)', 'Temperatur', 'Niederschlag'], zeilen: [
            ['**Kalte Zone**', 'Tundra', 'Flechten, Moos, Gräser, Beeren, Zwergsträucher', 'sehr kalt', 'sehr wenig'],
            ['', 'Nördlicher Nadelwald', 'Fichte, Kiefer, Lärche', 'kalt', 'wenig'],
            ['**Gemässigte Zone**', 'Laubmischwald', 'Buche, Eiche, Ahorn', 'kühl, Sommer warm bis heiss', 'regelmässig, viel'],
            ['', 'Steppe', 'Gräser, keine Bäume', 'Sommer heiss, Winter kalt', 'wenig'],
            ['**Subtropen**', 'Hartlaubgehölze', 'Oleander, Olivenbaum, Pinie, Korkeiche, Lorbeer', 'heiss, Winter mild', 'wenig, vor allem im Winter'],
            ['', 'Wüste', 'Kakteen, Tamariske, Büffelgras, Sukkulenten', 'heiss, nachts kühl', 'kaum'],
            ['**Tropen**', 'Savanne', 'Gräser, Akazie, Myrrhenstrauch, Dattel', 'heiss', 'viel, aber mit Trockenzeit'],
            ['', 'Tropischer Regenwald', 'Lianen, Orchideen, Farne, Bromelien, riesige Bäume', 'heiss', 'viel, das ganze Jahr']
          ]}},
          { merke: '**Tageszeitenklima** (Tropen): Tag und Nacht unterscheiden sich stärker als Sommer und Winter.' }
        ]},
        { typ: 'bloecke', titel: 'Vom Regenwald zur Dornsavanne', bloecke: [
          'Je weiter weg vom Äquator, desto **kürzer** die Regenzeit:',
          { tabelle: { kopf: ['Zone', 'Breitengrad (ca.)', 'Niederschlag pro Jahr', 'feuchte Monate'], zeilen: [
            ['Tropischer Regenwald', '0–5°', 'über 1500 mm', '9–12'],
            ['Feuchtsavanne', '5–10°', '1000–1500 mm', '6–9'],
            ['Trockensavanne', '10–15°', '500–1000 mm', '3–6'],
            ['Dornsavanne', '15–20°', '200–500 mm', '0–3']
          ]}}
        ]},
        { typ: 'bloecke', titel: 'Der Klima-Marktstand', bloecke: [
          { tabelle: { kopf: ['Klimazone', 'Was hier wächst (Beispiele)'], zeilen: [
            ['Kalte Zone', 'Heidelbeeren, Preiselbeeren, Moltebeeren, Kartoffeln (bis etwa 60° N)'],
            ['Gemässigte Zone', 'Äpfel, Birnen, Kirschen, Aprikosen, Karotten, Kopfsalat, Getreide'],
            ['Subtropen', 'Orangen, Zitronen, Oliven, Trauben, Tomaten, Peperoni'],
            ['Tropen', 'Bananen, Ananas, Avocados, Kakao, Kaffee']
          ]}},
          '**Ozeanisch** (nahe am Meer): milde Winter, viel Regen. **Kontinental** (fern vom Meer): kalte Winter, heisse Sommer, weniger Regen.'
        ]}
      ],
      tipp: 'Schau im Supermarkt auf die Herkunftsschilder: Dein Kühlschrank ist eine Klimazonen-Karte.',
      links: [
        { art: 'Video', quelle: 'SRF school', titel: 'Von feuchtheiss bis eiskalt – die Klimazonen der Erde', url: 'https://www.srf.ch/sendungen/school/geschichte-geografie/von-feuchtheiss-bis-eiskalt-die-klimazonen-der-erde' }
      ]
    },
    {
      id: 'wetter', symbol: 'wolke', nr: 4, kurz: 'Wetterküche', farbe: '#7a7a7a',
      titel: 'Das Wetter',
      untertitel: 'Luftdruck, Wolken und warum es regnet',
      intro: 'Meine Wetterküche. Der Herd ist die **Sonne**, gekocht wird in der **Troposphäre**: an den Polen etwa 8 km, am Äquator etwa 15 km hoch.',
      exponate: [
        { typ: 'bloecke', titel: 'Wetter, Witterung, Klima', bloecke: [
          { tabelle: { kopf: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
            ['**Wetter**', 'Zustand der Luft an einem Ort zu einem bestimmten Zeitpunkt (Stunden bis wenige Tage)', '«Heute regnet es in Wetzikon.»'],
            ['**Witterung**', 'Wetter über einige Tage oder Wochen', '«Diese Woche war es meistens sonnig.»'],
            ['**Klima**', 'Durchschnitt des Wetters über viele Jahre (meist 30 Jahre)', '«In Zürich gibt es kalte Winter und warme Sommer.»']
          ]}},
          '**Wetterelemente:** Temperatur, Wind, Luftfeuchtigkeit, Niederschlag, Bewölkung, Luftdruck.'
        ]},
        { typ: 'hochtief', titel: 'Die Luftdruck-Maschine', anleitung: 'Sinkt Luft ab, ist der Druck hoch. Steigt sie auf, ist er tief.' },
        { typ: 'bloecke', titel: 'Das Wolkenrezept', bloecke: [
          { liste: ['Wasser **verdunstet** zu unsichtbarem Wasserdampf.', 'Warme, feuchte Luft **steigt auf**.', 'Dabei **kühlt** sie ab.', 'Der Wasserdampf **kondensiert** zu Tröpfchen: eine **Wolke**.', 'Schwere Tropfen fallen als **Niederschlag**.'] },
          'Luft steigt auf: **am Berg**, **durch Erwärmung** des Bodens oder **an einer Front**.'
        ]},
        { typ: 'wolkenhaus', titel: 'Das Wolken-Hochhaus', anleitung: 'Drei Stockwerke: oben Eis, unten Wassertröpfchen. Nur die Gewitterwolke belegt alle.' }
      ],
      tipp: 'Wasserdampf ist unsichtbar. Was aus dem Kochtopf steigt, sind schon wieder Tröpfchen – eine Mini-Wolke.',
      links: [
        { art: 'Text', quelle: 'MeteoSchweiz', titel: 'Klimanormwerte der Schweiz', text: 'Echte Messwerte vieler Schweizer Stationen.', url: 'https://www.meteoschweiz.admin.ch/klima/klima-der-schweiz/klima-normwerte.html' }
      ]
    },
    {
      id: 'wetterlagen', symbol: 'berge', nr: 5, kurz: 'Alpen-Panorama', farbe: '#111111',
      titel: 'Grosswetterlagen der Schweiz',
      untertitel: 'Westwind, Hoch, Föhn, Flachdruck und Bise',
      intro: 'Die **Alpen** stehen dem Wind im Weg. Daraus entstehen fünf Wetterlagen. Wer sie kennt, braucht keine Wetter-App.',
      exponate: [
        { typ: 'wetterlagen', titel: 'Die fünf Wetterlagen', anleitung: 'Roter Pfeil: Dorthin weht der Wind.', lagen: [
          { name: 'Westwindlage', wind: 270, windtext: 'Wind aus Westen', punkte: [['Wetter', 'wechselhaft: Wolken, Regen und kurze Aufhellungen wechseln sich ab'], ['Woher?', 'feuchte Luft vom Atlantik'], ['Typisch', 'Kommt **kalte** Luft auf warme, regnet es kurz und heftig. Kommt **warme** Luft auf kalte, regnet es lange und leicht.']] },
          { name: 'Hochdrucklage', wind: null, windtext: 'kaum Wind', punkte: [['Wetter', 'sonnig und trocken, Wolken lösen sich auf'], ['Warum?', 'Die Luft **sinkt ab** und erwärmt sich dabei.'], ['Typisch', 'Im Winter oft **Nebel** im Mittelland, darüber Sonne. Keine Gewitter.']] },
          { name: 'Südföhn', wind: 180, windtext: 'Wind aus Süden', punkte: [['Südseite (Tessin)', '**Stau**: Die Luft wird am Berg hochgedrückt – Wolken und starker Regen.'], ['Nordseite', 'warmer, trockener, **stürmischer** Fallwind, sehr gute Fernsicht'], ['Typisch', 'Die Berge sehen ganz nah aus. Manche Menschen bekommen Kopfweh.']] },
          { name: 'Flachdrucklage', wind: null, windtext: 'nur schwacher Wind', punkte: [['Wetter', 'am Morgen oft sonnig, am Nachmittag Quellwolken'], ['Warum?', 'Kein grosser Druckunterschied – die Luft wird am Boden erhitzt und steigt auf.'], ['Typisch', 'Im Sommer bilden sich am Nachmittag **Gewitter**.']] },
          { name: 'Bise', wind: 45, windtext: 'Wind aus Nordosten', punkte: [['Wetter', 'kalter, trockener Wind aus Nordosten'], ['Sommer', 'schön und eher kühl'], ['Winter', 'Die kalte Luft staut sich an den Alpen: **Hochnebel**, grau und kalt. Über dem Nebel ist es sonnig.']] }
        ]}
      ],
      tipp: 'In manchen Föhntälern war es früher verboten, bei Föhn Feuer zu machen. Die Brandgefahr war zu gross.',
      links: [
        { art: 'Text', quelle: 'MeteoSchweiz', titel: 'Föhn', text: 'Wie der Föhn entsteht – mit Grafik.', url: 'https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/foehn.html' },
        { art: 'Text', quelle: 'SRF Meteo', titel: 'Föhn: Fünf Fakten zum warmen Fallwind', url: 'https://www.srf.ch/meteo/meteo-stories/foehn-fuenf-fakten-zum-warmen-fallwind' },
        { art: 'Text', quelle: 'SRF Meteo', titel: 'Kühler Wind aus Nordosten: die Bise im Faktencheck', url: 'https://www.srf.ch/meteo/meteo-stories/kuehler-wind-aus-nordosten-die-bise-im-faktencheck' },
        { art: 'PDF', quelle: 'MeteoSchweiz / J+S', titel: 'Typische Wetterlagen im Alpenraum', text: 'Broschüre mit Karten zu jeder Wetterlage (für Profis).', url: 'https://www.jugendundsport.ch/dam/de/sd-web/CDqz8wWdSbeI/broschuere_meteo_typische_wetterlagen_im_alpenraum_DE.pdf' }
      ]
    },
    {
      id: 'klimadiagramme', symbol: 'diagramm', nr: 6, kurz: 'Zeichenatelier', farbe: '#b8860b',
      titel: 'Klimadiagramme zeichnen',
      untertitel: 'Ein ganzes Klima in einer Grafik',
      intro: 'Ein **Klimadiagramm** verrät dir in einer Sekunde, ob du Badehose oder Daunenjacke brauchst. Lerne, es zu lesen – und zu zeichnen.',
      exponate: [
        { typ: 'bloecke', titel: 'Bauanleitung', bloecke: [
          { liste: [
            '**Schritt 1:** Zeichne die x-Achse mit den 12 Monaten (J, F, M …).',
            '**Schritt 2:** Links die **Temperatur** (°C), rechts den **Niederschlag** (mm). **10 °C entsprechen 20 mm**.',
            '**Schritt 3:** Niederschlag als **blaue Balken**.',
            '**Schritt 4:** Temperatur als **rote Punkte**, verbunden zu einer Linie.'
          ]},
          { merke: 'Balken **unter** der roten Linie = **trockener** Monat.' }
        ]},
        { typ: 'klimadiagramm', titel: 'Das Klimadiagramm von Wetzikon', daten: KLIMA.wetzikon, bloecke: ['Gemässigte Zone: kein Monat trocken, am meisten Regen im Sommer.'] },
        { typ: 'klimawerkstatt', titel: 'Die Klimawerkstatt', anleitung: 'Wähle einen Ort oder ändere die Zahlen.', orte: [KLIMA.wetzikon, KLIMA.manaus, KLIMA.kairo, KLIMA.moskau], hinweis: 'Manaus, Kairo und Moskau: gerundete Beispielwerte.' }
      ],
      tipp: 'Über 100 mm wird die Niederschlagsachse oft gestaucht, sonst reicht das Papier nicht. Schau dir Manaus an.',
      links: [
        { art: 'Daten', quelle: 'MeteoSchweiz', titel: 'Klimanormwerte der Schweiz', text: 'Hier findest du Werte für deinen eigenen Wohnort.', url: 'https://www.meteoschweiz.admin.ch/klima/klima-der-schweiz/klima-normwerte.html' }
      ]
    }
  ]
};

/* ---------- Übungen ---------- */
const U = (raum, niveau, titel, kurz, fragen, extra = {}) => window.ZOPAMP_AUFGABE({
  id: `geo-museum-${raum}-${niveau}`, fach: 'geographie', kapitel: 'planet-erde-wetter', raum,
  thema: kap.ausstellung.raeume.find(r => r.id === raum).titel, niveau, titel, kurz, art: 'Museumsübung', fragen, ...extra
});

/* Raum 1 */
U('erde-entstehung', 1, 'Der Erdenpass', 'Zahlen, Kontinente, Ozeane', [
  { typ: 'single', frage: 'Wie alt ist die Erde ungefähr?', optionen: ['*4,5 Milliarden Jahre', '4500 Jahre', '45 Millionen Jahre', '450 Milliarden Jahre'] },
  { typ: 'zahl', frage: 'Wie viel Prozent der Erdoberfläche sind mit Wasser bedeckt? (auf eine Stelle genau oder gerundet)', antwort: 70.7, toleranz: 1, einheit: '%' },
  { typ: 'kategorie', frage: 'Kontinent, Ozean oder Meer?', kategorien: ['Kontinent', 'Ozean', 'Meer'], items: [
    ['Afrika', 'Kontinent'], ['Pazifik', 'Ozean'], ['Antarktis', 'Kontinent'], ['Mittelmeer', 'Meer'], ['Atlantik', 'Ozean'], ['Asien', 'Kontinent'], ['Indischer Ozean', 'Ozean'], ['Europa', 'Kontinent']
  ]},
  { typ: 'reihenfolge', frage: 'Bring die Entstehungsgeschichte in die richtige Reihenfolge.', items: ['Eine Wolke aus Gas und Staub kreist um die Sonne.', 'Die Erde ist ein glühender Ball.', 'Die Erde kühlt ab und bekommt eine Kruste.', 'Ein marsgrosser Himmelskörper prallt auf die Erde.', 'Aus den Trümmern entsteht der Mond.'] }
]);
U('erde-entstehung', 2, 'Detektiv im Urknall-Saal', 'Lückentext, Richtig/Falsch, Mond', [
  { typ: 'luecke', frage: 'Ergänze den Text der Zeitmaschine.', text: 'Die Erde entstand aus einer Wolke aus Gas und {{*Staub|Wasser|Eis}}. Zuerst war sie glühend heiss, dann kühlte sie ab und es bildete sich eine feste {{*Kruste|Wolke|Atmosphäre}}. Ein Himmelskörper, so gross wie der {{*Mars|Jupiter|Mond}}, prallte auf die Erde. Aus den Trümmern entstand der {{*Mond|Mars|Sonne}}.' },
  { typ: 'zahl', frage: 'In wie vielen Tagen umkreist der Mond die Erde ungefähr?', antwort: 27, toleranz: 1, einheit: 'Tage' },
  { typ: 'multi', frage: 'Welche gehören zu den sieben Kontinenten? Wähle alle richtigen.', optionen: ['*Antarktis', '*Australien und Ozeanien', 'Grönland', '*Südamerika', 'Arktis', '*Asien', 'Pazifik'] },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Auf der Südhalbkugel liegt mehr Land als auf der Nordhalbkugel.', false, 'Auf der Nordhalbkugel liegt deutlich mehr Land.'],
    ['Der Pazifik ist der grösste Ozean.', true],
    ['Ohne Atmosphäre wäre es auf der Erde im Durchschnitt wärmer.', false, 'Die Atmosphäre hält die Wärme fest; dank ihr sind es im Schnitt etwa 15 °C.'],
    ['Der Äquator teilt die Erde in eine Nord- und eine Südhalbkugel.', true]
  ]}
]);
U('erde-entstehung', 3, 'Die Professoren-Prüfung', 'Fehler finden und erklären', [
  { typ: 'fehlersuche', frage: 'Mein Assistent hat einen Text für die Museumstafel geschrieben – mit vier Fehlern! Klicke die falschen Wörter an.', text: 'Die Erde ist etwa 4,5 [[Millionen>Milliarden]] Jahre alt. Sie war zuerst glühend heiss und kühlte dann ab. Der Mond entstand, als ein Himmelskörper so gross wie der [[Jupiter>Mars]] auf die Erde prallte. Heute umkreist der Mond die Erde in etwa 27 Tagen. Die Erdoberfläche besteht zu rund 70 Prozent aus [[Land>Wasser]]. Es gibt sieben Kontinente und drei grosse [[Meere>Ozeane]].' },
  { typ: 'offen', frage: 'Erkläre in zwei bis drei Sätzen, wie der Mond nach der heute verbreitetsten Theorie entstanden ist.', muster: 'Ein Himmelskörper, etwa so gross wie der Mars, prallte auf die junge Erde. Dabei wurde viel Gestein ins All geschleudert und bildete einen Trümmerring um die Erde. Aus diesen Trümmern ballte sich der Mond zusammen.', stichworte: [['mars', 'himmelskörper', 'planet', 'theia'], ['prall', 'zusammenst', 'einschlag', 'kollision', 'aufprall'], ['trümmer', 'gestein', 'material', 'brocken', 'stück'], ['ballt', 'zusammen', 'sammel', 'verbunden', 'klump']] },
  { typ: 'offen', frage: 'Die Erde hat im Durchschnitt angenehme 15 °C. Erkläre, welche Rolle die Atmosphäre dabei spielt.', muster: 'Die Atmosphäre ist eine Lufthülle um die Erde. Sie hält einen Teil der Wärme der Sonne fest (wie eine Decke oder ein Treibhaus). Ohne sie wäre es auf der Erde viel kälter, im Durchschnitt unter null Grad.', stichworte: [['luft', 'hülle', 'gas'], ['wärme', 'warm', 'hitze', 'energie'], ['fest', 'zurück', 'decke', 'treibhaus', 'speicher', 'schützt', 'hält'], ['kälter', 'kalt', 'unter null', 'gefrier', 'minus']] },
  { typ: 'single', frage: 'Gagarin sah die Erde als Erster von oben – und sie war vor allem blau. Warum?', optionen: ['*Weil mehr als zwei Drittel der Oberfläche Wasser sind.', 'Weil die Atmosphäre aus blauem Gas besteht.', 'Weil das Weltall blau ist.', 'Weil die Kontinente von oben blau aussehen.'] }
]);

/* Raum 2 */
U('erde-bewegungen', 1, 'Karussellfahrt', 'Rotation, Revolution, Achse', [
  { typ: 'zuordnen', frage: 'Was gehört zusammen?', paare: [['Rotation', 'Drehung um die eigene Achse'], ['Revolution', 'Umlauf um die Sonne'], ['24 Stunden', 'Dauer einer Rotation'], ['365 Tage und knapp 6 Stunden', 'Dauer einer Revolution']] },
  { typ: 'single', frage: 'Wodurch entstehen Tag und Nacht?', optionen: ['*Durch die Drehung der Erde um ihre eigene Achse.', 'Durch den Umlauf der Erde um die Sonne.', 'Durch den Mond, der die Sonne verdeckt.', 'Durch die Wolken.'] },
  { typ: 'zahl', frage: 'Um wie viel Grad ist die Erdachse geneigt?', antwort: 23.5, toleranz: 0.5, einheit: '°' },
  { typ: 'zuordnen', frage: 'An welchem Datum beginnt auf der Nordhalbkugel welche Jahreszeit?', paare: [['21. März', 'Frühling'], ['21. Juni', 'Sommer'], ['23. September', 'Herbst'], ['21. Dezember', 'Winter']] },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Alle vier Jahre gibt es ein Schaltjahr mit dem 29. Februar.', true],
    ['Die Erde dreht sich von Norden gesehen im Uhrzeigersinn.', false, 'Sie dreht sich gegen den Uhrzeigersinn.'],
    ['Die Erde ist in 24 Zeitzonen eingeteilt.', true]
  ]}
]);
U('erde-bewegungen', 2, 'Der Jahreslauf-Projektor', 'Sonnenstand, Polartag, Zeitzonen', [
  { typ: 'luecke', frage: 'Schau im Jahreslauf-Projektor nach und ergänze.', text: 'Am 21. Juni steht die Sonne senkrecht über dem {{*nördlichen Wendekreis|Äquator|südlichen Wendekreis}}. Am Nordpol ist dann {{*Polartag|Polarnacht}}. Am 21. Dezember steht die Sonne senkrecht über dem {{*südlichen Wendekreis|nördlichen Wendekreis|Äquator}}. Am 21. März und am 23. September steht sie über dem {{*Äquator|Polarkreis|Nordpol}}.' },
  { typ: 'single', frage: 'Wie lange dauert der Polartag direkt am Nordpol?', optionen: ['*Etwa ein halbes Jahr', 'Genau einen Tag', 'Etwa einen Monat', 'Das ganze Jahr'] },
  { typ: 'zahl', frage: 'In Zürich ist es im Dezember 12:00 Uhr. Wie spät ist es dann in Tokio? (Benutze die Weltzeit-Uhrenwand.)', antwort: 20, einheit: 'Uhr' },
  { typ: 'zahl', frage: 'In Zürich ist es im Dezember 12:00 Uhr. Wie spät ist es dann in New York?', antwort: 6, einheit: 'Uhr' },
  { typ: 'single', frage: 'Warum gibt es Schaltjahre?', optionen: ['*Die Erde braucht für eine Runde um die Sonne knapp 6 Stunden mehr als 365 Tage.', 'Die Erde dreht sich jedes Jahr etwas langsamer.', 'Der Mond verschiebt die Erdbahn.', 'Damit der Februar nicht zu kurz ist.'] }
]);
U('erde-bewegungen', 3, 'Mythenjäger', 'Jahreszeiten erklären, rechnen', [
  { typ: 'rf', frage: 'Mythos oder Wahrheit? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Im Sommer ist es bei uns warm, weil die Erde dann näher bei der Sonne ist.', false, 'Die Jahreszeiten entstehen durch die geneigte Erdachse; im Januar ist die Erde der Sonne sogar am nächsten.'],
    ['Wenn bei uns Sommer ist, ist in Australien Winter.', true],
    ['Am Äquator sind Tag und Nacht das ganze Jahr etwa gleich lang.', true],
    ['Am südlichen Polarkreis ist am 21. Juni Polartag.', false, 'Am 21. Juni ist auf der Südhalbkugel Polarnacht; dort beginnt der Winter.']
  ]},
  { typ: 'offen', frage: 'Erkläre einem Kind der 5. Klasse, warum es bei uns Jahreszeiten gibt. Verwende die Begriffe «Erdachse» und «Sonnenstrahlen».', muster: 'Die Erdachse ist schief (23,5°). Auf dem Weg um die Sonne ist darum einmal die Nordhalbkugel zur Sonne geneigt, einmal die Südhalbkugel. Im Sommer treffen die Sonnenstrahlen bei uns steiler auf und die Tage sind länger – es wird warm. Im Winter kommen die Strahlen flach und die Tage sind kurz.', stichworte: [['achse'], ['schief', 'geneigt', '23,5', 'neigung', 'schräg'], ['um die sonne', 'umlauf', 'revolution', 'jahr'], ['steil', 'flach', 'senkrecht', 'länger', 'kürzer', 'winkel']] },
  { typ: 'zahl', frage: 'Ein Flugzeug startet im Dezember um 10:00 Uhr Zürcher Zeit und fliegt 9 Stunden nach New York. Um wie viel Uhr Ortszeit landet es in New York?', antwort: 13, einheit: 'Uhr' },
  { typ: 'zahl', frage: 'Im Juli ist es in Zürich 22:00 Uhr. Wie spät ist es in Sydney? (Benutze die Uhrenwand, Juli.)', antwort: 6, einheit: 'Uhr' },
  { typ: 'single', frage: 'Ein Forscher steht am 21. Dezember am Nordpol. Was erlebt er?', optionen: ['*Es ist den ganzen Tag dunkel.', 'Die Sonne steht mittags senkrecht über ihm.', 'Die Sonne geht nicht unter.', 'Tag und Nacht sind gleich lang.'] }
]);

/* Raum 3 */
U('klimazonen', 1, 'Ordnung im Gewächshaus', 'Pflanzen, Früchte und Zonen', [
  { typ: 'single', frage: 'Warum ist es am Äquator wärmer als an den Polen?', optionen: ['*Die Sonnenstrahlen treffen steil auf und verteilen sich auf eine kleine Fläche.', 'Am Äquator ist die Erde näher bei der Sonne.', 'Am Äquator gibt es mehr Wasser.', 'Die Sonne scheint am Äquator länger als 24 Stunden.'] },
  { typ: 'kategorie', frage: 'Wo wächst das? Ordne der Klimazone zu.', kategorien: ['Kalte Zone', 'Gemässigte Zone', 'Subtropen', 'Tropen'], items: [
    ['Bananen', 'Tropen'], ['Äpfel', 'Gemässigte Zone'], ['Oliven', 'Subtropen'], ['Moltebeeren', 'Kalte Zone'], ['Kakao', 'Tropen'], ['Orangen', 'Subtropen'], ['Kirschen', 'Gemässigte Zone'], ['Flechten und Moos', 'Kalte Zone']
  ]},
  { typ: 'zuordnen', frage: 'Welche Vegetationszone passt?', paare: [['Riesige Bäume, Lianen, es regnet das ganze Jahr', 'Tropischer Regenwald'], ['Kakteen, es regnet kaum', 'Wüste'], ['Buchen, Eichen, Ahorn', 'Laubmischwald'], ['Fichten, Kiefern, Lärchen', 'Nördlicher Nadelwald']] }
]);
U('klimazonen', 2, 'Die Klimazonen-Expedition', 'Vegetationszonen und ein Diagramm', [
  { typ: 'kategorie', frage: 'Zu welcher Klimazone gehört die Vegetationszone?', kategorien: ['Kalte Zone', 'Gemässigte Zone', 'Subtropen', 'Tropen'], items: [
    ['Tundra', 'Kalte Zone'], ['Steppe', 'Gemässigte Zone'], ['Savanne', 'Tropen'], ['Hartlaubgehölze', 'Subtropen'], ['Nördlicher Nadelwald', 'Kalte Zone'], ['Wüste', 'Subtropen'], ['Laubmischwald', 'Gemässigte Zone'], ['Tropischer Regenwald', 'Tropen']
  ]},
  { typ: 'reihenfolge', frage: 'Du reist vom Äquator Richtung Sahara. Bring die Zonen in die Reihenfolge, in der du sie durchquerst.', items: ['Tropischer Regenwald', 'Feuchtsavanne', 'Trockensavanne', 'Dornsavanne', 'Wüste'] },
  { typ: 'single', frage: 'Zu welcher Vegetationszone passt dieses Klimadiagramm?', diagramme: [KLIMA.manaus], optionen: ['*Tropischer Regenwald', 'Wüste', 'Laubmischwald', 'Tundra'] },
  { typ: 'single', frage: 'Was bedeutet «Tageszeitenklima»?', optionen: ['*Der Unterschied zwischen Tag und Nacht ist grösser als zwischen den Jahreszeiten.', 'Das Wetter ändert sich jede Stunde.', 'Es gibt nur am Tag Niederschlag.', 'Die Tage sind immer 24 Stunden hell.'] }
]);
U('klimazonen', 3, 'Diagramm-Detektiv', 'Drei Orte bestimmen und erklären', [
  { typ: 'zuordnen', frage: 'Drei Klimadiagramme, drei Vegetationszonen. Ordne zu.', diagramme: [KLIMA.kairo, KLIMA.rom, KLIMA.bamako], paare: [['Diagramm A', 'Wüste'], ['Diagramm B', 'Hartlaubgehölze'], ['Diagramm C', 'Savanne']] },
  { typ: 'offen', frage: 'Begründe deine Zuordnung von Diagramm B: Woran erkennst du die Hartlaubgehölze (Mittelmeerklima)?', diagramme: [KLIMA.rom], muster: 'Die Sommer sind heiss und trocken: Im Juni, Juli und August liegen die Balken unter der Temperaturkurve. Der Niederschlag fällt vor allem im Winter, und die Winter sind mild (keine Temperaturen unter null).', stichworte: [['sommer'], ['trocken', 'wenig regen', 'wenig niederschlag', 'unter der'], ['winter'], ['mild', 'nicht kalt', 'über null', 'warm']] },
  { typ: 'offen', frage: 'Moskau und Wetzikon liegen beide in der gemässigten Zone. Moskau hat aber kältere Winter und weniger Niederschlag. Erkläre den Unterschied mit den Begriffen «ozeanisch» und «kontinental».', diagramme: [KLIMA.wetzikon, KLIMA.moskau], muster: 'Wetzikon liegt näher am Atlantik und hat ein eher ozeanisches Klima: Das Meer gleicht die Temperaturen aus und bringt feuchte Luft. Moskau liegt weit weg vom Meer und hat ein kontinentales Klima: kalte Winter, warme Sommer und weniger Niederschlag.', stichworte: [['ozeanisch', 'meer', 'atlantik'], ['kontinental', 'weit weg', 'landesinnere', 'entfernt'], ['ausgleich', 'mild', 'feucht'], ['kalt', 'kälter', 'trocken', 'weniger']] },
  { typ: 'rf', frage: 'Stimmt das?', aussagen: [
    ['Im Diagramm von Kairo ist jeder Monat trocken.', true],
    ['In der Savanne regnet es das ganze Jahr gleich viel.', false, 'Die Savanne hat eine Regenzeit und eine Trockenzeit.'],
    ['Kartoffeln wachsen bis etwa 60° nördlicher Breite.', true]
  ]}
]);

/* Raum 4 */
U('wetter', 1, 'Lehrling in der Wetterküche', 'Begriffe und Wetterelemente', [
  { typ: 'zuordnen', frage: 'Wetter, Witterung oder Klima?', paare: [['«Gerade jetzt schneit es.»', 'Wetter'], ['«Die letzten zwei Wochen waren regnerisch.»', 'Witterung'], ['«In der Sahara regnet es fast nie.»', 'Klima']] },
  { typ: 'multi', frage: 'Welche gehören zu den Wetterelementen? Wähle alle richtigen.', optionen: ['*Temperatur', '*Wind', '*Luftdruck', '*Bewölkung', 'Breitengrad', '*Niederschlag', 'Vegetation'] },
  { typ: 'single', frage: 'Was ist der «Motor» des Wetters?', optionen: ['*Die Sonne', 'Der Mond', 'Die Erdrotation', 'Die Berge'] },
  { typ: 'reihenfolge', frage: 'Das Wolkenrezept: Bring die Schritte in die richtige Reihenfolge.', items: ['Die Sonne erwärmt das Wasser, es verdunstet.', 'Warme, feuchte Luft steigt auf.', 'Die Luft kühlt beim Aufsteigen ab.', 'Der Wasserdampf kondensiert zu Tröpfchen: eine Wolke.', 'Die Tropfen werden schwer und fallen als Regen.'] }
]);
U('wetter', 2, 'Hoch oder Tief?', 'Luftdruck und Wolkenstockwerke', [
  { typ: 'kategorie', frage: 'Gehört das zum Hoch oder zum Tief?', kategorien: ['Hochdruckgebiet', 'Tiefdruckgebiet'], items: [
    ['Die Luft sinkt ab.', 'Hochdruckgebiet'], ['Die Luft steigt auf.', 'Tiefdruckgebiet'], ['Wolken lösen sich auf.', 'Hochdruckgebiet'], ['Es bilden sich Wolken und Regen.', 'Tiefdruckgebiet'], ['Schönes, trockenes Wetter', 'Hochdruckgebiet'], ['Warme Luft', 'Tiefdruckgebiet']
  ]},
  { typ: 'luecke', frage: 'Ergänze.', text: 'Der Wind weht immer vom {{*Hoch|Tief}} ins {{*Tief|Hoch}}. Das Wetter spielt sich in der {{*Troposphäre|Stratosphäre|Ionosphäre}} ab. Sie ist am Äquator etwa [[15]] km dick und an den Polen etwa [[8]] km.' },
  { typ: 'kategorie', frage: 'In welchem Stockwerk wohnt die Wolke?', kategorien: ['oberes Stockwerk', 'mittleres Stockwerk', 'unteres Stockwerk', 'alle Stockwerke'], items: [
    ['Cirrus', 'oberes Stockwerk'], ['Altocumulus', 'mittleres Stockwerk'], ['Stratus', 'unteres Stockwerk'], ['Cumulonimbus', 'alle Stockwerke'], ['Cirrostratus', 'oberes Stockwerk'], ['Altostratus', 'mittleres Stockwerk']
  ]},
  { typ: 'single', frage: 'Woraus bestehen die Wolken im oberen Stockwerk?', optionen: ['*Aus Eiskristallen', 'Aus Wassertröpfchen', 'Aus Wasserdampf', 'Aus Staub'] }
]);
U('wetter', 3, 'Meister der Wolken', 'Wolkenbildung erklären', [
  { typ: 'offen', frage: 'Erkläre Schritt für Schritt, wie aus einem See eine Regenwolke wird. Verwende die Begriffe «verdunsten» und «kondensieren».', muster: 'Die Sonne erwärmt das Wasser des Sees, es verdunstet zu unsichtbarem Wasserdampf. Die warme, feuchte Luft steigt auf und kühlt dabei ab. Kalte Luft kann weniger Wasserdampf halten, darum kondensiert er zu winzigen Tröpfchen – eine Wolke entsteht. Werden die Tropfen zu schwer, regnet es.', stichworte: [['verdunst'], ['steigt', 'aufsteig', 'nach oben'], ['kühlt', 'kalt', 'abkühl'], ['kondens'], ['tröpfchen', 'tropfen', 'schwer', 'regn']] },
  { typ: 'kategorie', frage: 'Wie wird die Luft hier zum Aufsteigen gebracht?', kategorien: ['am Berg', 'durch Erwärmung', 'an einer Front'], items: [
    ['Feuchte Luft vom Meer wird an den Alpen nach oben gedrückt.', 'am Berg'], ['An einem heissen Sommernachmittag steigt über einem Acker Luft auf.', 'durch Erwärmung'], ['Kalte Luft schiebt sich unter warme Luft und hebt sie an.', 'an einer Front'], ['Über dem Tessin stauen sich Wolken vor dem Gotthard.', 'am Berg'], ['Über dem aufgeheizten Asphalt einer Stadt bilden sich Quellwolken.', 'durch Erwärmung']
  ]},
  { typ: 'fehlersuche', frage: 'Der Wetterbericht meines Assistenten enthält vier Fehler. Finde sie!', text: 'Morgen bestimmt ein [[Tiefdruckgebiet>Hochdruckgebiet]] unser Wetter: Die Luft sinkt ab und die Wolken lösen sich auf. Der Wind weht aus dem Hoch [[hinaus>hinein]] ins Tief. Im Westen nähert sich bereits ein Tief, dort steigt [[kalte>warme]] Luft auf. Dort bilden sich Wolken und am Abend gibt es [[Sonnenschein>Regen]].' },
  { typ: 'rf', frage: 'Richtig oder falsch? Begründe bei falschen Aussagen.', begruenden: true, aussagen: [
    ['Wasserdampf ist sichtbar – das, was aus dem Kochtopf aufsteigt.', false, 'Wasserdampf ist unsichtbar; was man sieht, sind kleine Tröpfchen.'],
    ['Eine Cumulonimbus-Wolke kann Gewitter bringen.', true],
    ['Hagel ist Wasser im festen Aggregatzustand.', true]
  ]}
]);

/* Raum 5 */
U('wetterlagen', 1, 'Fünf Wetterlagen', 'Wetterlagen erkennen', [
  { typ: 'zuordnen', frage: 'Welche Wetterlage passt?', paare: [['Kalter Wind aus Nordosten', 'Bise'], ['Warmer, trockener Fallwind auf der Alpennordseite', 'Südföhn'], ['Wechselhaft, feuchte Luft vom Atlantik', 'Westwindlage'], ['Sonnig, im Winter Nebel im Mittelland', 'Hochdrucklage'], ['Nachmittags Gewitter, kaum Wind', 'Flachdrucklage']] },
  { typ: 'single', frage: 'Aus welcher Richtung weht die Bise?', optionen: ['*Aus Nordosten', 'Aus Süden', 'Aus Westen', 'Aus Südwesten'] },
  { typ: 'single', frage: 'Bei welcher Wetterlage gibt es im Sommer am ehesten Nachmittagsgewitter?', optionen: ['*Flachdrucklage', 'Bise', 'Hochdrucklage', 'Südföhn'] }
]);
U('wetterlagen', 2, 'Wetterfrosch-Diplom', 'Beobachtungen deuten', [
  { typ: 'kategorie', frage: 'Welche Wetterlage steckt hinter der Beobachtung?', kategorien: ['Westwindlage', 'Hochdrucklage', 'Südföhn', 'Flachdrucklage', 'Bise'], items: [
    ['In Zürich sieht man die Alpen gestochen scharf, im Tessin regnet es stark.', 'Südföhn'],
    ['Im Januar liegt tagelang Nebel über dem Mittelland, auf dem Uetliberg scheint die Sonne.', 'Hochdrucklage'],
    ['Regen, dann Sonne, dann wieder Regen – und alles kommt von Westen.', 'Westwindlage'],
    ['Im Juli ist der Morgen sonnig, um 16 Uhr donnert es.', 'Flachdrucklage'],
    ['Im Februar ist es grau, eiskalt und windig aus Nordosten.', 'Bise'],
    ['Im Haslital ist es im März plötzlich 18 °C warm und stürmisch.', 'Südföhn']
  ]},
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [
    ['Bei einer Hochdrucklage gibt es keine Gewitter.', true],
    ['Kommt bei Westwind kalte Luft auf warme, regnet es lange und leicht.', false, 'Dann regnet es kurz und heftig; lange und leicht regnet es, wenn warme Luft auf kalte trifft.'],
    ['Bei Südföhn regnet es auf der Alpensüdseite.', true],
    ['Die Bise bringt im Sommer meist schönes, eher kühles Wetter.', true]
  ]}
]);
U('wetterlagen', 3, 'Chef-Meteorologin', 'Föhn erklären, Prognosen erstellen', [
  { typ: 'offen', frage: 'Erkläre, warum es bei Südföhn im Tessin regnet, während es in Altdorf (Uri) warm und trocken ist.', muster: 'Die Luft strömt von Süden gegen die Alpen und wird hochgedrückt (Stau). Dabei kühlt sie ab, der Wasserdampf kondensiert und es regnet auf der Südseite. Auf der Nordseite sinkt die nun trockene Luft ins Tal hinunter, erwärmt sich dabei und kommt als warmer, trockener, stürmischer Fallwind an.', stichworte: [['süd'], ['stau', 'hochgedrückt', 'aufsteig', 'steigt', 'hinauf'], ['regn', 'niederschlag', 'kondens', 'abregnen'], ['sinkt', 'fallwind', 'hinunter', 'absink'], ['warm', 'erwärm', 'trocken']] },
  { typ: 'offen', frage: 'Bei Bise im Winter ist es in Zürich grau, auf der Rigi aber sonnig. Erkläre, wie das sein kann.', muster: 'Die kalte Bise staut sich an den Alpen und dem Jura. Darüber liegt wärmere Luft wie ein Deckel. Unter diesem Deckel bildet sich Hochnebel: Im Mittelland ist es grau. Auf dem Berg ist man über dem Nebel und hat Sonne.', stichworte: [['kalt'], ['staut', 'stau', 'gefangen', 'deckel', 'liegen'], ['nebel', 'hochnebel'], ['über', 'oberhalb', 'höher', 'berg']] },
  { typ: 'single', frage: 'Du planst im August eine Bergwanderung. Die Prognose sagt: «Flachdrucklage, schwacher Wind.» Was ist die beste Planung?', optionen: ['*Früh starten und am frühen Nachmittag wieder im Tal sein.', 'Erst am Nachmittag starten, dann ist es wärmer.', 'Die Wanderung über Mittag machen, da ist es am sichersten.', 'Egal, bei schwachem Wind passiert nichts.'] },
  { typ: 'luecke', frage: 'Schreib den Wetterbericht fertig.', text: 'Ein kräftiges Hoch liegt über Mitteleuropa. Die Luft {{*sinkt ab|steigt auf}} und erwärmt sich, darum lösen sich die Wolken {{*auf|zu Gewittern auf}}. In den Niederungen hält sich am Morgen {{*Nebel|Hagel|Föhn}}. Gewitter sind {{*nicht zu erwarten|sehr wahrscheinlich}}.' }
]);

/* Raum 6 */
U('klimadiagramme', 1, 'Diagramm-Leser', 'Ein Klimadiagramm lesen', [
  { typ: 'single', frage: 'Was zeigen die blauen Balken in einem Klimadiagramm?', optionen: ['*Den Niederschlag pro Monat', 'Die Temperatur pro Monat', 'Die Sonnenstunden', 'Die Windstärke'] },
  { typ: 'zahl', frage: 'Schau das Diagramm von Wetzikon an. Wie warm ist es im wärmsten Monat (Juli)?', diagramme: [KLIMA.wetzikon], antwort: 18, toleranz: 1, einheit: '°C' },
  { typ: 'single', frage: 'In welchem Monat fällt in Wetzikon am meisten Niederschlag?', diagramme: [KLIMA.wetzikon], optionen: ['*August', 'Januar', 'April', 'Oktober'] },
  { typ: 'luecke', frage: 'Ergänze die Bauanleitung.', text: 'Auf der Achse links steht die {{*Temperatur|Niederschlagsmenge}} in °C, rechts der Niederschlag in {{*mm|cm|Litern pro Woche}}. Dabei gilt: 10 °C entsprechen [[20]] mm. Ein Monat ist trocken, wenn der Balken {{*unter|über}} der Temperaturlinie liegt.' }
]);
U('klimadiagramme', 2, 'Zeichne Wetzikon', 'Das eigene Klimadiagramm zeichnen', [
  { typ: 'klimadiagramm', frage: 'Zeichne das Klimadiagramm von Wetzikon. Wähle zuerst «Niederschlag» und klicke für jeden Monat auf die richtige Höhe. Wechsle dann zu «Temperatur» und setze die Punkte. (Kleine Abweichungen sind erlaubt.)', ort: 'Wetzikon', hoehe: 537, daten: true, ziel: { t: KLIMA.wetzikon.t, n: KLIMA.wetzikon.n } },
  { typ: 'zahl', frage: 'Rechne: Wie viel Niederschlag fällt in Wetzikon in einem ganzen Jahr? (Addiere alle Monate.)', antwort: 1123, toleranz: 5, einheit: 'mm' },
  { typ: 'zahl', frage: 'Wie viele Monate sind in Wetzikon trocken (Balken unter der Temperaturkurve)?', antwort: 0, einheit: 'Monate' }
]);
U('klimadiagramme', 3, 'Meisterzeichnerin', 'Moskau zeichnen und vergleichen', [
  { typ: 'klimadiagramm', frage: 'Zeichne das Klimadiagramm von Moskau (gerundete Werte). Achtung bei den Minusgraden!', ort: 'Moskau (Russland)', hoehe: 155, daten: true, ziel: { t: KLIMA.moskau.t, n: KLIMA.moskau.n } },
  { typ: 'zahl', frage: 'Berechne die Jahresschwankung der Temperatur in Moskau (wärmster minus kältester Monat).', antwort: 25, toleranz: 0, einheit: '°C' },
  { typ: 'offen', frage: 'Vergleiche die Diagramme von Moskau und Wetzikon. Nenne zwei Unterschiede und eine Gemeinsamkeit.', diagramme: [KLIMA.wetzikon, KLIMA.moskau], muster: 'Unterschiede: Moskau hat viel kältere Winter (bis −6 °C statt etwa 0 °C) und deutlich weniger Niederschlag (etwa 685 mm statt 1123 mm). Die Temperaturschwankung ist in Moskau grösser. Gemeinsamkeit: An beiden Orten fällt im Sommer am meisten Niederschlag, und kein Monat ist trocken.', stichworte: [['kälter', 'kalt', 'winter', 'minus'], ['weniger niederschlag', 'weniger regen', 'trockener', 'weniger mm', 'weniger'], ['sommer', 'kein monat', 'nicht trocken', 'gleich', 'beide']] },
  { typ: 'zuordnen', frage: 'Welche Beschreibung passt zu welchem Ort aus der Klimawerkstatt?', paare: [['Jeder Monat ist trocken, im Sommer fast 30 °C.', 'Kairo'], ['Immer um 27 °C, über 2000 mm Regen im Jahr.', 'Manaus'], ['Winter unter null, Sommer um 19 °C, eher wenig Niederschlag.', 'Moskau'], ['Kein Monat unter −1 °C, über 1100 mm Regen.', 'Wetzikon']] }
]);
})();
