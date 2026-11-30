/* Team 1 AZ – Französisch › Unité 3 «3, 2, 1… feu!» (dis donc! 7)
   Eigene Lesetexte zu Reisen und zum Mars, Grammatik (aller, à/en/au/aux, futur proche, ou/u) und Wortschatz.
   Niveau bewusst tief: Anweisungen auf Deutsch, viele Auswahlaufgaben. */
(() => {
const fr = window.ZOPAMP_FAECHER.find(f => f.id === 'franzoesisch');
const u3 = fr.themen.find(t => t.id === 'u3');
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `fr-u3-${id}`, fach: 'franzoesisch', kapitel: `u3/${ordner}`, niveau, ...rest });

/* ====================== Compréhension écrite ====================== */
A('comprehension-ecrite', 'lire-1', 1, { thema: 'Les vacances', titel: 'Une carte postale de Nice', art: 'Postkarte',
  lesetext: { titel: 'Une carte postale de Nice', untertitel: 'Nora schreibt ihrer Freundin Julie.', absaetze: [
    'Salut Julie! Je suis en vacances en France, à Nice, avec ma famille. Il fait chaud: 30 degrés!',
    'Nous logeons à l\'hôtel. L\'hôtel est au bord de la mer. Le matin, je vais à la plage et je lis un livre. L\'après-midi, nous visitons la ville.',
    'Demain, nous allons manger des spécialités: une pizza niçoise! Et le soir, nous allons regarder les étoiles sur la plage.',
    'Bises, Nora'
  ], glossar: [['il fait chaud', 'es ist heiss'], ['au bord de la mer', 'am Meer'], ['le matin', 'am Morgen'], ['demain', 'morgen']] },
  fragen: [
    { typ: 'single', frage: 'Wo macht Nora Ferien?', optionen: ['*in Nizza (Frankreich)', 'in Genf', 'in Italien', 'in Paris'] },
    { typ: 'single', frage: 'Wie ist das Wetter?', optionen: ['*Es ist heiss.', 'Es ist kalt.', 'Es regnet.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Nora übernachtet im Zelt.', false, 'Sie übernachtet im Hotel (Nous logeons à l\'hôtel).'], ['Das Hotel ist am Meer.', true], ['Am Morgen geht Nora an den Strand.', true], ['Am Abend schauen sie die Sterne an.', true]] },
    { typ: 'zuordnen', frage: 'Was bedeuten die Wörter aus dem Text?', paare: [['la plage', 'der Strand'], ['la mer', 'das Meer'], ['un livre', 'ein Buch'], ['les étoiles', 'die Sterne']] }
  ] });
A('comprehension-ecrite', 'lire-2', 1, { thema: 'La valise', titel: 'La valise de Luca', art: 'Kurzer Text',
  lesetext: { titel: 'La valise de Luca', untertitel: 'Luca packt seinen Koffer.', absaetze: [
    'Je m\'appelle Luca. Demain, je vais en Espagne avec mes parents. Nous allons à Barcelone.',
    'Dans ma valise, il y a deux shorts, quatre tee-shirts, un pantalon et une veste. Il y a aussi mon maillot de bain, mes baskets et ma casquette.',
    'Dans mon sac à main… non, dans mon sac à dos, il y a mon passeport, mes lunettes de soleil, mes jeux et mon chargeur.',
    'Les gants? Non! En Espagne, il fait chaud.'
  ], glossar: [['l\'Espagne (f)', 'Spanien'], ['le sac à dos', 'der Rucksack']] },
  fragen: [
    { typ: 'single', frage: 'Wohin reist Luca?', optionen: ['*nach Barcelona (Spanien)', 'nach Paris', 'nach Portugal', 'in die USA'] },
    { typ: 'multi', frage: 'Was ist im Koffer? Wähle alle richtigen Antworten.', optionen: ['*das Badezeug', '*die Turnschuhe', '*die Schirmmütze', 'die Handschuhe', 'das Kleid'] },
    { typ: 'kategorie', frage: 'Koffer oder Rucksack?', kategorien: ['valise', 'sac à dos'], items: [['les tee-shirts', 'valise'], ['la veste', 'valise'], ['le passeport', 'sac à dos'], ['les lunettes de soleil', 'sac à dos'], ['le chargeur', 'sac à dos']] },
    { typ: 'zahl', frage: 'Wie viele T-Shirts nimmt Luca mit?', antwort: 4, einheit: 'T-Shirts' },
    { typ: 'single', frage: 'Warum nimmt Luca keine Handschuhe mit?', optionen: ['*In Spanien ist es heiss.', 'Er hat keine Handschuhe.', 'Der Koffer ist voll.'] }
  ] });
