/* Team 1 AZ – Französisch › Unité 2 «Amitiés pour la vie» (dis donc! 7)
   Eigene Lesetexte zum Thema Freundschaft, Grammatik (être, faire, Adjektive, é/è) und Wortschatz.
   Niveau bewusst tief: Anweisungen auf Deutsch, viele Auswahlaufgaben. */
(() => {
const fr = window.ZOPAMP_FAECHER.find(f => f.id === 'franzoesisch');
const u2 = fr.themen.find(t => t.id === 'u2');
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `fr-u2-${id}`, fach: 'franzoesisch', kapitel: `u2/${ordner}`, niveau, ...rest });

/* ====================== Compréhension écrite ====================== */
A('comprehension-ecrite', 'lire-1', 1, { thema: 'Mon meilleur ami', titel: 'Voici Noah', art: 'Kurzer Text',
  lesetext: { titel: 'Voici Noah', untertitel: 'Léa (12 ans) présente son meilleur ami.', absaetze: [
    'Salut! Je m\'appelle Léa. J\'ai 12 ans et j\'habite à Fribourg. Voici mon meilleur ami. Il s\'appelle Noah.',
    'Noah a 13 ans. Il est mon voisin. Il est drôle et très sportif. Il fait du foot et du vélo.',
    'Nous aimons les mêmes films. Le samedi, nous regardons un film ensemble. Nous rigolons beaucoup!',
    'Noah est toujours là pour moi. C\'est un ami génial.'
  ], glossar: [['le voisin', 'der Nachbar'], ['ensemble', 'zusammen'], ['rigoler', 'lachen'], ['toujours', 'immer']] },
  fragen: [
    { typ: 'single', frage: 'Wie alt ist Noah?', optionen: ['*13 Jahre', '12 Jahre', '14 Jahre'] },
    { typ: 'single', frage: 'Wo wohnt Léa?', optionen: ['*in Fribourg', 'in Genf', 'in Lausanne'] },
    { typ: 'multi', frage: 'Was macht Noah? Wähle alle richtigen Antworten.', optionen: ['*Er spielt Fussball.', '*Er fährt Fahrrad.', 'Er spielt Klavier.', 'Er tanzt.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Noah ist Léas Nachbar.', true], ['Noah ist langweilig.', false, 'Noah ist lustig (drôle).'], ['Am Samstag schauen sie zusammen einen Film.', true], ['Léa und Noah lachen nie.', false, 'Sie lachen viel (Nous rigolons beaucoup).']] },
    { typ: 'zuordnen', frage: 'Was bedeuten die Wörter aus dem Text?', paare: [['drôle', 'lustig'], ['sportif', 'sportlich'], ['génial', 'genial'], ['beaucoup', 'viel']] }
  ] });
