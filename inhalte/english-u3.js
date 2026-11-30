/* ZoPAmP – English › U3 Across the water (Voices Basic 1, Unit 3)
   Eigene Lese- und Hörtexte zum Thema der Unit. Hörtexte werden vom Browser auf Englisch vorgelesen. */
(() => {
const en = window.ZOPAMP_FAECHER.find(f => f.id === 'english');
const u3 = en.themen.find(t => t.id === 'u3');
const N3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'], N4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
u3.unterkapitel = [
  { id: 'reading', titel: 'Reading', niveaus: N3, aufgaben: [] },
  { id: 'listening', titel: 'Listening', niveaus: N3, aufgaben: [] },
  { id: 'comparatives', titel: 'Comparatives and superlatives', niveaus: N4, aufgaben: [] },
  { id: 'directions', titel: 'Giving and understanding directions', niveaus: N3, aufgaben: [] },
  { id: 'vocabulary', titel: 'Vocabulary', niveaus: N3, aufgaben: [] }
];
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `en-u3-${id}`, fach: 'english', kapitel: `u3/${ordner}`, niveau, ...rest });
const T = (x, y, t, st = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;

/* ====================== Reading ====================== */
A('reading', 'read-1', 1, { thema: 'London', titel: 'Four bridges over the Thames', art: 'Fact text',
  lesetext: { titel: 'Four bridges over the Thames', untertitel: 'A short guide for visitors to London', absaetze: [
    'The River Thames is 346 kilometres long. It flows through London, and more than thirty bridges cross it in the city. Here are four of them.',
    'Westminster Bridge is near the Houses of Parliament and Big Ben. It opened in 1862 and it is 252 metres long. It is an arch bridge and it is painted green – the same colour as the seats in the House of Commons.',
    'Tower Bridge is the most famous bridge in London. It opened in 1894. It is only 244 metres long, but it has two big towers. The road in the middle can open, so that tall ships can go under it. It opens about 800 times a year.',
    'The Millennium Bridge is a bridge for people on foot – cars cannot go across it. It is 325 metres long. It opened in 2000, but on the first day it moved from side to side, so they closed it again. It opened again in 2002.',
    'The Golden Jubilee Bridges are the newest of the four. They opened in 2002 and they are 315 metres long. There are two bridges for walkers, one on each side of a railway bridge.'
  ], glossar: [['to flow', 'fliessen'], ['tall ships', 'hohe Schiffe'], ['on foot', 'zu Fuss'], ['railway', 'Eisenbahn']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match the bridges and the facts.', paare: [['Westminster Bridge', 'It is painted green.'], ['Tower Bridge', 'The road in the middle can open.'], ['Millennium Bridge', 'Cars cannot go across it.'], ['Golden Jubilee Bridges', 'They are next to a railway bridge.']] },
    { typ: 'single', frage: 'Which bridge is the oldest?', optionen: ['*Westminster Bridge', 'Tower Bridge', 'The Millennium Bridge', 'The Golden Jubilee Bridges'] },
    { typ: 'single', frage: 'Which bridge is the longest?', optionen: ['*The Millennium Bridge', 'Westminster Bridge', 'Tower Bridge', 'The Golden Jubilee Bridges'] },
    { typ: 'zahl', frage: 'How many times a year does Tower Bridge open?', antwort: 800, einheit: 'times' },
    { typ: 'luecke', frage: 'Complete the sentences.', text: 'The Thames is {{*346|246|364}} kilometres long. Westminster Bridge is near {{*Big Ben|Tower Bridge|the railway}}. The Millennium Bridge moved from {{*side to side|up and down|left to right}} on the first day.' },
    { typ: 'rf', frage: 'True or false?', aussagen: [['More than thirty bridges cross the Thames in London.', true], ['Tower Bridge is longer than Westminster Bridge.', false, 'Tower Bridge is 244 m long, Westminster Bridge is 252 m long.'], ['The Golden Jubilee Bridges are the newest of the four bridges.', true]] }
  ] });
A('reading', 'read-2', 2, { thema: 'Travel fears', titel: 'Help – I hate boats!', art: 'Forum',
  lesetext: { titel: 'Travel forum: Help – I hate boats!', untertitel: 'Two posts on a web page for teenagers', absaetze: [
    'Mia, 3rd June, 19.12 – Hi everyone! In July, my family is going to Ireland on holiday. My dad wants to take the car on the ferry from Wales to Dublin. The trip takes about three and a half hours. I\'ve never been on a big ship and I\'m really nervous. What if I get seasick? Can I stay in the car during the trip? And what can I do if the weather is bad? Please help me!',
    'Jamie, 4th June, 08.45 – Hi Mia! Don\'t worry – I\'ve done this trip four times and I loved it! First, you can\'t stay in the car. Everybody has to go up to the passenger decks. But that\'s good: there are cafés, shops, a cinema and lots of windows.',
    'About seasickness: big ferries are very stable, so most people feel fine. If you\'re worried, sit in the middle of the ship and look at the horizon. Eat something small before you go, but don\'t eat a big meal. You can also buy tablets for seasickness at the chemist\'s. Take them about an hour before the trip.',
    'And bad weather? When the wind is very strong, the ferry company sometimes cancels the trip. Then you just take a later ferry. That\'s boring, but it\'s safer than sailing in a storm!',
    'My tip: go outside on the deck when you arrive. The view of Dublin Bay is amazing. Have a great holiday!'
  ], glossar: [['passenger deck', 'Passagierdeck'], ['stable', 'stabil'], ['chemist\'s', 'Apotheke'], ['to cancel', 'absagen']] },
  fragen: [
    { typ: 'zuordnen', frage: 'Match Mia\'s questions with Jamie\'s answers.', paare: [['Can I stay in the car?', 'No, everybody has to go up to the decks.'], ['What if I get seasick?', 'Sit in the middle and look at the horizon.'], ['What if the weather is bad?', 'They sometimes cancel the trip.']] },
    { typ: 'multi', frage: 'What can you find on the passenger decks? Choose all correct answers.', optionen: ['*cafés', '*shops', '*a cinema', 'a swimming pool', 'a car park', '*windows'] },
    { typ: 'rf', frage: 'True or false? Correct the false sentences.', begruenden: true, aussagen: [['Jamie has done the trip four times.', true], ['You should eat a big meal before the trip.', false, 'You should eat something small, not a big meal.'], ['You should take the tablets one hour before the trip.', true], ['The ferry always sails, even in a storm.', false, 'When the wind is very strong, they sometimes cancel the trip.']] },
    { typ: 'zahl', frage: 'How long does the ferry trip from Wales to Dublin take? (in hours, e.g. 2.5)', antwort: 3.5, toleranz: 0.01, einheit: 'hours' },
    { typ: 'single', frage: 'How does Jamie feel about the trip?', optionen: ['*He enjoyed it a lot.', 'He was scared.', 'He was seasick every time.', 'He thinks it is boring.'] },
    { typ: 'offen', frage: 'Mia is still nervous. Write two more tips for her in English.', zeilen: 3, muster: 'Take a good book or some music with you. Go outside and get some fresh air if you don\'t feel well.', stichworte: [['take', 'bring'], ['go', 'sit', 'look', 'drink', 'eat', 'listen'], ['don\'t', 'you can', 'you should', 'try']] }
  ] });
A('reading', 'read-3', 3, { thema: 'A wobbly bridge', titel: 'The bridge that danced', art: 'Newspaper report',
  lesetext: { titel: 'The bridge that danced', untertitel: 'How London\'s newest bridge got a funny nickname', absaetze: [
    'In June 2000, thousands of people came to the banks of the River Thames. They wanted to be the first to walk across London\'s new footbridge, the Millennium Bridge. It was a modern suspension bridge between St Paul\'s Cathedral and the Tate Modern art gallery – light, thin and elegant.',
    'But soon after the bridge opened, something strange happened. When a lot of people were on it, the bridge started to move from side to side. The people on the bridge felt the movement and started to walk with their legs further apart, like sailors on a ship. This made the bridge swing even more. Some walkers held on to the sides, and others laughed nervously.',
    'Only two days after the opening, the bridge was closed. Newspapers called it the "Wobbly Bridge", and many Londoners made jokes about it. The engineers were embarrassed. They tested the bridge with hundreds of volunteers and finally understood the problem: the bridge was not too weak, but it reacted to the rhythm of the walkers\' steps.',
    'The engineers did not knock the bridge down. Instead, they added special dampers under the bridge – a bit like the shock absorbers on a mountain bike. These stop the movement. The work took almost two years, and in February 2002 the bridge opened again.',
    'Today, the Millennium Bridge is one of the most popular sights in London. Millions of people cross it every year, and it does not wobble any more. But many Londoners still call it the Wobbly Bridge.'
  ], glossar: [['footbridge', 'Fussgängerbrücke'], ['to swing', 'schwingen'], ['embarrassed', 'peinlich berührt'], ['volunteer', 'Freiwillige/r'], ['damper', 'Dämpfer'], ['shock absorber', 'Stossdämpfer']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Put the events in the right order.', items: ['Thousands of people came to walk across the new bridge.', 'The bridge started to move from side to side.', 'The bridge was closed after two days.', 'Engineers tested the bridge with volunteers.', 'Engineers added dampers under the bridge.', 'The bridge opened again in 2002.'] },
{ typ: 'fehlersuche', frage: 'This summary has 5 mistakes. Click on the wrong words.', text: 'The Millennium Bridge is a [[cable-stayed>suspension]] bridge for people on foot. When it opened in [[2002>2000]], it moved from side to side. The engineers found out that the bridge was not too weak, but it reacted to the [[weight>rhythm]] of the walkers\' steps. They did not [[repair>knock]] the bridge down. Instead, they added dampers. People still call it the [[Wonderful>Wobbly]] Bridge.' },
    { typ: 'zuordnen', frage: 'Find the meaning. Match the words from the text with the explanations.', paare: [['wobbly', 'moving a little from side to side'], ['volunteers', 'people who help without getting money'], ['embarrassed', 'feeling silly because of a mistake'], ['sights', 'places that tourists want to see']] },
    { typ: 'single', frage: 'Why did the bridge swing more and more?', optionen: ['*The walkers changed the way they walked, and this made the movement stronger.', 'The wind was too strong that day.', 'The bridge was made of weak material.', 'Boats under the bridge made waves.'] },
    { typ: 'zahl', frage: 'How many days was the bridge open before they closed it?', antwort: 2, einheit: 'days' },
    { typ: 'offen', frage: 'Why do you think many Londoners still call it the "Wobbly Bridge"? Answer in English.', zeilen: 3, muster: 'Because the story was funny and everybody remembers it. The nickname is easy to remember and it is a good joke.', stichworte: [['because'], ['funny', 'joke', 'story', 'remember', 'famous'], ['nickname', 'name']] }
  ] });

/* ====================== Listening ====================== */
A('listening', 'listen-london', 1, { thema: 'London', titel: 'London sightseeing', art: 'Video', sprache: 'en',
  youtube: { id: 'LWcV95jZ1jk', titel: 'English – London sightseeing (A1–A2)', kanal: 'Loescher Editore', dauer: '3 Min.',
    kapitel: [[0, 'London Eye and Big Ben'], [36, 'Regent\'s Park'], [57, 'Trafalgar Square'], [77, 'Tate Modern and St Paul\'s'], [115, 'Changing of the Guard'], [135, 'Tower Bridge']],
    glossar: [['capital city', 'Hauptstadt'], ['wheel', 'Rad'], ['capsule', 'Kabine (Gondel)'], ['government', 'Regierung'], ['open-air theatre', 'Freilichttheater'],
      ['to cycle', 'Velo fahren'], ['to keep order', 'für Ordnung sorgen'], ['monument', 'Denkmal'], ['power station', 'Kraftwerk'], ['steps', 'Stufen'],
      ['the Changing of the Guard', 'die Wachablösung'], ['traffic', 'Verkehr']],
    hinweis: 'The video is short. Watch it two times. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'London is the capital city of …', optionen: ['*England and the United Kingdom.', 'England, but not of the United Kingdom.', 'Scotland and Wales.', 'Europe.'] },
    { typ: 'luecke', frage: 'The London Eye: complete the numbers.', text: 'The London Eye is {{*135|35|315}} metres high. It has {{*32|23|12}} glass capsules. It opened in March {{*2000|1999|2010}}.' },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The government meets in the Houses of Parliament.', true],
      ['You can ride your bike in Regent\'s Park.', false, 'You can\'t cycle in the parks – only the police can.'],
      ['There is an open-air theatre in Regent\'s Park.', true],
      ['The Tate Modern museum was an old power station.', true],
      ['The Changing of the Guard only takes place on Sundays.', false, 'It takes place every day at 11 a.m.'],
      ['In the Docklands there are big offices and expensive new apartments.', true]] },
    { typ: 'zuordnen', frage: 'Match the places with the facts.', paare: [
      ['London Eye', 'a big wheel with glass capsules'],
      ['Trafalgar Square', 'Nelson\'s Column is there.'],
      ['Great Russell Street', 'You can find the British Museum there.'],
      ['Millennium Bridge', 'It had to close because it was moving too much.'],
      ['St Paul\'s Cathedral', 'You can walk 530 steps up to the gallery.'],
      ['Tower Bridge', 'It opens up for big boats.']] },
    { typ: 'single', frage: 'Why did the Millennium Bridge have to close after a few days?', optionen: ['*It was moving too much.', 'There were too many tourists.', 'A boat hit the bridge.', 'It was too expensive.'] },
    { typ: 'reihenfolge', frage: 'In which order does the video show the places? Put them in the right order.', items: [
      'the London Eye', 'Big Ben and the Houses of Parliament', 'Regent\'s Park', 'Trafalgar Square', 'the Millennium Bridge and the Tate Modern', 'Buckingham Palace', 'Tower Bridge'] },
    { typ: 'luecke', frage: 'Buckingham Palace and Tower Bridge: choose the right words.', text: 'The Changing of the Guard is every day at {{*11|9|12}} a.m. It lasts about {{*40|14|4}} minutes, so come {{*early|late}}. When Tower Bridge opens, all the cars have to {{*stop|go faster}} for about {{*15|50|5}} minutes.' },
    { typ: 'single', frage: 'Who is allowed to ride in the parks to keep order?', optionen: ['*the police – sometimes on horses', 'tourists on bikes', 'children on scooters', 'nobody'] }
  ] });
A('listening', 'listen-cruise', 2, { thema: 'Life on a ship', titel: 'Feeding the world\'s biggest cruise ship', art: 'Video report', sprache: 'en',
  youtube: { id: 'm--Qk-dRRNg', titel: 'How the world\'s biggest cruise ship feeds its guests', dauer: '6 Min.',
    kapitel: [[0, 'Icon of the Seas'], [55, 'Loading the ship'], [137, 'Prep and cooking'], [210, 'Serving and waste']],
    glossar: [['deck', 'Deck (Stockwerk auf dem Schiff)'], ['crew', 'Besatzung'], ['amenity', 'Angebot, Annehmlichkeit'], ['to stock up', 'sich eindecken, Vorräte anlegen'], ['ingredients', 'Zutaten'],
      ['inventory', 'Lager, Vorrat'], ['galley', 'Schiffsküche'], ['to anticipate', 'erwarten, vorhersehen'], ['executive chef', 'Küchenchef'], ['portion', 'Portion'],
      ['waste', 'Abfall, Verschwendung'], ['to weigh', 'wägen'], ['sewage', 'Abwasser']],
    hinweis: 'Turn on the English subtitles (CC) if you need them. Watch the video once without the questions, then a second time while you answer.' },
  fragen: [
    { typ: 'single', frage: 'What is the guests\' number one priority before they decide on a holiday?', optionen: ['*They want to know what they are going to eat and drink.', 'They want to know how big the pools are.', 'They want to know the price of the cabins.', 'They want to know how fast the ship is.'] },
    { typ: 'zuordnen', frage: 'What do the numbers stand for? Match them.', paare: [
      ['7,600', 'passengers'], ['2,300', 'crew members'], ['1,300', 'staff who work with the food'], ['37', 'kitchens on the ship'], ['22', 'inventory (storage) rooms'], ['5,000', 'mini baguettes']] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The ship has 20 decks and seven pools.', true],
      ['The food comes onto the ship on deck two.', true],
      ['When something is missing at sea, the staff buy it in a supermarket.', false, 'At sea they can\'t. Once they flew a special product from Miami to the ship before it left.'],
      ['The chefs order their ingredients twice a day.', true],
      ['The menus in the main dining room are the same every day.', false, 'They change every single day.'],
      ['Food can stay on the buffet for up to four hours.', true]] },
    { typ: 'single', frage: 'What is a «galley» on a ship?', optionen: ['*a kitchen', 'a storage room', 'a restaurant for the crew', 'a long passageway'] },
    { typ: 'single', frage: 'Why do they call the main passageway on deck two «I-95»?', optionen: ['*It is named after a highway, because it goes from the front to the back of the ship.', 'Because it is 95 metres long.', 'Because 95 people work there.', 'Because it was built in 1995.'] },
    { typ: 'reihenfolge', frage: 'How does the food get to the guests? Put the steps in the right order.', items: [
      'A truck delivers the food to the ship.', 'The food goes into the inventory rooms.', 'Staff cut and prepare the ingredients in the prep kitchens.', 'The 37 kitchens cook the dishes.', 'The executive chef checks the dishes.', 'The food is served to the guests.'] },
    { typ: 'multi', frage: 'Why is food waste a problem? Choose all reasons from the video.', optionen: ['*The company pays for too many ingredients.', '*Staff work is wasted.', '*The ship has to deal with more trash.', '*Food waste can be toxic to sea animals if it is not treated.', 'The guests have to pay more money.', 'The ship becomes too heavy and slow.'] },
    { typ: 'luecke', frage: 'Complete the sentences about the buffet.', text: 'Staff {{*weigh|count|freeze}} the food before it goes out and again when it comes back. The company says it has reduced waste by {{*24|50|13}} % since 2019. It wants to reduce waste by {{*50|24|100}} % by 2025.' },
    { typ: 'single', frage: '«Our kitchen never sleeps.» What does the chef mean?', optionen: ['*People work day and night, for example in the bakery at midnight.', 'The cooks don\'t have beds on the ship.', 'The kitchen is very loud at night.', 'The guests can cook their own food at night.'] },
    { typ: 'offen', frage: 'How does weighing the food at the buffet help to reduce waste? Answer in two or three sentences in English.',
      muster: 'Staff weigh the food before it goes out and the leftovers that come back. With this data the chefs know how much food the guests really eat. So they can order and cook less and make better portions.',
      stichworte: [['weigh', 'measure'], ['leftover', 'come back', 'comes back', 'waste', 'wasted'], ['less', 'how much', 'portion', 'portions', 'order']] }
  ] });