A('comprehension-ecrite', 'lire-3', 2, { thema: 'Le voyage de classe', titel: 'Le programme du voyage', art: 'Reiseprogramm',
  lesetext: { titel: 'Voyage de classe à Genève – le programme', untertitel: 'Die Klasse 7b fährt drei Tage nach Genf.', absaetze: [
    'Lundi: Nous allons à Genève en train. Le voyage dure deux heures. À midi, nous mangeons un pique-nique au bord du lac. L\'après-midi, nous allons découvrir la vieille ville.',
    'Mardi: Le matin, nous allons visiter le CERN. C\'est un laboratoire de physique très célèbre. L\'après-midi, nous allons faire un tour en bateau sur le lac. Le soir, nous allons manger dans un restaurant.',
    'Mercredi: Nous allons au musée d\'histoire naturelle. Après, nous avons du temps libre en ville. À 16 heures, nous prenons le train pour rentrer.',
    'Nous logeons dans une auberge de jeunesse. Le voyage coûte 120 francs. N\'oubliez pas: un pull, des baskets, une casquette et une veste pour la pluie!'
  ], glossar: [['la vieille ville', 'die Altstadt'], ['célèbre', 'berühmt'], ['faire un tour en bateau', 'eine Bootsfahrt machen'], ['rentrer', 'nach Hause fahren'], ['l\'auberge de jeunesse (f)', 'die Jugendherberge'], ['n\'oubliez pas', 'vergesst nicht'], ['la pluie', 'der Regen']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Was macht die Klasse an welchem Tag?', paare: [['lundi', 'die Altstadt entdecken'], ['mardi', 'eine Bootsfahrt machen'], ['mercredi', 'ins Naturhistorische Museum gehen']] },
    { typ: 'zahl', frage: 'Wie viele Stunden dauert die Zugfahrt nach Genf?', antwort: 2, einheit: 'Stunden' },
    { typ: 'zahl', frage: 'Wie viel kostet die Reise?', antwort: 120, einheit: 'Franken' },
    { typ: 'single', frage: 'Wo übernachtet die Klasse?', optionen: ['*in einer Jugendherberge', 'in einem Hotel', 'im Zelt', 'bei Familien'] },
    { typ: 'multi', frage: 'Was soll man mitnehmen? Wähle alle richtigen Antworten.', optionen: ['*einen Pullover', '*Turnschuhe', '*eine Jacke für den Regen', 'das Badezeug', 'die Sonnenbrille'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Am Montag isst die Klasse ein Picknick am See.', true], ['Der CERN ist ein berühmtes Museum für Kunst.', false, 'Der CERN ist ein Physik-Labor (laboratoire de physique).'], ['Am Mittwoch um 16 Uhr fährt die Klasse nach Hause.', true]] }
  ] });
A('comprehension-ecrite', 'lire-4', 2, { thema: 'Les vacances', titel: 'Où vas-tu en vacances?', art: 'Forum',
  lesetext: { titel: 'Forum: Où vas-tu pendant les vacances d\'été?', untertitel: 'Vier Jugendliche erzählen von ihren Plänen.', absaetze: [
    'Elias (13 ans): Je vais aller au Portugal avec ma famille. Nous allons dormir sous la tente, près de la plage. Je vais faire du surf et manger beaucoup de poisson!',
    'Clara (12 ans): Moi, je vais aux États-Unis! Ma tante habite à New York. Nous allons visiter la ville et prendre beaucoup de photos. Le voyage en avion dure neuf heures.',
    'Samir (13 ans): Je reste en Suisse. Je vais aller à la montagne avec mon grand-père. Nous allons observer des animaux et regarder les étoiles la nuit. Il fait froid le soir, alors je prends une veste et des gants.',
    'Léna (12 ans): Je vais en Angleterre, à Londres, pour un cours de langue. Je vais habiter dans une famille anglaise. J\'ai besoin d\'un passeport.'
  ], glossar: [['dormir sous la tente', 'im Zelt schlafen'], ['le poisson', 'der Fisch'], ['la tante', 'die Tante'], ['l\'avion (m)', 'das Flugzeug'], ['le grand-père', 'der Grossvater'], ['un cours de langue', 'ein Sprachkurs']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wer reist wohin?', paare: [['Elias', 'nach Portugal'], ['Clara', 'in die USA'], ['Samir', 'in die Berge'], ['Léna', 'nach England']] },
    { typ: 'single', frage: 'Wer schläft im Zelt?', optionen: ['*Elias', 'Clara', 'Samir', 'Léna'] },
    { typ: 'single', frage: 'Warum nimmt Samir eine Jacke und Handschuhe mit?', optionen: ['*Am Abend ist es kalt.', 'Es regnet immer.', 'Er geht surfen.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Claras Tante wohnt in New York.', true], ['Der Flug nach New York dauert sechs Stunden.', false, 'Er dauert neun Stunden (neuf heures).'], ['Léna wohnt in London bei einer englischen Familie.', true]] },
    { typ: 'luecke', frage: 'Ergänze mit Wörtern aus dem Text.', text: 'Elias va {{*au|en|aux}} Portugal. Clara va {{*aux|au|en}} États-Unis. Léna va {{*en|au|aux}} Angleterre.' }
  ] });
A('comprehension-ecrite', 'lire-5', 3, { thema: 'Mars', titel: 'La vie sur Mars', art: 'Sachtext',
  lesetext: { titel: 'La vie sur Mars – un rêve pour demain?', untertitel: 'Ein Sachtext über den roten Planeten', absaetze: [
    'Mars est la quatrième planète du système solaire. On l\'appelle aussi «la planète rouge». Elle est deux fois plus petite que la Terre. Un jour sur Mars dure 24 heures et 37 minutes – presque comme sur la Terre.',
    'Mais le climat est extrême: la température moyenne est de –60 degrés. Il fait très froid, surtout la nuit. Il y a aussi des tempêtes de poussière. Une tempête peut durer plusieurs semaines.',
    'Sur Mars, il n\'y a pas d\'air pour respirer. Les astronautes vont avoir besoin d\'une combinaison spéciale pour sortir. Ils vont habiter dans des modules qui les protègent du froid.',
    'Le voyage de la Terre à Mars dure environ sept mois. Pour manger, les astronautes vont cultiver des légumes dans des serres. La viande? Impossible! Et pour parler avec la Terre, il faut être patient: un message a besoin de 20 minutes pour arriver.',
    'Beaucoup de scientifiques pensent que les premières personnes vont aller sur Mars dans quelques années. Et toi? Tu as envie de partir?'
  ], glossar: [['le système solaire', 'das Sonnensystem'], ['la température moyenne', 'die Durchschnittstemperatur'], ['la tempête de poussière', 'der Staubsturm'], ['respirer', 'atmen'], ['la combinaison', 'der Anzug'], ['protéger', 'schützen'], ['cultiver des légumes', 'Gemüse anbauen'], ['la serre', 'das Gewächshaus'], ['avoir envie de', 'Lust haben auf']] },
  fragen: [
    { typ: 'single', frage: 'Wie nennt man den Mars auch?', optionen: ['*den roten Planeten', 'den blauen Planeten', 'den kalten Stern', 'den kleinen Mond'] },
    { typ: 'zuordnen', frage: 'Welche Zahl gehört wozu?', paare: [['24 heures et 37 minutes', 'ein Tag auf dem Mars'], ['–60 degrés', 'die Durchschnittstemperatur'], ['sept mois', 'die Reise zum Mars'], ['20 minutes', 'eine Nachricht zur Erde']] },
    { typ: 'rf', frage: 'Richtig oder falsch? Korrigiere die falschen Aussagen auf Deutsch.', begruenden: true, aussagen: [['Der Mars ist grösser als die Erde.', false, 'Er ist zweimal kleiner als die Erde.'], ['Ein Staubsturm kann mehrere Wochen dauern.', true], ['Auf dem Mars kann man ohne Anzug atmen.', false, 'Es gibt keine Luft zum Atmen. Man braucht einen speziellen Anzug.'], ['Die Astronauten werden Gemüse in Gewächshäusern anbauen.', true]] },
    { typ: 'single', frage: 'Warum muss man geduldig sein, wenn man mit der Erde spricht?', optionen: ['*Eine Nachricht braucht 20 Minuten.', 'Es gibt kein Telefon auf dem Mars.', 'Die Astronauten schlafen viel.'] },
    { typ: 'markieren', frage: 'Im 3. und 4. Abschnitt steht das Futur proche (aller + Infinitiv). Klicke auf die Formen von «aller».', hinweis: 'Es sind 3.', text: 'Les astronautes [[vont]] avoir besoin d\'une combinaison. Ils [[vont]] habiter dans des modules. Pour manger, les astronautes [[vont]] cultiver des légumes.' },
    { typ: 'offen', frage: 'Möchtest du auf den Mars reisen? Schreibe auf Deutsch zwei Gründe für deine Antwort. Benutze Informationen aus dem Text.', zeilen: 3, muster: 'Nein, ich möchte nicht auf den Mars. Es ist dort sehr kalt (–60 Grad) und man kann ohne Anzug nicht atmen. Ausserdem dauert die Reise sieben Monate.', stichworte: [['kalt', 'Grad', 'Temperatur', 'Sturm', 'Luft', 'atmen', 'Anzug', 'Monate', 'Reise', 'Fleisch', 'Nachricht', 'spannend', 'Abenteuer', 'Planet']] }
  ] });
A('comprehension-ecrite', 'lire-6', 3, { thema: 'Jules Verne', titel: 'Jules Verne, l\'écrivain du futur', art: 'Porträt',
  lesetext: { titel: 'Jules Verne, l\'écrivain du futur', untertitel: 'Ein französischer Autor, der die Zukunft «gesehen» hat', absaetze: [
    'Jules Verne est né en 1828 à Nantes, en France. Nantes est une ville avec un grand port. Le petit Jules regarde souvent les bateaux et il rêve de voyages autour du monde.',
    'Ses parents veulent qu\'il soit avocat, comme son père. Mais Jules préfère écrire. Il va à Paris et il écrit des pièces de théâtre. Puis, en 1863, il publie son premier roman d\'aventures: «Cinq semaines en ballon».',
    'Après, il écrit beaucoup de romans célèbres: «De la Terre à la Lune» (1865), «Vingt mille lieues sous les mers» (1870) et «Le Tour du monde en quatre-vingts jours» (1872). Dans ses livres, il imagine des sous-marins, des voyages dans l\'espace et des machines volantes.',
    'Beaucoup de ces idées sont devenues réalité: en 1969, le premier homme marche sur la Lune – environ cent ans après le roman de Jules Verne! Jules Verne meurt en 1905 à Amiens. Aujourd\'hui, ses livres sont traduits dans plus de 140 langues.'
  ], glossar: [['est né', 'wurde geboren'], ['le port', 'der Hafen'], ['rêver de', 'träumen von'], ['l\'avocat (m)', 'der Anwalt'], ['publier', 'veröffentlichen'], ['le roman', 'der Roman'], ['le sous-marin', 'das U-Boot'], ['l\'espace (m)', 'der Weltraum'], ['devenir réalité', 'Wirklichkeit werden'], ['meurt (mourir)', 'stirbt (sterben)'], ['traduit', 'übersetzt']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Bringe das Leben von Jules Verne in die richtige Reihenfolge.', items: ['Er wird in Nantes geboren.', 'Er schaut als Kind die Schiffe im Hafen an.', 'Er schreibt in Paris Theaterstücke.', 'Er veröffentlicht «Cinq semaines en ballon».', 'Er stirbt in Amiens.'] },
    { typ: 'single', frage: 'Welchen Beruf sollte Jules Verne nach dem Wunsch seiner Eltern haben?', optionen: ['*Anwalt', 'Kapitän', 'Lehrer', 'Astronaut'] },
    { typ: 'zuordnen', frage: 'Ordne die Romane den Jahren zu.', paare: [['Cinq semaines en ballon', '1863'], ['De la Terre à la Lune', '1865'], ['Vingt mille lieues sous les mers', '1870'], ['Le Tour du monde en quatre-vingts jours', '1872']] },
    { typ: 'multi', frage: 'Was stellt sich Jules Verne in seinen Büchern vor? Wähle alle richtigen Antworten.', optionen: ['*U-Boote', '*Reisen ins Weltall', '*fliegende Maschinen', 'Smartphones', 'Elektroautos'] },
    { typ: 'zahl', frage: 'In wie viele Sprachen sind seine Bücher heute übersetzt? (mehr als …)', antwort: 140, einheit: 'Sprachen' },
    { typ: 'single', frage: 'Warum nennt man Jules Verne «l\'écrivain du futur»?', optionen: ['*Viele seiner Ideen wurden später Wirklichkeit.', 'Er lebte im Jahr 2000.', 'Er schrieb nur über die Zukunft von Nantes.', 'Er war der erste Mensch auf dem Mond.'] }
  ] });

/* ====================== Grammaire ====================== */
const TH_ALLER = { titel: 'Le verbe «aller» et le futur proche', bloecke: [
  { tabelle: { kopf: ['', 'aller (gehen)', 'futur proche: aller + Infinitiv'], zeilen: [['je', 'je **vais**', 'je **vais** visiter'], ['tu', 'tu **vas**', 'tu **vas** manger'], ['il / elle / on', 'il **va**', 'elle **va** partir'], ['nous', 'nous **allons**', 'nous **allons** dormir'], ['vous', 'vous **allez**', 'vous **allez** voyager'], ['ils / elles', 'ils **vont**', 'ils **vont** prendre des photos']] } },
  { merke: 'Das **futur proche** sagt, was bald passiert: **Je vais lire un livre.** = Ich werde ein Buch lesen. Achtung: **Je vais à Paris.** ist Präsens (ich gehe nach Paris) – hier folgt kein Verb im Infinitiv.' }
]};
const TH_PREP = { titel: 'à, en, au, aux', bloecke: [
  { tabelle: { kopf: ['Ort', 'Präposition', 'Beispiele'], zeilen: [['Stadt', '**à**', 'à Genève, à Paris, à Londres'], ['Land/Kontinent, weiblich (meist auf -e)', '**en**', 'en Suisse, en France, en Allemagne, en Afrique, en Europe'], ['Land, männlich', '**au**', 'au Portugal, au Canada, au Japon, au Maroc'], ['Land in der Mehrzahl', '**aux**', 'aux États-Unis, aux Pays-Bas']] } },
  { merke: 'Die gleiche Präposition gilt für **in** und **nach**: Je vais **en** Italie (nach Italien). J\'habite **en** Italie (in Italien).' }
]};
const TH_OU = { titel: '«ou» oder «u»?', bloecke: [
  { tabelle: { kopf: ['Schreibung', 'Aussprache', 'Beispiele'], zeilen: [['ou', 'wie deutsches «u»', 'vous, nous, jour, rouge, tout, bonjour'], ['u', 'wie deutsches «ü»', 'tu, une, sur, la lune, la musique, le bus']] } }
]};
const G = (nr, niveau, thema, titel, theorie, fragen) => A('grammaire', `gram-${nr}`, niveau, { thema, titel, art: 'Übung', theorie, fragen });
const ALLER = 'Le verbe «aller» et le futur proche', PREP = 'Les prépositions à, en, au, aux', OU = 'Prononciation: ou et u';
/* Niveau 1 */
G(1, 1, ALLER, 'Le verbe «aller»', TH_ALLER, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «aller» zu.', paare: [['je', 'vais'], ['tu', 'vas'], ['il', 'va'], ['nous', 'allons'], ['vous', 'allez'], ['ils', 'vont']] },
  { typ: 'single', frage: 'Welche Form passt? «Elle ___ à la plage.»', optionen: ['*va', 'vas', 'vais', 'vont'] }
]);
G(2, 1, PREP, 'Ville ou pays?', TH_PREP, [
  { typ: 'kategorie', frage: 'Stadt mit «à» oder Land/Kontinent mit «en»? Sortiere.', kategorien: ['à (Stadt)', 'en (Land/Kontinent)'], items: [['Genève', 'à (Stadt)'], ['Paris', 'à (Stadt)'], ['Lausanne', 'à (Stadt)'], ['Londres', 'à (Stadt)'], ['France', 'en (Land/Kontinent)'], ['Suisse', 'en (Land/Kontinent)'], ['Allemagne', 'en (Land/Kontinent)'], ['Afrique', 'en (Land/Kontinent)']] },
  { typ: 'single', frage: '«Ich gehe nach Genf» heisst …', optionen: ['*Je vais à Genève.', 'Je vais en Genève.', 'Je vais au Genève.'] }
]);
G(3, 1, PREP, 'à, en, au ou aux?', TH_PREP, [
  { typ: 'zuordnen', frage: 'Welche Präposition passt?', paare: [['___ Genève', 'à'], ['___ Allemagne', 'en'], ['___ Portugal', 'au'], ['___ États-Unis', 'aux']] },
  { typ: 'single', frage: 'Warum heisst es «au Portugal»?', optionen: ['*Portugal ist ein männliches Land (le Portugal).', 'Portugal ist eine Stadt.', 'Portugal ist ein Land in der Mehrzahl.'] }
]);
G(4, 1, ALLER, 'Le futur proche: reconnaître', TH_ALLER, [
  { typ: 'kategorie', frage: 'Präsens oder futur proche? Sortiere die Sätze.', kategorien: ['Präsens', 'futur proche'], items: [['Je mange une pizza.', 'Präsens'], ['Je vais manger une pizza.', 'futur proche'], ['Nous visitons Paris.', 'Präsens'], ['Nous allons visiter Paris.', 'futur proche'], ['Il prend des photos.', 'Präsens'], ['Il va prendre des photos.', 'futur proche']] },
  { typ: 'single', frage: 'Wie bildet man das futur proche?', optionen: ['*aller + Infinitiv', 'être + Infinitiv', 'faire + Infinitiv'] }
]);
G(5, 1, OU, 'ou ou u?', TH_OU, [
  { typ: 'luecke', frage: 'Wähle «ou» oder «u».', text: 'b{{*ou|u}}nj{{*ou|u}}r · t{{*u|ou}} · v{{*ou|u}}s · la l{{*u|ou}}ne · r{{*ou|u}}ge · la m{{*u|ou}}sique' },
  { typ: 'single', frage: 'Wie spricht man «u» in «tu» aus?', optionen: ['*wie «ü»', 'wie «u»', 'wie «o»'] }
]);
/* Niveau 2 */
G(6, 2, ALLER, '«aller» dans des phrases', TH_ALLER, [
  { typ: 'luecke', frage: 'Wähle die richtige Form von «aller».', text: 'Je {{*vais|va|vas}} à la piscine. Tu {{*vas|va|vais}} au cinéma? Mon frère {{*va|vas|vont}} en ville. Nous {{*allons|allez|vont}} à la plage. Vous {{*allez|allons|vont}} où? Mes parents {{*vont|va|allons}} en Italie.' }
]);
G(7, 2, PREP, 'Les prépositions dans des phrases', TH_PREP, [
  { typ: 'luecke', frage: 'Wähle die richtige Präposition.', text: 'Nous habitons {{*en|au|à}} Suisse. Elle va {{*à|en|au}} Lausanne. Je vais {{*au|en|aux}} Portugal. Ma tante habite {{*aux|au|en}} États-Unis. Ils restent deux mois {{*en|au|à}} Allemagne. Le pays se trouve {{*en|au|aux}} Afrique.' }
]);
G(8, 2, ALLER, 'Former le futur proche', TH_ALLER, [
  { typ: 'luecke', frage: 'Wähle die richtige Form von «aller».', text: 'Demain, je {{*vais|va|allons}} visiter Paris. Tu {{*vas|va|vont}} prendre des photos? Elle {{*va|vas|vais}} lire un livre. Nous {{*allons|allez|vont}} dormir à l\'hôtel. Vous {{*allez|allons|va}} manger des spécialités. Ils {{*vont|va|allez}} découvrir la ville.' },
  { typ: 'single', frage: '«Wir werden die Stadt entdecken» heisst …', optionen: ['*Nous allons découvrir la ville.', 'Nous allez découvrir la ville.', 'Nous allons découvre la ville.', 'Nous découvrons la ville.'] }
]);
G(9, 2, ALLER, 'Présent ou futur proche?', TH_ALLER, [
  { typ: 'kategorie', frage: 'Achtung, Falle! Präsens von «aller» oder futur proche?', kategorien: ['Präsens (aller = gehen)', 'futur proche (aller + Infinitiv)'], items: [['Je vais à la plage.', 'Präsens (aller = gehen)'], ['Je vais aller à la plage.', 'futur proche (aller + Infinitiv)'], ['Elle va en ville.', 'Präsens (aller = gehen)'], ['Elle va visiter la ville.', 'futur proche (aller + Infinitiv)'], ['Nous allons au cinéma.', 'Präsens (aller = gehen)'], ['Nous allons regarder un film.', 'futur proche (aller + Infinitiv)']] }
]);
G(10, 2, PREP, 'Les pays et les villes', TH_PREP, [
  { typ: 'kategorie', frage: 'Welche Präposition passt?', kategorien: ['à', 'en', 'au', 'aux'], items: [['Berne', 'à'], ['Londres', 'à'], ['Italie', 'en'], ['Angleterre', 'en'], ['Europe', 'en'], ['Canada', 'au'], ['Japon', 'au'], ['États-Unis', 'aux'], ['Pays-Bas', 'aux']] }
]);
/* Niveau 3 */
G(11, 3, ALLER, '«aller»: écris les formes', TH_ALLER, [
  { typ: 'tabelle', frage: 'Schreibe die Formen von «aller».', kopf: ['', 'aller'], zeilen: [['je', '[[vais]]'], ['tu', '[[vas]]'], ['il / elle', '[[va]]'], ['nous', '[[allons]]'], ['vous', '[[allez]]'], ['ils / elles', '[[vont]]']] },
  { typ: 'luecke', frage: 'Schreibe die richtige Form von «aller».', text: 'Où [[vas]]-tu? Je [[vais]] au Portugal. Et vous, vous [[allez]] où? Nous [[allons]] en France.' }
]);
G(12, 3, PREP, 'Écris la préposition', TH_PREP, [
  { typ: 'luecke', frage: 'Schreibe à, en, au oder aux.', text: 'Je vais [[à]] Genève. Mon cousin habite [[au]] Canada. Nous allons [[en]] Espagne. Ma tante va [[aux]] États-Unis. Le désert du Sahara se trouve [[en]] Afrique. Elle reste une semaine [[à]] Londres. Ils vont [[au]] Japon.' }
]);
G(13, 3, ALLER, 'Écris le futur proche', TH_ALLER, [
  { typ: 'luecke', frage: 'Schreibe die Sätze im futur proche. Beispiel: (visiter) Je → Je vais visiter …', text: '(manger) Nous [[allons manger]] des spécialités. (prendre) Tu [[vas prendre]] des photos. (dormir) Elles [[vont dormir]] sous la tente. (lire) Je [[vais lire]] un livre. (découvrir) Vous [[allez découvrir]] la ville. (aller) Il [[va aller]] à la plage.' }
]);
G(14, 3, PREP, 'Trouve les fautes', TH_PREP, [
  { typ: 'fehlersuche', frage: 'In diesem Text hat es 5 Fehler. Klicke auf die falschen Wörter.', text: 'Pendant les vacances, nous [[allez>allons]] voyager. D\'abord, nous allons [[en>à]] Paris. Après, nous allons [[au>en]] Espagne. Mon frère [[vont>va]] aller [[en>au]] Portugal avec ses copains. Et toi, tu vas où?' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Je vais aller aux États-Unis.', 'Je vais aller au États-Unis.', 'Je va aller aux États-Unis.', 'Je vais allé aux États-Unis.'] }
]);
G(15, 3, 'Gemischt', 'Mon voyage de rêve', TH_ALLER, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Cet été,', 'nous', 'allons', 'visiter', 'Londres', 'en Angleterre.'] },
  { typ: 'luecke', exakt: true, frage: 'Schreibe «ou» oder «u». Achtung: Hier zählt die genaue Schreibweise.', text: 'v[[ou]]s · s[[u]]r · le j[[ou]]r · [[u]]ne · t[[ou]]t · le b[[u]]s' },
  { typ: 'offen', frage: 'Wohin möchtest du reisen? Schreibe zwei Sätze im futur proche (z. B. «Je vais aller en Italie. Je vais manger des spécialités.»).', zeilen: 3, muster: 'Je vais aller au Portugal. Je vais faire du surf et je vais prendre des photos.', stichworte: [['vais', 'allons', 'va'], ['aller', 'visiter', 'manger', 'prendre', 'faire', 'dormir', 'découvrir', 'regarder', 'voyager']] }
]);

/* ====================== Vocabulaire ====================== */
const VOC = [
  ['la Terre', 'die Erde (Planet)', '', 'Lernziel 1'], ['premier/première', 'erste/r/s', 'C\'est la première personne sur Mars.', 'Lernziel 1'], ['le paysage', 'die Landschaft', 'Le paysage est comme un désert.', 'Lernziel 1'],
  ['le désert', 'die Wüste', 'Le paysage est comme un désert.', 'Lernziel 1'], ['la mer', 'das Meer', 'La maison est au bord de la mer.', 'Lernziel 1'], ['le lac', 'der See', '', 'Lernziel 1'],
  ['la montagne', 'der Berg', 'Dans les montagnes, il fait froid.', 'Lernziel 1'], ['Il fait froid.', 'Es ist kalt.', 'Dans les montagnes, il fait froid.', 'Lernziel 1'], ['Il fait chaud.', 'Es ist heiss/warm.', '', 'Lernziel 1'],
  ['le voyage', 'die Reise', 'Le voyage dure deux jours.', 'Lernziel 1'], ['durer', 'dauern', 'Le voyage dure deux jours.', 'Lernziel 1'], ['coûter', 'kosten', 'Le voyage coûte 120 francs.', 'Lernziel 1'],
  ['la viande', 'das Fleisch', '', 'Lernziel 1'], ['habiter', 'wohnen', 'Nous habitons à Lausanne.', 'Lernziel 1'], ['loger', 'übernachten', 'Vous logez à l\'hôtel.', 'Lernziel 1'],
  ['avoir besoin de', 'brauchen', 'Vous avez besoin d\'un passeport.', 'Lernziel 1'], ['une étoile', 'ein Stern', 'La nuit, je regarde les étoiles.', 'Lernziel 1'], ['la nuit', 'die Nacht, in der Nacht', 'La nuit, je regarde les étoiles.', 'Lernziel 1'],
  ['le jour', 'der Tag, am Tag', '', 'Lernziel 1'], ['deux fois par semaine (f)', 'zweimal pro Woche', 'Il fait du volley deux fois par semaine.', 'Lernziel 1'], ['le mois', 'der Monat', '', 'Lernziel 1'],
  ['le pays', 'das Land', 'Le pays se trouve en Afrique.', 'Lernziel 2'], ['se trouver', 'sich befinden', 'Le pays se trouve en Afrique.', 'Lernziel 2'], ['en Afrique (f)', 'in/nach Afrika', '', 'Lernziel 2'],
  ['en Allemagne (f)', 'in/nach Deutschland', 'Nous restons deux mois en Allemagne.', 'Lernziel 2'], ['en Angleterre (f)', 'in/nach England', 'Je vais en Angleterre.', 'Lernziel 2'], ['au Portugal (m)', 'in/nach Portugal', '', 'Lernziel 2'],
  ['aux États-Unis (m pl)', 'in die / in den Vereinigten Staaten (USA)', '', 'Lernziel 2'], ['à Genève', 'in/nach Genf', '', 'Lernziel 2'],
  ['pendant les vacances', 'in den Ferien', 'Pendant les vacances, elles vont aux États-Unis.', 'Lernziel 3'], ['aller', 'gehen', '', 'Lernziel 3'], ['à la plage', 'am Strand / an den Strand', 'J\'aime aller à la plage et lire un livre.', 'Lernziel 3'],
  ['Je vais lire un livre.', 'Ich werde ein Buch lesen.', '', 'Lernziel 3'], ['Nous allons découvrir la ville.', 'Wir werden die Stadt entdecken.', '', 'Lernziel 3'], ['J\'aime prendre des photos.', 'Ich mache gerne Fotos.', '', 'Lernziel 3'],
  ['Nous aimons sortir le soir.', 'Wir gehen am Abend gerne aus.', '', 'Lernziel 3'], ['manger des spécialités', 'Spezialitäten essen', 'Je vais au Portugal pour manger des spécialités.', 'Lernziel 3'], ['pour', 'um zu, für', 'Je vais au Portugal pour manger des spécialités.', 'Lernziel 3'],
  ['Où vas-tu?', 'Wohin gehst du?', '', 'Lernziel 3'], ['Qu\'est-ce que tu vas faire?', 'Was wirst du machen?', '', 'Lernziel 3'], ['visiter Paris', 'Paris besuchen', 'Je visite Paris avec ma famille.', 'Lernziel 3'],
  ['Nous allons dormir à l\'hôtel.', 'Wir werden im Hotel schlafen.', '', 'Lernziel 3'], ['la tente', 'das Zelt', '', 'Lernziel 3'], ['une île', 'eine Insel', 'L\'hôtel se trouve sur une île.', 'Lernziel 3'],
  ['les vêtements (m pl)', 'die Kleider', '', 'Lernziel 4'], ['Dans ma valise, il y a un pull.', 'In meinem Koffer hat es einen Pullover.', '', 'Lernziel 4'], ['le pantalon', 'die Hose', '', 'Lernziel 4'],
  ['le tee-shirt', 'das T-Shirt', '', 'Lernziel 4'], ['la veste', 'die Jacke', '', 'Lernziel 4'], ['le short', 'die Shorts', '', 'Lernziel 4'],
  ['beau/belle', 'schön', 'Elle a une belle robe.', 'Lernziel 4'], ['la robe', 'das Kleid', 'Elle a une belle robe.', 'Lernziel 4'], ['le maillot de bain', 'das Badezeug', '', 'Lernziel 4'],
  ['la chemise', 'das Hemd', '', 'Lernziel 4'], ['les chaussures (f pl)', 'die Schuhe', 'Les baskets sont des chaussures de sport.', 'Lernziel 4'], ['les baskets (f pl)', 'die Turnschuhe', 'Les baskets sont des chaussures de sport.', 'Lernziel 4'],
  ['la casquette', 'die Schirmmütze', '', 'Lernziel 4'], ['les gants (m pl)', 'die Handschuhe', '', 'Lernziel 4'], ['la trousse de toilette', 'das Necessaire', '', 'Lernziel 4'],
  ['le sac à main', 'die Handtasche', '', 'Lernziel 4'], ['le passeport', 'der Reisepass', '', 'Lernziel 4'], ['les lunettes de soleil (f pl)', 'die Sonnenbrille', '', 'Lernziel 4'],
  ['les jeux (m pl)', 'die Spiele', 'J\'aime faire des jeux pendant les vacances.', 'Lernziel 4'], ['le chargeur', 'das Ladegerät', '', 'Lernziel 4']
];
u3.unterkapitel.find(u => u.id === 'vocabulaire').einleitung = { titel: 'Vocabulaire Unité 3 (dis donc! 7, S. 115–116)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder. Mit «Wörter» wählst du ein Lernziel.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', sprache: 'fr', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Français', 'Deutsch', 'Exemple'], zeilen: VOC.map(([f, d, b]) => [`**${f}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulaire', `voc-${nr}`, niveau, { thema: ['', 'Wörter und Bedeutungen', 'Wörter in Sätzen', 'Wörter schreiben'][niveau], titel, art: 'Vocabulaire', fragen });
V(1, 1, 'Le voyage et les pays (Lernziel 1 und 2)', [
  { typ: 'zuordnen', frage: 'Ordne die französischen und deutschen Wörter zu.', paare: [['la Terre', 'die Erde'], ['la mer', 'das Meer'], ['le lac', 'der See'], ['la montagne', 'der Berg'], ['le voyage', 'die Reise'], ['la nuit', 'die Nacht'], ['le pays', 'das Land'], ['coûter', 'kosten']] },
  { typ: 'single', frage: 'Was bedeutet «Il fait froid»?', optionen: ['*Es ist kalt.', 'Es ist heiss.', 'Er macht Feuer.'] }
]);
V(2, 1, 'Les vacances et la valise (Lernziel 3 und 4)', [
  { typ: 'zuordnen', frage: 'Ordne die Kleider zu.', paare: [['le pantalon', 'die Hose'], ['la veste', 'die Jacke'], ['la robe', 'das Kleid'], ['la chemise', 'das Hemd'], ['les gants', 'die Handschuhe'], ['la casquette', 'die Schirmmütze']] },
  { typ: 'zuordnen', frage: 'Was bedeuten die Wörter?', paare: [['la plage', 'der Strand'], ['la tente', 'das Zelt'], ['une île', 'eine Insel'], ['le passeport', 'der Reisepass'], ['le chargeur', 'das Ladegerät'], ['les lunettes de soleil', 'die Sonnenbrille']] }
]);
V(3, 2, 'Les mots dans des phrases (1)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Le voyage {{*dure|coûte|loge}} deux jours. Il {{*coûte|dure|habite}} 120 francs. Vous avez {{*besoin|envie|peur}} d\'un passeport. La nuit, je regarde les {{*étoiles|montagnes|plages}}. Nous {{*habitons|durons|coûtons}} à Lausanne. Le paysage est comme un {{*désert|mois|jour}}.' },
  { typ: 'single', frage: 'Was passt nicht zu den anderen?', optionen: ['*le chargeur', 'la mer', 'le lac', 'la montagne'] }
]);
V(4, 2, 'Les mots dans des phrases (2)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Pendant les {{*vacances|vêtements|valises}}, nous allons au Portugal. J\'aime prendre des {{*photos|gants|nuits}}. Nous aimons {{*sortir|coûter|durer}} le soir. {{*Où|Pour|Qu\'}} vas-tu? Dans ma valise, il y a un {{*pull|lac|pays}}. Les baskets sont des {{*chaussures|chemises|casquettes}} de sport.' },
  { typ: 'kategorie', frage: 'Natur oder Koffer? Sortiere.', kategorien: ['la nature', 'la valise'], items: [['le désert', 'la nature'], ['la mer', 'la nature'], ['la montagne', 'la nature'], ['le maillot de bain', 'la valise'], ['la trousse de toilette', 'la valise'], ['le short', 'la valise']] }
]);
V(5, 3, 'Écris les mots (1)', [
  { typ: 'tabelle', frage: 'Schreibe das französische Wort. Akzente musst du nicht unbedingt setzen.', kopf: ['Deutsch', 'Français'], zeilen: [['das Meer', '[[la mer/mer]]'], ['die Reise', '[[le voyage/voyage]]'], ['das Land', '[[le pays/pays]]'], ['die Nacht', '[[la nuit/nuit]]'], ['der Strand', '[[la plage/plage]]'], ['das Zelt', '[[la tente/tente]]'], ['die Hose', '[[le pantalon/pantalon]]'], ['die Jacke', '[[la veste/veste]]']] }
]);
V(6, 3, 'Écris les mots (2)', [
  { typ: 'luecke', frage: 'Ergänze die Wörter. Der erste Buchstabe ist gegeben.', text: 'Le voyage d[[ure]] deux jours. Nous l[[ogeons]] à l\'hôtel. Il fait c[[haud]] à la plage. Le pays se t[[rouve]] en Afrique. J\'ai besoin de mon p[[asseport]]. Elle a une belle r[[obe]].' }
]);
})();
