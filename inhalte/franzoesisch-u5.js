/* Team 1 AZ – Französisch › Unité 5 «Coup de théâtre» (dis donc! 7)
   Eigene Texte zum Arztbesuch, Grammatik (Fragen mit est-ce que, Impératif, prendre/apprendre/comprendre, g/c) und Wortschatz.
   Niveau bewusst tief: Anweisungen auf Deutsch, viele Auswahlaufgaben. */
(() => {
const fr = window.ZOPAMP_FAECHER.find(f => f.id === 'franzoesisch');
const u5 = fr.themen.find(t => t.id === 'u5');
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `fr-u5-${id}`, fach: 'franzoesisch', kapitel: `u5/${ordner}`, niveau, ...rest });

/* ====================== Compréhension écrite ====================== */
A('comprehension-ecrite', 'lire-1', 1, { thema: 'Chez le médecin', titel: 'Chez le docteur', art: 'Dialog',
  lesetext: { titel: 'Chez le docteur', untertitel: 'Max ist beim Arzt.', absaetze: [
    'Docteur: Bonjour, Max. Qu\'est-ce qui ne va pas?',
    'Max: Bonjour, docteur. J\'ai mal à la tête et j\'ai mal à la gorge.',
    'Docteur: Est-ce que tu as de la fièvre?',
    'Max: Oui, j\'ai 38 degrés.',
    'Docteur: Ouvre la bouche, s\'il te plaît… Hmm. C\'est une grippe. Reste au lit pendant trois jours et prends un comprimé le matin et le soir.',
    'Max: Merci, docteur. Au revoir!'
  ], glossar: [['Qu\'est-ce qui ne va pas?', 'Was fehlt dir?'], ['la bouche', 'der Mund']] },
  fragen: [
    { typ: 'multi', frage: 'Wo hat Max Schmerzen? Wähle alle richtigen Antworten.', optionen: ['*am Kopf', '*im Hals', 'am Bauch', 'am Fuss'] },
    { typ: 'zahl', frage: 'Wie viel Fieber hat Max?', antwort: 38, einheit: 'Grad' },
    { typ: 'single', frage: 'Was hat Max?', optionen: ['*eine Grippe', 'einen gebrochenen Arm', 'eine Erkältung'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Max soll drei Tage im Bett bleiben.', true], ['Max soll am Mittag eine Tablette nehmen.', false, 'Am Morgen und am Abend (le matin et le soir).']] }
  ] });
A('comprehension-ecrite', 'lire-2', 1, { thema: 'Le corps', titel: 'Le monstre Bobo', art: 'Bildtext',
  lesetext: { titel: 'Le monstre Bobo', untertitel: 'Ein lustiges Monster aus einem Kinderbuch', absaetze: [
    'Voici Bobo, le monstre. Il a trois yeux et une seule oreille. Il a un grand nez rouge.',
    'Bobo a quatre bras et quatre mains. Il a deux jambes, mais il a six pieds!',
    'Aujourd\'hui, Bobo est malade. Il a mal au ventre, parce qu\'il a mangé dix pizzas. Et il a mal aux pieds – six pieds, c\'est beaucoup!'
  ], glossar: [['une seule', 'nur eine'], ['malade', 'krank']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wie viele hat Bobo davon?', paare: [['les yeux', '3'], ['les oreilles', '1'], ['les mains', '4'], ['les pieds', '6']] },
    { typ: 'single', frage: 'Welche Farbe hat Bobos Nase?', optionen: ['*rot', 'grün', 'blau'] },
    { typ: 'single', frage: 'Warum hat Bobo Bauchschmerzen?', optionen: ['*Er hat zehn Pizzas gegessen.', 'Er hat Fieber.', 'Er ist gefallen.'] },
    { typ: 'zuordnen', frage: 'Was bedeuten die Körperteile?', paare: [['la tête', 'der Kopf'], ['le ventre', 'der Bauch'], ['la jambe', 'das Bein'], ['le pied', 'der Fuss']] }
  ] });
A('comprehension-ecrite', 'lire-3', 2, { thema: 'Chez le médecin', titel: 'Un accident au foot', art: 'Dialog',
  lesetext: { titel: 'Un accident au foot', untertitel: 'Léna ruft beim Arzt an. Dann ist sie in der Praxis.', absaetze: [
    'Secrétaire: Cabinet du docteur Favre, bonjour.',
    'Léna: Bonjour, madame. Je m\'appelle Léna Morel. Je vous téléphone parce que j\'ai mal au genou. C\'est une urgence!',
    'Secrétaire: Qu\'est-ce que tu as fait? Quand est-ce que ça s\'est passé?',
    'Léna: Je suis tombée au foot. Ça s\'est passé hier, l\'après-midi.',
    'Secrétaire: D\'accord. Viens à 14 heures.',
    '(Dans le cabinet) Docteur: Bonjour, Léna. Montre-moi ton genou… Est-ce que tu peux bouger la jambe? Oui? Bien. Ce n\'est pas grave. Ne joue pas au foot pendant deux semaines. Mets de la glace sur le genou et change le pansement une fois par jour.'
  ], glossar: [['le cabinet', 'die Arztpraxis'], ['la secrétaire', 'die Praxisassistentin'], ['montrer', 'zeigen'], ['la glace', 'das Eis']] },
  fragen: [
    { typ: 'single', frage: 'Wo hat Léna Schmerzen?', optionen: ['*am Knie', 'am Fuss', 'an der Schulter', 'am Rücken'] },
    { typ: 'single', frage: 'Wann ist der Unfall passiert?', optionen: ['*gestern am Nachmittag', 'heute am Morgen', 'letzte Woche'] },
    { typ: 'zahl', frage: 'Um wie viel Uhr hat Léna einen Termin?', antwort: 14, einheit: 'Uhr' },
    { typ: 'multi', frage: 'Was sagt der Arzt? Wähle alle Ratschläge.', optionen: ['*Zwei Wochen keinen Fussball spielen.', '*Eis auf das Knie legen.', '*Den Verband einmal pro Tag wechseln.', 'Eine Woche im Bett bleiben.', 'Jeden Tag eine Tablette nehmen.'] },
    { typ: 'kategorie', frage: 'Frage oder Ratschlag?', kategorien: ['question', 'conseil'], items: [['Qu\'est-ce que tu as fait?', 'question'], ['Est-ce que tu peux bouger la jambe?', 'question'], ['Ne joue pas au foot.', 'conseil'], ['Mets de la glace sur le genou.', 'conseil']] }
  ] });
A('comprehension-ecrite', 'lire-4', 2, { thema: 'Conseils', titel: 'Les conseils de Docteur Zoé', art: 'Ratgeber',
  lesetext: { titel: 'Les conseils de Docteur Zoé', untertitel: 'Jugendliche fragen, die Ärztin Zoé antwortet in einem Magazin.', absaetze: [
    'Noah: J\'ai le rhume depuis une semaine. Je tousse beaucoup. Qu\'est-ce que je peux faire? – Docteur Zoé: Bois beaucoup de thé chaud et reste à la maison. Mets une écharpe quand tu sors. Si tu as de la fièvre, va chez le médecin.',
    'Mila: J\'ai souvent mal au dos. Je reste assise toute la journée devant l\'ordinateur. – Docteur Zoé: Bouge! Fais du sport deux ou trois fois par semaine. Et ne regarde pas ton portable pendant des heures.',
    'Yann: Le matin, j\'ai mal au cœur. Je ne mange rien avant l\'école. – Docteur Zoé: Ne va pas à l\'école sans petit-déjeuner! Mange un fruit ou du pain. Et va au lit plus tôt le soir.'
  ], glossar: [['depuis une semaine', 'seit einer Woche'], ['boire (bois!)', 'trinken (trink!)'], ['assis/e', 'sitzend'], ['toute la journée', 'den ganzen Tag'], ['le petit-déjeuner', 'das Frühstück'], ['plus tôt', 'früher']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Wer hat welches Problem?', paare: [['Noah', 'Erkältung und Husten'], ['Mila', 'Rückenschmerzen'], ['Yann', 'Übelkeit am Morgen']] },
    { typ: 'kategorie', frage: 'Welcher Ratschlag ist für wen?', kategorien: ['Noah', 'Mila', 'Yann'], items: [['Bois beaucoup de thé chaud.', 'Noah'], ['Mets une écharpe.', 'Noah'], ['Fais du sport.', 'Mila'], ['Ne regarde pas ton portable pendant des heures.', 'Mila'], ['Mange un fruit.', 'Yann'], ['Va au lit plus tôt.', 'Yann']] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Noah ist seit einem Monat erkältet.', false, 'Seit einer Woche (depuis une semaine).'], ['Mila sitzt den ganzen Tag vor dem Computer.', true], ['Yann isst am Morgen nichts.', true]] },
    { typ: 'single', frage: 'Wann soll Noah zum Arzt gehen?', optionen: ['*wenn er Fieber hat', 'sofort', 'nie'] }
  ] });
A('comprehension-ecrite', 'lire-5', 3, { thema: 'CICR et MSF', titel: 'Henry Dunant et la Croix-Rouge', art: 'Sachtext',
  lesetext: { titel: 'Henry Dunant et la Croix-Rouge', untertitel: 'Wie ein Genfer Geschäftsmann eine weltweite Organisation gründete', absaetze: [
    'Henry Dunant est né en 1828 à Genève. En 1859, il voyage en Italie pour son travail. Près de la ville de Solferino, il voit une terrible bataille. Des milliers de soldats sont blessés et personne ne les aide.',
    'Henry Dunant organise l\'aide avec les femmes du village. Ils donnent de l\'eau aux blessés et changent les pansements. Pour Dunant, une chose est importante: on aide tous les blessés, de tous les pays.',
    'De retour à Genève, il écrit un livre: «Un souvenir de Solferino». En 1863, Henry Dunant et quatre autres personnes fondent à Genève le Comité international de la Croix-Rouge (CICR). Le symbole est une croix rouge sur un fond blanc – le drapeau suisse à l\'envers.',
    'En 1901, Henry Dunant reçoit le premier prix Nobel de la paix. Il meurt en 1910 à Heiden, en Appenzell. Aujourd\'hui, la Croix-Rouge aide des millions de personnes dans le monde entier.'
  ], glossar: [['la bataille', 'die Schlacht'], ['des milliers de', 'Tausende von'], ['le soldat', 'der Soldat'], ['personne ne …', 'niemand …'], ['fonder', 'gründen'], ['le fond', 'der Hintergrund'], ['le drapeau', 'die Flagge'], ['à l\'envers', 'umgekehrt'], ['recevoir (il reçoit)', 'erhalten'], ['la paix', 'der Frieden']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Ordne die Jahreszahlen zu.', paare: [['1828', 'Dunant wird in Genf geboren.'], ['1859', 'Er sieht die Schlacht von Solferino.'], ['1863', 'Das CICR wird gegründet.'], ['1901', 'Er erhält den Friedensnobelpreis.'], ['1910', 'Er stirbt in Heiden.']] },
    { typ: 'single', frage: 'Warum ist Dunant 1859 in Italien?', optionen: ['*für seine Arbeit', 'in den Ferien', 'als Soldat', 'als Arzt'] },
    { typ: 'single', frage: 'Was ist für Dunant wichtig?', optionen: ['*Man hilft allen Verletzten, aus allen Ländern.', 'Man hilft nur den Soldaten aus der Schweiz.', 'Man hilft nur den Frauen im Dorf.'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Korrigiere die falschen Aussagen auf Deutsch.', begruenden: true, aussagen: [['Dunant hat ein Buch über Solferino geschrieben.', true], ['Dunant hat das CICR allein gegründet.', false, 'Er hat es mit vier anderen Personen gegründet.'], ['Das Symbol ist die Schweizer Flagge mit umgekehrten Farben.', true], ['Dunant ist in Genf gestorben.', false, 'Er ist in Heiden (Appenzell) gestorben.']] },
    { typ: 'luecke', frage: 'Wähle das richtige Wort aus dem Text.', text: 'Des milliers de soldats sont {{*blessés|malades|contents}}. Les femmes du village changent les {{*pansements|comprimés|vêtements}}. Dunant reçoit le prix Nobel de la {{*paix|santé|musique}}.' },
    { typ: 'offen', frage: 'Was hat Henry Dunant Wichtiges gemacht? Schreibe zwei Sätze auf Deutsch.', zeilen: 3, muster: 'Henry Dunant hat in Solferino den verletzten Soldaten geholfen. Später hat er in Genf das Rote Kreuz gegründet, das heute Millionen von Menschen hilft.', stichworte: [['geholfen', 'hilft', 'Hilfe', 'Verletzte', 'verletzt'], ['Rote Kreuz', 'Roten Kreuz', 'CICR', 'gegründet', 'Organisation']] }
  ] });
A('comprehension-ecrite', 'lire-6', 3, { thema: 'CICR et MSF', titel: 'Une journée avec Médecins Sans Frontières', art: 'Reportage',
  lesetext: { titel: 'Une journée avec Médecins Sans Frontières', untertitel: 'Sophie, Krankenpflegerin aus Lausanne, erzählt.', absaetze: [
    'Je m\'appelle Sophie, j\'ai 34 ans et je suis infirmière. Depuis six mois, je travaille avec Médecins Sans Frontières (MSF) dans un petit hôpital au Tchad, en Afrique.',
    'Ma journée commence à 6 heures. D\'abord, je visite les patients avec le médecin. Beaucoup d\'enfants ont de la fièvre à cause du paludisme. Nous leur donnons des médicaments et nous expliquons aux parents: «Donnez le comprimé trois fois par jour et ne l\'oubliez pas!»',
    'L\'après-midi, il y a souvent des urgences: un garçon s\'est cassé le bras, une femme est blessée après un accident de moto. Parfois, il fait 45 degrés et nous n\'avons pas assez d\'eau. C\'est dur.',
    'Mais j\'aime mon travail. Hier, une petite fille de 5 ans est rentrée à la maison. Elle était très malade, maintenant elle va bien. Sa mère m\'a dit «Merci» en français. Pour moi, c\'est le plus beau cadeau.'
  ], glossar: [['l\'infirmière (f)', 'die Pflegefachfrau'], ['le Tchad', 'Tschad (Land in Afrika)'], ['à cause de', 'wegen'], ['le paludisme', 'die Malaria'], ['expliquer', 'erklären'], ['parfois', 'manchmal'], ['assez de', 'genug'], ['dur/e', 'hart']] },
  fragen: [
    { typ: 'single', frage: 'Was ist Sophies Beruf?', optionen: ['*Pflegefachfrau', 'Ärztin', 'Lehrerin', 'Pilotin'] },
    { typ: 'zahl', frage: 'Seit wie vielen Monaten arbeitet Sophie im Tschad?', antwort: 6, einheit: 'Monaten' },
    { typ: 'single', frage: 'Warum haben viele Kinder Fieber?', optionen: ['*wegen Malaria', 'wegen einer Grippe', 'wegen der Hitze'] },
    { typ: 'multi', frage: 'Welche Notfälle gibt es am Nachmittag? Wähle alle richtigen Antworten.', optionen: ['*ein gebrochener Arm', '*eine Frau nach einem Motorradunfall', 'ein Kind mit Zahnschmerzen', 'ein Mann mit einem gebrochenen Bein'] },
    { typ: 'single', frage: 'Was sagt Sophie den Eltern?', optionen: ['*«Gebt die Tablette dreimal pro Tag und vergesst sie nicht!»', '«Gebt die Tablette einmal pro Woche.»', '«Geht sofort nach Hause.»'] },
    { typ: 'kategorie', frage: 'Was ist für Sophie schwierig, was ist schön?', kategorien: ['difficile', 'beau'], items: [['45 degrés', 'difficile'], ['pas assez d\'eau', 'difficile'], ['la petite fille va bien', 'beau'], ['le «Merci» de la mère', 'beau']] },
    { typ: 'markieren', frage: 'Im 2. Abschnitt gibt Sophie einen Ratschlag im Impératif. Klicke auf die zwei Verben im Impératif.', hinweis: 'Es sind 2.', text: '[[Donnez]] le comprimé trois fois par jour et ne l\'[[oubliez]] pas!' }
  ] });

/* ====================== Grammaire ====================== */
const TH_Q = { titel: 'Fragen stellen', bloecke: [
  { tabelle: { kopf: ['Art', 'Beispiel', 'So geht es'], zeilen: [['Intonationsfrage', 'Tu as mal? ↗', 'Aussagesatz, Stimme geht am Ende hinauf'], ['Frage mit est-ce que', '**Est-ce que** tu as mal?', '**Est-ce que** + Aussagesatz'], ['mit Fragewort', '**Où est-ce que** tu as mal?', 'Fragewort + **est-ce que** + Aussagesatz']] } },
  { tabelle: { kopf: ['Fragewort', 'Deutsch'], zeilen: [['Où?', 'Wo?'], ['Quand?', 'Wann?'], ['Pourquoi?', 'Warum?'], ['Qui?', 'Wer?'], ['Combien?', 'Wie viele?'], ['Qu\'est-ce que …?', 'Was …?'], ['Comment?', 'Wie?']] } }
]};
const TH_IMP = { titel: 'L\'impératif', bloecke: [
  { tabelle: { kopf: ['', 'tu (du)', 'vous (ihr / Sie)', 'verneint'], zeilen: [['rester', '**Reste** au lit!', '**Restez** au lit!', '**Ne** reste **pas** au lit!'], ['prendre', '**Prends** un comprimé!', '**Prenez** un comprimé!', '**Ne** prends **pas** …'], ['ouvrir', '**Ouvre** la bouche!', '**Ouvrez** la bouche!', '**N\'**ouvre **pas** …'], ['aller', '**Va** chez le médecin!', '**Allez** chez le médecin!', '**Ne** va **pas** …']] } },
  { merke: 'Der Impératif hat **kein Subjekt**. Bei den Verben auf **-er** fällt bei «tu» das **-s** weg: tu restes → **Reste!** Verneint: **ne … pas** um das Verb.' }
]};
const TH_PR = { titel: 'prendre, apprendre, comprendre', bloecke: [
  { tabelle: { kopf: ['', 'prendre (nehmen)', 'apprendre (lernen)', 'comprendre (verstehen)'], zeilen: [['je', 'je **prends**', 'j\'**apprends**', 'je **comprends**'], ['tu', 'tu **prends**', 'tu **apprends**', 'tu **comprends**'], ['il / elle', 'il **prend**', 'il **apprend**', 'il **comprend**'], ['nous', 'nous **prenons**', 'nous **apprenons**', 'nous **comprenons**'], ['vous', 'vous **prenez**', 'vous **apprenez**', 'vous **comprenez**'], ['ils / elles', 'ils **prennent**', 'ils **apprennent**', 'ils **comprennent**'], ['passé composé', 'j\'ai **pris**', 'j\'ai **appris**', 'j\'ai **compris**']] } }
]};
const TH_GC = { titel: '«g» und «c»', bloecke: [
  { tabelle: { kopf: ['Schreibung', 'Aussprache', 'Beispiele'], zeilen: [['ga, go, gu', '[g] wie «Garten»', 'la gare, la gorge, la guitare'], ['ge, gi', '[ʒ] wie «Garage» am Ende', 'le genou, la girafe, manger'], ['ca, co, cu', '[k] wie «Katze»', 'le cabinet, le corps, cuisine'], ['ce, ci, ç', '[s] wie «Sonne»', 'le médecin, ici, ça, le garçon']] } }
]};
const G = (nr, niveau, thema, titel, theorie, fragen) => A('grammaire', `gram-${nr}`, niveau, { thema, titel, art: 'Übung', theorie, fragen });
const Q = 'Les questions avec «est-ce que»', IMP = 'L\'impératif', PR = 'prendre, apprendre, comprendre', GC = 'Prononciation: g et c';
/* Niveau 1 */
G(1, 1, Q, 'Les mots interrogatifs', TH_Q, [
  { typ: 'zuordnen', frage: 'Ordne die Fragewörter zu.', paare: [['Où?', 'Wo?'], ['Quand?', 'Wann?'], ['Pourquoi?', 'Warum?'], ['Qui?', 'Wer?'], ['Combien?', 'Wie viele?'], ['Comment?', 'Wie?']] }
]);
G(2, 1, Q, 'Question ou affirmation?', TH_Q, [
  { typ: 'kategorie', frage: 'Frage oder Aussagesatz?', kategorien: ['question', 'affirmation'], items: [['Est-ce que tu as mal?', 'question'], ['Tu as de la fièvre?', 'question'], ['Où est-ce que tu as mal?', 'question'], ['J\'ai mal au dos.', 'affirmation'], ['Il tousse beaucoup.', 'affirmation'], ['C\'est grave.', 'affirmation']] },
  { typ: 'single', frage: 'Wie macht man aus «Tu as mal.» eine Frage mit est-ce que?', optionen: ['*Est-ce que tu as mal?', 'Tu est-ce que as mal?', 'Tu as mal est-ce que?'] }
]);
G(3, 1, IMP, 'Reconnaître l\'impératif', TH_IMP, [
  { typ: 'kategorie', frage: 'Ist der Satz ein Befehl (Impératif)?', kategorien: ['impératif', 'pas impératif'], items: [['Reste au lit!', 'impératif'], ['Ouvrez la bouche!', 'impératif'], ['Prends un comprimé!', 'impératif'], ['Tu restes au lit.', 'pas impératif'], ['Vous ouvrez la bouche.', 'pas impératif'], ['Il prend un comprimé.', 'pas impératif']] }
]);
G(4, 1, PR, 'Le verbe «prendre»', TH_PR, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «prendre» zu.', paare: [['je', 'prends'], ['il', 'prend'], ['nous', 'prenons'], ['vous', 'prenez'], ['ils', 'prennent']] },
  { typ: 'single', frage: '«J\'apprends le français» bedeutet …', optionen: ['*Ich lerne Französisch.', 'Ich verstehe Französisch.', 'Ich nehme Französisch.'] }
]);
G(5, 1, GC, 'g ou c: comment prononcer?', TH_GC, [
  { typ: 'kategorie', frage: 'Wie spricht man «c» aus: wie [k] oder wie [s]?', kategorien: ['[k] (wie Katze)', '[s] (wie Sonne)'], items: [['le cabinet', '[k] (wie Katze)'], ['le corps', '[k] (wie Katze)'], ['la cuisine', '[k] (wie Katze)'], ['le médecin', '[s] (wie Sonne)'], ['ici', '[s] (wie Sonne)'], ['ça', '[s] (wie Sonne)']] },
  { typ: 'kategorie', frage: 'Wie spricht man «g» aus?', kategorien: ['[g] (wie Garten)', '[ʒ] (wie Garage am Ende)'], items: [['la gorge', '[g] (wie Garten)'], ['la guitare', '[g] (wie Garten)'], ['le genou', '[ʒ] (wie Garage am Ende)'], ['manger', '[ʒ] (wie Garage am Ende)']] }
]);
/* Niveau 2 */
G(6, 2, Q, 'Poser des questions', TH_Q, [
  { typ: 'luecke', frage: 'Wähle das passende Fragewort.', text: '{{*Où|Quand|Qui}} est-ce que vous avez mal? – Au ventre. {{*Quand|Où|Combien}} est-ce que ça s\'est passé? – Hier. {{*Pourquoi|Qui|Où}} est-ce que tu n\'as pas pris tes médicaments? – Parce que j\'ai oublié. {{*Qui|Pourquoi|Quand}} a téléphoné au médecin? – Ma mère. {{*Combien|Où|Comment}} de personnes sont blessées? – Trois.' }
]);
G(7, 2, Q, 'Questions avec «est-ce que»', TH_Q, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Est-ce que', 'tu', 'as', 'de la', 'fièvre?'] },
  { typ: 'single', frage: 'Welche Frage ist richtig?', optionen: ['*Qu\'est-ce que tu as fait?', 'Qu\'est-ce tu que as fait?', 'Est-ce que qu\'tu as fait?', 'Tu qu\'est-ce que as fait?'] },
  { typ: 'zuordnen', frage: 'Welche Antwort passt zur Frage?', paare: [['Comment est-ce que tu te sens?', 'Je me sens mal.'], ['Où est-ce que tu as mal?', 'J\'ai mal à la gorge.'], ['Est-ce que c\'est grave?', 'Non, ce n\'est pas grave.']] }
]);
G(8, 2, IMP, 'Former l\'impératif', TH_IMP, [
  { typ: 'luecke', frage: 'Wähle die richtige Form im Impératif.', text: 'Tu as la grippe: {{*Reste|Restes|Tu restes}} au lit! Madame, {{*ouvrez|ouvre|vous ouvrez}} la bouche, s\'il vous plaît. Max, {{*prends|prend|prenez}} ton comprimé! Les enfants, {{*mettez|mets|mettons}} une écharpe! Tu as mal au pied: {{*va|vas|allez}} chez le médecin!' }
]);
G(9, 2, IMP, 'L\'impératif négatif', TH_IMP, [
  { typ: 'luecke', frage: 'Wähle die richtige verneinte Form.', text: '{{*Ne bouge pas|Bouge ne pas|Ne pas bouge}}! {{*Ne mange pas|Mange pas ne|Ne pas mange}} trop de chocolat! {{*Ne regardez pas|Regardez ne pas|Ne pas regardez}} la télé pendant des heures!' },
  { typ: 'zuordnen', frage: 'Was bedeuten die Ratschläge?', paare: [['Ne bouge pas!', 'Beweg dich nicht!'], ['Restez au lit!', 'Bleibt im Bett!'], ['Ne prends pas ce médicament!', 'Nimm dieses Medikament nicht!']] }
]);
G(10, 2, PR, 'prendre, apprendre, comprendre dans des phrases', TH_PR, [
  { typ: 'luecke', frage: 'Wähle die richtige Form.', text: 'Je ne {{*comprends|comprend|comprenons}} pas le jeu. Elle {{*prend|prends|prennent}} un comprimé par jour. Nous {{*apprenons|apprenez|apprennent}} le français. Vous {{*prenez|prenons|prennent}} le bus? Ils {{*comprennent|comprend|comprenez}} la règle.' },
  { typ: 'luecke', frage: 'Passé composé: Wähle das richtige Partizip.', text: 'Il a {{*appris|apprendu|apprend}} l\'anglais. Nous avons {{*compris|comprendu|comprend}} la règle. Elle a déjà {{*pris|prendu|prend}} ses comprimés.' }
]);
/* Niveau 3 */
G(11, 3, Q, 'Écris les questions', TH_Q, [
  { typ: 'luecke', frage: 'Ergänze die Fragen mit dem passenden Fragewort und «est-ce que».', text: '[[Où est-ce que]] tu as mal? – J\'ai mal au dos. [[Quand est-ce que]] ça s\'est passé? – L\'après-midi. [[Pourquoi est-ce que]] tu tousses? – Parce que j\'ai le rhume. [[Qu\'est-ce que]] tu as fait? – Je suis tombé.' }
]);
G(12, 3, IMP, 'Écris l\'impératif', TH_IMP, [
  { typ: 'tabelle', frage: 'Schreibe den Impératif für «tu» und «vous».', kopf: ['Verb', 'tu', 'vous'], zeilen: [['rester', '[[reste]]', '[[restez]]'], ['manger', '[[mange]]', '[[mangez]]'], ['prendre', '[[prends]]', '[[prenez]]'], ['aller', '[[va]]', '[[allez]]']] },
  { typ: 'luecke', frage: 'Schreibe die verneinte Form (ne … pas).', text: '(bouger, tu) [[Ne bouge pas]]! (manger, vous) [[Ne mangez pas]] de bonbons! (regarder, tu) [[Ne regarde pas]] ton portable!' }
]);
G(13, 3, PR, 'Écris les formes', TH_PR, [
  { typ: 'tabelle', frage: 'Schreibe die Formen von «prendre» und «comprendre».', kopf: ['', 'prendre', 'comprendre'], zeilen: [['je', '[[prends]]', '[[comprends]]'], ['il / elle', '[[prend]]', '[[comprend]]'], ['nous', '[[prenons]]', '[[comprenons]]'], ['vous', '[[prenez]]', '[[comprenez]]'], ['ils / elles', '[[prennent]]', '[[comprennent]]']] }
]);
G(14, 3, 'Gemischt', 'Trouve les fautes', TH_IMP, [
  { typ: 'fehlersuche', frage: 'Im Dialog beim Arzt hat es 5 Fehler. Klicke auf die falschen Wörter.', text: 'Docteur: Où est-ce que tu as mal? – Au ventre. – [[Ouvres>Ouvre]] la bouche, s\'il te plaît. Est-ce que tu [[prend>prends]] des médicaments? – Non. – Alors, [[prendre>prends]] un comprimé le matin. [[Restes>Reste]] au lit et ne [[bouges>bouge]] pas pendant deux jours!' },
  { typ: 'single', frage: 'Welcher Ratschlag ist richtig?', optionen: ['*Ne regarde pas la télé!', 'Regarde ne pas la télé!', 'Ne regardes pas la télé!', 'Pas regarde la télé!'] }
]);
G(15, 3, 'Gemischt', 'Les conseils du docteur', TH_IMP, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Prenez', 'un comprimé', 'le matin', 'et', 'restez', 'au lit.'] },
  { typ: 'luecke', exakt: true, frage: 'c oder ç? Hier zählt die genaue Schreibweise.', text: '[[ç]]a va? · le gar[[ç]]on · i[[c]]i · le méde[[c]]in · nous commen[[ç]]ons' },
  { typ: 'offen', frage: 'Ein Freund hat eine Erkältung. Gib ihm zwei Ratschläge im Impératif auf Französisch.', zeilen: 3, muster: 'Reste au lit et bois beaucoup de thé. Ne va pas à l\'école!', stichworte: [['reste', 'bois', 'prends', 'mets', 'va', 'mange', 'dors', 'téléphone'], ['lit', 'thé', 'comprimé', 'écharpe', 'médecin', 'maison', 'école']] }
]);

/* ====================== Vocabulaire ====================== */
const VOC = [
  ['le docteur, le médecin', 'der Doktor, der Arzt', '', 'Lernziel 1'], ['tousser', 'husten', 'Toussez, Madame.', 'Lernziel 1'], ['prochain/e', 'nächste/r/s', 'La prochaine patiente, s\'il vous plaît.', 'Lernziel 1'],
  ['le patient / la patiente', 'der Patient / die Patientin', 'La prochaine patiente, s\'il vous plaît.', 'Lernziel 1'], ['avoir mal à', 'Schmerzen haben in/an', 'Le patient a mal à la tête.', 'Lernziel 1'], ['quelques', 'einige', 'Quelques patients toussent beaucoup.', 'Lernziel 1'],
  ['vraiment', 'wirklich', 'Je suis vraiment très malade!', 'Lernziel 1'], ['malade', 'krank', 'Je suis vraiment très malade!', 'Lernziel 1'], ['grave', 'schlimm', 'C\'est grave?', 'Lernziel 1'],
  ['C\'est tout?', 'Ist das alles?', '', 'Lernziel 1'], ['Au revoir, bonne journée!', 'Auf Wiedersehen, einen schönen Tag!', '', 'Lernziel 1'],
  ['parler à qn', 'mit jmdm. sprechen', 'J\'aimerais parler au docteur.', 'Lernziel 2'], ['avoir de la fièvre', 'Fieber haben', 'J\'ai de la fièvre. C\'est une grippe.', 'Lernziel 2'], ['la grippe', 'die Grippe', 'J\'ai de la fièvre. C\'est une grippe.', 'Lernziel 2'],
  ['le nez', 'die Nase', '', 'Lernziel 2'], ['la tête', 'der Kopf', '', 'Lernziel 2'], ['une oreille', 'ein Ohr', '', 'Lernziel 2'],
  ['un œil, les yeux (m pl)', 'ein Auge, die Augen', '', 'Lernziel 2'], ['Ouvrez la bouche.', 'Öffnen Sie / Öffnet den Mund.', '', 'Lernziel 2'], ['la langue', 'die Zunge, die Sprache', '', 'Lernziel 2'],
  ['la gorge', 'der Hals, der Rachen', '', 'Lernziel 2'], ['une épaule', 'eine Schulter', '', 'Lernziel 2'], ['la main', 'die Hand', '', 'Lernziel 2'],
  ['le dos', 'der Rücken', '', 'Lernziel 2'], ['le ventre', 'der Bauch', '', 'Lernziel 2'], ['la jambe', 'das Bein', '', 'Lernziel 2'],
  ['le genou', 'das Knie', '', 'Lernziel 2'], ['le pied', 'der Fuss', 'Je vous téléphone parce que j\'ai mal au pied.', 'Lernziel 2'], ['parce que', 'weil', 'Je vous téléphone parce que j\'ai mal au pied.', 'Lernziel 2'],
  ['Où est-ce que vous avez mal?', 'Wo tut es Ihnen/euch weh?', '', 'Lernziel 2'], ['Pourquoi?', 'Warum?', 'Pourquoi est-ce que tu n\'as pas pris tes médicaments?', 'Lernziel 2'], ['Qui?', 'Wer?', 'Qui a téléphoné au médecin?', 'Lernziel 2'],
  ['Combien?', 'Wie viele?', 'Combien de personnes sont blessées?', 'Lernziel 2'], ['blessé/e', 'verletzt', 'Combien de personnes sont blessées?', 'Lernziel 2'], ['Comment est-ce que tu te sens?', 'Wie fühlst du dich?', '', 'Lernziel 2'],
  ['Je me sens mal.', 'Ich fühle mich schlecht.', '', 'Lernziel 2'], ['Je vais bien.', 'Mir geht es gut.', '', 'Lernziel 2'], ['Qu\'est-ce que tu as fait?', 'Was hast du gemacht?', '', 'Lernziel 2'],
  ['Quand est-ce que ça s\'est passé?', 'Wann ist es passiert?', '', 'Lernziel 2'], ['l\'après-midi (m/f)', 'der Nachmittag, am Nachmittag', 'Ça s\'est passé l\'après-midi.', 'Lernziel 2'],
  ['avoir le rhume', 'eine Erkältung haben', 'Vous avez le rhume.', 'Lernziel 3'], ['aller chez le médecin', 'zum Arzt gehen', 'Allez chez le médecin.', 'Lernziel 3'], ['téléphoner à qn', 'jmdm. telefonieren, jmdn. anrufen', 'Téléphonez au médecin, c\'est une urgence!', 'Lernziel 3'],
  ['une urgence', 'ein Notfall', 'Téléphonez au médecin, c\'est une urgence!', 'Lernziel 3'], ['changer le pansement', 'den Verband wechseln', 'Changez le pansement une fois par jour.', 'Lernziel 3'], ['apprendre', 'lernen', '', 'Lernziel 3'],
  ['il a appris', 'er hat gelernt', 'Il a appris l\'anglais à Hong Kong.', 'Lernziel 3'], ['comprendre', 'verstehen', 'Je ne comprends pas le jeu.', 'Lernziel 3'], ['nous avons compris', 'wir haben verstanden', 'Nous avons compris la règle.', 'Lernziel 3'],
  ['prendre', 'nehmen', 'Prends un comprimé par jour.', 'Lernziel 3'], ['elle a pris', 'sie hat genommen', 'Elle a déjà pris ses comprimés.', 'Lernziel 3'], ['le comprimé', 'die Tablette', 'Elle a déjà pris ses comprimés.', 'Lernziel 3'],
  ['le médicament', 'das Medikament', '', 'Lernziel 3'], ['J\'ai mal au cœur.', 'Mir ist schlecht.', '', 'Lernziel 3'], ['Je me suis cassé le bras.', 'Ich habe mir den Arm gebrochen.', '', 'Lernziel 3'],
  ['bouger', '(sich) bewegen', 'Ne bouge pas.', 'Lernziel 3'], ['Mettez une écharpe.', 'Ziehen Sie / Zieht einen Schal an.', '', 'Lernziel 3']
];
u5.unterkapitel.find(u => u.id === 'vocabulaire').einleitung = { titel: 'Vocabulaire Unité 5 (dis donc! 7, S. 74–75)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder. Mit «Wörter» wählst du ein Lernziel.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', sprache: 'fr', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Français', 'Deutsch', 'Exemple'], zeilen: VOC.map(([f, d, b]) => [`**${f}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulaire', `voc-${nr}`, niveau, { thema: ['', 'Wörter und Bedeutungen', 'Wörter in Sätzen', 'Wörter schreiben'][niveau], titel, art: 'Vocabulaire', fragen });
V(1, 1, 'Le corps (Lernziel 2)', [
  { typ: 'zuordnen', frage: 'Ordne die Körperteile zu.', paare: [['la tête', 'der Kopf'], ['le nez', 'die Nase'], ['une oreille', 'ein Ohr'], ['la gorge', 'der Hals'], ['le dos', 'der Rücken'], ['le ventre', 'der Bauch'], ['la jambe', 'das Bein'], ['le pied', 'der Fuss']] },
  { typ: 'zuordnen', frage: 'Und noch mehr Körperteile.', paare: [['les yeux', 'die Augen'], ['la main', 'die Hand'], ['une épaule', 'eine Schulter'], ['le genou', 'das Knie']] }
]);
V(2, 1, 'Chez le médecin (Lernziel 1 und 3)', [
  { typ: 'zuordnen', frage: 'Was bedeuten die Wörter?', paare: [['le médecin', 'der Arzt'], ['tousser', 'husten'], ['malade', 'krank'], ['grave', 'schlimm'], ['le comprimé', 'die Tablette'], ['une urgence', 'ein Notfall']] },
  { typ: 'single', frage: 'Was bedeutet «J\'ai mal au cœur»?', optionen: ['*Mir ist schlecht.', 'Ich habe Herzschmerzen.', 'Ich bin verliebt.'] }
]);
V(3, 2, 'Les mots dans des phrases (1)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Le patient a mal à la {{*tête|pied|dos}}. J\'ai de la {{*fièvre|grippe|gorge}}. C\'est une {{*grippe|fièvre|tête}}. Je vous téléphone {{*parce que|pourquoi|combien}} j\'ai mal au pied. La {{*prochaine|vraiment|quelques}} patiente, s\'il vous plaît. Je suis {{*vraiment|grave|blessé}} très malade.' }
]);
V(4, 2, 'Les mots dans des phrases (2)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Vous avez le {{*rhume|pansement|médicament}}. Allez {{*chez|à|au}} le médecin. Changez le {{*pansement|comprimé|bras}} une fois par jour. Je me suis cassé le {{*bras|rhume|cœur}}. Mettez une {{*écharpe|urgence|oreille}}. Ne {{*bouge|tousse|prends}} pas!' },
  { typ: 'kategorie', frage: 'Körperteil oder Medizin?', kategorien: ['le corps', 'la médecine'], items: [['l\'épaule', 'le corps'], ['le genou', 'le corps'], ['la langue', 'le corps'], ['le comprimé', 'la médecine'], ['le médicament', 'la médecine'], ['le pansement', 'la médecine']] }
]);
V(5, 3, 'Écris les mots (1)', [
  { typ: 'tabelle', frage: 'Schreibe das französische Wort. Akzente musst du nicht unbedingt setzen.', kopf: ['Deutsch', 'Français'], zeilen: [['der Kopf', '[[la tête/tête]]'], ['der Bauch', '[[le ventre/ventre]]'], ['der Rücken', '[[le dos/dos]]'], ['der Fuss', '[[le pied/pied]]'], ['die Hand', '[[la main/main]]'], ['krank', '[[malade]]'], ['husten', '[[tousser]]'], ['verletzt', '[[blessé/blessée]]']] }
]);
V(6, 3, 'Écris les mots (2)', [
  { typ: 'luecke', frage: 'Ergänze die Wörter. Der erste Buchstabe ist gegeben.', text: 'J\'ai mal à la g[[orge]]. Elle a déjà pris ses c[[omprimés]]. Téléphonez au médecin, c\'est une u[[rgence]]! Je ne c[[omprends]] pas le jeu. Comment est-ce que tu te s[[ens]]? Ça s\'est passé l\'a[[près-midi]].' }
]);
})();