A('listening', 'listen-rivers', 3, { thema: 'Rivers', titel: 'How rivers shape the land', art: 'Video (Crash Course Geography)', sprache: 'en', minuten: 15,
  youtube: { id: 'CDEj62HGNkk', kanal: 'Crash Course Geography', dauer: '11 Min.',
    kapitel: [[0, 'Introduction: Victoria Falls'], [60, 'Rivers of water'], [81, 'Flow of rivers'], [377, 'The middle course'], [454, 'The end of a river'], [484, 'The shape of a river'], [584, 'Conclusion']],
    glossar: [['mist', 'Gischt, Nebel'], ['erosion', 'Abtragung (von Gestein)'], ['sediment', 'Ablagerung (Sand, Kies, Schlamm)'], ['tributary', 'Nebenfluss'], ['headwaters', 'Quellgebiet'],
      ['drainage basin / watershed', 'Einzugsgebiet'], ['gradient', 'Gefälle'], ['floodplain', 'Überschwemmungsebene'], ['igneous / metamorphic rock', 'magmatisches / metamorphes Gestein'], ['to deposit', 'ablagern'],
      ['bend / meander', 'Flussbiegung / Mäander'], ['mouth (of a river)', 'Mündung']],
    hinweis: 'The speaker talks fast. Turn on the English subtitles (CC) and use the chapters. You can watch the video as often as you like.' },
  fragen: [
    { typ: 'single', frage: 'What does the name «Mosi-oa-Tunya» mean?', optionen: ['*The Smoke That Thunders', 'The Big Water', 'The River of the Queen', 'The Falling Rock'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['Victoria Falls is the largest sheet of falling water on the planet.', true],
      ['The water at Victoria Falls drops up to 108 metres.', true],
      ['The Zambezi drains into the Atlantic Ocean.', false, 'It drains into the Indian Ocean.'],
      ['The Zambezi drainage basin covers land in eight countries.', true],
      ['First order streams have many tributaries.', false, 'First order streams have no tributaries.'],
      ['Lake Chad is an example of water that does not flow into an ocean.', true]] },
    { typ: 'multi', frage: 'Where does the water of a river come from? Choose all sources the video mentions.', optionen: ['*rain', '*springs', '*lakes', '*water stored in the soil', '*aquifers deep underground', 'seawater that flows inland', 'water from factories'] },
    { typ: 'zuordnen', frage: 'Match the geography words with their meaning.', paare: [
      ['tributary', 'a small stream that feeds into a bigger river'],
      ['drainage basin', 'the whole area that a river and all its tributaries drain'],
      ['stream gradient', 'how much a river drops over a certain distance'],
      ['stream load', 'how much sediment a river can carry and dissolve'],
      ['base level', 'the lowest level a river can erode to'],
      ['distributaries', 'the many channels a river splits into near its end']] },
    { typ: 'reihenfolge', frage: 'Follow the Zambezi from its source to the sea. Put the places in the right order.', items: [
      'a peat swamp in north-west Zambia', 'the Barotse Floodplain', 'the waterfall Mosi-oa-Tunya', 'dams that make electricity for Zambia and Zimbabwe', 'many small channels (distributaries)', 'the delta at the Indian Ocean'] },
    { typ: 'kategorie', frage: 'Upper, middle or lower course? Sort the descriptions of the Zambezi.', kategorien: ['upper course', 'middle course', 'lower course'], items: [
      ['The headwaters start in an equatorial forest.', 'upper course'], ['The gradient is low and the river carries only tiny sediments.', 'upper course'],
      ['The gradient gets steeper and the river has more energy.', 'middle course'], ['The river picks up everything from sand to big boulders.', 'middle course'],
      ['The river bed is very sandy and the river becomes shallow.', 'lower course'], ['The river slows down and drops its finest sediments.', 'lower course']] },
    { typ: 'single', frage: 'Why did the waterfall Mosi-oa-Tunya form?', optionen: ['*The igneous rock of the river bed erodes more quickly than the rock around it.', 'An earthquake broke the river bed into two parts.', 'People built a dam and the water fell over it.', 'The river is very deep and fast at this place.'] },
    { typ: 'luecke', frage: 'Complete the sentences about rivers.', text: 'When two first order streams join, they create a {{*second|third|first}} order stream. A {{*steeper|flatter|wider}} gradient gives the river more speed. On the outside of a bend, the water is {{*deeper|shallower}} and {{*faster|slower}}, so it erodes more. On the inside of a bend, more sediment is {{*deposited|eroded}}.' },
    { typ: 'single', frage: 'Most rivers have a «concave profile». What does that mean?', optionen: ['*They are steep near the headwaters and get flatter towards the base level.', 'They are flat at the source and get steeper towards the sea.', 'They flow in a straight line to the sea.', 'They have the same gradient from start to end.'] },
    { typ: 'offen', frage: 'At the end of a river, the video talks about a «going out of business sediment sale». What does that mean? Name at least one landform that can form. Answer in two or three sentences in English.',
      muster: 'At its end the river slows down and drops a lot of sediment. This shapes the land one last time. Landforms like an alluvial fan, a floodplain or a delta can form.',
      stichworte: [['sediment', 'sediments'], ['slow', 'slows', 'drops', 'deposit', 'deposits'], ['delta', 'alluvial fan', 'floodplain']] }
  ] });

