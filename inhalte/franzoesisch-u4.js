/* Team 1 AZ – Französisch › Unité 4 «Faits divers» (dis donc! 7)
   Eigene Kurzmeldungen und Anekdoten, Grammatik (passé composé mit avoir und être, Partizipien, eu/ai/au) und Wortschatz.
   Niveau bewusst tief: Anweisungen auf Deutsch, viele Auswahlaufgaben. */
(() => {
const fr = window.ZOPAMP_FAECHER.find(f => f.id === 'franzoesisch');
const u4 = fr.themen.find(t => t.id === 'u4');
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `fr-u4-${id}`, fach: 'franzoesisch', kapitel: `u4/${ordner}`, niveau, ...rest });

/* ====================== Compréhension écrite ====================== */
A('comprehension-ecrite', 'lire-1', 1, { thema: 'Infos courtes', titel: 'Trois infos courtes', art: 'Kurzmeldungen',
  lesetext: { titel: 'Trois infos courtes', untertitel: 'Kurze Meldungen aus der Zeitung', absaetze: [
    'Lausanne: Un chien a sauvé un enfant. Hier, un garçon de 6 ans est tombé dans le lac. Le chien de la famille a sauté dans l\'eau et a attrapé le garçon.',
    'Genève: Une femme a gagné 1 million de francs. Elle a acheté un billet de loterie pour 2 francs. Avec l\'argent, elle va inviter toute sa famille en vacances.',
    'Fribourg: Un chat a voyagé en avion! Le chat est entré dans une valise. Sa famille est arrivée à Paris – avec le chat dans la valise.'
  ], glossar: [['sauter', 'springen'], ['l\'eau (f)', 'das Wasser'], ['le billet de loterie', 'das Lotterielos']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Welche Meldung kommt aus welcher Stadt?', paare: [['Lausanne', 'ein Hund rettet ein Kind'], ['Genève', 'eine Frau gewinnt Geld'], ['Fribourg', 'eine Katze fliegt mit']] },
    { typ: 'single', frage: 'Wie alt ist der Junge?', optionen: ['*6 Jahre', '16 Jahre', '2 Jahre'] },
    { typ: 'single', frage: 'Was hat die Frau mit 2 Franken gekauft?', optionen: ['*ein Lotterielos', 'ein Flugzeug', 'ein Geschenk'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Der Junge ist ins Meer gefallen.', false, 'Er ist in den See gefallen (dans le lac).'], ['Die Frau will ihre Familie in die Ferien einladen.', true], ['Die Katze war im Koffer.', true]] }
  ] });
A('comprehension-ecrite', 'lire-2', 1, { thema: 'Anecdotes', titel: 'Le week-end de Tom', art: 'Kurzer Text',
  lesetext: { titel: 'Le week-end de Tom', untertitel: 'Tom erzählt von seinem Wochenende.', absaetze: [
    'Samedi, j\'ai fait une randonnée avec mon père. Nous avons marché pendant quatre heures. J\'ai vu un renard!',
    'Le soir, j\'ai regardé un film avec ma sœur. Nous avons mangé une pizza.',
    'Dimanche, j\'ai eu un petit accident de vélo. Je suis tombé, mais ce n\'est pas grave. Après, je suis resté au lit et j\'ai regardé des clips sur mon portable.'
  ], glossar: [['marcher', 'gehen, wandern'], ['un renard', 'ein Fuchs'], ['ce n\'est pas grave', 'das ist nicht schlimm']] },
  fragen: [
    { typ: 'kategorie', frage: 'Was hat Tom wann gemacht?', kategorien: ['samedi', 'dimanche'], items: [['eine Wanderung', 'samedi'], ['einen Film geschaut', 'samedi'], ['Pizza gegessen', 'samedi'], ['Velounfall', 'dimanche'], ['im Bett geblieben', 'dimanche']] },
    { typ: 'zahl', frage: 'Wie viele Stunden sind Tom und sein Vater gewandert?', antwort: 4, einheit: 'Stunden' },
    { typ: 'single', frage: 'Welches Tier hat Tom gesehen?', optionen: ['*einen Fuchs', 'eine Katze', 'einen Hund'] },
    { typ: 'single', frage: 'Ist der Unfall schlimm?', optionen: ['*Nein, er ist nicht schlimm.', 'Ja, Tom ist im Spital.', 'Ja, das Velo ist kaputt.'] }
  ] });
A('comprehension-ecrite', 'lire-3', 2, { thema: 'Infos courtes', titel: 'Un vol insolite', art: 'Zeitungsmeldung',
  lesetext: { titel: 'Un vol insolite à Sion', untertitel: 'Eine ungewöhnliche Meldung aus dem Wallis', absaetze: [
    'Hier, à Sion, un homme est entré dans une boulangerie à 7 heures du matin. Il a pris trois croissants et il a quitté la boulangerie sans argent.',
    'La boulangère a essayé d\'attraper l\'homme, mais il a couru très vite. Mais devant la porte, il a glissé sur une banane et il est tombé!',
    'Un policier a vu l\'accident. Il a attrapé l\'homme. L\'homme a dit: «J\'ai oublié mon porte-monnaie à la maison!» Finalement, il a payé les croissants – et il a acheté un gâteau pour la boulangère.'
  ], glossar: [['un vol', 'ein Diebstahl'], ['la boulangerie', 'die Bäckerei'], ['quitter', 'verlassen'], ['courir (il a couru)', 'rennen (er ist gerannt)'], ['glisser', 'ausrutschen'], ['payer', 'bezahlen']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Bringe die Ereignisse in die richtige Reihenfolge.', items: ['Ein Mann nimmt drei Croissants.', 'Er verlässt die Bäckerei ohne zu bezahlen.', 'Er rutscht auf einer Banane aus.', 'Ein Polizist erwischt den Mann.', 'Der Mann bezahlt die Croissants.'] },
    { typ: 'single', frage: 'Was sagt der Mann?', optionen: ['*Er hat sein Portemonnaie zu Hause vergessen.', 'Er hat kein Geld.', 'Er hat Hunger.', 'Die Croissants sind gratis.'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Der Mann ist um 7 Uhr in die Bäckerei gegangen.', true], ['Die Bäckerin hat den Mann erwischt.', false, 'Ein Polizist hat ihn erwischt.'], ['Am Schluss kauft der Mann einen Kuchen für die Bäckerin.', true]] },
    { typ: 'luecke', frage: 'Wähle das richtige Wort aus dem Text.', text: 'Il a {{*pris|mangé|acheté}} trois croissants. Il a {{*glissé|dansé|chanté}} sur une banane. Le policier a {{*attrapé|oublié|payé}} l\'homme.' }
  ] });
A('comprehension-ecrite', 'lire-4', 2, { thema: 'Anecdotes', titel: 'Le poisson d\'avril de Sarah', art: 'Anekdote',
  lesetext: { titel: 'Le poisson d\'avril de Sarah', untertitel: 'Sarah (13 ans) erzählt von einem Streich.', absaetze: [
    'L\'année passée, le 1er avril, j\'ai fait une farce à mon frère Luc. Le matin, j\'ai mis du sel dans son café à la place du sucre.',
    'Luc a bu son café… et il a fait une drôle de tête! Toute la famille a rigolé. Mais Luc n\'a pas rigolé.',
    'L\'après-midi, je suis rentrée de l\'école. Dans ma chambre, j\'ai trouvé un poisson en papier sur mon lit avec un message: «Poisson d\'avril, Sarah!» Et mon portable? Il a disparu!',
    'J\'ai cherché mon portable pendant une heure. Finalement, je l\'ai trouvé dans le frigo. Luc a dit: «Maintenant, nous sommes quittes!»'
  ], glossar: [['le sel', 'das Salz'], ['à la place de', 'anstelle von'], ['le sucre', 'der Zucker'], ['faire une drôle de tête', 'ein komisches Gesicht machen'], ['disparaître (il a disparu)', 'verschwinden'], ['le frigo', 'der Kühlschrank'], ['être quittes', 'quitt sein']] },
  fragen: [
    { typ: 'single', frage: 'Was hat Sarah in den Kaffee ihres Bruders getan?', optionen: ['*Salz', 'Zucker', 'Pfeffer', 'Wasser'] },
    { typ: 'single', frage: 'Wo hat Sarah ihr Handy gefunden?', optionen: ['*im Kühlschrank', 'unter dem Bett', 'in der Schule', 'im Auto'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Luc hat über den Streich gelacht.', false, 'Luc hat nicht gelacht.'], ['Auf Sarahs Bett lag ein Fisch aus Papier.', true], ['Sarah hat ihr Handy zwei Stunden gesucht.', false, 'Sie hat es eine Stunde gesucht (pendant une heure).']] },
    { typ: 'single', frage: 'Was bedeutet «Maintenant, nous sommes quittes»?', optionen: ['*Jetzt sind wir quitt.', 'Jetzt sind wir Freunde.', 'Jetzt gehen wir.'] },
    { typ: 'kategorie', frage: 'Passé composé mit «avoir» oder mit «être»? Sortiere die Formen aus dem Text.', kategorien: ['avec avoir', 'avec être'], items: [['j\'ai fait', 'avec avoir'], ['il a bu', 'avec avoir'], ['j\'ai cherché', 'avec avoir'], ['je suis rentrée', 'avec être']] }
  ] });
A('comprehension-ecrite', 'lire-5', 3, { thema: 'Faits divers', titel: 'Perdus en montagne', art: 'Zeitungsartikel',
  lesetext: { titel: 'Deux ados perdus en montagne – et sauvés par un drone', untertitel: 'Ein Bericht aus der Zeitung «La Gazette du Valais»', absaetze: [
    'Samedi passé, deux garçons de 14 ans, Noé et Adam, ont fait une randonnée près de Zermatt. Ils sont partis à 9 heures du matin, sans carte et avec seulement une bouteille d\'eau.',
    'L\'après-midi, il a commencé à faire froid et il y a eu du brouillard. Les garçons n\'ont plus trouvé le chemin. Ils ont essayé de téléphoner, mais le portable n\'avait presque plus de batterie.',
    'À 18 heures, les parents ont appelé la police. Les sauveteurs sont montés en hélicoptère, mais avec le brouillard, ils n\'ont rien vu. Alors, ils ont utilisé un drone avec une caméra spéciale. À 21 heures, le drone a trouvé les deux garçons derrière un grand rocher.',
    'Noé et Adam sont rentrés à la maison vers minuit. «Nous avons eu très peur», a dit Adam. «Maintenant, je prends toujours une carte, une veste chaude et une batterie externe.»'
  ], glossar: [['la carte', 'die Karte'], ['le brouillard', 'der Nebel'], ['le chemin', 'der Weg'], ['les sauveteurs (m pl)', 'die Retter'], ['ne … rien', 'nichts'], ['le rocher', 'der Felsen'], ['minuit', 'Mitternacht'], ['avoir peur', 'Angst haben']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Was ist um welche Uhrzeit passiert?', paare: [['9 heures', 'Die Jungen gehen los.'], ['18 heures', 'Die Eltern rufen die Polizei an.'], ['21 heures', 'Die Drohne findet die Jungen.'], ['minuit', 'Die Jungen kommen nach Hause.']] },
    { typ: 'multi', frage: 'Warum haben sich die Jungen verirrt? Wähle alle richtigen Gründe.', optionen: ['*Sie hatten keine Karte.', '*Es gab Nebel.', 'Sie sind zu schnell gegangen.', 'Sie hatten kein Handy.'] },
    { typ: 'single', frage: 'Warum hat der Helikopter die Jungen nicht gefunden?', optionen: ['*Wegen dem Nebel haben die Retter nichts gesehen.', 'Der Helikopter war kaputt.', 'Es war schon Nacht.'] },
    { typ: 'rf', frage: 'Richtig oder falsch? Korrigiere die falschen Aussagen auf Deutsch.', begruenden: true, aussagen: [['Noé und Adam sind 14 Jahre alt.', true], ['Die Jungen hatten viel zu trinken dabei.', false, 'Sie hatten nur eine Flasche Wasser.'], ['Die Drohne hat die Jungen hinter einem Felsen gefunden.', true], ['Adam sagt, er hatte keine Angst.', false, 'Er sagt: «Nous avons eu très peur.»']] },
    { typ: 'markieren', frage: 'Klicke im 1. und 4. Abschnitt auf die Formen von «être» im passé composé.', hinweis: 'Es sind 2.', text: 'Ils [[sont]] partis à 9 heures du matin. Noé et Adam [[sont]] rentrés à la maison vers minuit. Nous avons eu très peur.' },
    { typ: 'offen', frage: 'Was nimmt Adam jetzt immer mit? Und was würdest du noch mitnehmen? Antworte auf Deutsch.', zeilen: 3, muster: 'Adam nimmt jetzt eine Karte, eine warme Jacke und eine externe Batterie mit. Ich würde noch genug Wasser und etwas zu essen mitnehmen.', stichworte: [['Karte'], ['Jacke'], ['Batterie', 'Akku', 'Powerbank']] }
  ] });
A('comprehension-ecrite', 'lire-6', 3, { thema: 'Anecdotes', titel: 'La pire journée de ma vie', art: 'Anekdote',
  lesetext: { titel: 'La pire journée de ma vie', untertitel: 'Inès (13 ans) erzählt eine Anekdote für das Schulmagazin.', absaetze: [
    'C\'était un lundi. D\'abord, je n\'ai pas entendu mon réveil. Je suis arrivée à l\'école en retard. Le prof a dit: «Pour la deuxième fois cette semaine, Inès!»',
    'Ensuite, en maths, j\'ai eu un test – et j\'ai oublié ma calculatrice. À midi, à la cantine, j\'ai cassé mon verre et toute la classe a rigolé.',
    'L\'après-midi, je suis allée en ville avec ma copine Lou. Dans le bus, j\'ai cherché mon porte-monnaie: pas de porte-monnaie! Je l\'ai oublié à la cantine. Lou a payé mon billet.',
    'Le soir, je suis rentrée à la maison, très fatiguée. Et là, surprise: mes parents ont préparé mon dîner préféré et mon frère m\'a donné un cadeau – mon porte-monnaie! Il l\'a trouvé à la cantine. Finalement, ce n\'est pas la pire journée de ma vie…'
  ], glossar: [['la pire journée', 'der schlimmste Tag'], ['le réveil', 'der Wecker'], ['en retard', 'zu spät'], ['la calculatrice', 'der Taschenrechner'], ['la cantine', 'die Mensa'], ['le verre', 'das Glas'], ['fatigué/e', 'müde']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Bringe Inès\' Tag in die richtige Reihenfolge.', items: ['Sie hört den Wecker nicht.', 'Sie kommt zu spät in die Schule.', 'Sie vergisst den Taschenrechner.', 'Sie zerbricht ein Glas.', 'Lou bezahlt das Busbillett.', 'Ihr Bruder gibt ihr das Portemonnaie.'] },
    { typ: 'single', frage: 'Wo hat Inès ihr Portemonnaie vergessen?', optionen: ['*in der Mensa', 'im Bus', 'zu Hause', 'im Klassenzimmer'] },
    { typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['Inès ist in dieser Woche zum ersten Mal zu spät.', false, 'Es ist das zweite Mal (la deuxième fois).'], ['In der Mensa hat die ganze Klasse gelacht.', true], ['Am Abend haben die Eltern ihr Lieblingsessen gekocht.', true]] },
    { typ: 'luecke', frage: 'Ergänze mit den Verben aus dem Text.', text: 'Je {{*suis arrivée|ai arrivé|suis arrivé}} à l\'école en retard. J\'{{*ai oublié|suis oublié|ai oubliée}} ma calculatrice. Je {{*suis allée|ai allé|suis aller}} en ville. Mon frère m\'{{*a donné|est donné|a donner}} un cadeau.' },
    { typ: 'single', frage: 'Warum sagt Inès am Schluss: «Ce n\'est pas la pire journée de ma vie»?', optionen: ['*Der Abend war schön und sie hat ihr Portemonnaie zurück.', 'Sie hatte eine gute Note im Test.', 'Sie ist nicht in die Schule gegangen.'] },
    { typ: 'offen', frage: 'Schreibe zwei Sätze auf Französisch über einen Tag, an dem etwas schiefging. Benutze das passé composé (z. B. «J\'ai oublié …», «Je suis tombé/e …»).', zeilen: 3, muster: 'Hier, j\'ai oublié mon sac à l\'école. Après, je suis tombé dans la rue.', stichworte: [['ai', 'suis', 'a', 'est', 'avons', 'sommes'], ['oublié', 'tombé', 'tombée', 'cassé', 'perdu', 'arrivé', 'arrivée', 'eu', 'fait', 'raté', 'cherché']] }
  ] });

/* ====================== Grammaire ====================== */
const TH_PC = { titel: 'Le passé composé', bloecke: [
  { tabelle: { kopf: ['', 'mit avoir (die meisten Verben)', 'mit être (Bewegung: aller, arriver, entrer, monter, tomber, rentrer, rester …)'], zeilen: [['je', 'j\'**ai** cherch**é**', 'je **suis** all**é/e**'], ['tu', 'tu **as** cherch**é**', 'tu **es** all**é/e**'], ['il / elle', 'il **a** cherch**é**', 'il **est** all**é** / elle **est** all**ée**'], ['nous', 'nous **avons** cherch**é**', 'nous **sommes** all**é(e)s**'], ['vous', 'vous **avez** cherch**é**', 'vous **êtes** all**é(e)s**'], ['ils / elles', 'ils **ont** cherch**é**', 'ils **sont** all**és** / elles **sont** all**ées**']] } },
  { merke: 'Verben auf **-er**: Das Partizip endet auf **-é** (chercher → cherché). Mit **être** passt sich das Partizip an: elle est allé**e**, ils sont allé**s**. Unregelmässig: avoir → **eu**, être → **été**, faire → **fait**, dire → **dit**, voir → **vu**.' }
]};
const TH_EU = { titel: '«eu», «ai» und «au»', bloecke: [
  { tabelle: { kopf: ['Schreibung', 'Aussprache', 'Beispiele'], zeilen: [['eu', 'wie «ö»', 'deux, le jeu, il pleut, heureux'], ['ai', 'wie «ä»', 'j\'ai, la maison, faire, mais'], ['au / eau', 'wie «o»', 'aujourd\'hui, au cinéma, beau, le bateau']] } }
]};
const G = (nr, niveau, thema, titel, theorie, fragen) => A('grammaire', `gram-${nr}`, niveau, { thema, titel, art: 'Übung', theorie, fragen });
const AV = 'Le passé composé avec «avoir»', ET = 'Le passé composé avec «être»', EU = 'Prononciation: eu, ai, au';
/* Niveau 1 */
G(1, 1, AV, 'Le participe passé en -é', TH_PC, [
  { typ: 'zuordnen', frage: 'Finde das Partizip.', paare: [['chercher', 'cherché'], ['manger', 'mangé'], ['acheter', 'acheté'], ['regarder', 'regardé'], ['casser', 'cassé'], ['inviter', 'invité']] },
  { typ: 'single', frage: 'Wie endet das Partizip der Verben auf -er?', optionen: ['*auf -é', 'auf -er', 'auf -u', 'auf -i'] }
]);
G(2, 1, AV, 'Le verbe «avoir» dans le passé composé', TH_PC, [
  { typ: 'zuordnen', frage: 'Ordne die richtige Form von «avoir» zu.', paare: [['j\'', 'ai mangé'], ['tu', 'as mangé'], ['il', 'a mangé'], ['nous', 'avons mangé'], ['vous', 'avez mangé'], ['ils', 'ont mangé']] },
  { typ: 'single', frage: '«Ich habe einen Film geschaut» heisst …', optionen: ['*J\'ai regardé un film.', 'Je regarde un film.', 'J\'ai regarder un film.', 'Je suis regardé un film.'] }
]);
G(3, 1, AV, 'Les participes irréguliers', TH_PC, [
  { typ: 'zuordnen', frage: 'Ordne die unregelmässigen Partizipien zu.', paare: [['avoir', 'eu'], ['être', 'été'], ['faire', 'fait'], ['dire', 'dit'], ['voir', 'vu']] },
  { typ: 'single', frage: '«J\'ai vu ma tante» bedeutet …', optionen: ['*Ich habe meine Tante gesehen.', 'Ich habe meine Tante besucht.', 'Ich sehe meine Tante.'] }
]);
G(4, 1, ET, 'avoir ou être?', TH_PC, [
  { typ: 'kategorie', frage: 'Bildet man das passé composé mit «avoir» oder mit «être»?', kategorien: ['avoir', 'être'], items: [['manger', 'avoir'], ['acheter', 'avoir'], ['regarder', 'avoir'], ['chercher', 'avoir'], ['aller', 'être'], ['arriver', 'être'], ['tomber', 'être'], ['rentrer', 'être']] },
  { typ: 'single', frage: '«Sie ist in die Stadt gegangen» heisst …', optionen: ['*Elle est allée en ville.', 'Elle a allé en ville.', 'Elle va en ville.'] }
]);
G(5, 1, EU, 'eu, ai ou au?', TH_EU, [
  { typ: 'luecke', frage: 'Wähle «eu», «ai» oder «au».', text: 'd{{*eu|ai|au}}x · la m{{*ai|eu|au}}son · {{*au|eu|ai}}jourd\'hui · le j{{*eu|ai|au}} · j\'{{*ai|eu|au}} · b{{*eau|eu|ai}}' },
  { typ: 'single', frage: 'Wie spricht man «au» aus?', optionen: ['*wie «o»', 'wie «au» im Deutschen', 'wie «ö»'] }
]);
/* Niveau 2 */
G(6, 2, AV, 'Le passé composé avec «avoir» dans des phrases', TH_PC, [
  { typ: 'luecke', frage: 'Wähle die richtige Form.', text: 'Hier, j\'{{*ai acheté|as acheté|ai acheter}} un cadeau. Tu {{*as regardé|a regardé|as regarder}} le clip? Elle {{*a gagné|ai gagné|a gagnée}} beaucoup d\'argent. Nous {{*avons cherché|avez cherché|avons cherchés}} le chat. Ils {{*ont cassé|a cassé|sont cassé}} la fenêtre.' }
]);
G(7, 2, AV, 'eu, été, fait, dit, vu', TH_PC, [
  { typ: 'luecke', frage: 'Wähle das richtige Partizip.', text: 'J\'ai {{*eu|été|fait}} un accident de vélo. Nous avons {{*fait|dit|vu}} une randonnée. Il a {{*dit|vu|eu}} bonjour. Tu as {{*vu|eu|fait}} le film? Elle a {{*été|eu|dit}} malade.' }
]);
G(8, 2, ET, 'Le passé composé avec «être»', TH_PC, [
  { typ: 'luecke', frage: 'Wähle die richtige Form von «être».', text: 'Je {{*suis|es|est}} arrivé en retard. Tu {{*es|est|suis}} tombé? Ma sœur {{*est|es|sont}} rentrée à minuit. Nous {{*sommes|êtes|sont}} allés en ville. Mes amis {{*sont|est|sommes}} restés à la maison.' },
  { typ: 'luecke', frage: 'Achte auf die Endung des Partizips.', text: 'Léa est {{*allée|allé|allés}} à l\'école. Paul est {{*tombé|tombée|tombés}}. Les filles sont {{*arrivées|arrivé|arrivée}}.' }
]);
G(9, 2, ET, 'avoir ou être dans des phrases', TH_PC, [
  { typ: 'luecke', frage: 'Braucht es «avoir» oder «être»? Wähle die richtige Form.', text: 'Hier, je {{*suis|ai}} allé en ville. J\'{{*ai|suis}} acheté un pull. Ensuite, je {{*suis|ai}} rentré à la maison. Ma mère {{*a|est}} préparé le dîner. Après, nous {{*avons|sommes}} regardé un film.' }
]);
G(10, 2, AV, 'Présent ou passé composé?', TH_PC, [
  { typ: 'kategorie', frage: 'Präsens oder passé composé? Sortiere die Sätze.', kategorien: ['présent', 'passé composé'], items: [['Je mange une pomme.', 'présent'], ['J\'ai mangé une pomme.', 'passé composé'], ['Il arrive à 8 heures.', 'présent'], ['Il est arrivé à 8 heures.', 'passé composé'], ['Nous faisons une farce.', 'présent'], ['Nous avons fait une farce.', 'passé composé']] },
  { typ: 'single', frage: 'Welches Wort zeigt meistens die Vergangenheit an?', optionen: ['*hier', 'demain', 'maintenant'] }
]);
/* Niveau 3 */
G(11, 3, AV, 'Écris le participe', TH_PC, [
  { typ: 'tabelle', frage: 'Schreibe das Partizip.', kopf: ['Infinitiv', 'participe passé'], zeilen: [['chercher', '[[cherché]]'], ['casser', '[[cassé]]'], ['voler', '[[volé]]'], ['avoir', '[[eu]]'], ['être', '[[été]]'], ['faire', '[[fait]]'], ['dire', '[[dit]]'], ['voir', '[[vu]]']] }
]);
G(12, 3, AV, 'Écris le passé composé avec «avoir»', TH_PC, [
  { typ: 'luecke', frage: 'Schreibe die Verben im passé composé.', text: '(acheter) J\'[[ai acheté]] un avion. (regarder) Tu [[as regardé]] un clip. (faire) Elle [[a fait]] une farce. (voir) Nous [[avons vu]] un accident. (casser) Ils [[ont cassé]] le portable.' }
]);
G(13, 3, ET, 'Écris le passé composé avec «être»', TH_PC, [
  { typ: 'luecke', frage: 'Schreibe die Verben im passé composé mit «être». Achte auf die Endung!', text: '(aller) Je [[suis allé/suis allée]] en ville. (tomber) Ma copine [[est tombée]]. (arriver) Nous [[sommes arrivés]] en retard. (rentrer) Mon père [[est rentré]] à la maison. (rester) Les filles [[sont restées]] au lit.' }
]);
G(14, 3, 'Gemischt', 'Trouve les fautes', TH_PC, [
  { typ: 'fehlersuche', frage: 'In dieser Anekdote hat es 5 Fehler. Klicke auf die falschen Wörter.', text: 'Hier, je [[ai>suis]] allé en ville avec ma sœur. Nous [[sommes>avons]] fait du shopping. Ma sœur a [[achete>acheté]] un pull. Après, elle est [[tombé>tombée]] dans la rue. Nous [[avons>sommes]] rentrés à la maison en bus.' },
  { typ: 'single', frage: 'Welcher Satz ist richtig?', optionen: ['*Elles sont arrivées à midi.', 'Elles ont arrivé à midi.', 'Elles sont arrivé à midi.', 'Elles sont arrivée à midi.'] }
]);
G(15, 3, 'Gemischt', 'Mon anecdote', TH_PC, [
  { typ: 'reihenfolge', frage: 'Bringe die Wörter in die richtige Reihenfolge.', items: ['Hier,', 'mon chien', 'a', 'volé', 'mon sandwich.'] },
  { typ: 'luecke', exakt: true, frage: 'Schreibe «eu», «ai» oder «au». Hier zählt die genaue Schreibweise.', text: 'il pl[[eu]]t · la m[[ai]]son · [[au]] cinéma · d[[eu]]x · m[[ai]]s · [[au]]jourd\'hui' },
  { typ: 'offen', frage: 'Erzähle in zwei Sätzen auf Französisch, was du gestern gemacht hast. Benutze das passé composé.', zeilen: 3, muster: 'Hier, j\'ai fait du vélo avec mon frère. Le soir, je suis allé au cinéma.', stichworte: [['ai', 'suis', 'avons', 'sommes'], ['fait', 'allé', 'allée', 'mangé', 'regardé', 'joué', 'vu', 'eu', 'acheté', 'rentré', 'rentrée', 'resté', 'restée']] }
]);

/* ====================== Vocabulaire ====================== */
const VOC = [
  ['un avion', 'ein Flugzeug', 'Il a acheté un avion.', 'Lernziel 1'], ['acheter', 'kaufen', 'Il a acheté un avion.', 'Lernziel 1'], ['le travail', 'die Arbeit', 'Elle gagne beaucoup d\'argent pour ce travail.', 'Lernziel 1'],
  ['gagner', 'gewinnen, verdienen', 'Elle gagne beaucoup d\'argent pour ce travail.', 'Lernziel 1'], ['chaque jour', 'jeden Tag', 'Chaque jour, je joue dehors.', 'Lernziel 1'], ['dehors', 'draussen', 'Chaque jour, je joue dehors.', 'Lernziel 1'],
  ['la personne', 'die Person', 'Beaucoup de personnes sont sur les réseaux sociaux.', 'Lernziel 1'], ['ma famille (f)', 'meine Familie', 'Ma famille invite beaucoup de gens à la fête.', 'Lernziel 1'], ['inviter', 'einladen', 'Ma famille invite beaucoup de gens à la fête.', 'Lernziel 1'],
  ['les gens (m/f pl)', 'die Leute', '', 'Lernziel 1'], ['le monde', 'die Welt', 'Nous avons fait un tour du monde insolite.', 'Lernziel 1'], ['insolite', 'ungewöhnlich', 'Nous avons fait un tour du monde insolite.', 'Lernziel 1'],
  ['attraper', 'erwischen, fangen', 'Elle a attrapé le bus.', 'Lernziel 1'], ['la femme', 'die Frau', '', 'Lernziel 1'], ['un homme', 'ein Mann, ein Mensch', 'Un homme et une femme ont essayé d\'attraper le bus.', 'Lernziel 1'],
  ['essayer', 'versuchen', '', 'Lernziel 1'],
  ['un jour', 'ein Tag, eines Tages', 'Un jour, nous avons fait une randonnée sans argent.', 'Lernziel 2'], ['faire une randonnée', 'eine Wanderung machen', '', 'Lernziel 2'], ['sans argent (m)', 'ohne Geld', '', 'Lernziel 2'],
  ['vu (voir)', 'gesehen', 'J\'ai vu ma tante et j\'ai dit bonjour.', 'Lernziel 2'], ['dit (dire)', 'gesagt', 'J\'ai vu ma tante et j\'ai dit bonjour.', 'Lernziel 2'], ['fait (faire)', 'gemacht', '', 'Lernziel 2'],
  ['eu (avoir)', 'gehabt', 'J\'ai eu un accident de vélo.', 'Lernziel 2'], ['un accident', 'ein Unfall', 'J\'ai eu un accident de vélo.', 'Lernziel 2'], ['sur Internet', 'im Internet', 'Elles ont cherché un cadeau sur Internet.', 'Lernziel 2'],
  ['chercher', 'suchen', 'Elles ont cherché un cadeau sur Internet.', 'Lernziel 2'], ['donner un cadeau à qn', 'jmdm. ein Geschenk machen', 'Tu as donné un cadeau à ton grand-père?', 'Lernziel 2'], ['avoir envie', 'Lust haben', 'Nous n\'avons pas envie de préparer le dîner.', 'Lernziel 2'],
  ['préparer le dîner', 'das Nachtessen zubereiten', 'Nous n\'avons pas envie de préparer le dîner.', 'Lernziel 2'], ['sauver', 'retten', 'J\'ai sauvé un homme.', 'Lernziel 2'], ['écraser', 'zerdrücken, darauftreten, überfahren', 'Il a écrasé son portable.', 'Lernziel 2'],
  ['déjà', 'schon', 'As-tu déjà fait une farce à ton meilleur ami?', 'Lernziel 2'], ['faire une farce à qn', 'jmdm. einen Streich spielen', 'As-tu déjà fait une farce à ton meilleur ami?', 'Lernziel 2'], ['regarder un clip sur son portable', 'einen Clip auf seinem Handy schauen', 'J\'ai regardé un clip sur mon portable.', 'Lernziel 2'],
  ['voler', 'stehlen, fliegen', 'Elle a volé mon sac.', 'Lernziel 2'], ['hier', 'gestern', 'Hier, j\'ai enfermé mon chien dans le garage.', 'Lernziel 2'], ['enfermer, fermer', 'einschliessen, schliessen', 'Hier, j\'ai enfermé mon chien dans le garage.', 'Lernziel 2'],
  ['casser', 'kaputt machen, zerbrechen', 'Il a cassé son portable.', 'Lernziel 2'],
  ['l\'année passée (f)', 'letztes Jahr', 'L\'année passée, j\'ai fait une bêtise.', 'Lernziel 3'], ['faire une bêtise', 'eine Dummheit machen', 'L\'année passée, j\'ai fait une bêtise.', 'Lernziel 3'], ['un hôpital', 'ein Krankenhaus, ein Spital', 'Je suis à l\'hôpital pour la deuxième fois.', 'Lernziel 3'],
  ['la deuxième fois', 'das zweite Mal', 'Je suis à l\'hôpital pour la deuxième fois.', 'Lernziel 3'], ['rester au lit', 'im Bett bleiben', 'Je suis resté au lit pendant une heure.', 'Lernziel 3'], ['pendant une heure', 'während einer Stunde, eine Stunde lang', 'Je suis resté au lit pendant une heure.', 'Lernziel 3'],
  ['après', 'nach, danach, später', 'Après l\'école, il est allé en ville.', 'Lernziel 3'], ['aller en ville', 'in die Stadt gehen', 'Après l\'école, il est allé en ville.', 'Lernziel 3'], ['oublier son porte-monnaie', 'das Portemonnaie vergessen', 'Elle a oublié son porte-monnaie.', 'Lernziel 3'],
  ['entrer', 'hineingehen, eintreten', 'Il est entré dans la forêt.', 'Lernziel 3'], ['monter', 'hinaufsteigen, -gehen, -fahren', 'Je suis monté sur le Mont Blanc.', 'Lernziel 3'], ['tomber', 'fallen', 'Je suis tombé.', 'Lernziel 3'],
  ['rentrer', 'nach Hause gehen, nach Hause kommen', 'Je suis rentré en hélicoptère.', 'Lernziel 3'], ['arriver', 'ankommen', 'Je suis arrivé en retard.', 'Lernziel 3']
];
u4.unterkapitel.find(u => u.id === 'vocabulaire').einleitung = { titel: 'Vocabulaire Unité 4 (dis donc! 7, S. 37–38)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder. Mit «Wörter» wählst du ein Lernziel.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', sprache: 'fr', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['Français', 'Deutsch', 'Exemple'], zeilen: VOC.map(([f, d, b]) => [`**${f}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulaire', `voc-${nr}`, niveau, { thema: ['', 'Wörter und Bedeutungen', 'Wörter in Sätzen', 'Wörter schreiben'][niveau], titel, art: 'Vocabulaire', fragen });
V(1, 1, 'Les gens et le monde (Lernziel 1)', [
  { typ: 'zuordnen', frage: 'Ordne die französischen und deutschen Wörter zu.', paare: [['un avion', 'ein Flugzeug'], ['acheter', 'kaufen'], ['le travail', 'die Arbeit'], ['gagner', 'gewinnen'], ['dehors', 'draussen'], ['les gens', 'die Leute'], ['le monde', 'die Welt'], ['essayer', 'versuchen']] },
  { typ: 'single', frage: 'Was bedeutet «insolite»?', optionen: ['*ungewöhnlich', 'langweilig', 'gefährlich'] }
]);
V(2, 1, 'Ce qui s\'est passé (Lernziel 2 und 3)', [
  { typ: 'zuordnen', frage: 'Was bedeuten die Wörter?', paare: [['hier', 'gestern'], ['déjà', 'schon'], ['casser', 'kaputt machen'], ['voler', 'stehlen'], ['sauver', 'retten'], ['chercher', 'suchen']] },
  { typ: 'zuordnen', frage: 'Ordne die Verben zu.', paare: [['tomber', 'fallen'], ['arriver', 'ankommen'], ['rentrer', 'nach Hause gehen'], ['entrer', 'hineingehen'], ['monter', 'hinaufsteigen'], ['oublier', 'vergessen']] }
]);
V(3, 2, 'Les mots dans des phrases (1)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'Elle a {{*attrapé|acheté|gagné}} le bus. Ma famille {{*invite|essaie|attrape}} beaucoup de gens. {{*Chaque|Après|Déjà}} jour, je joue dehors. Il a acheté un {{*avion|monde|travail}}. Elle gagne beaucoup d\'{{*argent|accident|hôpital}}.' },
  { typ: 'single', frage: 'Was passt nicht zu den anderen?', optionen: ['*dehors', 'la femme', 'un homme', 'la personne'] }
]);
V(4, 2, 'Les mots dans des phrases (2)', [
  { typ: 'luecke', frage: 'Wähle das passende Wort.', text: 'J\'ai eu un {{*accident|cadeau|clip}} de vélo. As-tu déjà fait une {{*farce|randonnée|bêtise}} à ton meilleur ami? Je suis resté au {{*lit|monde|travail}} pendant une heure. Elle a oublié son {{*porte-monnaie|hôpital|avion}}. Je suis arrivé en {{*retard|ville|argent}}.' },
  { typ: 'kategorie', frage: 'Positiv oder negativ? Sortiere.', kategorien: ['plutôt positif', 'plutôt négatif'], items: [['gagner', 'plutôt positif'], ['sauver', 'plutôt positif'], ['donner un cadeau', 'plutôt positif'], ['casser', 'plutôt négatif'], ['voler', 'plutôt négatif'], ['faire une bêtise', 'plutôt négatif']] }
]);
V(5, 3, 'Écris les mots (1)', [
  { typ: 'tabelle', frage: 'Schreibe das französische Wort. Akzente musst du nicht unbedingt setzen.', kopf: ['Deutsch', 'Français'], zeilen: [['kaufen', '[[acheter]]'], ['suchen', '[[chercher]]'], ['gestern', '[[hier]]'], ['schon', '[[déjà]]'], ['fallen', '[[tomber]]'], ['ankommen', '[[arriver]]'], ['einladen', '[[inviter]]'], ['retten', '[[sauver]]']] }
]);
V(6, 3, 'Écris les mots (2)', [
  { typ: 'luecke', frage: 'Ergänze die Wörter. Der erste Buchstabe ist gegeben.', text: 'Un jour, nous avons fait une r[[andonnée]]. Il a c[[assé]] son portable. L\'année p[[assée]], j\'ai fait une bêtise. Je suis à l\'h[[ôpital]] pour la deuxième fois. Elle a v[[olé]] mon sac. Nous n\'avons pas e[[nvie]] de préparer le dîner.' }
]);
})();
