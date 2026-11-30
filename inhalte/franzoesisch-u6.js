/* Team 1 AZ – Französisch › Unité 6 «Nous faisons notre pub» (dis donc! 7)
   Eigene Werbetexte und Jugendprobleme, Grammatik (vouloir, pouvoir, devoir, Adjektive mit vier Formen, in/im) und Wortschatz.
   Niveau bewusst tief: Anweisungen auf Deutsch, viele Auswahlaufgaben. */
(() => {
const fr = window.ZOPAMP_FAECHER.find(f => f.id === 'franzoesisch');
const u6 = fr.themen.find(t => t.id === 'u6');
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `fr-u6-${id}`, fach: 'franzoesisch', kapitel: `u6/${ordner}`, niveau, ...rest });

/* ====================== Compréhension écrite ====================== */
A('comprehension-ecrite', 'lire-1', 1, { thema: 'La pub', titel: 'La brosse à dents musicale', art: 'Werbetext',
  lesetext: { titel: 'Nouveau: la brosse à dents musicale!', untertitel: 'Eine Werbung', absaetze: [
    'Tu n\'aimes pas te brosser les dents? Voici la solution: la brosse à dents musicale «Dento-Pop»!',
    'Elle joue ta chanson préférée pendant deux minutes. Après deux minutes, la musique s\'arrête: tes dents sont propres!',
    'La brosse est jolie, pratique et facile à nettoyer. Elle existe en rouge, en bleu et en vert. Prix: seulement 19 francs. Deux ans de garantie!'
  ], glossar: [['se brosser les dents', 'die Zähne putzen'], ['la chanson', 'das Lied'], ['s\'arrêter', 'aufhören'], ['propre', 'sauber'], ['le prix', 'der Preis']] },
  fragen: [
    { typ: 'single', frage: 'Was macht die Zahnbürste?', optionen: ['*Sie spielt dein Lieblingslied.', 'Sie spricht mit dir.', 'Sie macht Fotos.'] },
    { typ: 'zahl', frage: 'Wie viele Minuten spielt die Musik?', antwort: 2, einheit: 'Minuten' },
    { typ: 'zahl', frage: 'Wie viel kostet die Zahnbürste?', antwort: 19, einheit: 'Franken' },
    { typ: 'multi', frage: 'In welchen Farben gibt es die Zahnbürste?', optionen: ['*rot', '*blau', '*grün', 'gelb', 'schwarz'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Die Zahnbürste ist leicht zu reinigen.', true], ['Es gibt fünf Jahre Garantie.', false, 'Es gibt zwei Jahre Garantie.']] }
  ] });
A('comprehension-ecrite', 'lire-2', 1, { thema: 'La pub', titel: 'Trois gadgets', art: 'Werbetexte',
  lesetext: { titel: 'Trois gadgets super pratiques', untertitel: 'Kurze Werbungen aus einem Katalog', absaetze: [
    'Le parapluie-chapeau: Il pleut? Avec ce chapeau, tes mains sont libres! Parfait pour faire du vélo. 15 francs.',
    'La lampe-réveil: Elle est petite et décorative. Le matin, elle fait de la lumière comme le soleil. Tu te réveilles de bonne humeur! 39 francs.',
    'Le robot-chaussettes: Il trouve toutes tes chaussettes et il range tes affaires. Il est rapide et écologique. 99 francs.'
  ], glossar: [['le parapluie', 'der Regenschirm'], ['le chapeau', 'der Hut'], ['il pleut', 'es regnet'], ['libre', 'frei'], ['la lumière', 'das Licht'], ['les chaussettes (f pl)', 'die Socken']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Welches Produkt kostet wie viel?', paare: [['le parapluie-chapeau', '15 francs'], ['la lampe-réveil', '39 francs'], ['le robot-chaussettes', '99 francs']] },
    { typ: 'zuordnen', frage: 'Welches Produkt hilft wobei?', paare: [['le parapluie-chapeau', 'Velo fahren, wenn es regnet'], ['la lampe-réveil', 'gut gelaunt aufwachen'], ['le robot-chaussettes', 'Socken finden und aufräumen']] },
    { typ: 'single', frage: 'Welches Produkt ist am teuersten?', optionen: ['*le robot-chaussettes', 'la lampe-réveil', 'le parapluie-chapeau'] },
    { typ: 'single', frage: 'Was bedeutet «pratique»?', optionen: ['*praktisch', 'teuer', 'schön'] }
  ] });
A('comprehension-ecrite', 'lire-3', 2, { thema: 'Les problèmes des ados', titel: 'Les problèmes des ados', art: 'Forum',
  lesetext: { titel: 'Forum: Quel est ton problème?', untertitel: 'Jugendliche erzählen von ihren Alltagsproblemen.', absaetze: [
    'Hugo (13 ans): Je dois ranger ma chambre chaque samedi. Mais je n\'ai pas envie! Ma chambre est petite et j\'ai beaucoup d\'affaires. Je veux un robot qui range tout.',
    'Lina (12 ans): Je veux avoir de bonnes notes, mais je ne peux pas me concentrer. Mon portable reçoit beaucoup de messages. Je dois apprendre le vocabulaire, mais je regarde toujours mon portable.',
    'Karim (13 ans): Mon argent de poche est trop petit: seulement 20 francs par mois! Je veux acheter des baskets, mais elles sont trop chères. Mes parents disent: «Tu dois économiser.»',
    'Zoé (12 ans): Le matin, je ne peux pas me lever. Je suis toujours en retard à l\'école. Je dois aller au lit plus tôt, mais le soir, je ne suis jamais fatiguée.'
  ], glossar: [['se concentrer', 'sich konzentrieren'], ['recevoir (il reçoit)', 'erhalten'], ['économiser', 'sparen'], ['se lever', 'aufstehen'], ['ne … jamais', 'nie']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wer hat welches Problem?', paare: [['Hugo', 'Er muss sein Zimmer aufräumen.'], ['Lina', 'Sie kann sich nicht konzentrieren.'], ['Karim', 'Er hat zu wenig Taschengeld.'], ['Zoé', 'Sie kommt am Morgen nicht aus dem Bett.']] },
    { typ: 'zahl', frage: 'Wie viel Taschengeld bekommt Karim pro Monat?', antwort: 20, einheit: 'Franken' },
    { typ: 'single', frage: 'Was wünscht sich Hugo?', optionen: ['*einen Roboter, der alles aufräumt', 'ein grösseres Zimmer', 'mehr Taschengeld'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Lina will gute Noten haben.', true], ['Karims Eltern kaufen ihm die Turnschuhe.', false, 'Sie sagen, er muss sparen.'], ['Zoé ist am Abend nie müde.', true]] },
    { typ: 'kategorie', frage: 'Welches Modalverb steht im Satz?', kategorien: ['vouloir (wollen)', 'pouvoir (können)', 'devoir (müssen)'], items: [['Je veux un robot.', 'vouloir (wollen)'], ['Je ne peux pas me concentrer.', 'pouvoir (können)'], ['Je dois ranger ma chambre.', 'devoir (müssen)'], ['Tu dois économiser.', 'devoir (müssen)']] }
  ] });
A('comprehension-ecrite', 'lire-4', 2, { thema: 'La pub', titel: 'Le sac magique', art: 'Werbetext',
  lesetext: { titel: 'Le sac «Toujours-Prêt»', untertitel: 'Werbung für einen Schulrucksack', absaetze: [
    'Tu oublies souvent tes affaires? Ton sac est trop lourd? Nous avons la solution à tous tes problèmes: le sac «Toujours-Prêt»!',
    'Grâce à une petite application sur ton portable, le sac sait quels cours tu as demain. Le soir, il te dit: «Attention! Tu as oublié ton livre de maths!»',
    'Le sac est très léger et il a plusieurs fonctions: il a une lampe pour le soir, un chargeur pour ton portable et une poche secrète pour ton argent de poche.',
    'Il existe en quatre couleurs: noir, gris, rouge et bleu. Il est beau, pratique et écologique, parce qu\'il est fait de bouteilles en plastique recyclées. Prix: 79 francs. Trois ans de garantie. Achète-le maintenant!'
  ], glossar: [['lourd/e', 'schwer'], ['léger/légère', 'leicht'], ['l\'application (f)', 'die App'], ['le cours', 'die Schulstunde'], ['la poche', 'die Tasche (an Kleidern/Rucksack)'], ['recyclé/e', 'rezykliert']] },
  fragen: [
    { typ: 'multi', frage: 'Welche Funktionen hat der Rucksack? Wähle alle richtigen Antworten.', optionen: ['*eine Lampe', '*ein Ladegerät', '*eine geheime Tasche', 'einen Lautsprecher', 'eine Kamera'] },
    { typ: 'single', frage: 'Woher weiss der Rucksack, welche Fächer du morgen hast?', optionen: ['*von einer App auf dem Handy', 'von der Lehrerin', 'Er weiss es nicht.'] },
    { typ: 'single', frage: 'Warum ist der Rucksack ökologisch?', optionen: ['*Er ist aus rezyklierten Plastikflaschen gemacht.', 'Er braucht keinen Strom.', 'Er ist aus Holz.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Der Rucksack ist sehr schwer.', false, 'Er ist sehr leicht (très léger).'], ['Es gibt ihn in vier Farben.', true], ['Es gibt drei Jahre Garantie.', true]] },
    { typ: 'luecke', frage: 'Wähle die Wörter aus dem Text.', text: 'Nous avons la {{*solution|question|problème}} à tous tes problèmes. Le sac a {{*plusieurs|seulement|toujours}} fonctions. {{*Achète|Achètes|Acheter}}-le maintenant!' }
  ] });
A('comprehension-ecrite', 'lire-5', 3, { thema: 'Inventions', titel: 'Des inventions de chez nous', art: 'Sachtext',
  lesetext: { titel: 'Des inventions françaises, suisses et belges', untertitel: 'Kennst du diese Erfindungen?', absaetze: [
    'Le Velcro (la bande auto-agrippante): En 1941, l\'ingénieur suisse Georges de Mestral fait une promenade avec son chien. Après, il trouve des petites fleurs de bardane dans les poils du chien. Il les regarde avec un microscope et il a une idée: une bande qui ferme sans boutons. Aujourd\'hui, on trouve le Velcro sur les chaussures, les sacs et même dans l\'espace!',
    'Le braille: Louis Braille est né en France en 1809. À l\'âge de trois ans, il a un accident et il devient aveugle. À 15 ans, il invente un alphabet avec des petits points. Avec les doigts, les personnes aveugles peuvent lire. Le braille est utilisé dans le monde entier.',
    'Le saxophone: Adolphe Sax est belge. En 1846, il invente un nouvel instrument de musique: le saxophone. Au début, les musiciens ne veulent pas jouer de cet instrument. Mais plus tard, il devient très célèbre, surtout dans le jazz.',
    'Le cinéma: En 1895, les frères Lumière, deux Français, présentent le premier film au public à Paris. Le film dure seulement 50 secondes. Il montre des ouvriers qui quittent une usine.'
  ], glossar: [['l\'ingénieur (m)', 'der Ingenieur'], ['la bardane', 'die Klette (Pflanze)'], ['les poils (m pl)', 'das Fell'], ['le bouton', 'der Knopf'], ['aveugle', 'blind'], ['le doigt', 'der Finger'], ['les ouvriers (m pl)', 'die Arbeiter'], ['l\'usine (f)', 'die Fabrik']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wer hat was erfunden?', paare: [['Georges de Mestral', 'den Klettverschluss'], ['Louis Braille', 'die Blindenschrift'], ['Adolphe Sax', 'das Saxophon'], ['die Brüder Lumière', 'das Kino']] },
    { typ: 'zuordnen', frage: 'Aus welchem Land kommt der Erfinder?', paare: [['Georges de Mestral', 'Schweiz'], ['Adolphe Sax', 'Belgien'], ['Louis Braille', 'Frankreich']] },
    { typ: 'single', frage: 'Woher hatte Georges de Mestral die Idee für den Klettverschluss?', optionen: ['*von kleinen Pflanzen im Fell seines Hundes', 'von seiner Katze', 'von einem Buch', 'aus dem Weltall'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Korrigiere die falschen Aussagen auf Deutsch.', begruenden: true, aussagen: [['Louis Braille hat die Blindenschrift mit 15 Jahren erfunden.', true], ['Die Musiker haben das Saxophon sofort geliebt.', false, 'Am Anfang wollten sie es nicht spielen.'], ['Der erste Film der Brüder Lumière dauerte 50 Minuten.', false, 'Er dauerte nur 50 Sekunden.']] },
    { typ: 'reihenfolge', frage: 'Ordne die Erfindungen von der ältesten zur neusten.', items: ['die Blindenschrift (Louis Braille)', 'das Saxophon', 'das Kino', 'der Klettverschluss'] },
    { typ: 'offen', frage: 'Welche Erfindung findest du am wichtigsten? Begründe auf Deutsch in zwei Sätzen.', zeilen: 3, muster: 'Ich finde die Blindenschrift am wichtigsten. Dank ihr können blinde Menschen auf der ganzen Welt lesen.', stichworte: [['Klett', 'Velcro', 'Blindenschrift', 'Braille', 'Saxophon', 'Kino', 'Film'], ['weil', 'denn', 'dank', 'können', 'wichtig', 'helfen']] }
  ] });
A('comprehension-ecrite', 'lire-6', 3, { thema: 'La pub', titel: 'Attention à la pub!', art: 'Magazinartikel',
  lesetext: { titel: 'Attention à la pub!', untertitel: 'Wie Werbung uns überzeugen will', absaetze: [
    'Chaque jour, nous voyons des centaines de publicités: à la télé, sur Internet, dans la rue et sur les réseaux sociaux. Elles veulent toutes la même chose: nous devons acheter leur produit.',
    'Pour ça, les publicités utilisent des trucs. D\'abord, elles disent que le produit est nouveau et parfait: «Le meilleur shampoing du monde!» Ensuite, elles montrent des personnes belles et heureuses. Le message est clair: «Avec ce produit, tu vas être heureux aussi!»',
    'Un autre truc: les influenceurs. Ils montrent des produits sur leurs vidéos et ils disent qu\'ils les adorent. Mais souvent, ils reçoivent de l\'argent pour ça. Les vidéos doivent avoir le mot «Publicité» ou «Pub», mais ce mot est parfois très petit.',
    'Alors, qu\'est-ce que tu peux faire? Pose-toi des questions: Est-ce que j\'ai vraiment besoin de ce produit? Est-ce qu\'il est trop cher? Est-ce qu\'il y a un produit moins cher ou plus écologique? Et n\'oublie pas: le bonheur, on ne peut pas l\'acheter!'
  ], glossar: [['des centaines de', 'Hunderte von'], ['le truc', 'der Trick'], ['le shampoing', 'das Shampoo'], ['clair/e', 'klar'], ['recevoir (ils reçoivent)', 'erhalten'], ['se poser des questions', 'sich Fragen stellen'], ['moins cher', 'billiger'], ['le bonheur', 'das Glück']] },
  fragen: [
    { typ: 'single', frage: 'Was wollen alle Werbungen?', optionen: ['*Dass wir ihr Produkt kaufen.', 'Dass wir lustige Videos schauen.', 'Dass wir glücklich sind.'] },
    { typ: 'multi', frage: 'Welche Tricks benutzt die Werbung? Wähle alle richtigen Antworten.', optionen: ['*Sie sagt, das Produkt ist neu und perfekt.', '*Sie zeigt schöne und glückliche Menschen.', '*Influencer zeigen Produkte in ihren Videos.', 'Sie sagt immer den genauen Preis.', 'Sie zeigt traurige Menschen.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Influencer bekommen oft Geld für ihre Videos.', true], ['Das Wort «Pub» ist in den Videos immer sehr gross.', false, 'Es ist manchmal sehr klein.'], ['Der Text sagt: Glück kann man nicht kaufen.', true]] },
    { typ: 'zuordnen', frage: 'Was bedeuten die Fragen im letzten Abschnitt?', paare: [['Est-ce que j\'ai vraiment besoin de ce produit?', 'Brauche ich dieses Produkt wirklich?'], ['Est-ce qu\'il est trop cher?', 'Ist es zu teuer?'], ['Est-ce qu\'il y a un produit plus écologique?', 'Gibt es ein ökologischeres Produkt?']] },
    { typ: 'markieren', frage: 'Klicke im 1. und 3. Abschnitt auf die Modalverben.', hinweis: 'Es sind 3.', text: 'Elles [[veulent]] toutes la même chose: nous [[devons]] acheter leur produit. Les vidéos [[doivent]] avoir le mot «Publicité».' },
    { typ: 'offen', frage: 'Hast du schon einmal etwas wegen einer Werbung gekauft? Erzähle auf Deutsch in zwei Sätzen.', zeilen: 3, muster: 'Ja, ich habe einmal Kopfhörer gekauft, weil ein Influencer sie in einem Video gezeigt hat. Sie waren aber gar nicht so gut.', stichworte: [['gekauft', 'kaufen', 'Werbung', 'Influencer', 'Video', 'nie', 'nein', 'ja']] }
  ] });

/* ====================== Grammaire ====================== */
const TH_MOD = { titel: 'vouloir, pouvoir, devoir', bloecke: [
  { tabelle: { kopf: ['', 'vouloir (wollen)', 'pouvoir (können, dürfen)', 'devoir (müssen)'], zeilen: [['je', 'je **veux**', 'je **peux**', 'je **dois**'], ['tu', 'tu **veux**', 'tu **peux**', 'tu **dois**'], ['il / elle', 'il **veut**', 'il **peut**', 'il **doit**'], ['nous', 'nous **voulons**', 'nous **pouvons**', 'nous **devons**'], ['vous', 'vous **voulez**', 'vous **pouvez**', 'vous **devez**'], ['ils / elles', 'ils **veulent**', 'ils **peuvent**', 'ils **doivent**']] } },
  { merke: 'Nach dem Modalverb steht das zweite Verb im **Infinitiv**: Je **dois ranger** ma chambre. Tu **peux nager** avec ton portable.' }
]};
const TH_ADJ = { titel: 'Les adjectifs: quatre formes', bloecke: [
  { tabelle: { kopf: ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'], zeilen: [['petit', 'petit**e**', 'petit**s**', 'petit**es**'], ['pratique', 'pratique', 'pratique**s**', 'pratique**s**'], ['heureux', 'heureu**se**', 'heureux', 'heureu**ses**'], ['décoratif', 'décorat**ive**', 'décoratif**s**', 'décorat**ives**'], ['bon', 'bon**ne**', 'bon**s**', 'bon**nes**'], ['cher', 'ch**è**r**e**', 'cher**s**', 'ch**è**r**es**'], ['beau', '**belle**', 'beau**x**', 'belle**s**'], ['nouveau', '**nouvelle**', 'nouveau**x**', 'nouvelle**s**']] } },
  { merke: 'Weiblich: meistens **+ e**. Mehrzahl: meistens **+ s**. Wörter auf **-x** bleiben in der männlichen Mehrzahl gleich (heureux → heureux).' }
]};
const TH_IN = { titel: '«in/im» und «inn/imm»', bloecke: [
  { tabelle: { kopf: ['Schreibung', 'Aussprache', 'Beispiele'], zeilen: [['in, im + Konsonant oder am Ende', 'nasal (durch die Nase)', 'un produit intéressant, important, simple, le jardin'], ['inn, imm, in + Vokal', 'nicht nasal: [in], [im]', 'innocent, immense, l\'image, la cuisine']] } }
]};
const G = (nr, niveau, thema, titel, theorie, fragen) => A('grammaire', `gram-${nr}`, niveau, { thema, titel, art: 'Übung', theorie, fragen });
const MOD = 'Les verbes modaux vouloir, pouvoir, devoir', ADJ = 'Les adjectifs: quatre formes', IN = 'Prononciation: in, im';
/* Niveau 1 */
G(1, 1, MOD, 'Les verbes modaux: le sens', TH_MOD, [
  { typ: 'zuordnen', frage: 'Was bedeuten die Modalverben?', paare: [['vouloir', 'wollen'], ['pouvoir', 'können, dürfen'], ['devoir', 'müssen']] },
  { typ: 'zuordnen', frage: 'Was bedeuten die Sätze?', paare: [['Je veux un robot.', 'Ich will einen Roboter.'], ['Je peux nager.', 'Ich kann schwimmen.'], ['Je dois ranger.', 'Ich muss aufräumen.']] }
]);
G(2, 1, MOD, 'Le verbe «vouloir»', TH_MOD, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «vouloir» zu.', paare: [['je', 'veux'], ['il', 'veut'], ['nous', 'voulons'], ['vous', 'voulez'], ['ils', 'veulent']] },
  { typ: 'single', frage: '«Elle ___ plus d\'argent de poche.»', optionen: ['*veut', 'veux', 'veulent', 'voulons'] }
]);
G(3, 1, MOD, 'Les verbes «pouvoir» et «devoir»', TH_MOD, [
  { typ: 'kategorie', frage: 'Gehört die Form zu «pouvoir» oder zu «devoir»?', kategorien: ['pouvoir', 'devoir'], items: [['je peux', 'pouvoir'], ['il peut', 'pouvoir'], ['nous pouvons', 'pouvoir'], ['ils peuvent', 'pouvoir'], ['je dois', 'devoir'], ['il doit', 'devoir'], ['nous devons', 'devoir'], ['ils doivent', 'devoir']] }
]);
G(4, 1, ADJ, 'Singulier ou pluriel?', TH_ADJ, [
  { typ: 'kategorie', frage: 'Einzahl oder Mehrzahl?', kategorien: ['singulier', 'pluriel'], items: [['un produit pratique', 'singulier'], ['des produits pratiques', 'pluriel'], ['une belle lampe', 'singulier'], ['de belles lampes', 'pluriel'], ['un robot rapide', 'singulier'], ['des robots rapides', 'pluriel']] },
  { typ: 'zuordnen', frage: 'Finde die weibliche Form.', paare: [['petit', 'petite'], ['bon', 'bonne'], ['beau', 'belle'], ['nouveau', 'nouvelle'], ['heureux', 'heureuse']] }
]);
G(5, 1, IN, 'in ou inn?', TH_IN, [
  { typ: 'kategorie', frage: 'Nasal oder nicht nasal? (Lies das Wort leise.)', kategorien: ['nasal (in, im)', 'nicht nasal (inn, imm, in + Vokal)'], items: [['intéressant', 'nasal (in, im)'], ['important', 'nasal (in, im)'], ['le jardin', 'nasal (in, im)'], ['simple', 'nasal (in, im)'], ['innocent', 'nicht nasal (inn, imm, in + Vokal)'], ['immense', 'nicht nasal (inn, imm, in + Vokal)'], ['l\'image', 'nicht nasal (inn, imm, in + Vokal)']] }
]);
/* Niveau 2 */
G(6, 2, MOD, 'vouloir, pouvoir, devoir dans des phrases', TH_MOD, [
  { typ: 'luecke', frage: 'Wähle die richtige Form.', text: 'Je {{*veux|veut|voulons}} avoir une bonne note. Tu {{*peux|peut|pouvez}} nager avec ton portable. Elle {{*doit|dois|doivent}} envoyer un message. Nous {{*voulons|voulez|veulent}} inventer un produit. Vous {{*pouvez|pouvons|peuvent}} acheter le robot. Ils {{*doivent|doit|devons}} ranger leurs affaires.' }
]);
G(7, 2, MOD, 'Quel verbe modal?', TH_MOD, [
  { typ: 'luecke', frage: 'Wähle das passende Modalverb.', text: 'J\'ai un test demain: je {{*dois|veux|peux}} apprendre le vocabulaire. J\'adore les baskets: je {{*veux|dois|peux}} acheter ces baskets. Avec ce robot, vous {{*pouvez|devez|voulez}} faire la cuisine rapidement. Il est malade: il {{*doit|peut|veut}} rester au lit.' },
  { typ: 'single', frage: 'Was steht nach einem Modalverb?', optionen: ['*ein Infinitiv (z. B. ranger)', 'ein Partizip (z. B. rangé)', 'ein Nomen ohne Verb'] }
]);
G(8, 2, ADJ, 'L\'adjectif juste', TH_ADJ, [
  { typ: 'luecke', frage: 'Wähle die richtige Form des Adjektivs.', text: 'C\'est une {{*nouvelle|nouveau|nouveaux}} invention. Les robots sont {{*rapides|rapide|rapidement}}. Elle est très {{*heureuse|heureux|heureuses}}. Ces produits sont trop {{*chers|cher|chères}}. Les lampes sont {{*belles|beaux|belle}}. C\'est un {{*bon|bonne|bons}} produit pour la santé.' }
]);
G(9, 2, ADJ, 'Les quatre formes', TH_ADJ, [
  { typ: 'tabelle', frage: 'Ergänze die fehlenden Formen des Adjektivs.', kopf: ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'], zeilen: [['petit', '[[petite]]', 'petits', '[[petites]]'], ['content', 'contente', '[[contents]]', '[[contentes]]'], ['pratique', '[[pratique]]', '[[pratiques]]', 'pratiques']] }
]);
G(10, 2, MOD, 'Les problèmes des ados', TH_MOD, [
  { typ: 'zuordnen', frage: 'Welche Lösung passt zum Problem?', paare: [['Je dois ranger ma chambre.', 'Le robot range vos affaires sans problème.'], ['Je veux avoir une bonne note.', 'L\'appareil vous aide à faire vos devoirs.'], ['Je ne peux pas nager avec mon portable.', 'Grâce à notre produit, vous pouvez nager avec votre portable.']] },
  { typ: 'kategorie', frage: 'vouloir, pouvoir oder devoir?', kategorien: ['vouloir', 'pouvoir', 'devoir'], items: [['ils veulent', 'vouloir'], ['tu veux', 'vouloir'], ['vous pouvez', 'pouvoir'], ['elle peut', 'pouvoir'], ['tu dois', 'devoir'], ['vous devez', 'devoir']] }
]);
/* Niveau 3 */
G(11, 3, MOD, 'Écris les formes', TH_MOD, [
  { typ: 'tabelle', frage: 'Schreibe die Formen von «vouloir», «pouvoir» und «devoir».', kopf: ['', 'vouloir', 'pouvoir', 'devoir'], zeilen: [['je', '[[veux]]', '[[peux]]', '[[dois]]'], ['il / elle', '[[veut]]', '[[peut]]', '[[doit]]'], ['nous', '[[voulons]]', '[[pouvons]]', '[[devons]]'], ['ils / elles', '[[veulent]]', '[[peuvent]]', '[[doivent]]']] }
]);
G(12, 3, MOD, 'Écris le verbe modal', TH_MOD, [
  { typ: 'luecke', frage: 'Schreibe die richtige Form des Modalverbs.', text: '(devoir) Je [[dois]] ranger ma chambre. (vouloir) Elle [[veut]] plus d\'argent de poche. (pouvoir) Avec cet objet, vous [[pouvez]] faire la cuisine. (vouloir) Nous [[voulons]] inventer un robot. (devoir) Les élèves [[doivent]] faire leurs devoirs. (pouvoir) Tu [[peux]] m\'aider?' }
]);
G(13, 3, ADJ, 'Écris l\'adjectif', TH_ADJ, [
  { typ: 'luecke', frage: 'Schreibe das Adjektiv in der richtigen Form.', text: 'C\'est une [[bonne]] (bon) idée. Les baskets sont trop [[chères]] (cher). Voici une [[nouvelle]] (nouveau) invention. Les robots sont [[pratiques]] (pratique). Mes amies sont [[heureuses]] (heureux). Ce sont de [[belles]] (beau) lampes.' }
]);
G(14, 3, 'Gemischt', 'Trouve les fautes', TH_MOD, [
  { typ: 'fehlersuche', frage: 'In dieser Werbung hat es 5 Fehler. Klicke auf die falschen Wörter.', text: 'Vous [[veut>voulez]] une chambre propre? Voici notre [[nouveau>nouvelle]] invention: le robot «Rangetout»! Il est petit et très [[pratiques>pratique]]. Avec lui, vous ne [[doit>devez]] plus ranger vos affaires. Les enfants sont heureux et les parents sont [[content>contents]]!' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Nous pouvons nager avec ce portable.', 'Nous pouvons nageons avec ce portable.', 'Nous peuvent nager avec ce portable.', 'Nous pouvez nager avec ce portable.'] }
]);
G(15, 3, 'Gemischt', 'Notre produit miracle', TH_ADJ, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Grâce à', 'ce produit,', 'vous', 'pouvez', 'nager', 'avec votre portable.'] },
  { typ: 'luecke', exakt: true, frage: 'Schreibe «in», «im», «inn» oder «imm». Hier zählt die genaue Schreibweise.', text: '[[in]]téressant · [[im]]portant · [[inn]]ocent · [[imm]]ense · s[[im]]ple · le jard[[in]]' },
  { typ: 'offen', frage: 'Erfinde ein Produkt und schreibe zwei Werbesätze auf Französisch. Benutze ein Modalverb und ein Adjektiv.', zeilen: 3, muster: 'Voici notre nouvelle invention: le stylo magique! Avec ce stylo pratique, vous pouvez faire vos devoirs en cinq minutes.', stichworte: [['peux', 'pouvez', 'veux', 'voulez', 'dois', 'devez', 'peut', 'veut'], ['nouveau', 'nouvelle', 'pratique', 'rapide', 'beau', 'belle', 'bon', 'bonne', 'écologique', 'joli', 'jolie', 'parfait', 'génial']] }
]);

/* ====================== Vocabulaire ====================== */
const VOC = [
  ['le produit', 'das Produkt', 'Le produit est contre les moustiques.', 'Lernziel 1'], ['contre', 'gegen', 'Le produit est contre les moustiques.', 'Lernziel 1'], ['pour', 'für, um zu', 'C\'est un bon produit pour brosser les animaux.', 'Lernziel 1'],
  ['un animal, les animaux', 'ein Tier, die Tiere', 'C\'est un bon produit pour brosser les animaux.', 'Lernziel 1'], ['une invention', 'eine Erfindung', 'C\'est une invention décorative et pratique.', 'Lernziel 1'], ['décoratif/décorative', 'dekorativ', 'C\'est une invention décorative et pratique.', 'Lernziel 1'],
  ['pratique', 'praktisch', '', 'Lernziel 1'], ['rapide', 'schnell', '', 'Lernziel 1'], ['joli/e', 'hübsch', '', 'Lernziel 1'],
  ['bon/bonne', 'gut', '', 'Lernziel 1'], ['mauvais/e', 'schlecht', '', 'Lernziel 1'], ['parfait/e pour vous', 'perfekt für Sie/euch', 'Cette invention est parfaite pour vous!', 'Lernziel 1'],
  ['C\'est aussi un cadeau original.', 'Es ist auch ein originelles Geschenk.', '', 'Lernziel 1'], ['Il a plusieurs fonctions.', 'Er/Es hat mehrere Funktionen.', 'Le couteau a plusieurs fonctions.', 'Lernziel 1'], ['trois ans de garantie', 'drei Jahre Garantie', 'Vous avez trois ans de garantie.', 'Lernziel 1'],
  ['toujours', 'immer', 'Vous avez toujours rêvé d\'un bon dentifrice?', 'Lernziel 1'], ['rêver de qc', 'von etw. träumen', 'Vous avez toujours rêvé d\'un bon dentifrice?', 'Lernziel 1'], ['le dentifrice', 'die Zahnpasta', '', 'Lernziel 1'],
  ['la brosse à dents', 'die Zahnbürste', '', 'Lernziel 1'], ['un appareil', 'ein Gerät', 'L\'appareil est facile à nettoyer.', 'Lernziel 1'], ['facile à nettoyer', 'leicht zu reinigen', 'L\'appareil est facile à nettoyer.', 'Lernziel 1'],
  ['maintenant', 'jetzt', 'Achetez le produit maintenant.', 'Lernziel 1'], ['avec cet objet, vous pouvez …', 'mit diesem Gegenstand können Sie/könnt ihr …', '', 'Lernziel 1'], ['grâce à', 'dank', 'Grâce à cet appareil, vous pouvez faire la cuisine rapidement.', 'Lernziel 1'],
  ['petit/e', 'klein', '', 'Lernziel 2'], ['grand/e', 'gross', '', 'Lernziel 2'], ['beau/belle', 'schön', '', 'Lernziel 2'],
  ['heureux/heureuse', 'glücklich', '', 'Lernziel 2'], ['content/e', 'zufrieden', '', 'Lernziel 2'], ['nouveau/nouvelle', 'neu', '', 'Lernziel 2'],
  ['écologique', 'ökologisch', '', 'Lernziel 2'], ['bon/bonne pour la santé', 'gesund', '', 'Lernziel 2'], ['bon marché', 'günstig, billig', 'Les produits sont bon marché.', 'Lernziel 2'],
  ['moche', 'hässlich', '', 'Lernziel 2'], ['ennuyeux/ennuyeuse', 'langweilig', '', 'Lernziel 2'], ['trop cher/chère', 'zu teuer', 'Ce produit est trop cher pour moi.', 'Lernziel 2'],
  ['le robot', 'der Roboter', 'Le robot peut nettoyer la maison en dix minutes seulement.', 'Lernziel 2'], ['seulement', 'nur', 'Le robot peut nettoyer la maison en dix minutes seulement.', 'Lernziel 2'],
  ['pouvoir', 'können, dürfen', '', 'Lernziel 3'], ['devoir', 'müssen', '', 'Lernziel 3'], ['vouloir', 'wollen', '', 'Lernziel 3'],
  ['une bonne/mauvaise note', 'eine gute/schlechte Note', 'Je veux avoir une bonne note.', 'Lernziel 3'], ['l\'argent (m) de poche', 'das Taschengeld', 'Elle veut plus d\'argent de poche.', 'Lernziel 3'], ['le message', 'die Nachricht', 'Je dois envoyer beaucoup de messages.', 'Lernziel 3'],
  ['ranger', 'aufräumen, versorgen, ordnen', 'Le robot range vos affaires sans problème.', 'Lernziel 3'], ['les affaires (f pl)', 'die Sachen', 'Le robot range vos affaires sans problème.', 'Lernziel 3'], ['sans', 'ohne', '', 'Lernziel 3'],
  ['le problème', 'das Problem', '', 'Lernziel 3'], ['la solution', 'die Lösung', 'Nous avons la solution à tous les problèmes.', 'Lernziel 3'], ['inventer', 'erfinden', 'Nous avons inventé un produit très écologique.', 'Lernziel 3'],
  ['nager', 'schwimmen', 'Grâce à notre produit, vous pouvez nager avec votre portable.', 'Lernziel 3'], ['aider qn', 'jmdm. helfen', 'Il vous aide à faire vos devoirs.', 'Lernziel 3']
];
u6.unterkapitel.find(u => u.id === 'vocabulaire').einleitung = { titel: 'Vocabulaire Unité 6 (dis donc! 7, S. 102–103)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder. Mit «Wörter» wählst du ein Lernziel.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', sprache: 'fr', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Français', 'Deutsch', 'Exemple'], zeilen: VOC.map(([f, d, b]) => [`**${f}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulaire', `voc-${nr}`, niveau, { thema: ['', 'Wörter und Bedeutungen', 'Wörter in Sätzen', 'Wörter schreiben'][niveau], titel, art: 'Vocabulaire', fragen });
V(1, 1, 'Le produit (Lernziel 1)', [
  { typ: 'zuordnen', frage: 'Ordne die französischen und deutschen Wörter zu.', paare: [['le produit', 'das Produkt'], ['une invention', 'eine Erfindung'], ['pratique', 'praktisch'], ['rapide', 'schnell'], ['un appareil', 'ein Gerät'], ['maintenant', 'jetzt'], ['toujours', 'immer'], ['contre', 'gegen']] },
  { typ: 'single', frage: 'Was bedeutet «la brosse à dents»?', optionen: ['*die Zahnbürste', 'die Zahnpasta', 'die Haarbürste'] }
]);
V(2, 1, 'Les adjectifs et les problèmes (Lernziel 2 und 3)', [
  { typ: 'zuordnen', frage: 'Ordne die Adjektive zu.', paare: [['heureux', 'glücklich'], ['content', 'zufrieden'], ['nouveau', 'neu'], ['moche', 'hässlich'], ['ennuyeux', 'langweilig'], ['bon marché', 'günstig']] },
  { typ: 'zuordnen', frage: 'Was bedeuten die Wörter?', paare: [['ranger', 'aufräumen'], ['nager', 'schwimmen'], ['inventer', 'erfinden'], ['la solution', 'die Lösung'], ['sans', 'ohne'], ['l\'argent de poche', 'das Taschengeld']] }
]);
V(3, 2, 'Les mots dans des phrases (1)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Le produit est {{*contre|pour|sans}} les moustiques. L\'appareil est facile à {{*nettoyer|rêver|nager}}. Vous avez trois ans de {{*garantie|fonctions|produits}}. Le couteau a {{*plusieurs|seulement|toujours}} fonctions. {{*Grâce|Contre|Sans}} à cet appareil, vous pouvez faire la cuisine rapidement.' },
  { typ: 'kategorie', frage: 'Positiv oder negativ?', kategorien: ['positif', 'négatif'], items: [['parfait', 'positif'], ['joli', 'positif'], ['pratique', 'positif'], ['moche', 'négatif'], ['ennuyeux', 'négatif'], ['trop cher', 'négatif']] }
]);
V(4, 2, 'Les mots dans des phrases (2)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Je veux avoir une bonne {{*note|solution|affaire}}. Elle veut plus d\'argent de {{*poche|santé|marché}}. Le robot {{*range|nage|rêve}} vos affaires sans problème. Nous avons la {{*solution|note|invention}} à tous les problèmes. Il vous {{*aide|invente|range}} à faire vos devoirs.' }
]);
V(5, 3, 'Écris les mots (1)', [
  { typ: 'tabelle', frage: 'Schreibe das französische Wort. Akzente musst du nicht unbedingt setzen.', kopf: ['Deutsch', 'Français'], zeilen: [['praktisch', '[[pratique]]'], ['schnell', '[[rapide]]'], ['neu', '[[nouveau/nouvelle]]'], ['glücklich', '[[heureux/heureuse]]'], ['ohne', '[[sans]]'], ['schwimmen', '[[nager]]'], ['erfinden', '[[inventer]]'], ['helfen', '[[aider]]']] }
]);
V(6, 3, 'Écris les mots (2)', [
  { typ: 'luecke', frage: 'Ergänze die Wörter. Der erste Buchstabe ist gegeben.', text: 'C\'est une invention d[[écorative]] et pratique. Les produits sont bon m[[arché]]. Ce produit est trop c[[her]] pour moi. Vous avez toujours r[[êvé]] d\'un bon dentifrice? Le robot peut nettoyer la maison en dix minutes s[[eulement]]. Je dois envoyer beaucoup de m[[essages]].' }
]);
})();
