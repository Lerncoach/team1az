/* ZoPAmP – English › U4 Around the world (Voices Basic 1, Unit 4)
   Eigene Lese- und Hörtexte zum Thema der Unit. Hörtexte werden vom Browser auf Englisch vorgelesen. */
(() => {
const en = window.ZOPAMP_FAECHER.find(f => f.id === 'english');
const u4 = en.themen.find(t => t.id === 'u4');
const N3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'], N4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
u4.unterkapitel = [
  { id: 'reading', titel: 'Reading', niveaus: N3, aufgaben: [] },
  { id: 'listening', titel: 'Listening', niveaus: N3, aufgaben: [] },
  { id: 'possessive', titel: 'Possessive forms of nouns', niveaus: N4, aufgaben: [] },
  { id: 'numbers', titel: 'I can understand numbers', niveaus: N3, aufgaben: [] },
  { id: 'vocabulary', titel: 'Vocabulary', niveaus: N3, aufgaben: [] }
];
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `en-u4-${id}`, fach: 'english', kapitel: `u4/${ordner}`, niveau, ...rest });

/* ====================== Reading ====================== */
A('reading', 'read-1', 1, { thema: 'Languages', titel: 'Three teenagers, many languages', art: 'Profiles',
  lesetext: { titel: 'Three teenagers, many languages', untertitel: 'Young people from around the world tell us about the languages they speak', absaetze: [
    'Leön, 14, Switzerland – I live in a village near Winterthur. At school we speak Swiss German, but at home I speak Spanish with my mum because she\'s from Spain. My dad speaks Swiss German with me. I learn English and French at school. English is my favourite – I play a lot of online games, and all the players speak English.',
    'Musa, 13, South Africa – I live in Pretoria. South Africa has eleven official languages! My mother tongue is Ndebele. It has some sounds that are like clicks – my friends from other countries think they are really cool. At school, we have most lessons in English. I also speak a bit of Afrikaans.',
    'Ciara, 15, Ireland – I\'m from Tralee, a town on the west coast of Ireland. Everybody here speaks English, but my grandparents also speak Gaelic, the old Irish language. I learn Gaelic at school, and I sometimes speak it with my granny. It\'s a pity that not many young people use it. I\'m also learning German – it\'s difficult, but I like it!'
  ], glossar: [['village', 'Dorf'], ['official language', 'Amtssprache'], ['mother tongue', 'Muttersprache'], ['it\'s a pity', 'es ist schade']] },
  fragen: [
    { typ: 'kategorie', frage: 'Who says it? Leön, Musa or Ciara?', kategorien: ['Leön', 'Musa', 'Ciara'], items: [['I speak Spanish with my mum.', 'Leön'], ['My language has click sounds.', 'Musa'], ['I sometimes speak Gaelic with my granny.', 'Ciara'], ['I use English for online games.', 'Leön'], ['Most of my lessons are in English.', 'Musa'], ['I\'m learning German.', 'Ciara']] },
    { typ: 'zuordnen', frage: 'Match the teenagers with their towns.', paare: [['Leön', 'near Winterthur'], ['Musa', 'Pretoria'], ['Ciara', 'Tralee']] },
    { typ: 'zahl', frage: 'How many official languages does South Africa have?', antwort: 11, einheit: 'languages' },
    { typ: 'rf', frage: 'True or false?', aussagen: [['Leön\'s dad is from Spain.', false, 'His mum is from Spain.'], ['Musa\'s mother tongue is Ndebele.', true], ['A lot of young people in Ireland speak Gaelic.', false, 'Not many young people use it.'], ['Ciara thinks German is easy.', false, 'She thinks it is difficult.']] },
    { typ: 'single', frage: 'Who is the oldest?', optionen: ['*Ciara', 'Leön', 'Musa'] }
  ] });
