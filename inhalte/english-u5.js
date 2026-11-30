/* ZoPAmP – English › U5 Forces of nature (Voices Basic 1, Unit 5)
   Eigene Lese- und Hörtexte zum Thema Naturkatastrophen. Hörtexte werden vom Browser auf Englisch vorgelesen. */
(() => {
const en = window.ZOPAMP_FAECHER.find(f => f.id === 'english');
const u5 = en.themen.find(t => t.id === 'u5');
const N3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'], N4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
u5.unterkapitel = [
  { id: 'reading', titel: 'Reading', niveaus: N3, aufgaben: [] },
  { id: 'listening', titel: 'Listening', niveaus: N3, aufgaben: [] },
  { id: 'tenses', titel: 'Present continuous and present simple', niveaus: N4, aufgaben: [] },
  { id: 'advice', titel: 'Giving advice', niveaus: N3, aufgaben: [] },
  { id: 'vocabulary', titel: 'Vocabulary', niveaus: N3, aufgaben: [] }
];
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `en-u5-${id}`, fach: 'english', kapitel: `u5/${ordner}`, niveau, ...rest });

/* ====================== Reading ====================== */
const VULKAN = `<svg viewBox="0 0 640 300" role="img" aria-label="A volcano">
  <rect width="640" height="300" rx="10" fill="#eef3f7"/>
  <path d="M270 70q-40-30-10-55q30-20 60 0q40-25 70 5q30 30-10 50z" fill="#9aa1ab"/>
  <path d="M60 280L270 90h100l210 190z" fill="#6b5a4a"/>
  <path d="M120 280L280 120M520 280L360 120" stroke="#9aa1ab" stroke-width="10" opacity=".7"/>
  <path d="M300 90q10 60 20 190M340 90q-10 60-20 190" stroke="#d42a1f" stroke-width="8" fill="none"/>
  <path d="M270 90q30 40 60 0q10 25 40 0" fill="#e86a1a"/>
  <path d="M300 95q-50 60-80 150M340 95q50 60 90 150" stroke="#e86a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="320" cy="285" rx="120" ry="14" fill="#d42a1f" opacity=".85"/>
</svg>`;
A('reading', 'read-1', 1, { thema: 'Volcanoes', titel: 'The ash cloud from Iceland', art: 'Fact text',
  lesetext: { titel: 'The ash cloud from Iceland', untertitel: 'How a volcano far away stopped planes in Switzerland', absaetze: [
    'There are no volcanoes in Switzerland. But in April 2010, a volcano in Iceland changed the lives of millions of people in Europe – and in Switzerland, too.',
    'The volcano has a very long name: Eyjafjallajökull. It is under a glacier. When it erupted, the hot magma melted the ice. Water and magma exploded together, and the volcano sent an enormous cloud of fine ash high into the sky.',
    'The wind carried the ash cloud to the south-east, over Great Britain and the rest of Europe. Volcanic ash is very dangerous for planes. It can damage the engines. So many countries closed their airspace, and airlines cancelled more than 100,000 flights in about one week.',
    'At Zurich airport, there were no flights for several days. Thousands of passengers could not go home. Some slept on the floor of the airport, others took trains or buses. Some people even travelled all the way home by taxi!',
    'Was the ash cloud a disaster? For travellers and airlines, yes. But nobody died, and the sky over Europe was quiet and clean for a few days.'
  ], glossar: [['glacier', 'Gletscher'], ['to melt', 'schmelzen'], ['engine', 'Triebwerk'], ['airspace', 'Luftraum'], ['airline', 'Fluggesellschaft']] },
  fragen: [
    { typ: 'single', frage: 'Where is the volcano?', svg: VULKAN, optionen: ['*in Iceland', 'in Switzerland', 'in Italy', 'in Great Britain'] },
    { typ: 'reihenfolge', frage: 'What happened? Put the events in the right order.', items: ['The volcano erupted under a glacier.', 'The hot magma melted the ice.', 'The volcano sent a big ash cloud into the sky.', 'The wind carried the ash over Europe.', 'Airlines cancelled thousands of flights.'] },
    { typ: 'single', frage: 'Why is volcanic ash dangerous for planes?', optionen: ['*It can damage the engines.', 'It makes the planes too heavy.', 'It is very hot.', 'Pilots don\'t like the colour.'] },
    { typ: 'multi', frage: 'What did the passengers at Zurich airport do? Choose all correct answers.', optionen: ['*Some slept on the floor.', '*Some took trains or buses.', '*Some went home by taxi.', 'Some flew home in a small plane.', 'Some walked home.'] },
    { typ: 'luecke', frage: 'Complete the sentences.', text: 'The eruption was in {{*April 2010|April 2001|August 2010}}. Airlines cancelled more than {{*100,000|10,000|1,000}} flights. The wind carried the ash to the {{*south-east|north|west}}.' },
    { typ: 'rf', frage: 'True or false?', aussagen: [['There are some volcanoes in Switzerland.', false, 'There are no volcanoes in Switzerland.'], ['A lot of people died because of the ash cloud.', false, 'Nobody died.'], ['The volcano is under a glacier.', true]] }
  ] });