A('comprehension-ecrite', 'lire-2', 1, { thema: 'Profils', titel: 'Trois profils', art: 'Steckbriefe',
  lesetext: { titel: 'Trois profils', untertitel: 'Drei Jugendliche aus Marly stellen sich vor.', absaetze: [
    'Emma, 12 ans – Je suis joyeuse et un peu timide. J\'aime la danse et la musique. Je joue du piano. Je déteste le foot.',
    'Malik, 13 ans – Je suis sportif et très drôle. Je fais du foot trois fois par semaine. J\'aime aussi faire la cuisine avec mon père.',
    'Sofia, 12 ans – Je suis tranquille et généreuse. J\'aime lire et regarder des films. Je joue de la guitare. Ma meilleure amie s\'appelle Emma.'
  ], glossar: [['timide', 'schüchtern'], ['trois fois par semaine', 'dreimal pro Woche'], ['lire', 'lesen']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wer macht was? Ordne zu.', paare: [['Emma', 'spielt Klavier'], ['Malik', 'kocht gern'], ['Sofia', 'spielt Gitarre']] },
    { typ: 'single', frage: 'Wer ist die beste Freundin von Sofia?', optionen: ['*Emma', 'Malik', 'Léa'] },
    { typ: 'single', frage: 'Wer mag Fussball nicht?', optionen: ['*Emma', 'Malik', 'Sofia'] },
    { typ: 'kategorie', frage: 'Wer ist wie? Ordne die Eigenschaften zu.', kategorien: ['Emma', 'Malik', 'Sofia'], items: [['joyeuse', 'Emma'], ['timide', 'Emma'], ['sportif', 'Malik'], ['drôle', 'Malik'], ['tranquille', 'Sofia'], ['généreuse', 'Sofia']] },
    { typ: 'zahl', frage: 'Wie oft pro Woche spielt Malik Fussball?', antwort: 3, einheit: 'Mal' }
  ] });
A('comprehension-ecrite', 'lire-3', 2, { thema: 'Le temps libre', titel: 'Le forum des copains', art: 'Forum',
  lesetext: { titel: 'Forum: Qu\'est-ce que tu fais avec tes amis?', untertitel: 'Drei Beiträge in einem Forum für Jugendliche', absaetze: [
    'Lucas (13 ans, Neuchâtel): Avec mon meilleur ami Tim, je joue à l\'ordinateur. Nous jouons ensemble le mercredi après-midi. Le dimanche, nous faisons du vélo au bord du lac. Tim est très patient: il m\'explique les jeux difficiles.',
    'Inès (12 ans, Bienne): Ma meilleure amie s\'appelle Chloé. Nous ne faisons pas de sport – nous détestons ça! Mais nous adorons la musique. Le samedi, nous allons en ville et nous faisons du shopping. Après, nous mangeons une glace.',
    'Yanis (13 ans, Sion): Moi, j\'ai trois copains. Nous faisons des grillades en été et nous faisons la fête chez moi. Nous sommes différents: Paul est tranquille, Marc est drôle et moi, je suis un peu égoïste… mais nous sommes toujours là pour les autres!'
  ], glossar: [['le mercredi', 'am Mittwoch'], ['au bord du lac', 'am See'], ['expliquer', 'erklären'], ['une glace', 'ein Glace / eine Glace'], ['égoïste', 'egoistisch']] },
  fragen: [
    { typ: 'kategorie', frage: 'Wer macht was mit den Freunden? Ordne zu.', kategorien: ['Lucas', 'Inès', 'Yanis'], items: [['am Computer spielen', 'Lucas'], ['Velo fahren', 'Lucas'], ['in die Stadt gehen', 'Inès'], ['Glace essen', 'Inès'], ['grillieren', 'Yanis'], ['Party machen', 'Yanis']] },
    { typ: 'single', frage: 'Was machen Inès und Chloé nicht gern?', optionen: ['*Sport', 'Musik hören', 'Shopping', 'Glace essen'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Tim erklärt Lucas schwierige Spiele.', true], ['Lucas und Tim fahren am Samstag Velo.', false, 'Sie fahren am Sonntag (le dimanche) Velo.'], ['Yanis hat drei Freunde.', true], ['Yanis findet, alle Freunde sind gleich.', false, 'Sie sind verschieden (différents).']] },
    { typ: 'luecke', frage: 'Wähle das richtige Wort aus dem Text.', text: 'Tim est très {{*patient|drôle|égoïste}}. Inès et Chloé adorent la {{*musique|danse|cuisine}}. Paul est {{*tranquille|sportif|génial}}.' },
    { typ: 'single', frage: 'Was bedeutet «Nous sommes toujours là pour les autres»?', optionen: ['*Wir sind immer für die anderen da.', 'Wir sind immer bei den anderen zu Hause.', 'Wir sind nie für die anderen da.'] }
  ] });
A('comprehension-ecrite', 'lire-4', 2, { thema: 'Correspondance', titel: 'Un e-mail de Camille', art: 'E-Mail',
  lesetext: { titel: 'Un e-mail de Camille', untertitel: 'Camille aus Lausanne schreibt ihrer neuen Brieffreundin Lara.', absaetze: [
    'Salut Lara! Merci pour ton e-mail. Moi, je m\'appelle Camille, j\'ai 12 ans et j\'habite à Lausanne avec ma mère et mon frère.',
    'Je te présente ma meilleure amie: elle s\'appelle Zoé. Je la connais depuis cinq ans. Elle est ma voisine, alors nous nous rencontrons presque tous les jours.',
    'Zoé est très sportive: elle fait de la danse et du vélo. Moi, je suis plus tranquille. Je préfère jouer de la guitare. Mais nous avons beaucoup de points communs: nous aimons les mêmes films et nous rigolons beaucoup.',
    'Je peux tout lui raconter. Elle est toujours là pour moi. Et toi? Comment s\'appelle ta meilleure amie? Qu\'est-ce que vous faites ensemble? Bises, Camille'
  ], glossar: [['je la connais', 'ich kenne sie'], ['depuis cinq ans', 'seit fünf Jahren'], ['presque tous les jours', 'fast jeden Tag'], ['raconter', 'erzählen'], ['Bises', 'Küsschen (Gruss)']] },
  fragen: [
    { typ: 'single', frage: 'Seit wann kennt Camille Zoé?', optionen: ['*seit fünf Jahren', 'seit einem Jahr', 'seit zwölf Jahren', 'seit fünf Monaten'] },
    { typ: 'single', frage: 'Warum sehen sich Camille und Zoé fast jeden Tag?', optionen: ['*Zoé ist ihre Nachbarin.', 'Sie sind in der gleichen Klasse.', 'Sie tanzen zusammen.'] },
    { typ: 'kategorie', frage: 'Wer macht was?', kategorien: ['Camille', 'Zoé', 'beide'], items: [['Gitarre spielen', 'Camille'], ['tanzen', 'Zoé'], ['Velo fahren', 'Zoé'], ['die gleichen Filme mögen', 'beide'], ['viel lachen', 'beide']] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Camille wohnt mit ihrer Mutter und ihrem Bruder.', true], ['Camille ist sportlicher als Zoé.', false, 'Zoé ist sportlich, Camille ist ruhiger (plus tranquille).'], ['Camille kann Zoé alles erzählen.', true]] },
    { typ: 'zuordnen', frage: 'Camille stellt Lara zwei Fragen. Was bedeuten sie?', paare: [['Comment s\'appelle ta meilleure amie?', 'Wie heisst deine beste Freundin?'], ['Qu\'est-ce que vous faites ensemble?', 'Was macht ihr zusammen?']] }
  ] });
A('comprehension-ecrite', 'lire-5', 3, { thema: 'Une amitié spéciale', titel: 'Jules et Madame Rossi', art: 'Magazinartikel',
  lesetext: { titel: 'Une amitié spéciale: Jules (13 ans) et Madame Rossi (82 ans)', untertitel: 'Ein Artikel aus einem Jugendmagazin', absaetze: [
    'Jules a 13 ans. Madame Rossi a 82 ans. Ils sont voisins depuis deux ans. Au début, ils disent seulement «Bonjour» dans l\'escalier. Mais un jour, Madame Rossi a besoin d\'aide avec son ordinateur.',
    'Jules est patient. Il lui explique comment écrire un e-mail et comment faire un appel vidéo avec sa petite-fille en Australie. Madame Rossi est très contente. Pour dire merci, elle fait un gâteau au chocolat.',
    'Maintenant, Jules va chez elle deux fois par semaine. Ils jouent aux cartes, ils parlent et ils rigolent beaucoup. Madame Rossi raconte des histoires de sa jeunesse en Italie. «Elle est drôle et très généreuse», dit Jules.',
    'Leurs points communs? Ils aiment tous les deux le foot et la cuisine italienne. Et leurs différences? Jules adore les jeux vidéo, tandis que Madame Rossi préfère les livres. «L\'âge, ce n\'est pas important», dit Madame Rossi. «Jules est mon ami.»'
  ], glossar: [['au début', 'am Anfang'], ['l\'escalier (m)', 'das Treppenhaus'], ['avoir besoin d\'aide', 'Hilfe brauchen'], ['un appel vidéo', 'ein Videoanruf'], ['la petite-fille', 'die Enkelin'], ['la jeunesse', 'die Jugend'], ['tous les deux', 'beide'], ['l\'âge (m)', 'das Alter']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Bringe die Ereignisse in die richtige Reihenfolge.', items: ['Jules und Madame Rossi sagen nur «Bonjour».', 'Madame Rossi braucht Hilfe mit dem Computer.', 'Jules erklärt ihr, wie man ein E-Mail schreibt.', 'Madame Rossi backt einen Schokoladenkuchen.', 'Jules besucht sie zweimal pro Woche.'] },
    { typ: 'single', frage: 'Mit wem macht Madame Rossi Videoanrufe?', optionen: ['*mit ihrer Enkelin in Australien', 'mit ihrer Tochter in Italien', 'mit Jules', 'mit ihrer Nachbarin'] },
    { typ: 'kategorie', frage: 'Gemeinsamkeit oder Unterschied? Sortiere.', kategorien: ['point commun', 'différence'], items: [['le foot', 'point commun'], ['la cuisine italienne', 'point commun'], ['les jeux vidéo / les livres', 'différence']] },
    { typ: 'rf', frage: 'Richtig oder falsch? Korrigiere die falschen Aussagen auf Deutsch.', begruenden: true, aussagen: [['Jules und Madame Rossi sind seit zwei Jahren Nachbarn.', true], ['Madame Rossi erzählt von ihrer Jugend in Spanien.', false, 'Sie erzählt von ihrer Jugend in Italien.'], ['Jules sagt, Madame Rossi sei lustig und grosszügig.', true], ['Für Madame Rossi ist das Alter sehr wichtig.', false, 'Sie sagt: «L\'âge, ce n\'est pas important.»']] },
    { typ: 'single', frage: 'Was bedeutet «tandis que» im letzten Abschnitt?', optionen: ['*wohingegen (während)', 'weil', 'zusammen mit', 'manchmal'] },
    { typ: 'offen', frage: 'Was findest du besonders an dieser Freundschaft? Schreibe zwei Sätze auf Deutsch.', zeilen: 3, muster: 'Jules und Madame Rossi sind sehr verschieden alt, aber sie sind trotzdem Freunde. Sie helfen einander: Jules hilft mit dem Computer, Madame Rossi backt einen Kuchen.', stichworte: [['alt', 'Alter', '82', '13'], ['helfen', 'hilft', 'Hilfe', 'Computer', 'zusammen', 'Freund']] }
  ] });
A('comprehension-ecrite', 'lire-6', 3, { thema: 'Le secret d\'une amitié', titel: 'Le secret d\'une vraie amitié', art: 'Umfrage',
  lesetext: { titel: 'Le secret d\'une vraie amitié', untertitel: 'Une classe de Bulle répond à la question: «Qu\'est-ce qu\'un vrai ami?»', absaetze: [
    'Nina: «Pour moi, un vrai ami est là pour moi quand j\'ai un problème. Je peux tout lui raconter et il ne dit rien aux autres.»',
    'Robin: «Mon meilleur ami et moi, nous sommes très différents. Il est calme, je suis bavard. Mais c\'est bien comme ça! Nous parlons beaucoup et je découvre d\'autres idées.»',
    'Aïcha: «Une vraie amie n\'est pas jalouse. Ma meilleure amie a aussi d\'autres copines, et ce n\'est pas un problème. Nous passons le temps libre ensemble, mais pas toujours.»',
    'Léon: «Le secret, c\'est l\'humour! Avec mes amis, je rigole presque tous les jours. Quand je suis triste, ils me font rire.»',
    'Mia: «Pour moi, il faut avoir des points communs. Mon amie et moi, nous jouons de la guitare dans le même groupe. La musique, c\'est notre passion.»'
  ], glossar: [['bavard/e', 'gesprächig'], ['découvrir', 'entdecken'], ['jaloux/jalouse', 'eifersüchtig'], ['triste', 'traurig'], ['faire rire', 'zum Lachen bringen'], ['la passion', 'die Leidenschaft']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Was ist für wen das Wichtigste an einer Freundschaft?', paare: [['Nina', 'Man kann alles erzählen.'], ['Robin', 'Man kann verschieden sein.'], ['Aïcha', 'Man ist nicht eifersüchtig.'], ['Léon', 'Man lacht zusammen.'], ['Mia', 'Man hat Gemeinsamkeiten.']] },
    { typ: 'single', frage: 'Wie ist Robin?', optionen: ['*gesprächig', 'ruhig', 'eifersüchtig', 'traurig'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Aïchas beste Freundin hat auch andere Freundinnen.', true], ['Aïcha und ihre Freundin verbringen immer die ganze Freizeit zusammen.', false, 'Sie sind oft zusammen, aber nicht immer (pas toujours).'], ['Mia und ihre Freundin spielen in der gleichen Band.', true], ['Wenn Léon traurig ist, lassen ihn seine Freunde in Ruhe.', false, 'Sie bringen ihn zum Lachen (ils me font rire).']] },
    { typ: 'luecke', frage: 'Ergänze mit Wörtern aus dem Text.', text: 'Un vrai ami est {{*là|loin|triste}} pour moi. Une vraie amie n\'est pas {{*jalouse|joyeuse|généreuse}}. Le secret de Léon, c\'est l\'{{*humour|ordinateur|école}}.' },
    { typ: 'single', frage: 'Welcher Satz passt am besten als Überschrift für den ganzen Text?', optionen: ['*Jede Person hat ein anderes Geheimnis für gute Freundschaft.', 'Freunde müssen immer gleich sein.', 'Freundschaft ist nicht wichtig.', 'Alle Kinder spielen Gitarre.'] },
    { typ: 'offen', frage: 'Und du? Was ist für dich ein vrai ami / une vraie amie? Schreibe einen Satz auf Französisch. Du kannst einen Satz aus dem Text als Muster nehmen.', zeilen: 2, muster: 'Pour moi, une vraie amie est toujours là pour moi.', stichworte: [['ami', 'amie', 'copain', 'copine'], ['est', 'sont', 'peux', 'rigole', 'aime', 'là']] }
  ] });

/* ====================== Grammaire ====================== */
const TH_ETRE = { titel: 'Les verbes «être» et «faire»', bloecke: [
  { tabelle: { kopf: ['', 'être (sein)', 'faire (machen)'], zeilen: [['je', 'je **suis**', 'je **fais**'], ['tu', 'tu **es**', 'tu **fais**'], ['il / elle / on', 'il **est**', 'il **fait**'], ['nous', 'nous **sommes**', 'nous **faisons**'], ['vous', 'vous **êtes**', 'vous **faites**'], ['ils / elles', 'ils **sont**', 'ils **font**']] } },
  { merke: '**faire** + Sport oder Tätigkeit: faire **du** foot, faire **de la** danse, faire **des** grillades. **jouer à** + Spiel (jouer **au** foot, jouer **à l\'**ordinateur), **jouer de** + Instrument (jouer **du** piano, jouer **de la** guitare).' }
]};
const TH_ADJ = { titel: 'L\'accord de l\'adjectif', bloecke: [
  { tabelle: { kopf: ['Regel', 'masculin', 'féminin'], zeilen: [['meistens + **e**', 'patient, original, amusant', 'patient**e**, original**e**, amusant**e**'], ['endet schon auf **-e**: bleibt gleich', 'drôle, tranquille, sympathique', 'drôle, tranquille, sympathique'], ['**-if** → **-ive**', 'sportif, compréhensif', 'sport**ive**, compréhens**ive**'], ['**-eux** → **-euse**', 'joyeux, généreux', 'joy**euse**, génér**euse**'], ['speziell', 'beau', '**belle**']] } },
  { merke: 'Das Adjektiv passt sich dem Nomen an: **Mon ami** est sportif. **Mon amie** est sportiv**e**. **Mes amis** sont sportif**s**. In der Mehrzahl kommt meistens ein **-s** dazu.' }
]};
const TH_E = { titel: '«é» oder «è»?', bloecke: [
  { tabelle: { kopf: ['Zeichen', 'Name', 'Aussprache', 'Beispiele'], zeilen: [['é', 'accent aigu', 'geschlossen, wie «e» in «Tee»', 'télé, vélo, cinéma, préféré, généreux'], ['è', 'accent grave', 'offen, wie «ä» in «Bär»', 'père, mère, frère, très, élève']] } },
  { merke: 'Ein Wort kann beide Zeichen haben: **é**l**è**ve, **pré**f**è**re.' }
]};
const G = (nr, niveau, thema, titel, theorie, fragen) => A('grammaire', `gram-${nr}`, niveau, { thema, titel, art: 'Übung', theorie, fragen });
const ETRE = 'Les verbes «être» et «faire»', ADJ = 'L\'accord de l\'adjectif', EE = 'Prononciation: é et è';
/* Niveau 1 */
G(1, 1, ETRE, 'Le verbe «être»', TH_ETRE, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «être» zu.', paare: [['je', 'suis'], ['tu', 'es'], ['il', 'est'], ['nous', 'sommes'], ['vous', 'êtes'], ['ils', 'sont']] },
  { typ: 'single', frage: 'Welche Form passt? «Elle ___ ma meilleure amie.»', optionen: ['*est', 'es', 'suis', 'sont'] },
  { typ: 'single', frage: 'Welche Form passt? «Nous ___ voisins.»', optionen: ['*sommes', 'êtes', 'sont', 'est'] }
]);
G(2, 1, ETRE, 'Le verbe «faire»', TH_ETRE, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «faire» zu.', paare: [['je', 'fais'], ['il', 'fait'], ['nous', 'faisons'], ['vous', 'faites'], ['elles', 'font']] },
  { typ: 'luecke', frage: 'Wähle die richtige Form.', text: 'Tu {{*fais|fait|font}} du vélo. Nous {{*faisons|faites|fais}} des grillades. Elles {{*font|fait|faisons}} la fête.' }
]);
G(3, 1, ADJ, 'Masculin ou féminin?', TH_ADJ, [
  { typ: 'kategorie', frage: 'Ist das Adjektiv männlich (masculin) oder weiblich (féminin)?', kategorien: ['masculin', 'féminin'], items: [['sportif', 'masculin'], ['sportive', 'féminin'], ['joyeux', 'masculin'], ['joyeuse', 'féminin'], ['patient', 'masculin'], ['patiente', 'féminin'], ['beau', 'masculin'], ['belle', 'féminin']] },
  { typ: 'zuordnen', frage: 'Finde die weibliche Form.', paare: [['original', 'originale'], ['généreux', 'généreuse'], ['compréhensif', 'compréhensive'], ['drôle', 'drôle']] }
]);
G(4, 1, EE, 'é ou è?', TH_E, [
  { typ: 'luecke', frage: 'Wähle «é» oder «è».', text: 'la t{{*é|è}}l{{*é|è}} · le v{{*é|è}}lo · le p{{*è|é}}re · la m{{*è|é}}re · tr{{*è|é}}s · le cin{{*é|è}}ma' },
  { typ: 'single', frage: 'Wie heisst der Akzent auf «è» (wie in «père»)?', optionen: ['*accent grave', 'accent aigu', 'accent circonflexe'] }
]);
G(5, 1, ETRE, 'jouer à ou jouer de?', TH_ETRE, [
  { typ: 'kategorie', frage: 'Spiel/Sport oder Instrument? Sortiere.', kategorien: ['jouer au / à l\' … (Spiel)', 'jouer du / de la … (Instrument)'], items: [['jouer au foot', 'jouer au / à l\' … (Spiel)'], ['jouer à l\'ordinateur', 'jouer au / à l\' … (Spiel)'], ['jouer aux cartes', 'jouer au / à l\' … (Spiel)'], ['jouer du piano', 'jouer du / de la … (Instrument)'], ['jouer de la guitare', 'jouer du / de la … (Instrument)'], ['jouer du violon', 'jouer du / de la … (Instrument)']] },
  { typ: 'single', frage: '«Ich spiele Klavier» heisst …', optionen: ['*Je joue du piano.', 'Je joue au piano.', 'Je fais du piano.'] }
]);
/* Niveau 2 */
G(6, 2, ETRE, '«être» dans des phrases', TH_ETRE, [
  { typ: 'luecke', frage: 'Wähle die richtige Form von «être».', text: 'Je {{*suis|es|est}} tranquille. Mon frère {{*est|es|suis}} très drôle. Vous {{*êtes|sommes|sont}} sympathiques. Mes copains {{*sont|est|sommes}} sportifs. Tu {{*es|est|êtes}} génial!' },
  { typ: 'single', frage: '«Wir sind Nachbarn» heisst …', optionen: ['*Nous sommes voisins.', 'Nous êtes voisins.', 'Nous sont voisins.', 'Nous faisons voisins.'] }
]);
G(7, 2, ETRE, '«faire» dans des phrases', TH_ETRE, [
  { typ: 'luecke', frage: 'Wähle die richtige Form von «faire».', text: 'Le samedi, je {{*fais|fait|faites}} du foot. Ma copine {{*fait|fais|font}} de la danse. Nous {{*faisons|faites|font}} la cuisine ensemble. Vous {{*faites|faisons|fait}} du vélo? Mes parents {{*font|fait|faisons}} des grillades.' },
  { typ: 'luecke', frage: 'du, de la oder des?', text: 'Je fais {{*du|de la|des}} vélo. Elle fait {{*de la|du|des}} danse. Ils font {{*des|du|de la}} grillades.' }
]);
G(8, 2, ADJ, 'L\'adjectif juste', TH_ADJ, [
  { typ: 'luecke', frage: 'Wähle die passende Form des Adjektivs.', text: 'Ma meilleure amie est {{*sportive|sportif}}. Mon voisin est {{*généreux|généreuse}}. Léa est très {{*patiente|patient}}. Ma sœur est {{*belle|beau}}. Mon copain est {{*drôle|drôlé}}. Elle est {{*joyeuse|joyeux}} comme moi.' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Mes amies sont sympathiques.', 'Mes amies sont sympathique.', 'Mes amies est sympathiques.'] }
]);
G(9, 2, ETRE, '«être» ou «faire»?', TH_ETRE, [
  { typ: 'luecke', frage: 'Braucht es «être» oder «faire»? Wähle die richtige Form.', text: 'Tim {{*est|fait}} mon voisin. Il {{*fait|est}} du foot. Nous {{*sommes|faisons}} amis depuis cinq ans. Nous {{*faisons|sommes}} la fête ensemble. Vous {{*êtes|faites}} drôles!' },
  { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['«Je suis du vélo» ist richtig.', false, 'Richtig ist: Je fais du vélo.'], ['«Elles sont tranquilles» ist richtig.', true], ['«Nous faisons sportifs» ist richtig.', false, 'Richtig ist: Nous sommes sportifs.']] }
]);
G(10, 2, ADJ, 'Les règles des adjectifs', TH_ADJ, [
  { typ: 'kategorie', frage: 'Welche Regel gilt für die weibliche Form?', kategorien: ['+ e', 'bleibt gleich', '-if → -ive', '-eux → -euse'], items: [['patient', '+ e'], ['amusant', '+ e'], ['différent', '+ e'], ['tranquille', 'bleibt gleich'], ['sympathique', 'bleibt gleich'], ['sportif', '-if → -ive'], ['compréhensif', '-if → -ive'], ['joyeux', '-eux → -euse'], ['généreux', '-eux → -euse']] }
]);
/* Niveau 3 */
G(11, 3, ETRE, '«être» et «faire»: écris les formes', TH_ETRE, [
  { typ: 'tabelle', frage: 'Schreibe die Formen von «être» und «faire».', kopf: ['', 'être', 'faire'], zeilen: [['je', '[[suis]]', '[[fais]]'], ['tu', '[[es]]', '[[fais]]'], ['il / elle', '[[est]]', '[[fait]]'], ['nous', '[[sommes]]', '[[faisons]]'], ['vous', '[[êtes]]', '[[faites]]'], ['ils / elles', '[[sont]]', '[[font]]']] }
]);
G(12, 3, ETRE, 'Écris le verbe', TH_ETRE, [
  { typ: 'luecke', frage: 'Schreibe die richtige Form von «être» oder «faire».', text: 'Ma copine [[est]] (être) très sportive. Elle [[fait]] (faire) de la danse. Nous [[sommes]] (être) voisins. Le dimanche, nous [[faisons]] (faire) du vélo. Et vous, vous [[faites]] (faire) la fête? Mes amis [[sont]] (être) géniaux.' }
]);
G(13, 3, ADJ, 'Écris l\'adjectif', TH_ADJ, [
  { typ: 'luecke', frage: 'Schreibe das Adjektiv in der richtigen Form.', text: 'Ma meilleure amie est [[sportive]] (sportif). Elle est aussi très [[généreuse]] (généreux). Mon voisin est [[patient]] (patient). Ma sœur est [[drôle]] (drôle). Mes copines sont [[joyeuses]] (joyeux). Léa est [[compréhensive]] (compréhensif).' }
]);
G(14, 3, ADJ, 'Trouve les fautes', TH_ADJ, [
  { typ: 'fehlersuche', frage: 'In diesem Text hat es 5 Fehler. Klicke auf die falschen Wörter.', text: 'Voici ma meilleure amie Zoé. Elle [[es>est]] très [[sportif>sportive]]. Elle [[fais>fait]] de la danse et du vélo. Nous [[êtes>sommes]] voisines. Zoé est aussi très [[joyeux>joyeuse]] et nous rigolons beaucoup.' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Mes amis sont très drôles.', 'Mes amis sont très drôle.', 'Mes amis est très drôles.', 'Mes amis font très drôles.'] }
]);
G(15, 3, 'Gemischt', 'Mon ami/e et moi', TH_E, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Ma', 'meilleure', 'amie', 'est', 'très', 'généreuse.'] },
  { typ: 'luecke', exakt: true, frage: 'Schreibe «é» oder «è». Achte genau auf die Richtung des Akzents.', text: 'mon fr[[è]]re · l\'[[é]]l[[è]]ve · g[[é]]n[[é]]reux · la t[[é]]l[[é]]' },
  { typ: 'offen', frage: 'Beschreibe deine beste Freundin oder deinen besten Freund in zwei Sätzen. Benutze «être» und «faire».', zeilen: 3, muster: 'Mon meilleur ami est drôle et très sportif. Il fait du foot et du vélo.', stichworte: [['est', 'suis', 'sommes'], ['fait', 'fais', 'faisons']] }
]);

/* ====================== Vocabulaire ====================== */
const VOC = [
  ['le meilleur ami / la meilleure amie', 'der beste Freund / die beste Freundin', 'C\'est ma meilleure amie.', 'Lernziel 1'], ['génial/e', 'genial', 'Mon ami est génial.', 'Lernziel 1'], ['drôle', 'lustig, witzig', 'Il est très drôle.', 'Lernziel 1'],
  ['amusant/e', 'lustig, amüsant', 'Le film est amusant.', 'Lernziel 1'], ['tranquille', 'ruhig, still', 'Elle est tranquille.', 'Lernziel 1'], ['différent/e', 'anders, verschieden', 'Nous sommes différents.', 'Lernziel 1'],
  ['parler', 'sprechen', 'Nous aimons parler.', 'Lernziel 1'], ['aimer', 'mögen, gernhaben, lieben', 'J\'aime la musique.', 'Lernziel 1'], ['le/la même', 'der/die/das gleiche', 'Nous aimons les mêmes films.', 'Lernziel 1'],
  ['beaucoup', 'viel', 'Il a beaucoup d\'humour.', 'Lernziel 1'], ['l\'humour (m)', 'der Humor', 'Il a beaucoup d\'humour.', 'Lernziel 1'], ['rigoler', 'lachen', 'Nous rigolons beaucoup.', 'Lernziel 1'],
  ['passer le temps libre ensemble', 'die Freizeit gemeinsam verbringen', 'Nous passons le temps libre ensemble.', 'Lernziel 1'], ['avoir 13 ans', '13 Jahre alt sein', 'Elle a 13 ans.', 'Lernziel 1'], ['le voisin / la voisine', 'der Nachbar / die Nachbarin', 'Elle est ma voisine.', 'Lernziel 1'],
  ['rencontrer un ami', 'einen Freund treffen', 'Je rencontre mes amis dans le quartier.', 'Lernziel 1'], ['Je le/la connais.', 'Ich kenne ihn/sie.', 'Je la connais depuis cinq ans.', 'Lernziel 1'], ['depuis cinq ans', 'seit fünf Jahren', 'Je la connais depuis cinq ans.', 'Lernziel 1'],
  ['avoir des points communs', 'Gemeinsamkeiten haben', 'Nous avons beaucoup de points communs.', 'Lernziel 1'], ['être là pour qn', 'für jemanden da sein', 'Elle est toujours là pour moi.', 'Lernziel 1'], ['Je peux tout lui raconter.', 'Ich kann ihm/ihr alles erzählen.', '', 'Lernziel 1'],
  ['tandis que', 'wohingegen (während)', 'Je suis tranquille, tandis qu\'il aime discuter.', 'Lernziel 1'], ['presque', 'fast', 'Je le rencontre presque tous les jours.', 'Lernziel 1'],
  ['être', 'sein', 'Mes copains sont très sympathiques.', 'Lernziel 2'], ['sympathique', 'sympathisch', 'Mes copains sont très sympathiques.', 'Lernziel 2'], ['original/e', 'originell', 'Elle est originale.', 'Lernziel 2'],
  ['généreux/généreuse', 'grosszügig', 'Mon voisin est généreux.', 'Lernziel 2'], ['compréhensif/compréhensive', 'verständnisvoll', 'Ma mère est compréhensive.', 'Lernziel 2'], ['sportif/sportive', 'sportlich', 'Mon ami est très sportif.', 'Lernziel 2'],
  ['joyeux/joyeuse', 'fröhlich', 'Elle est joyeuse comme moi.', 'Lernziel 2'], ['beau/belle', 'schön', 'Elle est belle.', 'Lernziel 2'], ['très', 'sehr', 'Mon ami est très sportif.', 'Lernziel 2'],
  ['un peu', 'ein bisschen', 'Ma meilleure amie est un peu égoïste.', 'Lernziel 2'], ['comme moi', 'wie ich', 'Elle est joyeuse comme moi.', 'Lernziel 2'],
  ['Je vais à la piscine.', 'Ich gehe ins Schwimmbad.', '', 'Lernziel 3'], ['Il va au cinéma.', 'Er geht ins Kino.', '', 'Lernziel 3'], ['Nous allons en ville.', 'Wir gehen in die Stadt.', '', 'Lernziel 3'],
  ['chez', 'zu, bei', 'Je vais souvent chez mes copains.', 'Lernziel 3'], ['faire', 'machen', '', 'Lernziel 3'], ['faire du foot', 'Fussball spielen', 'Je fais du foot.', 'Lernziel 3'],
  ['faire de la danse', 'tanzen', 'Tu fais de la danse.', 'Lernziel 3'], ['faire du vélo', 'Fahrrad fahren', 'Elle fait du vélo.', 'Lernziel 3'], ['faire des grillades', 'grillieren, bräteln', 'Nous faisons des grillades.', 'Lernziel 3'],
  ['faire la fête', 'feiern, Party machen', 'Elles font la fête.', 'Lernziel 3'], ['faire la cuisine', 'kochen', 'J\'aime faire la cuisine.', 'Lernziel 3'], ['détester', 'hassen', 'Je déteste faire du shopping.', 'Lernziel 3'],
  ['regarder un film', 'einen Film schauen', 'Nous regardons un film drôle.', 'Lernziel 3'], ['écouter de la musique', 'Musik hören', 'Tu écoutes de la musique classique.', 'Lernziel 3'], ['jouer à l\'ordinateur', 'am Computer spielen', 'Nous jouons à l\'ordinateur.', 'Lernziel 3'],
  ['jouer du piano', 'Klavier spielen', 'Il joue du piano depuis cinq ans.', 'Lernziel 3'], ['jouer de la guitare', 'Gitarre spielen', '', 'Lernziel 3'], ['ensemble', 'zusammen, gemeinsam', 'Vous faites la cuisine ensemble.', 'Lernziel 3']
];
u2.unterkapitel.find(u => u.id === 'vocabulaire').einleitung = { titel: 'Vocabulaire Unité 2 (dis donc! 7, S. 76–77)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder. Mit «Wörter» wählst du ein Lernziel.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', sprache: 'fr', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Français', 'Deutsch', 'Exemple'], zeilen: VOC.map(([f, d, b]) => [`**${f}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulaire', `voc-${nr}`, niveau, { thema: ['', 'Wörter und Bedeutungen', 'Wörter in Sätzen', 'Wörter schreiben'][niveau], titel, art: 'Vocabulaire', fragen });
V(1, 1, 'Les amis (Lernziel 1)', [
  { typ: 'zuordnen', frage: 'Ordne die französischen und deutschen Wörter zu.', paare: [['le voisin', 'der Nachbar'], ['drôle', 'lustig'], ['tranquille', 'ruhig'], ['rigoler', 'lachen'], ['parler', 'sprechen'], ['beaucoup', 'viel'], ['presque', 'fast'], ['différent', 'verschieden']] },
  { typ: 'single', frage: 'Was bedeutet «Elle est toujours là pour moi»?', optionen: ['*Sie ist immer für mich da.', 'Sie ist immer bei mir zu Hause.', 'Sie ist nie da.'] }
]);
V(2, 1, 'Les adjectifs et les loisirs (Lernziel 2 und 3)', [
  { typ: 'zuordnen', frage: 'Ordne die Adjektive zu.', paare: [['sportif', 'sportlich'], ['généreux', 'grosszügig'], ['joyeux', 'fröhlich'], ['beau', 'schön'], ['compréhensif', 'verständnisvoll'], ['très', 'sehr']] },
  { typ: 'zuordnen', frage: 'Was macht man? Ordne zu.', paare: [['faire du vélo', 'Fahrrad fahren'], ['faire la cuisine', 'kochen'], ['faire la fête', 'feiern'], ['jouer du piano', 'Klavier spielen'], ['regarder un film', 'einen Film schauen'], ['détester', 'hassen']] }
]);
V(3, 2, 'Les mots dans des phrases (1)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'C\'est mon {{*meilleur|même|beaucoup}} ami. Nous aimons les {{*mêmes|meilleures|presque}} films. Il a beaucoup d\'{{*humour|ensemble|ordinateur}}. Elle est ma {{*voisine|piscine|guitare}}. Je la connais {{*depuis|chez|très}} cinq ans. Nous avons beaucoup de points {{*communs|libres|forts}}.' },
  { typ: 'single', frage: 'Was passt nicht zu den anderen?', optionen: ['*la piscine', 'drôle', 'joyeux', 'généreux'] }
]);
V(4, 2, 'Les mots dans des phrases (2)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Je vais à la {{*piscine|cinéma|ville}}. Il va au {{*cinéma|piscine|ville}}. Nous allons en {{*ville|cinéma|piscine}}. Je vais souvent {{*chez|depuis|comme}} mes copains. Tu écoutes de la {{*musique|guitare|cuisine}} classique. Il joue {{*du|de la|au}} piano.' },
  { typ: 'kategorie', frage: 'Personen beschreiben oder Freizeit? Sortiere.', kategorien: ['beschreiben', 'Freizeit'], items: [['sympathique', 'beschreiben'], ['original', 'beschreiben'], ['un peu égoïste', 'beschreiben'], ['faire des grillades', 'Freizeit'], ['jouer à l\'ordinateur', 'Freizeit'], ['faire de la danse', 'Freizeit']] }
]);
V(5, 3, 'Écris les mots (1)', [
  { typ: 'tabelle', frage: 'Schreibe das französische Wort. Akzente musst du nicht unbedingt setzen.', kopf: ['Deutsch', 'Français'], zeilen: [['lachen', '[[rigoler]]'], ['der Nachbar', '[[le voisin/voisin]]'], ['lustig', '[[drôle/amusant]]'], ['sehr', '[[très]]'], ['viel', '[[beaucoup]]'], ['fast', '[[presque]]'], ['zusammen', '[[ensemble]]'], ['sprechen', '[[parler]]']] }
]);
V(6, 3, 'Écris les mots (2)', [
  { typ: 'luecke', frage: 'Ergänze die Wörter. Der erste Buchstabe ist gegeben.', text: 'Mon ami est très s[[portif]]. Ma mère est c[[ompréhensive]]. Nous faisons des g[[rillades]]. Elles font la f[[ête]]. Je d[[éteste]] faire du shopping. Il joue de la g[[uitare]].' }
]);
})();