/* ====================== Comparatives and superlatives ====================== */
const TH_C = { titel: 'Comparatives and superlatives', bloecke: [
  { tabelle: { kopf: ['adjective', 'comparative', 'superlative'], zeilen: [
    ['short: old, long, tall', 'old**er** than', 'the old**est**'], ['-e: nice, large', 'nice**r** than', 'the nice**st**'], ['short vowel + consonant: big, hot', 'bi**gg**er than', 'the bi**gg**est'], ['-y: heavy, sunny', 'heav**ier** than', 'the heav**iest**'],
    ['long: expensive, beautiful', '**more** expensive than', 'the **most** expensive'], ['irregular: good', '**better** than', 'the **best**'], ['bad', '**worse** than', 'the **worst**'], ['far', '**further** than', 'the **furthest**']] } },
  { merke: 'Comparative + **than**: Tower Bridge is **shorter than** Westminster Bridge. Superlative with **the**: The Millennium Bridge is **the longest** bridge.' }
]};
const C = (nr, niveau, titel, fragen) => A('comparatives', `comp-${nr}`, niveau, { thema: ['', 'Comparatives', 'Spelling and irregular forms', 'Using the forms', 'Mixed practice'][niveau], titel, art: 'Exercise', theorie: TH_C, fragen });
const BR = `<svg viewBox="0 0 640 200" role="img" aria-label="Facts about four bridges"><rect width="640" height="200" rx="10" fill="#fbfaf6"/>${[['Westminster Bridge', 252, 1862], ['Golden Jubilee Bridges', 315, 2002], ['Millennium Bridge', 325, 2000], ['Tower Bridge', 244, 1894]].map(([n, l, j], k) => `<text x="20" y="${42 + k * 42}" style="font:700 15px Inter,sans-serif;fill:#111">${n}</text><rect x="230" y="${28 + k * 42}" width="${l}" height="18" rx="4" fill="${['#3f9a52', '#9aa1ab', '#e0a800', '#d42a1f'][k]}"/><text x="${238 + l}" y="${42 + k * 42}" style="font:600 13px Inter,sans-serif;fill:#111">${l} m · ${j}</text>`).join('')}</svg>`;
C(1, 1, 'Long, longer …', [
  { typ: 'tabelle', frage: 'Write the comparative forms.', kopf: ['adjective', 'comparative'], zeilen: [['long', '[[longer]]'], ['short', '[[shorter]]'], ['old', '[[older]]'], ['young', '[[younger]]'], ['cheap', '[[cheaper]]'], ['tall', '[[taller]]']] },
  { typ: 'single', frage: 'Which sentence is correct?', optionen: ['*The Matterhorn is higher than the Uetliberg.', 'The Matterhorn is higher then the Uetliberg.', 'The Matterhorn is more high than the Uetliberg.', 'The Matterhorn is high than the Uetliberg.'] }
]);
C(2, 1, 'Bridges compared', [
  { typ: 'rf', frage: 'Look at the facts. True or false?', svg: BR, aussagen: [['Westminster Bridge is older than Tower Bridge.', true], ['The Golden Jubilee Bridges are longer than the Millennium Bridge.', false, 'The Millennium Bridge is longer (325 m).'], ['Tower Bridge is the shortest bridge.', true], ['The Millennium Bridge is the oldest bridge.', false, 'Westminster Bridge is the oldest.']] },
  { typ: 'luecke', frage: 'Choose the right words.', text: 'Tower Bridge is {{*older|newer}} than the Millennium Bridge. The Millennium Bridge is the {{*longest|shortest}} bridge. Westminster Bridge is {{*longer|shorter}} than Tower Bridge.' }
]);
C(3, 1, '-er or more?', [
  { typ: 'kategorie', frage: '-er or more?', kategorien: ['-er (taller)', 'more (more expensive)'], items: [['small', '-er (taller)'], ['expensive', 'more (more expensive)'], ['cold', '-er (taller)'], ['interesting', 'more (more expensive)'], ['high', '-er (taller)'], ['beautiful', 'more (more expensive)'], ['dangerous', 'more (more expensive)'], ['warm', '-er (taller)']] },
  { typ: 'luecke', frage: 'Complete with the comparative.', text: 'A ferry is {{*slower|more slow}} than a plane. A trip to New York is {{*more expensive|expensiver}} than a trip to Paris. Is maths {{*more interesting|interestinger}} than English?' }
]);
C(4, 2, 'Spelling rules', [
  { typ: 'tabelle', frage: 'Write the comparative and superlative forms.', kopf: ['adjective', 'comparative', 'superlative'], zeilen: [['big', '[[bigger]]', '[[the biggest/biggest]]'], ['nice', '[[nicer]]', '[[the nicest/nicest]]'], ['heavy', '[[heavier]]', '[[the heaviest/heaviest]]'], ['hot', '[[hotter]]', '[[the hottest/hottest]]'], ['sunny', '[[sunnier]]', '[[the sunniest/sunniest]]']] },
  { typ: 'kategorie', frage: 'Which spelling rule is it?', kategorien: ['double the consonant', 'y → i', 'just add -r / -st'], items: [['thin – thinner', 'double the consonant'], ['easy – easier', 'y → i'], ['large – larger', 'just add -r / -st'], ['wet – wetter', 'double the consonant'], ['happy – happiest', 'y → i'], ['safe – safest', 'just add -r / -st']] }
]);
C(5, 2, 'Good, better, best', [
  { typ: 'tabelle', frage: 'Complete the irregular forms.', kopf: ['adjective', 'comparative', 'superlative'], zeilen: [['good', '[[better]]', '[[the best/best]]'], ['bad', '[[worse]]', '[[the worst/worst]]'], ['far', '[[further/farther]]', '[[the furthest/furthest/the farthest/farthest]]']] },
  { typ: 'luecke', frage: 'Choose the right form.', text: 'My English mark is {{*better|gooder|best}} than last time. This is the {{*worst|baddest|worse}} film I have ever seen! The hotel in Tenerife is {{*further|farer|furthest}} from the beach than the hotel in Majorca. Pizza is the {{*best|better|goodest}} food in the world!' }
]);
const HOTEL = `<svg viewBox="0 0 640 180" role="img" aria-label="Facts about three hotels"><rect width="640" height="180" rx="10" fill="#fbfaf6"/>${[['Ibiza', '322 rooms', '35 km to airport', '800 m to beach', '★★★★'], ['Majorca', '55 rooms', '12 km to airport', '200 m to beach', '★★'], ['Tenerife', '70 rooms', '20 km to airport', '2 km to beach', '★★★']].map((h, k) => `<rect x="${16 + k * 208}" y="14" width="196" height="152" rx="8" fill="#fff" stroke="#111" stroke-width="2"/>${h.map((t, i) => `<text x="${114 + k * 208}" y="${44 + i * 28}" text-anchor="middle" style="font:${i ? 500 : 800} ${i ? 14 : 18}px Inter,sans-serif;fill:${i === 4 ? '#c99700' : '#111'}">${t}</text>`).join('')}`).join('')}</svg>`;
C(6, 2, 'Three hotels', [
  { typ: 'luecke', frage: 'Look at the facts and complete the sentences.', svg: HOTEL, text: 'The hotel in Ibiza is the {{*biggest|smallest}}. The hotel in Majorca is {{*nearer to|further from}} the beach than the hotel in Ibiza. The hotel in Tenerife is the {{*furthest from|nearest to}} the beach. The hotel in Majorca is {{*cheaper|more expensive}} than the hotel in Ibiza. The hotel in Ibiza is the {{*most expensive|cheapest}}.' },
  { typ: 'single', frage: 'You want to be near the airport and the beach. Which hotel is the best for you?', optionen: ['*Majorca', 'Ibiza', 'Tenerife'] }
]);
C(7, 3, 'The mistake hunter', [
  { typ: 'fehlersuche', frage: 'There are 6 mistakes in this text. Click on them.', text: 'Zurich is [[more big>bigger]] than Berne, but Berne is the capital. The Matterhorn is not the [[higher>highest]] mountain in Switzerland – the Dufourspitze is. For me, Lucerne is the most [[beautifullest>beautiful]] city. Trains are [[more fast>faster]] than buses, but buses are often [[more cheap>cheaper]]. Winter in Arosa is colder [[then>than]] winter in Lugano.' },
  { typ: 'single', frage: 'Which sentence is correct?', optionen: ['*This is the most interesting book I have ever read.', 'This is the interestingest book I have ever read.', 'This is the more interesting book I have ever read.', 'This is most interesting book I have ever read.'] }
]);
C(8, 3, 'Write the forms', [
  { typ: 'luecke', frage: 'Write the correct form of the adjective in brackets.', text: 'Mount Everest is [[higher]] (high) than the Matterhorn. The Nile is the [[longest]] (long) river in the world. My suitcase is [[heavier]] (heavy) than yours. Flying is [[safer]] (safe) than driving. Is this the [[most dangerous]] (dangerous) bridge in the world? Today is the [[hottest]] (hot) day of the year.' },
  { typ: 'markieren', frage: 'Click on all comparatives and superlatives in the text.', hinweis: 'There are 6.', text: 'The Golden Gate Bridge is one of the [[most]] famous bridges in the world. It is [[longer]] than Tower Bridge and much [[higher]]. For many years it was the [[longest]] suspension bridge on Earth. Today there are [[bigger]] bridges, but many people think it is still the [[most]] beautiful one.' }
]);
C(9, 3, 'Who is who?', [
  { typ: 'tabelle', frage: 'Read the clues and complete the table. Clues: Lara is the oldest. Ben is younger than Sara. Sara is 14. Ben is the tallest. Lara is shorter than Sara.', kopf: ['', 'Lara', 'Sara', 'Ben'], zeilen: [['age (13, 14 or 15)', '[[15]]', '14', '[[13]]'], ['height (1.55 m, 1.60 m or 1.72 m)', '[[1.55 m/1.55/1,55]]', '[[1.60 m/1.60/1,60/1.6]]', '[[1.72 m/1.72/1,72]]']] },
  { typ: 'luecke', frage: 'Complete the sentences about Lara, Sara and Ben.', text: 'Ben is the {{*youngest|oldest}}. Sara is {{*taller|shorter}} than Lara. Lara is the {{*shortest|tallest}} of the three.' }
]);
C(10, 4, 'Swiss records', [
  { typ: 'luecke', frage: 'Write comparatives or superlatives. Use the adjectives in brackets.', text: 'The Gotthard Base Tunnel is the [[longest]] (long) railway tunnel in the world. The Rhine Falls are the [[biggest/largest]] (big) waterfalls in Europe. Lake Geneva is [[bigger/larger]] (big) than Lake Zurich. Is Zurich [[more expensive]] (expensive) than London? Jungfraujoch is the [[highest]] (high) railway station in Europe.' },
  { typ: 'rf', frage: 'True or false? Think!', aussagen: [['"Better" is the comparative of "good".', true], ['"Most" is used with short adjectives like "cold".', false, 'Short adjectives get -est: the coldest.'], ['After a comparative we use "than", not "then".', true]] }
]);
C(11, 4, 'As … as', [
  { typ: 'single', frage: 'Zoe is 165 cm tall. Mia is 165 cm tall, too. Which sentence is right?', optionen: ['*Zoe is as tall as Mia.', 'Zoe is taller than Mia.', 'Zoe is not as tall as Mia.', 'Zoe is the tallest.'] },
  { typ: 'kategorie', frage: 'Do the sentences mean the same as "A ferry is slower than a train"?', kategorien: ['same meaning', 'different meaning'], items: [['A ferry is not as fast as a train.', 'same meaning'], ['A train is faster than a ferry.', 'same meaning'], ['A ferry is as fast as a train.', 'different meaning'], ['A train is slower than a ferry.', 'different meaning'], ['A train is not as slow as a ferry.', 'same meaning']] },
  { typ: 'luecke', frage: 'Complete with "as", "than" or "the".', text: 'My brother is not as old {{*as|than}} me. Berne is smaller {{*than|as}} Zurich. Which is {{*the|a}} most expensive hotel?' }
]);
C(12, 4, 'Your opinion', [
  { typ: 'offen', frage: 'Compare two ways of travelling across water (e.g. ferry, bridge, tunnel, plane). Write at least three sentences with comparatives and one with a superlative.', zeilen: 5, muster: 'A ferry is slower than a plane, but it is more comfortable. A tunnel is faster than a ferry. A bridge is more beautiful than a tunnel. For me, the ferry is the best way to travel because you can go outside.', stichworte: [['than'], ['more', 'er '], ['the best', 'the most', 'est']] },
  { typ: 'reihenfolge', frage: 'Put the words in the right order to make a sentence.', items: ['The', 'Channel Tunnel', 'is', 'faster', 'than', 'the', 'ferry.'] }
]);