A('reading', 'read-2', 2, { thema: 'Avalanches', titel: 'The white danger', art: 'Magazine article',
  lesetext: { titel: 'The white danger', untertitel: 'Avalanches – the biggest natural danger in the Swiss Alps', absaetze: [
    'Every winter, thousands of people go skiing and snowboarding in the Swiss Alps. Most of them stay on the pistes. But some people love fresh snow and go off-piste. That can be very dangerous, because of avalanches.',
    'An avalanche is a large amount of snow that suddenly slides down a mountain. A big avalanche can be faster than 100 km/h. It can destroy forests, roads and even houses. In Switzerland, about 20 to 25 people die in avalanches every year. Most of them are skiers, snowboarders or hikers who went off-piste.',
    'When is the danger highest? Often it is after a lot of new snow, when there is strong wind or when the weather suddenly gets warmer. Most avalanches start on steep slopes. And in nine out of ten accidents, the people who are caught in the avalanche started it themselves!',
    'Experts at the Institute for Snow and Avalanche Research in Davos publish an avalanche bulletin every day in winter. It tells you how dangerous the snow is, from level 1 (low) to level 5 (very high). If you go off-piste, you should always check the bulletin first.',
    'Experts also say that you should never go off-piste alone. Always take an avalanche transceiver, a shovel and a probe with you, and learn how to use them. When someone is under the snow, every minute counts: after 15 minutes, most people can still be saved. After 35 minutes, the chances are much lower.'
  ], glossar: [['piste', 'Skipiste'], ['off-piste', 'abseits der Piste'], ['to slide', 'rutschen'], ['steep slope', 'steiler Hang'], ['avalanche transceiver', 'Lawinenverschütteten-Suchgerät (LVS)'], ['shovel', 'Schaufel'], ['probe', 'Sonde'], ['chance', 'Chance']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match the beginnings and the endings.', paare: [['An avalanche is a lot of snow that', 'suddenly slides down a mountain.'], ['A big avalanche can be', 'faster than 100 km/h.'], ['The avalanche bulletin tells you', 'how dangerous the snow is.'], ['After 15 minutes under the snow,', 'most people can still be saved.']] },
    { typ: 'multi', frage: 'When is the avalanche danger high? Choose all correct answers.', optionen: ['*after a lot of new snow', '*when there is strong wind', '*when it suddenly gets warmer', 'when the sun goes down', 'on flat fields'] },
    { typ: 'kategorie', frage: 'What do the experts say? Good idea or bad idea?', kategorien: ['good idea', 'bad idea'], items: [['Check the avalanche bulletin.', 'good idea'], ['Go off-piste alone.', 'bad idea'], ['Take a shovel and a probe with you.', 'good idea'], ['Ski on steep slopes after a lot of new snow.', 'bad idea'], ['Learn how to use a transceiver.', 'good idea']] },
    { typ: 'zahl', frage: 'How many danger levels does the avalanche bulletin have?', antwort: 5, einheit: 'levels' },
    { typ: 'single', frage: '"In nine out of ten accidents, the people who are caught in the avalanche started it themselves." What does this mean?', optionen: ['*Most avalanche accidents happen because people go on dangerous slopes.', 'Avalanches only happen nine times a year.', 'Most avalanches start in villages.', 'People can stop avalanches.'] },
    { typ: 'luecke', frage: 'Complete the sentences with words from the text.', text: 'The institute for avalanche research is in [[Davos]]. Level 1 means the danger is [[low]]. Every [[minute]] counts when someone is under the snow.' }
  ] });
A('reading', 'read-3', 3, { thema: 'Tsunami', titel: 'The girl who saved a beach', art: 'True story',
  lesetext: { titel: 'The girl who saved a beach', untertitel: 'How a geography lesson helped about 100 people', absaetze: [
    'On 26th December 2004, ten-year-old Tilly Smith from England was on holiday with her family in Thailand. It was a sunny morning, and they were walking on Mai Khao beach on the island of Phuket.',
    'Suddenly, Tilly noticed something strange. The sea was going out very quickly, much further than usual. There were small bubbles on the water, and the waves looked strange. Other tourists were walking out onto the wet sand to look at the fish and shells. Some of them were taking photos.',
    'Tilly remembered her geography lesson. Only two weeks before, her teacher had shown the class a video about a tsunami in Hawaii. She knew what the signs meant: a tsunami was coming. "Mummy, we must get off the beach now!" she shouted. At first, her mother didn\'t believe her. But Tilly didn\'t stop. She was so scared and so sure that her parents finally listened.',
    'Her father told the staff of their hotel, and they warned the other people on the beach. Everybody ran to the hotel and up the stairs. A few minutes later, a huge wave hit the beach. Then more waves came. The beach was destroyed, but everybody from Mai Khao beach survived.',
    'That day, the tsunami killed more than 200,000 people in 14 countries around the Indian Ocean. It was one of the worst natural disasters in history. Tilly became famous, and people called her "the Angel of the Beach". But she always said that her teacher was the real hero.'
  ], glossar: [['to notice', 'bemerken'], ['bubble', 'Blase'], ['shell', 'Muschel'], ['sign', 'Zeichen'], ['staff', 'Personal'], ['to warn', 'warnen'], ['to survive', 'überleben']] },
  fragen: [
    { typ: 'multi', frage: 'Which signs of a tsunami did Tilly see? Choose all correct answers.', optionen: ['*The sea went out very quickly.', '*There were small bubbles on the water.', '*The waves looked strange.', 'The sky was suddenly dark.', 'There was a loud noise.', 'The ground was shaking.'] },
    { typ: 'reihenfolge', frage: 'Put the events in the right order.', items: ['Tilly watched a video about a tsunami at school.', 'Tilly noticed that the sea was going out.', 'Tilly told her mother to leave the beach.', 'The hotel staff warned the people on the beach.', 'A huge wave hit the beach.'] },
    { typ: 'fehlersuche', frage: 'This summary has 5 mistakes. Click on the wrong words.', text: 'Tilly Smith was [[twelve>ten]] years old when she was on holiday in [[Japan>Thailand]]. She learned about tsunamis in her [[history>geography]] lesson. Her [[father>mother]] didn\'t believe her at first. Everybody ran to the hotel, and all the people from the beach [[died>survived]].' },
    { typ: 'zuordnen', frage: 'Match the numbers and the facts.', paare: [['26th December 2004', 'the day of the tsunami'], ['10', 'Tilly\'s age'], ['about 100', 'people who were saved on Mai Khao beach'], ['more than 200,000', 'people who died'], ['14', 'countries hit by the tsunami']] },
    { typ: 'single', frage: 'Why did Tilly say her teacher was the real hero?', optionen: ['*Because she only knew the signs from his lesson.', 'Because he was on the beach, too.', 'Because he warned the hotel staff.', 'Because he called the police.'] },
    { typ: 'offen', frage: 'What can we learn from Tilly\'s story? Write two or three sentences in English.', zeilen: 3, muster: 'We can learn that school lessons can save lives. It is important to know the signs of a natural disaster and to act quickly. You should not give up when you are sure.', stichworte: [['learn', 'know', 'important'], ['signs', 'lesson', 'school', 'quickly', 'listen']] }
  ] });

/* ====================== Listening ====================== */
A('listening', 'listen-weather-climate', 1, { thema: 'Weather and climate', titel: 'Weather or climate?', art: 'Explainer video', sprache: 'en',
  youtube: { id: '0geUS_j3gis', titel: 'Weather versus climate', dauer: '2 Min.',
    kapitel: [[0, 'Intro'], [18, 'What is weather?'], [59, 'What is climate?'], [98, 'Recap']],
    glossar: [['weather', 'Wetter'], ['climate', 'Klima'], ['global warming', 'Erderwärmung'], ['snowstorm', 'Schneesturm'], ['atmosphere', 'Atmosphäre, Lufthülle'],
      ['period of time', 'Zeitraum'], ['to predict', 'vorhersagen'], ['to prepare', 'sich vorbereiten'], ['hurricane', 'Wirbelsturm'], ['average', 'Durchschnitt'], ['to expect', 'erwarten']],
    hinweis: 'The video is short. Watch it two times. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'What is weather?', optionen: ['*what happens to the atmosphere over a short time', 'what happens to the atmosphere over 30 years or more', 'the temperature of the ocean', 'a scientist who studies the sky'] },
    { typ: 'single', frage: 'What is climate?', optionen: ['*what happens to the atmosphere in a place over 30 years or more', 'what the weather is like today', 'a big storm with thunder', 'the weather forecast on TV'] },
    { typ: 'kategorie', frage: 'Weather or climate? Sort the sentences.', kategorien: ['weather', 'climate'], items: [
      ['It is sunny and windy today.', 'weather'], ['It is going to rain tomorrow.', 'weather'], ['There is a thunderstorm this afternoon.', 'weather'],
      ['This place usually gets lots of snow in winter.', 'climate'], ['This country is usually hot and dry.', 'climate'], ['The average rainfall in summer over the last 30 years', 'climate']] },
    { typ: 'zuordnen', frage: 'Who studies what? Match.', paare: [['meteorologist', 'studies the weather'], ['climatologist', 'studies the climate']] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['A snowstorm means that there is no global warming.', false, 'A snowstorm is weather. Global warming is about climate – a long time.'],
      ['Weather can change from minute to minute.', true],
      ['Weather forecasts help people to prepare for tornadoes or hurricanes.', true],
      ['Climate is measured over one week.', false, 'Climate is measured over 30 years or more.']] },
    { typ: 'luecke', frage: 'The recap: complete the sentences.', text: 'Weather is what you {{*get|expect|want}}. Climate is what you {{*expect|get|see}}.' },
    { typ: 'single', frage: 'Why is studying the climate important?', optionen: ['*It helps us understand why weather patterns change and how to slow down global warming.', 'It helps us choose our clothes for tomorrow.', 'It tells us when the next thunderstorm comes.', 'It helps farmers sell more food.'] }
  ] });