A('reading', 'read-2', 2, { thema: 'Country facts', titel: 'Fact files: English-speaking countries', art: 'Fact files',
  lesetext: { titel: 'Fact files: English-speaking countries', untertitel: 'Four countries – lots of numbers', absaetze: [
    'The United Kingdom – Capital: London. Area: 243,610 km². Population: about 62.6 million. With 257 inhabitants per km², the UK is the most crowded of the four countries. The UK has four parts: England, Scotland, Wales and Northern Ireland.',
    'Australia – Capital: Canberra (not Sydney!). Area: 7,741,220 km². Population: about 22.6 million. Australia is huge, but most of it is desert. Most people live near the coast, so there are only 2.9 inhabitants per km².',
    'Canada – Capital: Ottawa. Area: 9,984,670 km². Population: about 34.5 million. Canada is the biggest of the four countries. It has two official languages: English and French. There are only 3.5 inhabitants per km².',
    'Switzerland – Capital: Berne. Area: 41,285 km². Population: about 8 million. English is not an official language here, but a lot of Swiss people speak it very well. There are 192 inhabitants per km².'
  ], glossar: [['area', 'Fläche'], ['population', 'Bevölkerung'], ['inhabitants', 'Einwohner'], ['crowded', 'dicht besiedelt'], ['desert', 'Wüste']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match the countries and their capitals.', paare: [['the United Kingdom', 'London'], ['Australia', 'Canberra'], ['Canada', 'Ottawa'], ['Switzerland', 'Berne']] },
    { typ: 'tabelle', frage: 'Complete the table with the numbers from the text.', kopf: ['country', 'inhabitants per km²'], zeilen: [['the UK', '[[257]]'], ['Australia', '[[2.9/2,9]]'], ['Canada', '[[3.5/3,5]]'], ['Switzerland', '[[192]]']] },
    { typ: 'reihenfolge', frage: 'Put the countries in order: from the biggest area to the smallest.', items: ['Canada', 'Australia', 'the United Kingdom', 'Switzerland'] },
    { typ: 'single', frage: 'Why are there so few inhabitants per km² in Australia?', optionen: ['*Most of the country is desert.', 'It is very cold.', 'People don\'t like big cities.', 'It is a very small country.'] },
    { typ: 'multi', frage: 'Which statements are correct? Choose all correct answers.', optionen: ['*Canada has two official languages.', '*The UK has four parts.', 'Sydney is the capital of Australia.', '*Switzerland is the smallest of the four countries.', 'English is an official language in Switzerland.'] }
  ] });
A('reading', 'read-3', 3, { thema: 'Tristan da Cunha', titel: 'The loneliest island in the world', art: 'Report',
  lesetext: { titel: 'The loneliest island in the world', untertitel: 'Life on Tristan da Cunha', absaetze: [
    'Imagine you live on an island in the middle of the South Atlantic Ocean. The nearest land is 2,430 kilometres away. There is no airport, and a ship comes only about nine times a year. Welcome to Tristan da Cunha – the most isolated inhabited island in the world.',
    'The island is only 98 km² big, and fewer than 300 people live there. They all live in one village called Edinburgh of the Seven Seas. There are only eight family names on the island, and everybody knows everybody. The islanders speak English, and the island belongs to the United Kingdom.',
    'The island is really the top of a volcano. In October 1961, the volcano suddenly erupted. The islanders had to leave their homes immediately. A ship took them to England, and they lived in an old army camp in Calshot, near Southampton.',
    'Life in England was very different. There were cars, shops, cinemas and cold, grey winters. Many islanders were unhappy and wanted to go home. In 1963, almost two years later, scientists said that the island was safe again. Most of the families went back. They repaired their houses and started fishing and farming again.',
    'Today, the islanders have the Internet, but life is still simple. There is one shop, one school, one doctor and one pub. If you want to visit, you need permission from the island council – and a lot of time. The trip by ship from South Africa takes about six days!'
  ], glossar: [['isolated', 'abgelegen'], ['inhabited', 'bewohnt'], ['to erupt', 'ausbrechen'], ['army camp', 'Militärlager'], ['permission', 'Erlaubnis'], ['council', 'Rat (Behörde)']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match the numbers with the facts.', paare: [['2,430', 'kilometres to the nearest land'], ['98', 'square kilometres – the size of the island'], ['300', 'fewer people than this live there'], ['8', 'family names on the island'], ['6', 'days by ship from South Africa']] },
    { typ: 'reihenfolge', frage: 'Put the events in the right order.', items: ['The volcano erupted.', 'A ship took the islanders to England.', 'They lived in an army camp in Calshot.', 'Scientists said the island was safe again.', 'Most of the families went back home.'] },
    { typ: 'rf', frage: 'True or false? Correct the false sentences.', begruenden: true, aussagen: [['You can fly to Tristan da Cunha.', false, 'There is no airport.'], ['The islanders lived in England for almost two years.', true], ['All the islanders liked life in England.', false, 'Many were unhappy and wanted to go home.'], ['Today there is one school on the island.', true]] },
    { typ: 'single', frage: 'What does "the most isolated inhabited island" mean?', optionen: ['*People live there, and it is further from other places than any other island.', 'Nobody lives there because it is too far away.', 'It is the biggest island in the Atlantic.', 'It is an island with a volcano.'] },
    { typ: 'offen', frage: 'Would you like to live on Tristan da Cunha? Why or why not? Write two or three sentences in English.', zeilen: 4, muster: 'I would not like to live there because it is very isolated. There is only one shop and you can\'t go to the cinema. But the nature is beautiful and everybody knows everybody.', stichworte: [['because'], ['would', 'like', 'want'], ['isolated', 'shop', 'friends', 'nature', 'internet', 'school', 'island']] }
  ] });

/* ====================== Listening ====================== */
A('listening', 'listen-call', 1, { thema: 'On the phone', titel: 'A phone call to London', art: 'Video (dialogue)', sprache: 'en',
  youtube: { id: 'JH629alcUkI', titel: 'Phone call: Sarah calls Jane in London', dauer: '2 Min.',
    kapitel: [[11, 'Calling a friend'], [26, 'Life in London'], [55, 'School and classes'], [82, 'Future plans']],
    glossar: [['voice', 'Stimme'], ['huge', 'riesig'], ['busy', 'belebt, hektisch'], ['to get lost', 'sich verlaufen'], ['to get used to', 'sich gewöhnen an'],
      ['library', 'Bibliothek'], ['art class', 'Kunstunterricht'], ['to paint / to draw', 'malen / zeichnen'], ['to visit', 'besuchen'], ['to miss somebody', 'jemanden vermissen'], ['Take care!', 'Pass auf dich auf!']],
    hinweis: 'The video is short. Listen two times. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'Who calls whom?', optionen: ['*Sarah calls Jane.', 'Jane calls Sarah.', 'Sarah calls her teacher.', 'Jane calls her mother.'] },
    { typ: 'single', frage: 'Where does Jane live now?', optionen: ['*in London', 'in New York', 'in Paris', 'at home with Sarah'] },
    { typ: 'multi', frage: 'How does Jane describe London? Choose all correct answers.', optionen: ['*huge', '*busy', '*There are lots of people and cars.', '*Everything is very fast.', 'quiet', 'boring'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['Jane likes London.', true],
      ['London is very similar to Jane\'s home.', false, 'It is very different from home.'],
      ['Sometimes Jane gets lost.', true],
      ['Jane\'s teachers are not nice.', false, 'Her teachers are nice.'],
      ['Jane and her new friends study together in the library.', true]] },
    { typ: 'luecke', frage: 'School: complete the sentences.', text: 'Jane studies English and {{*art|music|maths}}. She loves her {{*art|sports|French}} class. Every week they {{*paint and draw|sing and dance|read and write}}.' },
    { typ: 'multi', frage: 'What could Sarah and Jane do when Sarah visits? Choose all correct answers.', optionen: ['*go to a museum', '*have a coffee in Jane\'s favourite café', 'go to a football match', 'go shopping on Oxford Street', 'take a boat on the Thames'] },
    { typ: 'zuordnen', frage: 'Phone phrases: match the English phrases with the German meaning.', paare: [
      ['Hi, it\'s Sarah!', 'Hallo, hier ist Sarah!'],
      ['How are you?', 'Wie geht es dir?'],
      ['I\'m fine, thanks. And you?', 'Mir geht es gut, danke. Und dir?'],
      ['It\'s so good to hear your voice.', 'Schön, deine Stimme zu hören.'],
      ['I miss you.', 'Ich vermisse dich.'],
      ['Let\'s talk again soon.', 'Lass uns bald wieder sprechen.']] },
    { typ: 'reihenfolge', frage: 'Put the parts of the phone call in the right order.', items: [
      'Sarah says hello and asks how Jane is.', 'Jane talks about life in London.', 'Jane talks about her new school.', 'Jane invites Sarah to visit her.', 'They say goodbye.'] }
  ] });
A('listening', 'listen-world', 2, { thema: 'Our world', titel: 'Continents, oceans and hemispheres', art: 'Video', sprache: 'en',
  youtube: { id: 'hNVD8fyIsEI', titel: 'The world: continents, oceans and hemispheres', dauer: '6 Min.',
    kapitel: [[0, 'Intro'], [36, 'The world'], [87, 'Oceans and seas'], [115, 'Hemispheres'], [207, 'Latitude and longitude']],
    glossar: [['continent', 'Kontinent, Erdteil'], ['body of water', 'Gewässer'], ['salt water', 'Salzwasser'], ['compass', 'Kompass'], ['direction', 'Richtung'],
      ['hemisphere', 'Erdhalbkugel'], ['equator', 'Äquator'], ['imaginary line', 'gedachte Linie'], ['horizontal / vertical', 'waagrecht / senkrecht'], ['Prime Meridian', 'Nullmeridian'],
      ['latitude / longitude', 'Breitengrad / Längengrad'], ['degree', 'Grad'], ['coordinate', 'Koordinate'], ['atlas', 'Atlas']],
    hinweis: 'Watch the video once without the questions. Then watch it again and answer. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'What is a continent?', optionen: ['*a large area of land with many countries', 'a large body of salt water', 'an imaginary line around the Earth', 'a big city with many people'] },
    { typ: 'kategorie', frage: 'Continent or ocean? Sort the names.', kategorien: ['continent', 'ocean'], items: [
      ['Asia', 'continent'], ['Oceania', 'continent'], ['Antarctica', 'continent'], ['Africa', 'continent'], ['Europe', 'continent'],
      ['Arctic', 'ocean'], ['Atlantic', 'ocean'], ['Indian', 'ocean'], ['Pacific', 'ocean'], ['Southern', 'ocean']] },
    { typ: 'luecke', frage: 'Complete the facts.', text: 'There are {{*seven|five|six}} continents and {{*five|seven|four}} oceans. {{*Asia|Africa|Europe}} is the largest continent. The {{*Pacific|Atlantic|Indian}} Ocean is the largest ocean, and the {{*Arctic|Southern|Indian}} Ocean is the smallest. Almost {{*three quarters|half|one quarter}} of the Earth\'s surface is covered by oceans and seas.' },
    { typ: 'single', frage: 'What is the difference between an ocean and a sea?', optionen: ['*A sea is smaller than an ocean.', 'A sea has fresh water, an ocean has salt water.', 'An ocean is smaller than a sea.', 'A sea is always between two continents.'] },
    { typ: 'single', frage: 'What does a compass do?', optionen: ['*It shows directions: north, south, east and west.', 'It measures the temperature.', 'It shows how far away a place is.', 'It tells you the time.'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The equator is an imaginary horizontal line around the centre of the Earth.', true],
      ['The equator divides the Earth into an eastern and a western hemisphere.', false, 'It divides the Earth into a northern and a southern hemisphere.'],
      ['The Prime Meridian is a vertical imaginary line.', true],
      ['North America is in the southern hemisphere.', false, 'It is in the northern hemisphere.'],
      ['The USA and Canada are in the north-west hemisphere.', true],
      ['You can see the equator on the ground.', false, 'It is invisible – it is only drawn on maps.']] },
    { typ: 'zuordnen', frage: 'Match the words with their meaning.', paare: [
      ['equator', 'the line at 0 degrees latitude'],
      ['Prime Meridian', 'the line at 0 degrees longitude'],
      ['meridians', 'lines of longitude that run from north to south'],
      ['parallels', 'lines of latitude that run in the same direction as the equator'],
      ['coordinate', 'the point where two lines meet – your exact spot on Earth'],
      ['atlas', 'a book with many maps']] },
    { typ: 'single', frage: 'On the opposite side of the Earth from the Prime Meridian, the longitude is …', optionen: ['*180 degrees.', '90 degrees.', '360 degrees.', '0 degrees.'] },
    { typ: 'single', frage: 'Why do we measure the way around the Earth in degrees, up to 360?', optionen: ['*Because the Earth is round and a full circle has 360 degrees.', 'Because there are 360 countries in the world.', 'Because the Earth is 360 kilometres long.', 'Because a year has about 360 days.'] }
  ] });
A('listening', 'listen-englishes', 3, { thema: 'English in the world', titel: 'Why English is spoken everywhere', art: 'Video (Otherwords)', sprache: 'en',
  youtube: { id: 'MILj-Jku1H4', titel: 'Why is English the most widely spoken language?', kanal: 'Otherwords', dauer: '7 Min.',
    kapitel: [[0, 'The global reach of English'], [92, 'The historical rise of French'], [182, 'Why English became dominant'], [234, 'The diversity of English'], [316, 'Classifying English varieties']],
    glossar: [['widely spoken', 'weit verbreitet'], ['billion', 'Milliarde'], ['mandatory / compulsory', 'obligatorisch'], ['curriculum', 'Lehrplan'], ['diplomacy', 'Diplomatie'],
      ['lingua franca', 'gemeinsame Verkehrssprache'], ['nobles / aristocracy', 'Adel'], ['peasants', 'Bauern (einfaches Volk)'], ['treaty', 'Vertrag (zwischen Staaten)'],
      ['powerhouse', 'Grossmacht'], ['variety', 'Variante (einer Sprache)'], ['governing body', 'Behörde, die Regeln festlegt'], ['mutually unintelligible', 'gegenseitig unverständlich']],
    hinweis: 'The speaker talks fast and uses many difficult words. Turn on the English subtitles (CC), use the chapters and watch difficult parts again.' },
  fragen: [
    { typ: 'luecke', frage: 'English in numbers: choose the right numbers.', text: 'There are more than {{*1.5 billion|15 million|150 million}} English speakers – that is more than {{*18|8|81}} % of the world population. There are over {{*160|16|1600}} different Englishes. {{*138|38|183}} countries teach English as a compulsory subject. Altogether, at least {{*91|70|40}} % of all countries teach English in school.' },
    { typ: 'single', frage: 'What is a «lingua franca»?', optionen: ['*a common language that people use when they don\'t share the same first language', 'the language that people speak in France', 'a very old language that nobody speaks today', 'the official language of the United Nations'] },
    { typ: 'single', frage: 'Which two special kinds of English does the video mention?', optionen: ['*Aviation English and Seaspeak (English in the air and at sea)', 'Business English and School English', 'Royal English and Street English', 'Old English and Middle English'] },
    { typ: 'reihenfolge', frage: 'From French to English: put the events in the right order.', items: [
      'After the Norman Conquest, French-speaking nobles rule England.',
      'French is the most widely spoken language in Europe.',
      'French replaces Latin as the language of diplomacy.',
      'After the First World War, treaties are also written in English.',
      'After the Second World War, English becomes the language of the economy.'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['After the Norman Conquest, the peasants in England spoke French.', false, 'The peasants still spoke English – only the aristocracy spoke French.'],
      ['Thanks to the Industrial Revolution, English was already strong in technology.', true],
      ['English has an official academy that decides what is correct, like the Académie française.', false, 'English has no such governing body.'],
      ['Yorkshire English and Lancaster English are different, although the counties are close to each other.', true],
      ['Singlish has words from Malay, Hokkien and Tamil.', true],
      ['The video says that some Englishes are better than others.', false, 'No language or variety is better than another.']] },
    { typ: 'single', frage: 'In short: why is English the most popular language in the world?', optionen: ['*because of money and power', 'because its grammar is very easy', 'because it is the oldest language in Europe', 'because the United Nations decided it'] },
    { typ: 'multi', frage: 'Why are there so many different varieties of English? Choose all reasons from the video.', optionen: ['*There is no set standard English.', '*Cultural, social, historical, political and geographical factors influence how people speak.', '*Local languages influence English, for example in Singapore or Nigeria.', 'The British government invents a new English every year.', 'English spelling is too difficult.'] },
    { typ: 'kategorie', frage: 'Braj Kachru\'s three circles: sort the descriptions and examples.', kategorien: ['inner circle', 'outer circle', 'expanding circle'], items: [
      ['English is the first language of most people.', 'inner circle'], ['the USA or the UK', 'inner circle'],
      ['English is an official or second language, often because of colonial history.', 'outer circle'], ['Nigeria or Singapore', 'outer circle'],
      ['People learn English as a foreign language at school.', 'expanding circle'], ['Switzerland', 'expanding circle']] },
    { typ: 'single', frage: 'What could make English lose its top position in the future, according to the video?', optionen: ['*another big economic power that makes a different language more popular', 'a new English dictionary', 'fewer English films on TV', 'all Englishes becoming the same'] },
    { typ: 'offen', frage: 'Why is American English especially popular around the world? Answer in two or three sentences in English.',
      muster: 'American English is popular because of American pop culture. TV series, music, food and films from the USA are exported all over the world. Also, the USA is a big economic power.',
      stichworte: [['pop culture', 'culture'], ['tv', 'music', 'film', 'films', 'cinema', 'movies', 'food'], ['world', 'everywhere', 'exported', 'imported', 'all over']] }
  ] });

/* ====================== Possessive forms of nouns ====================== */
const TH_P = { titel: 'Possessive forms of nouns', bloecke: [
  { tabelle: { kopf: ['', 'rule', 'example'], zeilen: [
    ['one person / thing', '**\'s**', 'Ciara**\'s** granny · the dog**\'s** bed'], ['plural with -s', 'only **\'**', 'my parents**\'** car · the girls**\'** room'],
    ['irregular plural', '**\'s**', 'the children**\'s** books · the men**\'s** jackets'], ['things / places', '**of** or **\'s**', 'the capital **of** Canada = Canada**\'s** capital']] } },
  { merke: 'Achtung: **\'s** kann auch **is** oder **has** bedeuten! Canada**\'s** big. (= Canada **is** big.) · Tim**\'s** got a dog. (= Tim **has** got a dog.)' }
]};
const P = (nr, niveau, titel, fragen) => A('possessive', `poss-${nr}`, niveau, { thema: ['', 'Whose is it?', '\'s or s\'?', 'is, has or possessive?', 'Mixed practice'][niveau], titel, art: 'Exercise', theorie: TH_P, fragen });
P(1, 1, 'Whose is it?', [
  { typ: 'zuordnen', frage: 'Whose is it? Match.', paare: [['Ciara has got a granny.', 'Ciara\'s granny'], ['Musa has got a bike.', 'Musa\'s bike'], ['Tim has got a dog.', 'Tim\'s dog'], ['Leön has got a mum.', 'Leön\'s mum']] },
  { typ: 'luecke', frage: 'Write the possessive form.', text: 'This is [[Sophie\'s]] (Sophie) phone. That is [[Marco\'s]] (Marco) atlas. Where is [[Tim\'s]] (Tim) house?', exakt: true }
]);
P(2, 1, 'Family tree', [
  { typ: 'single', frage: 'Which is correct?', optionen: ['*my brother\'s room', 'my brothers room', 'my brother room', 'the room my brother'] },
  { typ: 'luecke', frage: 'Choose the right form.', text: 'Ciara is her {{*grandparents\'|grandparent\'s|grandparents}} favourite granddaughter. This is my {{*sister\'s|sisters\'|sisters}} jacket – I have only one sister. The {{*children\'s|childrens\'|childs\'}} toys are everywhere!', exakt: true }
]);
P(3, 2, '\'s or s\'?', [
  { typ: 'kategorie', frage: 'One owner or more than one owner?', kategorien: ['one owner', 'more than one owner'], items: [['the girl\'s bag', 'one owner'], ['the girls\' bags', 'more than one owner'], ['my friend\'s party', 'one owner'], ['my friends\' party', 'more than one owner'], ['the teacher\'s car', 'one owner'], ['the teachers\' room', 'more than one owner']] },
  { typ: 'luecke', frage: 'Write the possessive form.', text: 'The [[students\']] (students) projects are on the wall. My [[parents\']] (parents) house is near the coast. The [[women\'s]] (women) team won the match. My [[dog\'s]] (dog) name is Max.', exakt: true }
]);
P(4, 2, 'Find the mistakes', [
  { typ: 'fehlersuche', frage: 'There are 4 mistakes. Click on them.', text: 'My [[sisters>sister\'s]] name is Ciara. She lives in Tralee with her two [[friend\'s>friends]]. Her [[friends\'s>friends\']] flat is near the beach. On Sundays she visits our [[grandparents>grandparents\']] farm.' },
  { typ: 'single', frage: 'Mr and Mrs Brown have a car. Which is correct?', optionen: ['*the Browns\' car', 'the Brown\'s car', 'the Browns car', 'the Browns\'s car'] }
]);
P(5, 3, 'What does \'s mean?', [
  { typ: 'kategorie', frage: 'What does \'s mean in these sentences?', kategorien: ['is', 'has', 'possessive'], items: [['Canada\'s really big.', 'is'], ['Canada\'s capital is Ottawa.', 'possessive'], ['Tim\'s got a sister.', 'has'], ['Tim\'s sister is 12.', 'possessive'], ['She\'s from Ireland.', 'is'], ['He\'s got a new phone.', 'has'], ['Musa\'s language has clicks.', 'possessive'], ['It\'s a pity!', 'is']] }
]);
P(6, 3, 'Of or \'s?', [
  { typ: 'luecke', frage: 'Rewrite with \'s. Example: the capital of Ireland → Ireland\'s capital', text: 'the population of Canada → [[Canada\'s population]] · the coast of Australia → [[Australia\'s coast]] · the size of the island → [[the island\'s size]]', exakt: true },
  { typ: 'rf', frage: 'True or false?', aussagen: [['"The capital of Canada" and "Canada\'s capital" mean the same.', true], ['In "Tim\'s got a dog", \'s means "is".', false, 'It means "has": Tim has got a dog.'], ['"The children\'s room" is correct.', true]] }
]);
P(7, 4, 'A family on Tristan da Cunha', [
  { typ: 'luecke', frage: 'Complete with the possessive form of the words in brackets.', text: 'Peter is a fisherman on Tristan da Cunha. His [[wife\'s]] (wife) name is Anne. [[Peter\'s]] (Peter) boat is old. The [[children\'s]] (children) school is next to the shop. In 1961, the [[islanders\']] (islanders) houses were in danger. Today, the [[island\'s]] (island) only doctor lives next door.', exakt: true }
]);
P(8, 4, 'Write about you', [
  { typ: 'offen', frage: 'Write four sentences about your family or friends. Use the possessive form (\'s / s\').', zeilen: 5, muster: 'My brother\'s name is Luca. My parents\' house is in Wetzikon. My best friend\'s dog is very funny. My grandparents\' garden is big.', stichworte: [['\'s'], ['name', 'house', 'dog', 'cat', 'room', 'car', 'garden', 'friend', 'brother', 'sister', 'parents']] },
  { typ: 'reihenfolge', frage: 'Put the words in the right order.', items: ['My', 'grandparents\'', 'farm', 'is', 'near', 'the', 'coast.'] }
]);

/* ====================== I can understand numbers ====================== */
const TH_N = { titel: 'Numbers in English', bloecke: [
  { tabelle: { kopf: ['number', 'in words'], zeilen: [
    ['15 / 50', 'fif**teen** / **fif**ty'], ['13 / 30', 'thir**teen** / **thir**ty'], ['121', 'one hundred **and** twenty-one'], ['2,430', 'two thousand four hundred **and** thirty'],
    ['3,000,000', 'three **million** (not: millions)'], ['2.9', 'two **point** nine'], ['1961', 'nineteen sixty-one (year)'], ['079 452 38 16', 'oh seven nine … (phone number: digit by digit)']] } },
  { merke: 'Im Englischen trennt man Tausender mit einem **Komma** (7,954,700) und Dezimalstellen mit einem **Punkt** (2.9).' }
]};
const Z = (nr, niveau, titel, rest) => A('numbers', `num-${nr}`, niveau, { thema: ['', 'Numbers up to 1000', 'Big numbers and facts', 'Numbers in context'][niveau], titel, art: 'Exercise', theorie: TH_N, ...rest });
Z(1, 1, 'Teen or ty?', { sprache: 'en', sprecher: { A: 'Teacher' },
  text: [['A', 'Number one: fifteen. Number two: seventy. Number three: nineteen. Number four: forty. Number five: sixteen. Number six: thirty.']],
  fragen: [
    { typ: 'single', frage: 'Number one:', optionen: ['*15', '50'] }, { typ: 'single', frage: 'Number two:', optionen: ['*70', '17'] },
    { typ: 'single', frage: 'Number three:', optionen: ['*19', '90'] }, { typ: 'single', frage: 'Number four:', optionen: ['*40', '14'] },
    { typ: 'single', frage: 'Number five:', optionen: ['*16', '60'] }, { typ: 'single', frage: 'Number six:', optionen: ['*30', '13'] }
  ] });
Z(2, 1, 'Numbers and words', { fragen: [
  { typ: 'zuordnen', frage: 'Match the numbers and the words.', paare: [['13', 'thirteen'], ['30', 'thirty'], ['18', 'eighteen'], ['80', 'eighty'], ['12', 'twelve'], ['20', 'twenty']] },
  { typ: 'luecke', frage: 'Write the numbers in words.', text: '11 = [[eleven]] · 40 = [[forty]] · 15 = [[fifteen]] · 99 = [[ninety-nine/ninety nine]]' }
] });
Z(3, 1, 'Number dictation', { sprache: 'en', sprecher: { A: 'Teacher' },
  text: [['A', 'Write down the numbers. Number one: twenty-three. Number two: sixty-eight. Number three: one hundred and four. Number four: three hundred and twenty-nine. Number five: five hundred and forty-five. Number six: nine hundred and ninety.']],
  fragen: [
    { typ: 'zahl', frage: 'Number one', antwort: 23 }, { typ: 'zahl', frage: 'Number two', antwort: 68 }, { typ: 'zahl', frage: 'Number three', antwort: 104 },
    { typ: 'zahl', frage: 'Number four', antwort: 329 }, { typ: 'zahl', frage: 'Number five', antwort: 545 }, { typ: 'zahl', frage: 'Number six', antwort: 990 }
  ] });
Z(4, 1, 'Which number is it?', { fragen: [
  { typ: 'single', frage: '"four hundred and fifty-four"', optionen: ['*454', '545', '445', '4054'] },
  { typ: 'single', frage: '"three hundred and ninety-two"', optionen: ['*392', '329', '3092', '932'] },
  { typ: 'single', frage: '"two hundred and seventeen"', optionen: ['*217', '270', '2017', '207'] },
  { typ: 'single', frage: 'Which is correct for 121?', optionen: ['*one hundred and twenty-one', 'one hundred twenty and one', 'hundred and twenty-one and one', 'one hundred and one-twenty'] }
] });
Z(5, 2, 'Big numbers', { fragen: [
  { typ: 'zuordnen', frage: 'Match the numbers and the words.', paare: [['2,430', 'two thousand four hundred and thirty'], ['41,285', 'forty-one thousand two hundred and eighty-five'], ['3,000,000', 'three million'], ['22,600,000', 'twenty-two point six million'], ['1,345', 'one thousand three hundred and forty-five']] },
  { typ: 'fehlersuche', frage: 'Find the 3 mistakes.', text: 'Switzerland has about eight [[millions>million]] inhabitants. The UK has about sixty-two [[millions>million]] people. The island is ninety-eight square kilometres big. The nearest land is two thousand four hundred [[thirty>and]] thirty kilometres away.' }
] });
Z(6, 2, 'Listen to the facts', { sprache: 'en', sprecher: { A: 'Reporter' },
  text: [['A', 'Here are some facts about the United Kingdom. The UK has an area of two hundred and forty-three thousand, six hundred and ten square kilometres. The longest river is the River Severn. It is three hundred and fifty-four kilometres long. The highest mountain is Ben Nevis in Scotland. It is one thousand three hundred and forty-five metres high. The border between England and Wales is two hundred and fifty-seven kilometres long. And London has about nine million inhabitants.']],
  fragen: [
    { typ: 'zahl', frage: 'Area of the UK', antwort: 243610, einheit: 'km²' },
    { typ: 'zahl', frage: 'Length of the River Severn', antwort: 354, einheit: 'km' },
    { typ: 'zahl', frage: 'Height of Ben Nevis', antwort: 1345, einheit: 'm' },
    { typ: 'zahl', frage: 'Length of the border between England and Wales', antwort: 257, einheit: 'km' },
    { typ: 'zahl', frage: 'Inhabitants of London (in millions)', antwort: 9, einheit: 'million' }
  ] });
Z(7, 2, 'Point or comma?', { fragen: [
  { typ: 'kategorie', frage: 'How do you say these numbers?', kategorien: ['"point" (decimal)', 'thousand(s)'], items: [['2.9', '"point" (decimal)'], ['2,900', 'thousand(s)'], ['3.5', '"point" (decimal)'], ['3,500', 'thousand(s)'], ['7,954,700', 'thousand(s)'], ['22.6 million', '"point" (decimal)']] },
  { typ: 'single', frage: 'In English, 1,500 means …', optionen: ['*one thousand five hundred', 'one point five', 'fifteen', 'one hundred and fifty'] },
  { typ: 'luecke', frage: 'Write the numbers in English style (with comma or point).', text: 'German: 7 954 700 → English: [[7,954,700]] · German: 2,9 → English: [[2.9]]', exakt: true }
] });
Z(8, 2, 'Years and dates', { sprache: 'en', sprecher: { A: 'Teacher' },
  text: [['A', 'Listen and write down the years. Number one: eighteen sixty-two. Number two: nineteen sixty-one. Number three: two thousand and two. Number four: eighteen ninety-four.']],
  fragen: [
    { typ: 'zahl', frage: 'Year 1 (Westminster Bridge opened)', antwort: 1862 }, { typ: 'zahl', frage: 'Year 2 (the volcano on Tristan da Cunha erupted)', antwort: 1961 },
    { typ: 'zahl', frage: 'Year 3 (the Millennium Bridge opened again)', antwort: 2002 }, { typ: 'zahl', frage: 'Year 4 (Tower Bridge opened)', antwort: 1894 },
    { typ: 'zuordnen', frage: 'How do you say these years?', paare: [['1999', 'nineteen ninety-nine'], ['2010', 'twenty ten'], ['1815', 'eighteen fifteen'], ['2008', 'two thousand and eight']] }
  ] });
Z(9, 3, 'Phone numbers', { sprache: 'en', sprecher: { A: 'Ella', B: 'Jack' },
  text: [['A', 'Hi Jack, can you give me Leön\'s number?'], ['B', 'Sure. It\'s oh seven six, three nine two, one five, eight oh.'], ['A', 'Thanks. And what\'s the number of the cinema?'], ['B', 'Oh four four, double five four, seven seven, two one.'], ['A', 'Great. And the pizza place?'], ['B', 'Oh four three, two one three, six oh, nine nine.']],
  fragen: [
    { typ: 'luecke', frage: 'Write the phone numbers.', text: 'Leön: [[076 392 15 80/0763921580/076 392 1580]] · cinema: [[044 554 77 21/0445547721/044 554 7721]] · pizza place: [[043 213 60 99/0432136099/043 213 6099]]' },
    { typ: 'single', frage: 'What does "double five" mean?', optionen: ['*55', '5 + 5 = 10', '25', '505'] }
  ] });
Z(10, 3, 'Compare the countries', { fragen: [
  { typ: 'tabelle', frage: 'Read the numbers and write them in figures.', kopf: ['country', 'population in words', 'in figures'], zeilen: [
    ['Canada', 'thirty-four million four hundred and eighty-three thousand', '[[34,483,000/34483000/34 483 000]]'],
    ['Australia', 'twenty-two million six hundred and twenty-one thousand', '[[22,621,000/22621000/22 621 000]]'],
    ['Switzerland', 'seven million nine hundred and fifty-four thousand seven hundred', '[[7,954,700/7954700/7 954 700]]']] },
  { typ: 'single', frage: 'Which country has the fewest inhabitants?', optionen: ['*Switzerland', 'Canada', 'Australia'] }
] });
Z(11, 3, 'The price is right', { sprache: 'en', sprecher: { A: 'Shop assistant', B: 'Customer' },
  text: [['A', 'Good morning. Can I help you?'], ['B', 'Yes, how much is this T-shirt?'], ['A', 'It\'s fourteen pounds ninety-nine.'], ['B', 'And the cap?'], ['A', 'The cap is eight pounds fifty.'], ['B', 'OK. And how much is this map of the world?'], ['A', 'That\'s nineteen pounds.'], ['B', 'I\'ll take the T-shirt and the cap, please.'], ['A', 'That\'s twenty-three pounds forty-nine, please.']],
  fragen: [
    { typ: 'zuordnen', frage: 'How much is it?', paare: [['T-shirt', '£14.99'], ['cap', '£8.50'], ['map of the world', '£19.00']] },
    { typ: 'zahl', frage: 'How much does the customer pay? (in pounds, e.g. 12.50)', antwort: 23.49, toleranz: 0.001, einheit: '£' },
    { typ: 'single', frage: 'What doesn\'t the customer buy?', optionen: ['*the map of the world', 'the T-shirt', 'the cap'] }
  ] });
Z(12, 3, 'Number detective', { fragen: [
  { typ: 'rf', frage: 'Read and check: true or false?', aussagen: [['"Three millions people" is correct English.', false, 'Correct: three million people.'], ['In British English, we say "one hundred and five".', true], ['"Nineteen" is 90.', false, 'Nineteen is 19, ninety is 90.'], ['"2.5" is "two point five".', true]] },
  { typ: 'luecke', frage: 'Write the numbers in words.', text: '305 = three hundred [[and]] five · 6,000,000 = six [[million]] · 4.7 = four [[point]] seven · 1,250 = one [[thousand]] two hundred and fifty' },
  { typ: 'offen', frage: 'Write three sentences with numbers about Switzerland or your town (e.g. inhabitants, height of a mountain). Write the numbers in words.', zeilen: 4, muster: 'Wetzikon has about twenty-five thousand inhabitants. The Bachtel is one thousand one hundred and fifteen metres high. Switzerland has about nine million inhabitants.', stichworte: [['thousand', 'hundred', 'million'], ['inhabitants', 'metres', 'kilometres', 'people'], ['and']] }
] });

/* ====================== Vocabulary (Seite 52) ====================== */
const VOC = [
  ['coast', 'Küste', 'The west coast of Ireland is on the Atlantic Ocean.', 'Exposure'], ['own', 'besitzen', 'My neighbours own a very successful restaurant.', 'Exposure'], ['it\'s a pity', 'es ist schade', 'Sorry, it\'s a pity but I can\'t come.', 'Exposure'],
  ['grandparents', 'Grosseltern', 'Her grandparents speak Gaelic.', 'Exposure'], ['try (something) out', 'ausprobieren', 'I\'ve got a new mobile phone. I can\'t wait to try it out.', 'Exposure'], ['glad', 'froh', 'I\'m glad we haven\'t got a test tomorrow.', 'Exposure'],
  ['almost', 'fast', 'She knows almost all the words in the book!', 'Exposure'], ['easy', 'leicht', 'It isn\'t really easy, but I think I can do it.', 'Exposure'], ['foreign language', 'Fremdsprache', 'Which foreign language do English pupils learn first at school?', 'Exposure'],
  ['be into (something)', 'sich interessieren für', 'He\'s into films and music, not sport.', 'Exposure'], ['member', 'Mitglied', 'She\'s a member of a table tennis club.', 'Exposure'], ['use', 'brauchen', 'Does he use English at work?', 'Exposure'],
  ['unusual', 'ungewöhnlich', 'Ciara is an unusual name.', 'Exposure'], ['difficult', 'schwierig', 'Our last test wasn\'t too difficult.', 'Exposure'], ['spread – spread – spread', 'sich ausbreiten', 'The story spread around the school in five minutes!', 'Exposure'], ['reasons', 'Gründe', 'What are their reasons for learning English?', 'Exposure'],
  ['country – countries', 'Land', 'Which country does Tim live in?', 'Your task'], ['capital', 'Hauptstadt', 'Does he live in the capital?', 'Your task'], ['area', 'Fläche', 'What\'s the area of Liechtenstein? – It\'s about 160 km².', 'Your task'],
  ['population', 'Bevölkerung', 'Is there a city in Switzerland with a population of over 500,000?', 'Your task'], ['inhabitants', 'Einwohner', 'How many inhabitants are there in Switzerland?', 'Your task'], ['few – fewer – fewest', 'wenig – weniger – am wenigsten', 'Which country has the fewest inhabitants?', 'Your task'], ['rules', 'Regeln', 'Do you know the rules of the game?', 'Your task'],
  ['switch off', 'ausschalten', 'It\'s time to switch your mobile phones off now.', 'Focus on language'], ['show', 'zeigen', 'Please show the others your fact file.', 'Focus on language'],
  ['history', 'Geschichte', 'At one time in the island\'s history, all of the islanders left their homes.', 'Life\'s stories'],
  ['border', 'Grenze', 'The border between England and Wales is 257 km long.', 'Focus on language'], ['size', 'Grösse', 'Find out what the size of the National Park is.', 'Focus on language'], ['isolated', 'abgelegen', 'Their farmhouse is extremely isolated.', 'Focus on language'], ['village', 'Dorf', 'They live 10 km from the nearest small village.', 'Focus on language'],
  ['overview', 'Überblick', 'A mind map shows an overview of all your ideas.', 'Focus on skills'], ['improve', 'verbessern', 'I\'d like to improve my English.', 'Focus on skills'], ['mother tongue', 'Muttersprache', 'Is his mother tongue English or Spanish?', 'Focus on skills'],
  ['study', 'lernen', 'We have to study a lot at home.', 'Focus on skills'], ['useful', 'nützlich', 'English is a very useful language, especially on holiday.', 'Focus on skills']
];
u4.unterkapitel.find(u => u.id === 'vocabulary').einleitung = { titel: 'Vocabulary Unit 4 (Course Book p. 52)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['English', 'Deutsch', 'Example'], zeilen: VOC.map(([e, d, b]) => [`**${e}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulary', `voc-${nr}`, niveau, { thema: ['', 'Words and meanings', 'Words in sentences', 'Write the words'][niveau], titel, art: 'Vocabulary', fragen });
V(1, 1, 'Match the words (1)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['coast', 'Küste'], ['grandparents', 'Grosseltern'], ['capital', 'Hauptstadt'], ['border', 'Grenze'], ['village', 'Dorf'], ['easy', 'leicht'], ['difficult', 'schwierig'], ['useful', 'nützlich']] },
  { typ: 'kategorie', frage: 'Find the opposites. Which word goes with which?', kategorien: ['easy ↔ …', 'usual ↔ …', 'switch on ↔ …'], items: [['difficult', 'easy ↔ …'], ['unusual', 'usual ↔ …'], ['switch off', 'switch on ↔ …']] }
]);
V(2, 1, 'Match the words (2)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['own', 'besitzen'], ['glad', 'froh'], ['almost', 'fast'], ['member', 'Mitglied'], ['improve', 'verbessern'], ['isolated', 'abgelegen'], ['overview', 'Überblick'], ['reasons', 'Gründe']] },
  { typ: 'kategorie', frage: 'Which words are about countries and numbers, which about learning?', kategorien: ['countries & numbers', 'learning'], items: [['area', 'countries & numbers'], ['population', 'countries & numbers'], ['inhabitants', 'countries & numbers'], ['border', 'countries & numbers'], ['study', 'learning'], ['improve', 'learning'], ['foreign language', 'learning'], ['mother tongue', 'learning']] }
]);
V(3, 2, 'Words in sentences', [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'The west {{*coast|border|capital}} of Ireland is on the Atlantic Ocean. She\'s a {{*member|village|reason}} of a table tennis club. He\'s {{*into|glad|own}} films and music, not sport. The story {{*spread|showed|owned}} around the school in five minutes! Which country has the {{*fewest|almost|useful}} inhabitants?' },
  { typ: 'luecke', frage: 'Choose the right word.', text: 'I\'d like to {{*improve|switch off|own}} my English. Their farmhouse is extremely {{*isolated|glad|easy}}. It\'s time to {{*switch|show|use}} your mobile phones off now. Do you know the {{*rules|reasons|areas}} of the game? Ciara is an {{*unusual|useful|isolated}} name.' }
]);
V(4, 3, 'Write the words', [
  { typ: 'tabelle', frage: 'Write the English words.', kopf: ['Deutsch', 'English'], zeilen: [['Küste', '[[coast]]'], ['Hauptstadt', '[[capital]]'], ['Bevölkerung', '[[population]]'], ['Grenze', '[[border]]'], ['Dorf', '[[village]]'], ['Fremdsprache', '[[foreign language]]'], ['Muttersprache', '[[mother tongue]]'], ['nützlich', '[[useful]]']] },
  { typ: 'luecke', frage: 'Write the missing words. The first letter is given.', text: 'Her g[[randparents]] speak Gaelic. I\'m g[[lad]] we haven\'t got a test tomorrow. She knows a[[lmost]] all the words in the book! A mind map shows an o[[verview]] of all your ideas. I\'ve got a new phone. I can\'t wait to t[[ry]] it out.' }
]);
})();
