/* ZoPAmP – English › U7 Living with screens (Voices Basic 1, Unit 7)
   Eigene Lese- und Hörtexte zum Thema Screens. Hörtexte werden vom Browser auf Englisch vorgelesen. */
(() => {
const en = window.ZOPAMP_FAECHER.find(f => f.id === 'english');
const u7 = en.themen.find(t => t.id === 'u7');
const N3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'], N4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
u7.unterkapitel = [
  { id: 'reading', titel: 'Reading', niveaus: N3, aufgaben: [] },
  { id: 'listening', titel: 'Listening', niveaus: N3, aufgaben: [] },
  { id: 'ameng', titel: 'American English and British English', niveaus: N4, aufgaben: [] },
  { id: 'who', titel: 'Questions with who', niveaus: N3, aufgaben: [] },
  { id: 'vocabulary', titel: 'Vocabulary', niveaus: N3, aufgaben: [] }
];
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `en-u7-${id}`, fach: 'english', kapitel: `u7/${ordner}`, niveau, ...rest });

/* ====================== Reading ====================== */
const ZEIT = `<svg viewBox="0 0 640 170" role="img" aria-label="Timeline of four inventions">
  <rect width="640" height="170" rx="10" fill="#fbfaf6"/><path d="M40 90h560" stroke="#111" stroke-width="4"/><path d="M600 80l16 10-16 10z" fill="#111"/>
  ${[[1895, 'radio', 90], [1927, 'television', 230], [1941, 'computer', 360], [1973, 'mobile phone', 520]].map(([j, n, x], k) => `<circle cx="${x}" cy="90" r="11" fill="${['#e0a800', '#d42a1f', '#111', '#c99700'][k]}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${k % 2 ? 140 : 56}" text-anchor="middle" style="font:800 18px Inter,sans-serif">${j}</text><text x="${x}" y="${k % 2 ? 160 : 36}" text-anchor="middle" style="font:500 14px Inter,sans-serif">${n}</text>`).join('')}
</svg>`;
A('reading', 'read-1', 1, { thema: 'Inventions', titel: 'Four inventions that changed our lives', art: 'Fact text',
  lesetext: { titel: 'Four inventions that changed our lives', untertitel: 'From the radio to the mobile phone', absaetze: [
    'Today we have screens everywhere: in our pockets, in our living rooms and in our classrooms. But not long ago, there were no screens at all. Here are four inventions that changed the world.',
    'The radio – In 1895, a young Italian, Guglielmo Marconi, sent the first radio signals without wires. Soon people could hear news and music from far away. In the 1930s, almost every family in Switzerland had a radio in the living room.',
    'The television – In 1927, the American Philo T. Farnsworth showed the first electronic television picture. It was only a simple line! Later, families sat in front of their television set every evening. For many years there was only one channel, and the pictures were black and white.',
    'The computer – In 1941, the German engineer Konrad Zuse built the Z3. It was one of the first working computers. It was as big as a room and very slow. Today, a smartphone is millions of times faster.',
    'The mobile phone – In 1973, Martin Cooper from the USA made the first call with a mobile phone in a street in New York. The phone weighed about one kilo and the battery lasted only 30 minutes. Today, most teenagers have got a smartphone – and they use it for much more than calls.'
  ], glossar: [['invention', 'Erfindung'], ['wire', 'Kabel, Draht'], ['channel', 'Sender'], ['engineer', 'Ingenieur/in'], ['to weigh', 'wiegen'], ['battery', 'Akku']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Who invented what?', svg: ZEIT, paare: [['Guglielmo Marconi', 'the radio'], ['Philo T. Farnsworth', 'the television'], ['Konrad Zuse', 'the computer'], ['Martin Cooper', 'the mobile phone']] },
    { typ: 'zuordnen', frage: 'Where were the inventors from?', paare: [['Marconi', 'Italy'], ['Farnsworth', 'the USA'], ['Zuse', 'Germany']] },
    { typ: 'single', frage: 'What was the first television picture?', optionen: ['*a simple line', 'a football match', 'the news', 'a cartoon'] },
    { typ: 'luecke', frage: 'Complete the sentences.', text: 'The first mobile phone weighed about {{*one kilo|one gram|ten kilos}}. Its battery lasted only {{*30 minutes|3 hours|30 seconds}}. The Z3 computer was as big as a {{*room|car|book}}.' },
    { typ: 'rf', frage: 'True or false?', aussagen: [['The first TV pictures were in colour.', false, 'They were black and white.'], ['Marconi sent radio signals without wires.', true], ['The first mobile phone call was in London.', false, 'It was in New York.']] }
  ] });
A('reading', 'read-2', 2, { thema: 'Screen time', titel: 'My week without a smartphone', art: 'Blog',
  lesetext: { titel: 'My week without a smartphone', untertitel: 'A blog by Josh, 14, from Manchester', absaetze: [
    'Monday – Our teacher gave us a challenge: one week without a smartphone. I said yes, because I wanted to show that I\'m not addicted. I gave my phone to my mum. The first problem: no alarm clock! I was late for school.',
    'Tuesday – I felt really nervous. Every few minutes my hand went to my pocket. What were my friends doing? Were they texting me? I felt like I was missing everything. In the evening I was bored, so I played a board game with my little sister. She won three times.',
    'Wednesday – Something strange happened: I started to notice things. On the bus I looked out of the window and saw a new skate park near our school. At break, I talked to people in my class – really talked, not just about videos.',
    'Thursday – I went to the skate park with two friends after school. We stayed there for three hours. Normally I spend about four hours a day on my phone. Today I didn\'t miss it at all.',
    'Friday to Sunday – I read a whole book (the first one this year!) and I slept much better because I didn\'t look at a screen before bed. On Sunday evening I got my phone back. I had 247 messages. I read them … and most of them weren\'t important.',
    'So, what did I learn? I still like my phone. But now I switch it off at dinner and I don\'t take it to my bedroom. And I\'ve bought a real alarm clock!'
  ], glossar: [['challenge', 'Herausforderung'], ['addicted', 'süchtig'], ['to miss', 'verpassen; vermissen'], ['board game', 'Brettspiel'], ['to notice', 'bemerken']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match the days and what happened.', paare: [['Monday', 'He was late for school.'], ['Tuesday', 'He played a board game with his sister.'], ['Wednesday', 'He saw a new skate park.'], ['Thursday', 'He spent three hours at the skate park.']] },
    { typ: 'single', frage: 'How did Josh feel on Tuesday?', optionen: ['*nervous – he thought he was missing everything', 'happy and relaxed', 'ill', 'angry with his teacher'] },
    { typ: 'zahl', frage: 'How many messages did Josh have on Sunday evening?', antwort: 247, einheit: 'messages' },
    { typ: 'multi', frage: 'What good things happened during the week? Choose all correct answers.', optionen: ['*He talked more with people in his class.', '*He read a whole book.', '*He slept better.', 'He got better marks at school.', 'He won a board game.'] },
    { typ: 'rf', frage: 'True or false? Correct the false sentences.', begruenden: true, aussagen: [['Josh normally spends about four hours a day on his phone.', true], ['Most of the 247 messages were very important.', false, 'Most of them weren\'t important.'], ['After the challenge, Josh never used his phone again.', false, 'He still likes it, but he switches it off at dinner and doesn\'t take it to his bedroom.']] },
    { typ: 'offen', frage: 'Could you live one week without your smartphone? Why or why not? Write two or three sentences.', zeilen: 3, muster: 'I think it would be difficult for me because I use my phone for music and for chatting with my friends. But I could try it, and maybe I would sleep better.', stichworte: [['i could', 'i couldn\'t', 'i think', 'difficult', 'easy'], ['because'], ['phone', 'friends', 'music', 'games', 'chat', 'message', 'videos']] }
  ] });
A('reading', 'read-3', 3, { thema: 'Fake or real?', titel: 'Don\'t believe everything you see', art: 'Magazine article',
  lesetext: { titel: 'Don\'t believe everything you see', untertitel: 'How to spot fake news and fake photos online', absaetze: [
    'On 1st April 1957, the BBC showed Swiss farmers picking spaghetti from trees. Hundreds of people believed it and phoned the TV station to ask how to grow their own spaghetti. Today we laugh about it. But are we really better at spotting hoaxes? Every day, millions of fake stories, photos and videos are shared on social media.',
    'Why do people make fake news? Some want to make money: the more people click on a story, the more money they get from advertising. Others want to change what people think about a politician or a group of people. And some just think it\'s funny.',
    'Fake photos are easy to make. With a simple app you can put a shark on a flooded motorway or a famous person at a party where they never were. With artificial intelligence, people can now even make videos where someone says things that they never said. These videos are called "deepfakes".',
    'So how can you protect yourself? Experts give these tips. First, look at the source: who published the story? Is it a well-known newspaper or a website you have never heard of? Second, check if other serious media report the same story. Third, be careful with headlines that make you very angry or very surprised – they are often written to make you click. Finally, you can do a reverse image search to find out where a photo really comes from.',
    'And the most important rule? Think before you share. If you aren\'t sure that a story is true, don\'t send it on. Otherwise, you might become part of the hoax yourself.'
  ], glossar: [['to spot', 'erkennen'], ['to share', 'teilen'], ['advertising', 'Werbung'], ['artificial intelligence', 'künstliche Intelligenz'], ['source', 'Quelle'], ['headline', 'Schlagzeile'], ['reverse image search', 'umgekehrte Bildersuche']] },
  fragen: [
    { typ: 'multi', frage: 'Why do people make fake news? Choose all reasons from the text.', optionen: ['*to make money with advertising', '*to change what people think', '*because they think it\'s funny', 'because the government tells them to', 'to help people learn English'] },
    { typ: 'zuordnen', frage: 'Match the words with the explanations.', paare: [['hoax', 'a trick to make people believe something that isn\'t true'], ['deepfake', 'a video made with AI where someone says things they never said'], ['source', 'the person or website that published a story'], ['headline', 'the title of a news story']] },
    { typ: 'kategorie', frage: 'Is this a good way to check a story, or not?', kategorien: ['good idea', 'bad idea'], items: [['Check who published the story.', 'good idea'], ['Share it quickly before your friends see it.', 'bad idea'], ['Look for the same story in other serious media.', 'good idea'], ['Believe it because the headline is very surprising.', 'bad idea'], ['Do a reverse image search.', 'good idea']] },
    { typ: 'fehlersuche', frage: 'This summary has 4 mistakes. Click on them.', text: 'In 1957, the BBC showed a film about Swiss farmers picking [[apples>spaghetti]] from trees. Today, fake photos are [[difficult>easy]] to make. Headlines that make you very angry are often written to make you [[read>click]]. The most important rule is: think before you [[buy>share]].' },
    { typ: 'single', frage: 'What does "you might become part of the hoax yourself" mean?', optionen: ['*If you share a fake story, you help to spread it.', 'You might be filmed for a hoax.', 'You will get money for sharing.', 'You can\'t use social media any more.'] },
    { typ: 'offen', frage: 'A friend sends you a photo of a shark on a motorway in Zurich. What do you do? Answer in English with two or three sentences.', zeilen: 3, muster: 'I don\'t believe it immediately. I check if a newspaper reports the story and I do a reverse image search. If it\'s fake, I don\'t share it and I tell my friend.', stichworte: [['check', 'look', 'search'], ['share', 'send'], ['fake', 'true', 'newspaper', 'source', 'believe']] }
  ] });

/* ====================== Listening ====================== */
A('listening', 'listen-social-media', 1, { thema: 'Media habits', titel: 'Talking about social media', art: 'Video podcast', sprache: 'en',
  youtube: { id: 'BIAUOYtLdmc', titel: 'Easy English conversation: social media', kanal: 'Subtitle Off', dauer: '3 Min.',
    kapitel: [[0, 'Intro'], [30, 'Daily social media use'], [71, 'Posting'], [93, 'First social media'], [108, 'Word game'], [127, 'Good or bad?']],
    glossar: [['to delete', 'löschen'], ['meme', 'Meme (lustiges Bild mit Text)'], ['suddenly', 'plötzlich'], ['to post', 'posten, veröffentlichen'], ['likes', 'Likes'],
      ['silly', 'albern, dumm'], ['caption', 'Bildunterschrift'], ['addictive', 'süchtig machend'], ['rabbit hole', 'endlose Kette von Videos («Kaninchenbau»)'], ['balance', 'Gleichgewicht']],
    hinweis: 'The speakers talk slowly. Watch the video two times. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'multi', frage: 'What does the first speaker look at on Instagram? Choose all correct answers.', optionen: ['*funny videos', '*food', '*football', '*memes', 'clothes', 'news'] },
    { typ: 'single', frage: '«TikTok is a time machine.» What does that mean?', optionen: ['*You want to watch for 5 minutes and suddenly it is one hour later.', 'TikTok shows videos from the past.', 'TikTok helps you to be on time.', 'You can travel with TikTok.'] },
    { typ: 'multi', frage: 'What can you learn on TikTok, says the second speaker?', optionen: ['*English', '*cooking', '*fun facts', 'maths', 'driving'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The two speakers post a lot of photos every day.', false, 'They don\'t post a lot – mostly stories.'],
      ['When they post something, they check their phone every five minutes for likes.', true],
      ['Their first social media was Facebook.', true],
      ['On Facebook they had 500 friends and 10 selfies.', false, 'They had 10 friends and 500 selfies!'],
      ['They think social media is good and bad.', true]] },
    { typ: 'zuordnen', frage: 'The word game: which word did they say for each platform?', paare: [['Instagram', 'photos'], ['TikTok', 'addictive'], ['Facebook', 'old'], ['Twitter', 'opinions'], ['YouTube', 'rabbit hole']] },
    { typ: 'luecke', frage: 'Complete the end of the conversation.', text: 'Social media is fun, but too much can make you {{*tired|happy|hungry}}. We need {{*balance|money|more apps}}: some phone, some {{*real life|TV|sleep}}.' },
    { typ: 'offen', frage: 'Answer the question from the video: What\'s your favourite app and how much time do you spend online? Write two or three sentences in English.',
      muster: 'My favourite app is YouTube because I like funny videos. I spend about one hour online every day.',
      stichworte: [['favourite', 'favorite', 'like', 'love'], ['app', 'instagram', 'tiktok', 'youtube', 'snapchat', 'whatsapp'], ['hour', 'hours', 'minutes', 'every day', 'day']] }
  ] });
A('listening', 'listen-lost-found', 2, { thema: 'Lost and found', titel: 'The airport lost and found', art: 'TV news report', sprache: 'en',
  youtube: { id: 'SciiTK4RSno', titel: 'Inside the lost and found at Orlando International Airport', kanal: 'WESH 2 News', dauer: '4 Min.',
    kapitel: [[5, 'The vault'], [29, 'Meet the expert'], [63, 'Strange and funny items'], [101, 'Unique lost things'], [138, 'Valuable and strange finds'], [172, 'A wedding dress story'], [200, 'What happens to the items']],
    glossar: [['lost and found', 'Fundbüro'], ['vault', 'Tresorraum, Lagerraum'], ['to leave behind', 'liegen lassen'], ['veteran', 'erfahrene Mitarbeiterin'], ['checkpoint', 'Sicherheitskontrolle'],
      ['stuffed animal', 'Plüschtier'], ['souvenir', 'Andenken'], ['lightsaber', 'Laserschwert'], ['cane / crutches', 'Spazierstock / Krücken'], ['wedding ring', 'Ehering'],
      ['bride', 'Braut'], ['to donate', 'spenden'], ['to auction off', 'versteigern']],
    hinweis: 'The reporter speaks fast and makes many jokes. Watch the video twice and turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'Where is this lost and found?', optionen: ['*at Orlando International Airport', 'at a train station in London', 'in a shopping centre in New York', 'at Disney World'] },
    { typ: 'single', frage: 'Who is Patricia Sarria?', optionen: ['*She has worked in the lost and found for 13 years.', 'She is a 13-year-old girl who lost her bag.', 'She is the reporter.', 'She is a passenger who lost her wedding dress.'] },
    { typ: 'multi', frage: 'Which things did the reporter find in the lost and found? Choose all items from the video.', optionen: ['*a coffee maker', '*coats and jackets', '*stuffed animals', '*a chef hat from «Ratatouille»', '*lightsabers', '*a fridge for make-up', '*a karaoke machine', 'a bicycle', 'a dog'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['Someone forgot a coffee maker at a checkpoint.', true],
      ['The reporter sang a song with the karaoke machine.', false, 'It had no power, so she couldn\'t sing.'],
      ['The lost and found has cabinets full of cash and electronics.', true],
      ['The bottles of whisky were found in the men\'s room.', true],
      ['The bride never got her wedding dress back.', false, 'She got it back just in time – and cried happy tears.']] },
    { typ: 'zuordnen', frage: 'What did people lose? Match the item with the information.', paare: [
      ['a coffee maker', 'forgotten at a security checkpoint'],
      ['a refrigerator', 'used to keep make-up cold'],
      ['a karaoke machine', 'had no power connection'],
      ['whisky bottles', 'left in the men\'s room'],
      ['a wedding dress', 'the bride forgot it on the way to her wedding']] },
    { typ: 'luecke', frage: 'What happens to the lost things? Complete the sentences.', text: 'The airport keeps lost items for {{*30|13|90}} days. During this time it tries to find the {{*owners|police|pilots}}. After that, the things are {{*donated|thrown away|sent home}} or {{*auctioned off|eaten|burned}}.' },
    { typ: 'single', frage: 'Why do you think so many people leave things behind at an airport? Choose the best answer.', optionen: ['*They are stressed and in a hurry at the security checks.', 'They don\'t want their things any more.', 'The airport takes the things away from them.', 'They want to give presents to the airport staff.'] },
    { typ: 'offen', frage: 'What is the strangest thing in the video for you? Why? Write two or three sentences in English.',
      muster: 'For me the strangest thing is the fridge for make-up. I didn\'t know that people have fridges for make-up, and it is strange to take it on a trip.',
      stichworte: [['strange', 'strangest', 'funny', 'crazy', 'weird'], ['because', 'think', 'didn\'t know'], ['coffee', 'fridge', 'refrigerator', 'karaoke', 'dress', 'hat', 'lightsaber', 'whisky', 'teeth', 'bumper', 'keys']] }
  ] });
A('listening', 'listen-screen-news', 3, { thema: 'Screen time', titel: 'Screen time rules for small children', art: 'TV news report', sprache: 'en',
  youtube: { id: 'due0g1qK5F4', titel: 'New screen time guidance for under-fives (UK TV news)', dauer: '5 Min.',
    kapitel: [[1, 'Screen time debate'], [39, 'Government guidance'], [77, 'Developmental impact'], [124, 'Real-world interaction'], [164, 'Interview: policy and future action']],
    glossar: [['guidance', 'Empfehlung, Richtlinie'], ['toddler', 'Kleinkind'], ['feasible', 'machbar'], ['to avoid', 'vermeiden'], ['interference', 'Einmischung'],
      ['to hamper', 'behindern'], ['meltdown', 'Wutanfall, Zusammenbruch'], ['high alert', 'höchste Alarmbereitschaft'], ['grumpy', 'schlecht gelaunt'], ['to swipe', 'wischen (auf dem Bildschirm)'],
      ['carer', 'Betreuungsperson'], ['overreach', 'Übergriff, zu weit gehen'], ['to enforce', 'durchsetzen, kontrollieren'], ['addictive', 'süchtig machend']],
    hinweis: 'This is a real British TV news report. People speak fast and with different accents. Turn on the English subtitles (CC), use the chapters and watch difficult parts again.' },
  fragen: [
    { typ: 'single', frage: 'What is the main aim of the new government guidance?', optionen: ['*to keep young children away from screens for as long as possible', 'to give every child a tablet for school', 'to ban all screens in British homes', 'to make children watch more educational TV'] },
    { typ: 'multi', frage: 'Why do the parents in the report use screens with their toddlers? Choose all reasons they mention.', optionen: ['*so that the children eat their breakfast', '*while they get the children ready', '*while they do jobs like the dishwasher', '*because it helps them', 'because the school tells them to', 'so the children learn to read'] },
    { typ: 'zuordnen', frage: 'What does the guidance say? Match.', paare: [
      ['children under two', 'should not use screens alone at all'],
      ['children from two to five', 'about one hour a day'],
      ['meal times and bedtime', 'should be screen-free'],
      ['the best way to use screens', 'watching together with the child']] },
    { typ: 'single', frage: 'Why are young children often grumpy when they come off screens?', optionen: ['*The content is too fast for their brains, so they go into a high-alert («fight or flight») mode.', 'They are hungry because they forgot to eat.', 'The screens are too bright for their eyes.', 'They are bored by slow programmes.'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The guidance is only about watching TV.', false, 'It covers all types of screen use.'],
      ['Young brains need slow-paced content.', true],
      ['Some children try to make a picture in a book bigger with their fingers.', true],
      ['The government will check up on every family.', false, 'The guidance will not be enforced – nobody will check up on people.'],
      ['According to the report, 98 % of under-twos have some screen time every day.', true],
      ['Parents are only worried about screens for small children.', false, 'Parents of children of all ages are worried, for example about social media.']] },
    { typ: 'luecke', frage: 'Complete the sentences from the report.', text: 'The prime minister said: «This is about {{*assistance|money|school}}, not interference.» Teachers say some children don\'t understand that you have to {{*turn|swipe|click}} the pages of a book – they just {{*swipe|read|turn}}. What can help children\'s development is watching screens {{*together|alone|at night}}.' },
    { typ: 'single', frage: 'The reporter asks if the guidance is «state overreach». What does she mean?', optionen: ['*Is the government telling parents how to bring up their children?', 'Is the government spending too much money?', 'Are the screens too expensive for families?', 'Is the guidance too late for older children?'] },
    { typ: 'multi', frage: 'What problems with tech companies does the interview mention? Choose all correct answers.', optionen: ['*Some platforms have addictive features so that children stay online longer.', '*Some chatbots lead children to places where they shouldn\'t go.', 'Phones are too expensive for families.', 'There is not enough Wi-Fi in schools.'] },
    { typ: 'offen', frage: 'Should the government give families rules for screen time? Give your opinion with at least one reason. Write three or four sentences in English.',
      muster: 'I think guidelines are a good idea because many parents don\'t know how much screen time is OK. Small children need time to play and talk with real people. But the parents should decide in the end, because every family is different.',
      stichworte: [['think', 'opinion', 'agree', 'disagree', 'believe'], ['because', 'so', 'reason'], ['screen', 'screens', 'screen time'], ['parents', 'children', 'family', 'families']] }
  ] });

/* ====================== American English and British English ====================== */
const TH_AB = { titel: 'American English and British English', bloecke: [
  { tabelle: { kopf: ['', 'American English (AmE)', 'British English (BrE)'], zeilen: [
    ['-or / -our', 'color, favorite, neighbor, humor', 'colour, favourite, neighbour, humour'], ['-er / -re', 'center, theater, meter, liter', 'centre, theatre, metre, litre'],
    ['Wörter', 'apartment, cell phone, cab, cookie, elevator, movie, movie theater, truck, French fries, chips, mom', 'flat, mobile phone, taxi, biscuit, lift, film, cinema, lorry, chips, crisps, mum']] } },
  { merke: 'Achtung: **chips** (AmE) = **crisps** (BrE). Die britischen **chips** sind warm – in Amerika heissen sie **French fries**.' }
]};
const AB = (nr, niveau, titel, rest) => A('ameng', `ab-${nr}`, niveau, { thema: ['', 'Words and spelling', 'Spelling rules and texts', 'Spot the difference', 'Translate and write'][niveau], titel, art: 'Exercise', theorie: TH_AB, ...rest });
AB(1, 1, 'Two words, one meaning', { fragen: [
  { typ: 'zuordnen', frage: 'Match the American and the British words.', paare: [['apartment', 'flat'], ['cell phone', 'mobile phone'], ['cab', 'taxi'], ['cookie', 'biscuit'], ['elevator', 'lift'], ['movie', 'film'], ['truck', 'lorry'], ['movie theater', 'cinema']] }
] });
AB(2, 1, 'American or British?', { fragen: [
  { typ: 'kategorie', frage: 'American or British spelling?', kategorien: ['American', 'British'], items: [['color', 'American'], ['colour', 'British'], ['center', 'American'], ['centre', 'British'], ['favorite', 'American'], ['favourite', 'British'], ['theatre', 'British'], ['theater', 'American']] },
  { typ: 'single', frage: 'Which word is British English?', optionen: ['*neighbour', 'neighbor'] }
] });
AB(3, 1, 'Mom or mum?', { fragen: [
  { typ: 'kategorie', frage: 'Which word would an American use, which a British person?', kategorien: ['American', 'British'], items: [['mom', 'American'], ['mum', 'British'], ['French fries', 'American'], ['crisps', 'British'], ['buddy', 'American'], ['mate', 'British']] },
  { typ: 'single', frage: 'In London, you order "fish and chips". What do you get?', optionen: ['*fish with hot potato chips (French fries)', 'fish with crisps from a bag', 'fish with potato salad', 'fish with rice'] }
] });
AB(4, 1, 'Picture words', { fragen: [
  { typ: 'luecke', frage: 'Choose the British word.', text: 'We live in a {{*flat|apartment}} on the fifth floor, so we take the {{*lift|elevator}}. In the evening, we go to the {{*cinema|movie theater}} to watch a {{*film|movie}}.' },
  { typ: 'luecke', frage: 'Choose the American word.', text: 'I called a {{*cab|taxi}} on my {{*cell phone|mobile phone}}. The driver gave me a {{*cookie|biscuit}}.' }
] });
AB(5, 2, 'Spelling rules', { fragen: [
  { typ: 'tabelle', frage: 'Write the British spelling.', kopf: ['American English', 'British English'], zeilen: [['color', '[[colour]]'], ['humor', '[[humour]]'], ['neighbor', '[[neighbour]]'], ['meter', '[[metre]]'], ['liter', '[[litre]]'], ['theater', '[[theatre]]']] },
  { typ: 'single', frage: 'Which spelling rule is correct?', optionen: ['*American -or is often British -our.', 'British -or is often American -our.', 'American -re is often British -er.', 'There are no spelling differences.'] }
] });
AB(6, 2, 'A postcard from New York', { fragen: [
  { typ: 'markieren', frage: 'Emma from New York writes to her friend. Click on all American words and spellings.', hinweis: 'There are 6.', text: 'Hi Lucy! Yesterday my [[mom]] and I went to Manhattan by [[cab]]. We went up the Empire State Building in a fast [[elevator]] – the view was amazing! Then we ate [[cookies]] in Central Park. In the evening we saw a [[movie]] at a [[theater]] near our hotel. Love, Emma' },
  { typ: 'luecke', frage: 'Write the British words for the words in brackets.', text: 'Lucy writes back: My [[mum]] (mom) says hi! We watched a [[film]] (movie) at the [[cinema]] (movie theater) last night.' }
] });
AB(7, 2, 'Tourist in London', { sprache: 'en', sprecher: { A: 'Jake', B: 'Shop assistant' },
  text: [['A', 'Hi! I\'m from Chicago. Can you help me? Where can I buy some chips?'],
    ['B', 'Chips? You mean hot chips? There\'s a fish and chip shop round the corner.'],
    ['A', 'No, no – chips in a bag. You know, potato chips.'],
    ['B', 'Ah, crisps! They\'re over there, next to the biscuits.'],
    ['A', 'Biscuits? I don\'t want biscuits, I want cookies!'],
    ['B', 'Biscuits are cookies! We call them biscuits here.'],
    ['A', 'OK, great. And one more question: is there a subway station near here?'],
    ['B', 'A subway? Oh, you mean the Underground. Yes, it\'s at the end of the street. And here we call a subway a tunnel for people under a road!'],
    ['A', 'Wow. I thought we spoke the same language!']],
  fragen: [
    { typ: 'zuordnen', frage: 'Jake uses American words. What are the British words?', paare: [['potato chips', 'crisps'], ['cookies', 'biscuits'], ['subway (train)', 'the Underground']] },
    { typ: 'single', frage: 'Where is Jake from?', optionen: ['*Chicago', 'London', 'New York', 'Boston'] },
    { typ: 'single', frage: 'What is a "subway" in British English?', optionen: ['*a tunnel for people under a road', 'an underground train', 'a sandwich', 'a bus'] }
  ] });
AB(8, 2, 'Translate the menu', { fragen: [
  { typ: 'kategorie', frage: 'An American diner and a British café. Which words are on which menu?', kategorien: ['American diner', 'British café'], items: [['French fries', 'American diner'], ['chips', 'British café'], ['cookie', 'American diner'], ['biscuit', 'British café'], ['candy', 'American diner'], ['sweets', 'British café']] },
  { typ: 'luecke', frage: 'Complete the British menu.', text: 'American: French fries – British: [[chips]] · American: potato chips – British: [[crisps]] · American: cookies – British: [[biscuits]]' }
] });
AB(9, 3, 'Find the American words', { fragen: [
  { typ: 'fehlersuche', frage: 'Oliver from London wrote this text, but he used 5 American words or spellings. Click on them.', text: 'Last Saturday my [[mom>mum]] and I went into town. We took a [[cab>taxi]] to the cinema and watched a funny film. Afterwards we went to a café and I ate some [[cookies>biscuits]]. My [[favorite>favourite]] part of the day was the walk home through the city [[center>centre]].' },
  { typ: 'single', frage: 'Which sentence is 100% British English?', optionen: ['*My neighbour lives in a flat near the theatre.', 'My neighbor lives in a flat near the theatre.', 'My neighbour lives in an apartment near the theatre.', 'My neighbour lives in a flat near the theater.'] }
] });
AB(10, 3, 'Funny misunderstandings', { fragen: [
  { typ: 'zuordnen', frage: 'Why are these people confused? Match.', paare: [['An American in London asks for "chips" and gets hot potatoes.', 'In Britain, chips are French fries.'], ['A British girl in New York looks for a "lift" in a building.', 'Americans say "elevator".'], ['An American asks where the "subway" is and walks into a tunnel under the road.', 'The British train is called "the Underground".'], ['A British boy in the USA wants a "biscuit" and gets bread.', 'Americans say "cookie".']] },
  { typ: 'single', frage: 'An American says: "I live on the first floor." A British person says: "I live on the ground floor." Where do they live?', optionen: ['*Both live on the same floor – at street level.', 'The American lives higher.', 'The British person lives higher.', 'They both live in the basement.'] }
] });
AB(11, 3, 'Sounds different', { sprache: 'en', sprecher: { A: 'Teacher' },
  text: [['A', 'Listen to the word "tomato". In British English we say to-mah-to. Americans say to-may-to. Now listen to the word "schedule". In Britain, it often sounds like shed-yule. In America, it sounds like sked-jule. And the letter Z? In Britain it is "zed". In America it is "zee".']],
  fragen: [
    { typ: 'kategorie', frage: 'British or American pronunciation?', kategorien: ['British', 'American'], items: [['to-mah-to', 'British'], ['to-may-to', 'American'], ['shed-yule', 'British'], ['sked-jule', 'American'], ['zed', 'British'], ['zee', 'American']] },
    { typ: 'single', frage: 'How do Americans say the letter Z?', optionen: ['*zee', 'zed', 'zet', 'zay'] }
  ] });
AB(12, 4, 'From New York to London', { fragen: [
  { typ: 'luecke', frage: 'Rewrite the American text in British English. Write the British words.', text: 'My [[neighbour]] (neighbor) lives in [[a flat]] (an apartment) in the city [[centre]] (center). Her [[favourite]] (favorite) [[colour]] (color) is red. Every Friday she goes to the [[cinema]] (movie theater) and eats [[crisps]] (chips).' }
] });
AB(13, 4, 'Dates and numbers', { fragen: [
  { typ: 'single', frage: 'An American writes 4/7/2026. What date is it?', optionen: ['*7th April 2026', '4th July 2026', '7th July 2026', '4th April 2026'] },
  { typ: 'single', frage: 'A British person writes 4/7/2026. What date is it?', optionen: ['*4th July 2026', '7th April 2026', '7th July 2026', '4th April 2026'] },
  { typ: 'rf', frage: 'True or false?', aussagen: [['Americans write the month first, then the day.', true], ['The British say "zee" for the letter Z.', false, 'They say "zed".'], ['"Mate" is a British word for a friend.', true]] }
] });
AB(14, 4, 'Your choice', { fragen: [
  { typ: 'offen', frage: 'Write four sentences about your weekend. Use four British words from this unit (e.g. flat, film, cinema, mobile phone, crisps, biscuits, lift, mum).', zeilen: 5, muster: 'On Saturday I watched a film at the cinema with my mum. We ate crisps. On Sunday I texted my friends on my mobile phone. My grandma lives in a flat, so we took the lift.', stichworte: [['flat', 'film', 'cinema', 'mobile phone', 'crisps', 'biscuit', 'lift', 'mum', 'taxi', 'lorry'], ['i ', 'we ']] },
  { typ: 'single', frage: 'Which word is NOT British English?', optionen: ['*elevator', 'lift', 'flat', 'biscuit'] }
] });

/* ====================== Questions with who ====================== */
const TH_W = { titel: 'Questions with who', bloecke: [
  { tabelle: { kopf: ['', 'Frage', 'Antwort'], zeilen: [
    ['**who** = Subjekt (wer?)', '**Who invented** the television? (ohne do/did!)', 'Philo T. Farnsworth **did**.'], ['', '**Who speaks** Italian at home?', 'Tim **does**. / I **do**. / Nobody **does**.'],
    ['**who** = Objekt (wen? wem?)', 'Who **does** GATRiC **speak** to?', 'He speaks to Vladimir.'], ['', 'What **did** Farnsworth **invent**?', 'The television.']] } },
  { merke: 'Fragst du nach der Person, die etwas **tut** (Subjekt), brauchst du **kein do/does/did**: Who **plays** football? · Who **watched** the film?' }
]};
const W = (nr, niveau, titel, rest) => A('who', `who-${nr}`, niveau, { thema: ['', 'Who does it?', 'Make questions', 'Subject or object?'][niveau], titel, art: 'Exercise', theorie: TH_W, ...rest });
W(1, 1, 'Who invented it?', { fragen: [
  { typ: 'zuordnen', frage: 'Match the questions and the answers.', paare: [['Who invented the radio?', 'Marconi did.'], ['Who invented the television?', 'Farnsworth did.'], ['Who built the Z3 computer?', 'Konrad Zuse did.'], ['Who made the first mobile phone call?', 'Martin Cooper did.']] },
  { typ: 'luecke', frage: 'Choose the right short answer.', text: 'Who likes pizza? – I {{*do|am|does}}. Who plays football? – Tim {{*does|do|is}}. Who speaks Russian at home? – Nobody {{*does|do|did}}. Who watched the match yesterday? – We all {{*did|do|does}}.' }
] });
W(2, 1, 'Class survey', { fragen: [
  { typ: 'single', frage: 'Which question is correct?', optionen: ['*Who comes to school by bus?', 'Who does come to school by bus?', 'Who come to school by bus?', 'Who do comes to school by bus?'] },
  { typ: 'single', frage: 'Which question is correct?', optionen: ['*Who watched TV last night?', 'Who did watch TV last night?', 'Who watch TV last night?', 'Who watching TV last night?'] },
  { typ: 'reihenfolge', frage: 'Put the words in the right order.', items: ['Who', 'has', 'got', 'a', 'tablet?'] }
] });
W(3, 2, 'Make questions', { fragen: [
  { typ: 'luecke', frage: 'Ask about the person. Write the question with Who.', text: 'Anna plays the guitar. → Who [[plays the guitar]]? · Leo watched a horror film. → Who [[watched a horror film]]? · My dad hates computers. → Who [[hates computers]]? · Martin Cooper made the first mobile call. → Who [[made the first mobile call]]?' },
  { typ: 'kategorie', frage: 'Who or What?', kategorien: ['Who …?', 'What …?'], items: [['… invented the radio? – Marconi.', 'Who …?'], ['… did Marconi invent? – The radio.', 'What …?'], ['… sent you a message? – My sister.', 'Who …?'], ['… did your sister send? – A photo.', 'What …?']] }
] });
W(4, 2, 'GATRiC\'s interview', { sprache: 'en', sprecher: { A: 'Interviewer', B: 'GATRiC' },
  text: [['A', 'Hello, GATRiC. You are the Global Average Teenager in a Rich Country. What do you do in your free time?'],
    ['B', 'I hang out with my friends and I watch a lot of videos online.'],
    ['A', 'Who do you chat with every day?'],
    ['B', 'I chat with my friend Vladimir. He lives in Russia. And my cousin Maria from Brazil sends me messages every evening.'],
    ['A', 'Who plays video games in your family?'],
    ['B', 'My brother does. He plays every day. My parents don\'t play at all.'],
    ['A', 'How much time do you spend online?'],
    ['B', 'Three to four hours a day.']],
  fragen: [
    { typ: 'single', frage: 'Who does GATRiC chat with every day?', optionen: ['*Vladimir', 'Maria', 'his brother', 'his parents'] },
    { typ: 'single', frage: 'Who sends GATRiC messages every evening?', optionen: ['*his cousin Maria', 'Vladimir', 'his brother', 'his teacher'] },
    { typ: 'single', frage: 'Who plays video games every day?', optionen: ['*GATRiC\'s brother', 'GATRiC\'s parents', 'Vladimir', 'Maria'] },
    { typ: 'luecke', frage: 'Complete the questions.', text: 'Who [[sends]] GATRiC messages every evening? – Maria does. Who [[does]] GATRiC chat with? – Vladimir.' }
  ] });
W(5, 3, 'Subject or object?', { fragen: [
  { typ: 'kategorie', frage: 'Look at the sentence "Tom called Lisa." Which question asks about Tom, which about Lisa?', kategorien: ['answer: Tom', 'answer: Lisa'], items: [['Who called Lisa?', 'answer: Tom'], ['Who did Tom call?', 'answer: Lisa']] },
  { typ: 'fehlersuche', frage: 'There are 4 mistakes in these questions. Click on them.', text: 'Who [[invent>invented]] the computer? Who [[like>likes]] spaghetti? Who did you [[met>meet]] at the party? Who [[do>does]] Sara text every day?' },
  { typ: 'luecke', frage: 'Choose the right question.', text: '«Lea helps Max with his homework.» – {{*Who helps Max?|Who does help Max?|Who does Max help?}} – Lea. {{*Who does Lea help?|Who helps Lea?|Who Lea helps?}} – Max.' }
] });
W(6, 3, 'Your questionnaire', { fragen: [
  { typ: 'offen', frage: 'Write five "Who …?" questions for a class survey about screens and free time (e.g. Who has got …?, Who watched …?, Who plays …?).', zeilen: 6, muster: 'Who has got a tablet? Who watched a film last weekend? Who plays video games every day? Who reads books in bed? Who sent more than ten messages yesterday?', stichworte: [['who has', 'who have'], ['who watch', 'who play', 'who read', 'who sent', 'who use', 'who like', 'who go', 'who listen']] },
  { typ: 'luecke', frage: 'Answer the questions about you. Use a short answer: I do. / I don\'t. / I did. / I didn\'t.', text: 'Who likes English? – [[I do/I don\'t/I do./I don\'t.]] Who watched TV yesterday? – [[I did/I didn\'t/I did./I didn\'t.]]' }
] });

/* ====================== Vocabulary (Seite 88) ====================== */
const VOC = [
  ['poem', 'Gedicht', 'Turn Off the TV! is a funny poem.', 'Exposure'], ['turn off', 'ausschalten', 'I always turn the TV off when I go to bed.', 'Exposure'], ['television set', 'Fernsehgerät', 'We\'ve got a new television set at home.', 'Exposure'], ['spend', 'verbringen', 'How much time do you spend on the computer?', 'Exposure'],
  ['the most', 'am meisten', 'My sister watches the most TV – two hours every evening.', 'Exposure'], ['the least', 'am wenigsten', 'My dad watches the least TV – he only watches football.', 'Exposure'], ['news', 'Nachrichten', 'My mother always watches the news.', 'Exposure'],
  ['recent', 'aktuell (gerade erst geschehen)', 'The news on TV shows recent events around the world.', 'Exposure'], ['observe', 'beobachten', 'In reality shows, cameras observe everything that people do.', 'Exposure'], ['invite', 'einladen', 'We\'d like to invite you to our concert.', 'Exposure'],
  ['fictional', 'fiktiv', 'It wasn\'t a true story, it was fictional.', 'Exposure'], ['everyday lives', 'Alltag', 'Other people\'s everyday lives can be interesting or not interesting at all.', 'Exposure'], ['screen', 'Bildschirm', 'My laptop has a very good screen.', 'Exposure'],
  ['turn on', 'einschalten', 'The first thing I do in the morning is turn my phone on.', 'Your task'], ['help (someone) out', 'helfen', 'I haven\'t got time to finish this, can you help me out?', 'Your task'], ['replace', 'ersetzen', 'I want to replace my old MP3 player.', 'Your task'],
  ['parents', 'Eltern', 'My parents send me text messages all the time.', 'Your task'], ['access', 'Zugang', 'We have access to computers in the computer room at school.', 'Your task'], ['prefer', 'bevorzugen', 'Do you prefer electronic books or paper books?', 'Your task'],
  ['spelling', 'Rechtschreibung', 'I\'m not very good at spelling.', 'Focus on language'], ['probably', 'wahrscheinlich', 'She would probably say Hi and not Hello!', 'Focus on language'],
  ['boring', 'langweilig', 'The film was so boring that I fell asleep.', 'Life\'s stories'], ['exciting', 'spannend', 'The football match was very exciting, in the end it was 2–2.', 'Life\'s stories'],
  ['free time', 'Freizeit', 'I spend a lot of my free time on the computer.', 'Focus on language'], ['hang out', 'herumhängen mit', 'Who do you hang out with after school?', 'Focus on language'], ['invent', 'erfinden', 'When did Philo T. Farnsworth invent the television?', 'Focus on language'],
  ['hoax', 'Jux', 'It\'s always fun to play a hoax on April Fool\'s Day.', 'Focus on skills'], ['harvest', 'Ernte', 'Last year\'s apple harvest was very good.', 'Focus on skills'], ['believe', 'glauben', 'Did you believe the story about the penguins?', 'Focus on skills'], ['tin', 'Dose', 'Did you know that you can buy spaghetti in a tin?', 'Focus on skills'],
  ['painting', 'Gemälde', 'My favourite painting was painted by Picasso.', 'Everyday English'], ['honest', 'ehrlich', 'Please give me an honest answer.', 'Everyday English'], ['sure', 'sicher', 'I\'m not sure what the answer is.', 'Everyday English'],
  ['ugly', 'hässlich', 'The new building is really ugly.', 'Everyday English'], ['agree with (someone)', 'einverstanden sein mit', 'I never agree with my mother about tidying my room.', 'Everyday English'],
  ['hate', 'hassen', 'Why does her grandma hate computers?', 'Checkpoint'], ['device', 'Gerät', 'My smart phone is my favourite electronic device.', 'Checkpoint']
];
u7.unterkapitel.find(u => u.id === 'vocabulary').einleitung = { titel: 'Vocabulary Unit 7 (Course Book p. 88)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['English', 'Deutsch', 'Example'], zeilen: VOC.map(([e, d, b]) => [`**${e}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulary', `voc-${nr}`, niveau, { thema: ['', 'Words and meanings', 'Words in sentences', 'Write the words'][niveau], titel, art: 'Vocabulary', fragen });
V(1, 1, 'Match the words (1)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['poem', 'Gedicht'], ['screen', 'Bildschirm'], ['news', 'Nachrichten'], ['invent', 'erfinden'], ['device', 'Gerät'], ['spelling', 'Rechtschreibung'], ['harvest', 'Ernte'], ['painting', 'Gemälde']] },
  { typ: 'kategorie', frage: 'Find the opposites.', kategorien: ['turn on ↔', 'boring ↔', 'the most ↔', 'love ↔'], items: [['turn off', 'turn on ↔'], ['exciting', 'boring ↔'], ['the least', 'the most ↔'], ['hate', 'love ↔']] }
]);
V(2, 1, 'Match the words (2)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['spend', 'verbringen'], ['observe', 'beobachten'], ['invite', 'einladen'], ['replace', 'ersetzen'], ['prefer', 'bevorzugen'], ['probably', 'wahrscheinlich'], ['honest', 'ehrlich'], ['ugly', 'hässlich']] },
  { typ: 'single', frage: 'What is a "hoax"?', optionen: ['*a trick, for example on April Fool\'s Day', 'a TV programme about animals', 'a new mobile phone', 'a funny poem'] }
]);
V(3, 2, 'Words in sentences', [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'How much time do you {{*spend|invent|replace}} on the computer? Do you {{*prefer|observe|believe}} electronic books or paper books? It wasn\'t a true story, it was {{*fictional|recent|honest}}. Who do you {{*hang|turn|help}} out with after school? We have {{*access|harvest|spelling}} to computers in the computer room.' },
  { typ: 'luecke', frage: 'Choose the right word.', text: 'The film was so {{*boring|exciting|ugly}} that I fell asleep. My smart phone is my favourite electronic {{*device|poem|tin}}. I\'m not {{*sure|honest|recent}} what the answer is. I never {{*agree|hate|invite}} with my mother about tidying my room.' }
]);
V(4, 3, 'Write the words', [
  { typ: 'tabelle', frage: 'Write the English words.', kopf: ['Deutsch', 'English'], zeilen: [['Bildschirm', '[[screen]]'], ['ausschalten', '[[turn off]]'], ['einschalten', '[[turn on]]'], ['Freizeit', '[[free time]]'], ['erfinden', '[[invent]]'], ['Eltern', '[[parents]]'], ['spannend', '[[exciting]]'], ['Gerät', '[[device]]']] },
  { typ: 'luecke', frage: 'Write the missing words. The first letter is given.', text: 'My mother always watches the n[[ews]]. In reality shows, cameras o[[bserve]] everything that people do. We\'ve got a new television s[[et]] at home. Please give me an h[[onest]] answer. Did you b[[elieve]] the story about the penguins?' }
]);
})();