A('listening', 'listen-quake-basics', 2, { thema: 'Earthquakes', titel: 'What makes the Earth quake?', art: 'Explainer video', sprache: 'en',
  youtube: { id: '17kBVfGjI8c', titel: 'How do earthquakes happen?', kanal: 'explainity', dauer: '3 Min.',
    kapitel: [[7, 'Introduction'], [25, 'Tectonic plate movements'], [70, 'Epicentre and waves'], [104, 'Measuring intensity'], [120, 'Types and causes'], [135, 'Frequency and detection']],
    glossar: [['natural disaster', 'Naturkatastrophe'], ['to shake', 'beben, schütteln'], ['crust', 'Erdkruste'], ['layer', 'Schicht'], ['tectonic plate', 'Erdplatte'],
      ['mantle', 'Erdmantel'], ['friction', 'Reibung'], ['pressure', 'Druck'], ['jolt', 'Ruck, Stoss'], ['tremor', 'Erschütterung, Beben'],
      ['epicentre / hypocentre', 'Epizentrum / Erdbebenherd'], ['cavern', 'Höhle'], ['mining', 'Bergbau']],
    hinweis: 'The video is short but full of information. Watch it twice. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'What is the Earth\'s crust?', optionen: ['*the top layer of the Earth', 'the hot centre of the Earth', 'a very big earthquake', 'the layer of air around the Earth'] },
    { typ: 'luecke', frage: 'Complete the facts about tectonic plates.', text: 'The Earth\'s crust is made up of {{*7|17|70}} large and many small tectonic plates. The plates float like sheets of {{*ice|wood|paper}}. They move a few {{*inches|metres|kilometres}} every year.' },
    { typ: 'multi', frage: 'How can tectonic plates move? Choose all correct answers.', optionen: ['*away from each other', '*past each other', '*towards each other, so that they collide', 'up into the air', 'around the Sun'] },
    { typ: 'reihenfolge', frage: 'Why does the Earth shake? Put the steps in the right order.', items: [
      'The tectonic plates move.', 'The plates rub against each other – this creates friction.', 'The pressure grows bigger and bigger.', 'The tension is released with a huge jolt.', 'The Earth shakes.'] },
    { typ: 'zuordnen', frage: 'Match the words with their meaning.', paare: [
      ['crust', 'the top layer of the Earth, made of plates'],
      ['mantle', 'the layer under the Earth\'s crust'],
      ['hypocentre', 'the place under the ground where the earthquake starts'],
      ['epicentre', 'the point on the surface right above it – usually the worst damage'],
      ['seismograph', 'a machine that measures how strong an earthquake is']] },
    { typ: 'single', frage: 'Why are there many earthquakes off the Pacific coast of Japan?', optionen: ['*Four tectonic plates meet there.', 'There are many volcanoes in the sea.', 'The water of the ocean is very heavy.', 'Many people live there.'] },
    { typ: 'single', frage: 'From which level on the Richter scale can buildings be damaged?', optionen: ['*from level 5', 'from level 1', 'from level 9', 'only at level 10'] },
    { typ: 'kategorie', frage: 'Types of earthquakes: what causes them?', kategorien: ['tectonic earthquake', 'volcanic earthquake', 'collapse earthquake', 'caused by humans'], items: [
      ['Two plates collide.', 'tectonic earthquake'], ['A volcano erupts.', 'volcanic earthquake'], ['A big cave under the ground falls in.', 'collapse earthquake'], ['People drill or dig mines deep in the ground.', 'caused by humans']] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['Earthquakes happen several thousand times a day.', true],
      ['People can feel every earthquake.', false, 'Some are so weak that only a seismograph can detect them.'],
      ['Most earthquakes happen along the edges of tectonic plates.', true],
      ['The worst damage is usually far away from the epicentre.', false, 'The worst damage is usually at the epicentre.']] }
  ] });