/* ====================== Giving and understanding directions ====================== */
const TH_D = { titel: 'Giving directions', bloecke: [
  { tabelle: { kopf: ['English', 'Deutsch'], zeilen: [['go straight on', 'geradeaus gehen'], ['turn left / turn right', 'links / rechts abbiegen'], ['go over the bridge', 'über die Brücke gehen'], ['at the traffic lights', 'an der Ampel'], ['at the zebra crossing', 'beim Fussgängerstreifen'], ['on the corner', 'an der Ecke'], ['take the first street on the left', 'die erste Strasse links nehmen'], ['It\'s on your right.', 'Es ist auf deiner rechten Seite.']] } }
]};
function stadt() {
  const geb = (x, y, w, h, n, f = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f}" stroke="#111" stroke-width="2"/>${T(x + w / 2, y + h / 2 + 5, n, 'font-size:14px;font-weight:700;fill:#111')}`;
  return `<svg viewBox="0 0 640 450" role="img" aria-label="Map of a town">
    <rect width="640" height="450" rx="10" fill="#efece4"/>
    <rect y="0" width="640" height="40" fill="#cfe3c4"/><path d="M0 40h640v48H0z" fill="#7fb3e0"/><path d="M20 62q20-6 40 0t40 0M420 70q20-6 40 0t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
    ${T(560, 70, 'River', 'font-size:13px;font-style:italic;fill:#fff')}
    <rect x="270" y="4" width="120" height="32" rx="4" fill="#d8c9a3" stroke="#111" stroke-width="2"/>${T(330, 26, 'Castle', 'font-size:14px;font-weight:700')}
    <g fill="#d9d4c7"><rect y="100" width="640" height="20"/><rect y="220" width="640" height="20"/><rect x="140" y="100" width="20" height="285"/><rect x="320" y="36" width="20" height="349"/><rect x="490" y="100" width="20" height="350"/></g>
    <rect x="316" y="38" width="28" height="52" fill="#b7b1a3" stroke="#111" stroke-width="2"/>${T(372, 60, 'bridge', 'font-size:11px;fill:#111', 'start')}
    ${[0, 1, 2, 3, 4].map(k => `<rect x="${232 + k * 0}" y="${221 + k * 4}" width="18" height="2.4" fill="#fff"/>`).join('')}
    ${T(80, 114, 'River Road', 'font-size:11px;fill:#555')}${T(420, 234, 'High Street', 'font-size:11px;fill:#555')}${T(600, 234, 'High Street', 'font-size:11px;fill:#555')}
    <text x="154" y="330" transform="rotate(-90 154 330)" style="font:11px Inter,sans-serif;fill:#555">Station Road</text><text x="334" y="330" transform="rotate(-90 334 330)" style="font:11px Inter,sans-serif;fill:#555">Market Street</text><text x="504" y="330" transform="rotate(-90 504 330)" style="font:11px Inter,sans-serif;fill:#555">Park Lane</text>
    ${geb(20, 130, 110, 80, 'Bank')}${geb(170, 130, 140, 80, 'Museum')}${geb(350, 130, 130, 80, 'Café')}${geb(520, 130, 110, 80, 'Hotel')}
    ${geb(20, 250, 110, 110, 'Supermarket')}${geb(170, 250, 140, 110, 'Cinema')}${geb(350, 250, 130, 110, 'Post office')}
    <rect x="520" y="250" width="110" height="190" rx="6" fill="#bfe0b0" stroke="#111" stroke-width="2"/>${[[545, 290], [600, 300], [560, 360], [610, 400], [545, 415]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#3f9a52"/>`).join('')}${T(575, 340, 'Park', 'font-size:14px;font-weight:700')}
    ${geb(350, 380, 130, 60, 'Library')}${geb(40, 392, 230, 48, 'Station', '#f6e2a0')}
    <g>${[[312, 214], [346, 214], [312, 246], [346, 246]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 9}" width="8" height="18" rx="2" fill="#111"/><circle cx="${x}" cy="${y - 4}" r="2.3" fill="#d42a1f"/><circle cx="${x}" cy="${y + 4}" r="2.3" fill="#3f9a52"/>`).join('')}</g>
    <circle cx="150" cy="384" r="9" fill="#d42a1f" stroke="#fff" stroke-width="2"/>${T(170, 380, 'You are here', 'font-size:11px;font-weight:700;fill:#d42a1f', 'start')}
  </svg>`;
}
function kreuzung() {
  return `<svg viewBox="0 0 640 360" role="img" aria-label="A crossroads"><rect width="640" height="360" rx="10" fill="#efece4"/>
    <rect y="150" width="640" height="60" fill="#c9c3b5"/><rect x="290" y="0" width="60" height="360" fill="#d9d4c7"/><path d="M0 180h640" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${140}" y="${152 + k * 10}" width="40" height="6" fill="#fff"/>`).join('')}
    <rect x="356" y="104" width="12" height="40" rx="3" fill="#111"/><circle cx="362" cy="114" r="4" fill="#d42a1f"/><circle cx="362" cy="124" r="4" fill="#e0a800"/><circle cx="362" cy="134" r="4" fill="#3f9a52"/>
    <rect x="40" y="30" width="200" height="100" rx="6" fill="#fff" stroke="#111" stroke-width="2"/><rect x="400" y="230" width="200" height="100" rx="6" fill="#fff" stroke="#111" stroke-width="2"/>
  </svg>`;
}
const D = (nr, niveau, titel, rest) => A('directions', `dir-${nr}`, niveau, { thema: ['', 'Words for directions', 'Follow the directions', 'Give directions'][niveau], titel, art: 'Exercise', theorie: TH_D, ...rest });
D(1, 1, 'At the crossroads', { fragen: [
  { typ: 'platzieren', frage: 'Put the words in the right place.', breit: true, bild: kreuzung(), ziele: [{ name: 'main road', x: 72, y: 50 }, { name: 'side road', x: 50, y: 85 }, { name: 'zebra crossing', x: 25, y: 50 }, { name: 'traffic lights', x: 58, y: 34 }, { name: 'corner', x: 39, y: 38, s: 'l' }] },
  { typ: 'zuordnen', frage: 'What does it mean in German?', paare: [['go straight on', 'geradeaus gehen'], ['turn left', 'links abbiegen'], ['turn right', 'rechts abbiegen'], ['go over the bridge', 'über die Brücke gehen'], ['on the corner', 'an der Ecke']] }
] });
D(2, 1, 'Which way?', { fragen: [
  { typ: 'kategorie', frage: 'Which arrow fits?', kategorien: ['⬆ go straight on', '⬅ turn left', '➡ turn right'], items: [['Don\'t turn, just keep walking.', '⬆ go straight on'], ['Take the first street on the left.', '⬅ turn left'], ['Turn right at the traffic lights.', '➡ turn right'], ['Go straight on to the end of the road.', '⬆ go straight on'], ['It\'s the second street on the right.', '➡ turn right'], ['Turn left after the bridge.', '⬅ turn left']] },
  { typ: 'luecke', frage: 'Complete the directions.', text: 'Go {{*straight|right|left}} on. Turn left {{*at|on|in}} the traffic lights. The bank is {{*on|in|at}} your right. Go {{*over|on|at}} the bridge.' }
] });
D(3, 2, 'Listen and follow', { sprache: 'en', sprecher: { A: 'Woman', B: 'Man', C: 'Girl' },
  text: [['A', 'Directions number one. Go straight on up Station Road. At High Street, turn right. Go straight on to the traffic lights. Turn left into Market Street. It\'s on your left.'],
    ['B', 'Directions number two. Walk up Station Road and turn right into High Street. Go past the traffic lights and take the next street on the right. That\'s Park Lane. It\'s on your right.'],
    ['C', 'Directions number three. Go straight on up Station Road, across High Street, to the end of the road. Turn right into River Road. Take the first street on the left and go over the bridge. It\'s in front of you.']],
  fragen: [
    { typ: 'single', frage: 'Look at the map. You start at the station. Where do you end up after directions 1?', svg: stadt(), svgBreit: true, optionen: ['*at the museum', 'at the cinema', 'at the café', 'at the bank'] },
    { typ: 'single', frage: 'Where do you end up after directions 2?', optionen: ['*at the post office', 'at the park', 'at the library', 'at the hotel'] },
    { typ: 'single', frage: 'Where do you end up after directions 3?', optionen: ['*at the castle', 'at the café', 'at the hotel', 'at the bank'] }
  ] });
D(4, 2, 'Read and find the way', { fragen: [
  { typ: 'single', frage: 'You are at the station. Read the directions: "Go up Station Road and turn left into High Street. It\'s on your right." Where are you?', svg: stadt(), svgBreit: true, optionen: ['*at the bank', 'at the supermarket', 'at the museum', 'at the cinema'] },
  { typ: 'single', frage: '"Go up Station Road and turn right into High Street. Go straight on over the crossroads at the traffic lights. It\'s on your left." Where are you?', optionen: ['*at the café', 'at the post office', 'at the museum', 'at the hotel'] },
  { typ: 'reihenfolge', frage: 'Put the directions from the station to the hotel in the right order.', items: ['Go straight on up Station Road.', 'Turn right into High Street.', 'Go past the traffic lights.', 'Turn left into Park Lane.', 'The hotel is on your right.'] }
] });
D(5, 3, 'Write the directions', { fragen: [
  { typ: 'luecke', frage: 'You are at the station. Complete the directions to the library.', svg: stadt(), svgBreit: true, text: 'Go up Station Road and turn {{*right|left}} into High Street. At the traffic lights, turn {{*right|left}} into Market Street. Go {{*straight on|over the bridge}} to the end of the street. The library is on your {{*left|right}}.' },
  { typ: 'offen', frage: 'A tourist is at the café and wants to go to the cinema. Write the directions in English.', zeilen: 4, muster: 'Walk along High Street to the traffic lights. Cross Market Street and go straight on. The cinema is on your left, on the other side of the road. You can cross High Street at the zebra crossing.', stichworte: [['go', 'walk'], ['traffic lights', 'crossroads', 'zebra crossing', 'market street'], ['left', 'right'], ['high street', 'straight on']] }
] });
D(6, 3, 'Lost on the phone', { sprache: 'en', sprecher: { A: 'Lena', B: 'Tom' },
  text: [['A', 'Hi Tom, it\'s Lena. I\'m at the cinema, but where are you?'],
    ['B', 'I\'m in front of the museum. I thought we wanted to meet here!'],
    ['A', 'No, at the cinema! But never mind. Is the museum far from here?'],
    ['B', 'No, I think it\'s very near. Can you see a zebra crossing?'],
    ['A', 'Yes, there\'s one on High Street, next to the cinema.'],
    ['B', 'Great. Go over the zebra crossing. Then you\'re on my side of the road. Can you see a big building with columns?'],
    ['A', 'Oh yes, I can see it now! And I can see you, too. You\'ve got a red jacket on!'],
    ['B', 'That\'s right. Come over here and then we can go to the café together. It\'s just across Market Street.'],
    ['A', 'OK, I\'m coming. See you in a minute!']],
  fragen: [
    { typ: 'single', frage: 'Where is Lena at the beginning?', svg: stadt(), svgBreit: true, optionen: ['*in front of the cinema', 'in front of the museum', 'at the café', 'at the station'] },
    { typ: 'single', frage: 'Where is Tom?', optionen: ['*in front of the museum', 'at the cinema', 'at the bank', 'at the castle'] },
    { typ: 'single', frage: 'How does Lena get to Tom?', optionen: ['*She goes over the zebra crossing.', 'She goes over the bridge.', 'She turns left at the traffic lights.', 'She takes the bus.'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [['Tom is wearing a red jacket.', true], ['They want to meet at the castle.', false, 'They want to go to the café together.'], ['The café is across Market Street from the museum.', true]] }
  ] });

/* ====================== Vocabulary (Seite 40) ====================== */
const VOC = [
  ['flow', 'fliessen', 'Does the Thames flow through Oxford?', 'Exposure'], ['famous', 'berühmt', 'Oxford University is very famous.', 'Exposure'], ['surprising', 'überraschend', 'The information was a bit surprising.', 'Exposure'],
  ['immediately', 'sofort', 'They immediately closed the bridge.', 'Exposure'], ['knock down', 'abreissen', 'They knocked the bridge down because it was too old.', 'Exposure'], ['arch', 'Bogen', 'An arch has a rounded top.', 'Exposure'],
  ['be afraid of', 'Angst haben vor', 'Alex is afraid of a lot of things!', 'Your task'], ['seasick', 'seekrank', 'A lot of people are seasick on boats when the weather is bad.', 'Your task'], ['ferry', 'Fähre', 'The ferry crosses the lake many times a day.', 'Your task'],
  ['get stuck', 'stecken bleiben', 'A lot of cars can get stuck in a tunnel if one car stops.', 'Your task'], ['be bored', 'sich langweilen', 'Alex is always bored on planes.', 'Your task'], ['crash', 'abstürzen', 'Planes don\'t crash very often.', 'Your task'],
  ['be afraid of heights', 'Höhenangst haben', 'You can\'t be a mountain guide if you\'re afraid of heights.', 'Your task'], ['accident', 'Unfall', 'There was an accident in the tunnel yesterday.', 'Your task'], ['lose', 'verlieren', 'Be careful! Don\'t lose your passport.', 'Your task'],
  ['luggage', 'Gepäck', 'How much luggage have you got?', 'Your task'], ['fear', 'Angst', 'Acrophobia is the fear of heights.', 'Your task'], ['dangerous', 'gefährlich', 'Some people think that cable cars are dangerous.', 'Your task'],
  ['fire', 'Feuer', 'The man smoked in bed, and then the fire alarm rang.', 'Your task'], ['case', 'Fall', 'There was one case of seasickness on the ferry.', 'Your task'],
  ['cheap', 'billig', 'The ticket was cheap, only £20.', 'Focus on language'], ['heavy', 'schwer', 'This bag is 30 kilos, that\'s too heavy for me.', 'Focus on language'], ['expensive', 'teuer', 'Hotel rooms in London are very expensive now.', 'Focus on language'],
  ['huge', 'riesengross', 'The Golden Gate Bridge is huge.', 'Life\'s stories'], ['break – broke – broken', 'kaputtgehen', 'A lot of the cables broke when the bridge collapsed.', 'Life\'s stories'], ['stand up – stood up – stood up', 'aufstehen', 'He stood up and looked at the chaos around him.', 'Life\'s stories'],
  ['stumble', 'stolpern', 'Be careful! Don\'t stumble on those stones.', 'Life\'s stories'], ['further', 'weiter', 'This hotel is further from the beach than the other hotel.', 'Focus on language'],
  ['be worried', 'sich Sorgen machen', 'She\'s very worried about the trip through the tunnel.', 'Focus on skills'], ['ever', 'jemals', 'Have you ever travelled under the sea?', 'Focus on skills'], ['prepare', 'vorbereiten', 'I must prepare my luggage this evening.', 'Focus on skills'],
  ['advise', 'beraten', 'Ask Charlie, he can advise you.', 'Focus on skills'], ['Don\'t worry!', 'Keine Sorge!', 'Don\'t worry! It isn\'t dangerous.', 'Focus on skills'], ['safe', 'sicher', 'Statistics show that air travel is very safe.', 'Focus on skills']
];
u3.unterkapitel.find(u => u.id === 'vocabulary').einleitung = { titel: 'Vocabulary Unit 3 (Course Book p. 40)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['English', 'Deutsch', 'Example'], zeilen: VOC.map(([e, d, b]) => [`**${e}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulary', `voc-${nr}`, niveau, { thema: ['', 'Words and meanings', 'Words in sentences', 'Write the words'][niveau], titel, art: 'Vocabulary', fragen });
V(1, 1, 'Match the words (1)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['famous', 'berühmt'], ['ferry', 'Fähre'], ['luggage', 'Gepäck'], ['accident', 'Unfall'], ['cheap', 'billig'], ['expensive', 'teuer'], ['heavy', 'schwer'], ['dangerous', 'gefährlich']] },
  { typ: 'kategorie', frage: 'Noun, verb or adjective?', kategorien: ['noun', 'verb', 'adjective'], items: [['ferry', 'noun'], ['lose', 'verb'], ['seasick', 'adjective'], ['luggage', 'noun'], ['prepare', 'verb'], ['huge', 'adjective'], ['fear', 'noun'], ['stumble', 'verb']] }
]);
V(2, 1, 'Match the words (2)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['immediately', 'sofort'], ['get stuck', 'stecken bleiben'], ['be bored', 'sich langweilen'], ['crash', 'abstürzen'], ['huge', 'riesengross'], ['stand up', 'aufstehen'], ['ever', 'jemals'], ['safe', 'sicher']] },
  { typ: 'single', frage: 'What is the opposite of "dangerous"?', optionen: ['*safe', 'huge', 'heavy', 'famous'] }
]);
V(3, 2, 'Words in sentences', [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'Be careful! Don\'t {{*lose|flow|crash}} your passport. A lot of people are {{*seasick|famous|cheap}} on boats when the weather is bad. Planes don\'t {{*crash|stumble|prepare}} very often. How much {{*luggage|fear|case}} have you got? Have you {{*ever|immediately|further}} travelled under the sea?' },
  { typ: 'luecke', frage: 'Choose the right word.', text: 'The ticket was {{*cheap|heavy|huge}}, only £20. They {{*knocked|stood|broke}} the bridge down because it was too old. You can\'t be a mountain guide if you\'re afraid of {{*heights|accidents|ferries}}. She\'s very {{*worried|bored|safe}} about the trip through the tunnel.' }
]);
V(4, 3, 'Write the words', [
  { typ: 'tabelle', frage: 'Write the English words.', kopf: ['Deutsch', 'English'], zeilen: [['Fähre', '[[ferry]]'], ['Gepäck', '[[luggage]]'], ['gefährlich', '[[dangerous]]'], ['verlieren', '[[lose]]'], ['berühmt', '[[famous]]'], ['teuer', '[[expensive]]'], ['Unfall', '[[accident]]'], ['vorbereiten', '[[prepare]]']] },
  { typ: 'luecke', frage: 'Write the missing words. The first letter is given.', text: 'The Golden Gate Bridge is h[[uge]]. Statistics show that air travel is very s[[afe]]. Ask Charlie, he can a[[dvise]] you. A lot of the cables b[[roke]] when the bridge collapsed. This hotel is f[[urther]] from the beach than the other hotel.' }
]);
})();