A('listening', 'listen-earthquakes', 3, { thema: 'Earthquakes', titel: 'Why the Earth shakes', art: 'Video (documentary)', sprache: 'en',
  youtube: { id: '_r_nFT2m-Vg', titel: 'Earthquakes: how they happen and how we measure them', dauer: '5 Min.',
    kapitel: [[0, 'Geological scarring'], [22, 'Earthquake hotspots'], [65, 'Causes of seismic activity'], [136, 'Measuring earthquake strength'], [192, 'The 1960 Chile earthquake'], [242, 'Adaptation and lasting impact']],
    glossar: [['chasm', 'Schlucht, tiefe Spalte'], ['scar', 'Narbe'], ['ridge', 'Rücken, Gebirgskamm'], ['crust', 'Erdkruste'], ['tectonic plate', 'Erdplatte (Kontinentalplatte)'],
      ['to catch and stick', 'sich verhaken'], ['to slip', 'rutschen'], ['shockwave', 'Erdbebenwelle, Druckwelle'], ['seismograph', 'Seismograf (Erdbeben-Messgerät)'], ['magnitude', 'Stärke (eines Erdbebens)'],
      ['upper limit', 'Obergrenze'], ['tsunami', 'Tsunami (Riesenwelle)'], ['to sway', 'schwanken, sich hin und her bewegen'], ['drill', 'Übung (z. B. Erdbebenübung)']],
    hinweis: 'The narrator speaks quite fast and uses many scientific words. Use the word list, turn on the English subtitles (CC) and watch the video at least twice.' },
  fragen: [
    { typ: 'single', frage: 'On how many continents have earthquakes been recorded?', optionen: ['*on all seven continents', 'only on three continents', 'only in Asia and America', 'only near the Pacific Ocean'] },
    { typ: 'zuordnen', frage: 'The three earthquake hotspots: match them with their description.', paare: [
      ['Mid-Atlantic Ridge', 'an underwater line that runs down the Atlantic Ocean'],
      ['Alpide belt', 'stretches from the Mediterranean to South-East Asia'],
      ['Circum-Pacific belt', 'runs along the edges of the Pacific Ocean']] },
    { typ: 'luecke', frage: 'Complete the sentence.', text: 'About {{*80|50|8}} % of all earthquakes happen in the {{*circum-Pacific belt|Alpide belt|Mid-Atlantic Ridge}}.' },
    { typ: 'multi', frage: 'What can cause stress in the Earth\'s crust? Choose all causes the video mentions.', optionen: ['*the movement of tectonic plates', '*volcanic activity', '*man-made activities in some areas', 'the Moon', 'strong winds and storms'] },
    { typ: 'reihenfolge', frage: 'How does an earthquake happen? Put the steps in the right order.', items: [
      'Tectonic plates move against, away from or under each other.',
      'Their edges catch and stick.',
      'The plates try to keep moving, so the pressure grows.',
      'The edges let go and the plates slip.',
      'A huge amount of energy is released and the crust breaks.',
      'Shockwaves travel through the ground and the earth shakes.'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['A seismograph draws a jagged line when the ground shakes.', true],
      ['The stronger the earthquake, the higher the jagged line.', true],
      ['The moment magnitude scale stops at 10.', false, 'It has no upper limit.'],
      ['On the moment magnitude scale, each step is ten times greater than the one before.', true],
      ['Today, scientists mostly use the Richter scale.', false, 'The Richter scale is rarely used now – seismologists prefer the moment magnitude scale.'],
      ['The tsunami of 1960 only hit the coast of Chile.', false, 'It crossed the Pacific and hit countries like the Philippines and Japan.']] },
    { typ: 'luecke', frage: 'The Valdivia earthquake: complete the facts.', text: 'The strongest earthquake ever recorded happened in Chile in {{*1960|1906|2004}}. It had a magnitude of about {{*9.5|7.5|12}}. The tsunami was up to {{*80|8|800}} feet high. The shockwaves shook the whole planet for {{*days|hours|minutes}}.' },
    { typ: 'multi', frage: 'How do earthquake-prone areas protect people? Choose all correct answers.', optionen: ['*Buildings and bridges are built to sway instead of break.', '*People learn how to protect themselves during an earthquake.', '*The government organises earthquake drills.', 'Everybody has to leave the area every year.', 'They build high walls around the cities.'] },
    { typ: 'offen', frage: 'Explain in your own words why most earthquakes happen. Use the words «tectonic plates» and «energy». Write two or three sentences in English.',
      muster: 'Most earthquakes happen because tectonic plates move. Sometimes their edges get stuck and the pressure grows. When the plates suddenly slip, a lot of energy is released and the ground shakes.',
      stichworte: [['tectonic plate', 'plates'], ['stick', 'stuck', 'catch', 'pressure'], ['slip', 'let go', 'move suddenly'], ['energy']] }
  ] });

/* ====================== Present continuous and present simple ====================== */
const TH_T = { titel: 'Present continuous or present simple?', bloecke: [
  { tabelle: { kopf: ['', 'present continuous', 'present simple'], zeilen: [
    ['wann?', 'jetzt, in diesem Moment', 'immer, regelmässig, Fakten'], ['Signalwörter', 'now, at the moment, today, Look!, Listen!', 'every day, always, usually, often, sometimes, never'],
    ['Aussage', 'She **is sleeping**. They **are waiting**.', 'She **sleeps**. They **wait**. (he/she/it + **-s**)'], ['Verneinung', 'He **isn\'t** sleep**ing**.', 'He **doesn\'t** sleep.'], ['Frage', '**Are** you wait**ing**?', '**Do** you wait? **Does** he wait?']] } },
  { merke: 'Rechtschreibung: make → mak**ing** · sit → si**tt**ing · lie → l**y**ing. Verben wie **like, love, know, want, understand** stehen fast nie in der -ing-Form: I **know** the answer (nicht: I am knowing).' }
]};
const P = (nr, niveau, titel, rest) => A('tenses', `tense-${nr}`, niveau, { thema: ['', 'Now or every day?', 'Forms and questions', 'Using the tenses', 'Mixed practice'][niveau], titel, art: 'Exercise', theorie: TH_T, ...rest });
P(1, 1, 'Signal words', { fragen: [
  { typ: 'kategorie', frage: 'Which tense do these words usually go with?', kategorien: ['present continuous (now)', 'present simple (every day)'], items: [['now', 'present continuous (now)'], ['every day', 'present simple (every day)'], ['at the moment', 'present continuous (now)'], ['always', 'present simple (every day)'], ['Look!', 'present continuous (now)'], ['usually', 'present simple (every day)'], ['Listen!', 'present continuous (now)'], ['never', 'present simple (every day)']] },
  { typ: 'single', frage: 'Which sentence is about now?', optionen: ['*Hundreds of people are waiting at the airport.', 'Thousands of people wait at the airport every day.', 'The airport opens at five o\'clock.', 'Planes usually land on time.'] }
] });
P(2, 1, 'The -ing form', { fragen: [
  { typ: 'tabelle', frage: 'Write the -ing form.', kopf: ['verb', '-ing form'], zeilen: [['read', '[[reading]]'], ['play', '[[playing]]'], ['make', '[[making]]'], ['write', '[[writing]]'], ['sit', '[[sitting]]'], ['run', '[[running]]'], ['swim', '[[swimming]]'], ['lie', '[[lying]]']] },
  { typ: 'luecke', frage: 'Choose the right form.', text: 'Look! The baby {{*is crying|crying|are crying}}. My friends {{*are playing|is playing|playing}} cards. I {{*am waiting|is waiting|are waiting}} for my flight.' }
] });
P(3, 1, 'At the airport', { fragen: [
  { typ: 'markieren', frage: 'Read the report from the airport. Click on all verbs in the present continuous (only the -ing words).', hinweis: 'There are 6.', text: 'Every day, thousands of passengers fly from Zurich airport. But today there are no flights because of the ash cloud. Right now, a lot of people are [[sitting]] on the floor. Some are [[sleeping]], and others are [[reading]] books. A little boy is [[crying]]. Two girls are [[playing]] cards. The airport staff are [[bringing]] water and sandwiches to the passengers.' },
  { typ: 'rf', frage: 'True or false?', aussagen: [['"Thousands of passengers fly every day" is about now.', false, 'It is about every day (present simple).'], ['"A little boy is crying" is about now.', true]] }
] });
const TAG = `<svg viewBox="0 0 640 230" role="img" aria-label="Lisa's day: usually and today">
  <rect width="640" height="230" rx="10" fill="#fbfaf6"/>
  <rect x="16" y="14" width="296" height="202" rx="8" fill="#fff" stroke="#111" stroke-width="2"/><rect x="328" y="14" width="296" height="202" rx="8" fill="#fff" stroke="#d42a1f" stroke-width="2"/>
  <text x="164" y="42" text-anchor="middle" style="font:800 17px Inter,sans-serif">Usually</text><text x="476" y="42" text-anchor="middle" style="font:800 17px Inter,sans-serif;fill:#d42a1f">Today (big storm!)</text>
  ${[['7.00', 'walk to school', 'watch the storm from the window'], ['10.00', 'have maths', 'play games with her brother'], ['12.30', 'eat at school', 'cook soup with dad'], ['16.00', 'play football', 'read a book by candlelight']].map(([z, a, b], k) => `<text x="30" y="${80 + k * 36}" style="font:700 14px Inter,sans-serif;fill:#c99700">${z}</text><text x="80" y="${80 + k * 36}" style="font:500 14px Inter,sans-serif">${a}</text><text x="342" y="${80 + k * 36}" style="font:700 14px Inter,sans-serif;fill:#c99700">${z}</text><text x="392" y="${80 + k * 36}" style="font:500 14px Inter,sans-serif">${b}</text>`).join('')}
</svg>`;
P(4, 2, 'Lisa\'s storm day', { fragen: [
  { typ: 'luecke', frage: 'Look at Lisa\'s day. Choose the right form.', svg: TAG, text: 'Lisa usually {{*walks|is walking}} to school at 7 o\'clock, but today she {{*is watching|watches}} the storm from the window. At 10 o\'clock she usually {{*has|is having}} maths. Today she {{*is playing|plays}} games with her brother. At lunchtime she usually {{*eats|is eating}} at school, but today she {{*is cooking|cooks}} soup with her dad.' },
  { typ: 'luecke', frage: 'Write the verbs in the correct form. It is 4 p.m.', text: 'Lisa usually [[plays]] (play) football at 4 o\'clock. But today she [[is reading/\'s reading]] (read) a book by candlelight.' }
] });
P(5, 2, 'Questions and negatives', { fragen: [
  { typ: 'luecke', frage: 'Choose the right word.', text: '{{*Are|Do|Is}} you waiting for the bus? – Yes, I am. {{*Does|Is|Do}} your brother like storms? – No, he doesn\'t. Tom {{*isn\'t|doesn\'t|don\'t}} sleeping, he\'s reading. My parents {{*don\'t|aren\'t|doesn\'t}} watch the news every day.' },
  { typ: 'reihenfolge', frage: 'Put the words in the right order to make a question.', items: ['What', 'are', 'the', 'passengers', 'doing', 'at', 'Zurich', 'airport?'] },
  { typ: 'single', frage: 'Which question is correct?', optionen: ['*Does it often rain in Iceland?', 'Do it often rain in Iceland?', 'Is it often rain in Iceland?', 'Does it often rains in Iceland?'] }
] });
P(6, 2, 'Weather reporter', { fragen: [
  { typ: 'kategorie', frage: 'Is the sentence about now or is it a fact / habit?', kategorien: ['now', 'fact / habit'], items: [['The wind is getting stronger.', 'now'], ['Tornadoes often happen in spring.', 'fact / habit'], ['Look! The river is rising.', 'now'], ['Volcanoes in Iceland erupt every few years.', 'fact / habit'], ['It\'s snowing in the Alps at the moment.', 'now'], ['Avalanches usually start on steep slopes.', 'fact / habit']] },
  { typ: 'luecke', frage: 'Choose the right form.', text: 'It {{*rains|is raining}} a lot in England in autumn. Take an umbrella – it {{*is raining|rains}}! The sun {{*rises|is rising}} in the east every morning.' }
] });
P(7, 3, 'Write the right form', { fragen: [
  { typ: 'luecke', frage: 'Write the verbs in the present continuous or present simple.', text: 'Listen! Somebody [[is knocking/\'s knocking]] (knock) at the door. My dad [[drives]] (drive) to work every day. At the moment, the children [[are sleeping/\'re sleeping]] (sleep) in the sports hall. Mike Theiss often [[travels]] (travel) to dangerous places. Look! The firefighters [[are helping/\'re helping]] (help) an old man. We [[don\'t go/do not go]] (not go) to school on Sundays.' }
] });
P(8, 3, 'Find the mistakes', { fragen: [
  { typ: 'fehlersuche', frage: 'There are 5 mistakes in this e-mail. Click on them.', text: 'Hi Sam! I\'m [[sit>sitting]] in a café in Reykjavik. It [[raining>is raining]] again – it rains here every day! Right now, my parents [[visits>are visiting]] a museum. Every morning we [[having>have]] breakfast at the hotel. Mum [[like>likes]] the fresh fish. See you soon, Lena' },
  { typ: 'single', frage: 'Which sentence is correct?', optionen: ['*I don\'t understand the homework.', 'I\'m not understanding the homework.', 'I doesn\'t understand the homework.', 'I not understand the homework.'] }
] });
P(9, 3, 'Verbs without -ing', { fragen: [
  { typ: 'kategorie', frage: 'Correct or wrong?', kategorien: ['correct', 'wrong'], items: [['I know the answer.', 'correct'], ['I\'m knowing the answer.', 'wrong'], ['She likes thunderstorms.', 'correct'], ['She is liking thunderstorms.', 'wrong'], ['We want to go home.', 'correct'], ['We are wanting to go home.', 'wrong']] },
  { typ: 'luecke', frage: 'Choose the right form.', text: 'Mike Theiss {{*loves|is loving}} storms. Right now he {{*is driving|drives}} towards a hurricane. He {{*wants|is wanting}} to take photos of the eye of the storm.' }
] });
P(10, 4, 'Live from the storm', { sprache: 'en', sprecher: { A: 'Reporter' },
  text: [['A', 'Good evening. I\'m standing on the beach in Miami, and Hurricane Ella is coming closer. The wind is getting stronger every minute. Huge waves are hitting the beach. Most people are leaving the city, and the police are closing the roads.'],
    ['A', 'Hurricanes usually start over warm seas. They often hit Florida between June and November. Every year, scientists give each hurricane a name.'],
    ['A', 'Oh! Look at that! A big tree is falling onto the street. It\'s too dangerous now. I\'m going back to the car. Back to the studio!']],
  fragen: [
    { typ: 'kategorie', frage: 'Listen. Which sentences are about now, which are facts about hurricanes?', kategorien: ['now (live report)', 'fact about hurricanes'], items: [['The wind is getting stronger.', 'now (live report)'], ['Hurricanes usually start over warm seas.', 'fact about hurricanes'], ['Most people are leaving the city.', 'now (live report)'], ['They often hit Florida between June and November.', 'fact about hurricanes'], ['A big tree is falling onto the street.', 'now (live report)'], ['Scientists give each hurricane a name.', 'fact about hurricanes']] },
    { typ: 'luecke', frage: 'Complete what the reporter says.', text: 'I\'m [[standing]] on the beach in Miami. Huge waves are [[hitting]] the beach. The police are [[closing]] the roads.' },
    { typ: 'single', frage: 'Why does the reporter stop?', optionen: ['*It is too dangerous now.', 'The hurricane is over.', 'His camera is broken.', 'It is too late.'] }
  ] });
P(11, 4, 'A day at the volcano', { fragen: [
  { typ: 'luecke', frage: 'Write the verbs in the correct form.', text: 'Anna is a volcanologist. She [[works]] (work) on Mount Etna in Sicily. Every morning she [[checks]] (check) the instruments. She usually [[doesn\'t work/does not work]] (not work) alone. But today is different. The volcano [[is erupting/\'s erupting]] (erupt)! Right now, Anna and her team [[are taking/\'re taking]] (take) photos of the lava. Anna [[loves]] (love) her job.' },
  { typ: 'rf', frage: 'Check the rules. True or false?', aussagen: [['We use the present continuous for things that are happening now.', true], ['With "every day" we normally use the present continuous.', false, 'With "every day" we use the present simple.'], ['"Know" and "like" are normally not used in the -ing form.', true]] }
] });
P(12, 4, 'Your classroom', { fragen: [
  { typ: 'offen', frage: 'Look around your classroom. Write three sentences about what people are doing right now (present continuous) and two sentences about what they usually do in English lessons (present simple).', zeilen: 6, muster: 'Right now, Luca is writing in his book. Two girls are talking. Our teacher is sitting at the desk. We usually work with the Trainer File. Our teacher often plays listening exercises.', stichworte: [['is ', 'are '], ['ing'], ['usually', 'often', 'always', 'every', 'sometimes']] },
  { typ: 'reihenfolge', frage: 'Put the words in the right order.', items: ['Right', 'now', 'we', 'are', 'learning', 'about', 'natural', 'disasters.'] }
] });

/* ====================== Giving advice ====================== */
const TH_A = { titel: 'Giving advice', bloecke: [
  { tabelle: { kopf: ['English', 'Deutsch'], zeilen: [['The best thing to do is **to** look …', 'Das Beste ist, …'], ['Why don\'t you **look** …?', 'Warum … du nicht …?'], ['Perhaps you should **look** …', 'Vielleicht solltest du …'], ['If I were you, I\'d **look** …', 'An deiner Stelle würde ich …'], ['You shouldn\'t …', 'Du solltest nicht …']] } },
  { merke: 'Nach **should**, **I\'d** und **Why don\'t you** kommt die Grundform (ohne to). Nur nach **The best thing to do is** steht **to**.' }
]};
const R = (nr, niveau, titel, rest) => A('advice', `advice-${nr}`, niveau, { thema: ['', 'Expressions for advice', 'Listen and use', 'Advice in difficult situations'][niveau], titel, art: 'Everyday English', theorie: TH_A, ...rest });
R(1, 1, 'Problems and advice', { fragen: [
  { typ: 'zuordnen', frage: 'Match the problems and the advice.', paare: [['I\'m very, very tired.', 'Why don\'t you go to bed earlier?'], ['I can\'t find my phone.', 'Perhaps you should look in your room.'], ['I don\'t understand the homework.', 'If I were you, I\'d ask the teacher.'], ['I\'d like to learn Spanish.', 'The best thing to do is to do a course.'], ['My headphones are broken.', 'Why don\'t you buy new ones?']] },
  { typ: 'single', frage: 'Which sentence gives advice?', optionen: ['*Perhaps you should wear a jacket.', 'I\'m wearing a jacket.', 'Where is your jacket?', 'I like your jacket.'] }
] });
R(2, 1, 'Complete the advice', { fragen: [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'If I {{*were|was|am}} you, I\'d take an umbrella. Why don\'t you {{*ask|asking|to ask}} your sister? The best thing to do is {{*to stay|stay|staying}} at home. Perhaps you {{*should|would|were}} call your mum.' },
  { typ: 'kategorie', frage: 'Is the sentence correct or wrong?', kategorien: ['correct', 'wrong'], items: [['If I were you, I\'d go to the doctor.', 'correct'], ['If I were you, I\'d going to the doctor.', 'wrong'], ['Why don\'t you watch a film?', 'correct'], ['Why don\'t you to watch a film?', 'wrong'], ['You should eat something.', 'correct'], ['You should to eat something.', 'wrong']] }
] });
R(3, 2, 'Listen to the advice', { sprache: 'en', sprecher: { A: 'Boy', B: 'Girl', C: 'Woman', D: 'Man' },
  text: [['A', 'One. I often don\'t hear what the teacher says.'], ['B', 'Why don\'t you sit nearer the front of the class?'],
    ['C', 'Two. I want to become a storm chaser, but I don\'t know how to start.'], ['D', 'If I were you, I\'d start by learning about normal weather.'],
    ['A', 'Three. I don\'t know what the word "erupt" means.'], ['B', 'The best thing to do is to look in a dictionary.'],
    ['D', 'Four. There\'s a thunderstorm and we are on the mountain!'], ['C', 'Perhaps you should go down quickly and stay away from trees.']],
  fragen: [
    { typ: 'zuordnen', frage: 'Which expression do the people use? Match.', paare: [['Dialogue 1', 'Why don\'t you …?'], ['Dialogue 2', 'If I were you, I\'d …'], ['Dialogue 3', 'The best thing to do is to …'], ['Dialogue 4', 'Perhaps you should …']] },
    { typ: 'zuordnen', frage: 'What is the advice?', paare: [['can\'t hear the teacher', 'sit nearer the front'], ['wants to be a storm chaser', 'learn about normal weather'], ['doesn\'t know a word', 'look in a dictionary'], ['thunderstorm on the mountain', 'go down and stay away from trees']] }
  ] });
R(4, 2, 'Build the advice', { fragen: [
  { typ: 'reihenfolge', frage: 'Put the words in the right order.', items: ['If', 'I', 'were', 'you,', 'I\'d', 'check', 'the', 'weather.'] },
  { typ: 'fehlersuche', frage: 'There are 4 mistakes. Click on them.', text: 'Your friend is scared of storms? Why don\'t you [[talking>talk]] to her? Perhaps you should [[explaining>explain]] what happens in a storm. If I [[was>were]] you, I\'d stay with her. The best thing to do is [[staying>to stay]] calm.' },
  { typ: 'luecke', frage: 'Write advice. Use the words in brackets.', text: 'I\'m cold. – Why don\'t you [[put on a jumper/put a jumper on]] (put on a jumper)? · I\'ve got a headache. – Perhaps you should [[drink some water]] (drink some water).' }
] });
R(5, 3, 'Stay safe!', { fragen: [
  { typ: 'kategorie', frage: 'Good advice or bad advice? Think about natural disasters.', kategorien: ['good advice', 'bad advice'], items: [['In an earthquake, take cover under a strong table.', 'good advice'], ['In a thunderstorm, stand under a tall tree.', 'bad advice'], ['In a flood, go down to the basement.', 'bad advice'], ['When there is a tornado, go to the basement.', 'good advice'], ['Before you go off-piste, check the avalanche bulletin.', 'good advice'], ['When the sea suddenly goes out, walk out to look at the fish.', 'bad advice']] },
  { typ: 'luecke', frage: 'Complete the advice with your own words. Use the expression in brackets.', text: 'There is a tornado warning. (should) – You [[should go to the basement/should go downstairs/should go to the cellar/should stay inside]]. · There is a thunderstorm and you are swimming in the lake. (If I were you) – If I were you, [[I\'d get out of the water/I would get out of the water/I\'d leave the lake/I would leave the lake]].' }
] });
R(6, 3, 'Help Gino!', { fragen: [
  { typ: 'offen', frage: 'Gino writes: "I like English. I want to read, hear, speak and write more English … but I don\'t know how!" Give Gino four pieces of advice. Use four different expressions.', zeilen: 6, muster: 'Why don\'t you watch films in English? Perhaps you should find an English-speaking email friend. If I were you, I\'d read easy books in English. The best thing to do is to play games in English.', stichworte: [['why don\'t you'], ['should'], ['if i were you', 'i\'d', 'i would'], ['the best thing to do is']] },
  { typ: 'single', frage: 'Your friend says: "Thanks for the advice!" What do you answer?', optionen: ['*You\'re welcome. Good luck!', 'Yes, I do.', 'Me too.', 'I\'m fine, thanks.'] }
] });

/* ====================== Vocabulary (Seite 64) ====================== */
const VOC = [
  ['beautiful', 'schön', 'The lake looks beautiful when it\'s sunny and the sky\'s blue.', 'Exposure'], ['view', 'Aussicht', 'We have a lovely view of the river from our balcony.', 'Exposure'], ['glittering', 'glitzernd', 'Postcards often show pictures of glittering snow in perfect weather.', 'Exposure'],
  ['destroy', 'zerstören', 'How many houses did the tornado destroy?', 'Exposure'], ['melted', 'geschmolzen', 'You can see the melted rocks when they explode out of the volcano.', 'Exposure'], ['shoot out', 'herausschiessen', 'Rocks and gases shoot out of the top of the mountain.', 'Exposure'],
  ['violent', 'heftig', 'There was a violent storm last night.', 'Exposure'], ['rise', 'steigen', 'How high did the river rise?', 'Exposure'], ['column', 'Säule', 'I had a very bad seat at the concert, I was behind a column!', 'Exposure'],
  ['damage', 'beschädigen', 'Extreme weather can damage both people and buildings.', 'Exposure'], ['disaster', 'Katastrophe', 'The flood was a huge disaster for farmers.', 'Exposure'], ['erupt', 'ausbrechen', 'When did the volcano on Tristan da Cunha erupt?', 'Exposure'],
  ['layer', 'Schicht', 'There\'s a layer of ash and lava on the sides of volcanic mountains.', 'Exposure'], ['effect', 'Wirkung', 'What effect did the volcanic eruption in Iceland have on Switzerland?', 'Exposure'], ['air traffic', 'Luftverkehr', 'They stopped the air traffic because there was an ash cloud in the sky.', 'Exposure'], ['cancel', 'annullieren', 'Did they cancel all the flights?', 'Exposure'],
  ['act (something) out', '(etwas) vorführen', 'It\'s a role play, you can act it out in front of the class.', 'Your task'], ['everywhere', 'überall', 'After the flood, there was dirty water everywhere.', 'Your task'], ['downstairs', 'nach unten', 'They all went downstairs when the tornado hit the town.', 'Your task'],
  ['quiet', 'ruhig', 'It was very quiet after the tornado.', 'Your task'], ['repair', 'reparieren', 'The man can repair the windows tomorrow.', 'Your task'], ['towards', 'auf … zu', 'The tornado came towards our house.', 'Your task'], ['be scared', 'Angst haben', 'All the children were very scared.', 'Your task'],
  ['sound', 'tönen', 'What did it sound like?', 'Your task'], ['basement', 'Untergeschoss', 'They ran down to the basement of the house.', 'Your task'], ['stairs', 'Treppe', 'They ran down the stairs.', 'Your task'], ['broken glass', 'Glasscherben', 'There was a lot of broken glass everywhere.', 'Your task'],
  ['uncomfortable', 'unbequem', 'Sleeping at the airport is nearly always uncomfortable.', 'Focus on language'], ['floor', 'Fussboden', 'They had an uncomfortable night on the floor.', 'Focus on language'],
  ['chase', 'jagen', 'Dogs chase cats and cats chase birds! That\'s life!', 'Life\'s stories'], ['head for', 'in Richtung … gehen', 'When we finish school, we all head for the town centre.', 'Life\'s stories'], ['believe', 'glauben', 'Do you believe his story?', 'Life\'s stories'],
  ['lightning', 'Blitz', 'When there\'s a storm, I\'m scared of the lightning.', 'Life\'s stories'], ['thunder', 'Donner', 'I don\'t like it if the thunder is really loud.', 'Life\'s stories'], ['waves', 'Wellen', 'They can\'t go surfing today, the waves are too high.', 'Life\'s stories'],
  ['company', 'Firma', 'He started his own computer company last year.', 'Life\'s stories'], ['share', 'teilen', 'We can share a pizza, half for you and half for me.', 'Life\'s stories'],
  ['lie', 'liegen', 'Several volcanoes lie under the park.', 'Focus on skills'], ['enough', 'genug', 'Is your tea hot enough or is it too hot?', 'Focus on skills'], ['strong', 'stark', 'Did you hear the strong wind last night?', 'Focus on skills']
];
u5.unterkapitel.find(u => u.id === 'vocabulary').einleitung = { titel: 'Vocabulary Unit 5 (Course Book p. 64)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['English', 'Deutsch', 'Example'], zeilen: VOC.map(([e, d, b]) => [`**${e}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulary', `voc-${nr}`, niveau, { thema: ['', 'Words and meanings', 'Words in sentences', 'Write the words'][niveau], titel, art: 'Vocabulary', fragen });
V(1, 1, 'Match the words (1)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['destroy', 'zerstören'], ['disaster', 'Katastrophe'], ['erupt', 'ausbrechen'], ['cancel', 'annullieren'], ['lightning', 'Blitz'], ['thunder', 'Donner'], ['waves', 'Wellen'], ['basement', 'Untergeschoss']] },
  { typ: 'kategorie', frage: 'Which words go with which disaster?', kategorien: ['volcano', 'storm'], items: [['erupt', 'volcano'], ['melted rocks', 'volcano'], ['layer of ash', 'volcano'], ['lightning', 'storm'], ['thunder', 'storm'], ['strong wind', 'storm']] }
]);
V(2, 1, 'Match the words (2)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['everywhere', 'überall'], ['downstairs', 'nach unten'], ['quiet', 'ruhig'], ['repair', 'reparieren'], ['towards', 'auf … zu'], ['uncomfortable', 'unbequem'], ['believe', 'glauben'], ['enough', 'genug']] },
  { typ: 'kategorie', frage: 'Find the opposites.', kategorien: ['quiet ↔', 'destroy ↔', 'comfortable ↔'], items: [['loud', 'quiet ↔'], ['repair', 'destroy ↔'], ['uncomfortable', 'comfortable ↔']] }
]);
V(3, 2, 'Words in sentences', [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'How many houses did the tornado {{*destroy|share|believe}}? They stopped the air traffic because there was an ash {{*cloud|layer|column}} in the sky. They ran down the {{*stairs|floor|waves}} to the basement. When there\'s a storm, I\'m scared of the {{*lightning|view|company}}. We can {{*share|chase|rise}} a pizza, half for you and half for me.' },
  { typ: 'luecke', frage: 'Choose the right word.', text: 'There was a {{*violent|glittering|quiet}} storm last night. How high did the river {{*rise|lie|sound}}? After the flood, there was dirty water {{*everywhere|towards|downstairs}}. Several volcanoes {{*lie|chase|cancel}} under the park.' }
]);
V(4, 3, 'Write the words', [
  { typ: 'tabelle', frage: 'Write the English words.', kopf: ['Deutsch', 'English'], zeilen: [['Katastrophe', '[[disaster]]'], ['zerstören', '[[destroy]]'], ['ausbrechen', '[[erupt]]'], ['beschädigen', '[[damage]]'], ['Untergeschoss', '[[basement]]'], ['Glasscherben', '[[broken glass]]'], ['Donner', '[[thunder]]'], ['stark', '[[strong]]']] },
  { typ: 'luecke', frage: 'Write the missing words. The first letter is given.', text: 'Did they c[[ancel]] all the flights? The man can r[[epair]] the windows tomorrow. All the children were very s[[cared]]. Dogs c[[hase]] cats and cats chase birds. He started his own computer c[[ompany]] last year.' }
]);
})();
