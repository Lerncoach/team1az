/* ZoPAmP – English › U6 Enjoy your meal (Voices Basic 1, Unit 6)
   Eigene Lese- und Hörtexte zum Thema Food. Hörtexte werden vom Browser auf Englisch vorgelesen. */
(() => {
const en = window.ZOPAMP_FAECHER.find(f => f.id === 'english');
const u6 = en.themen.find(t => t.id === 'u6');
const N3 = ['Einstieg', 'Mittel', 'Anspruchsvoll'], N4 = ['Einstieg', 'Mittel', 'Fortgeschritten', 'Anspruchsvoll'];
u6.unterkapitel = [
  { id: 'reading', titel: 'Reading', niveaus: N3, aufgaben: [] },
  { id: 'listening', titel: 'Listening', niveaus: N3, aufgaben: [] },
  { id: 'countables', titel: 'Countables and uncountables', niveaus: N4, aufgaben: [] },
  { id: 'restaurant', titel: 'Ordering food and drinks in a restaurant', niveaus: N3, aufgaben: [] },
  { id: 'vocabulary', titel: 'Vocabulary', niveaus: N3, aufgaben: [] }
];
const A = (ordner, id, niveau, rest) => window.ZOPAMP_AUFGABE({ id: `en-u6-${id}`, fach: 'english', kapitel: `u6/${ordner}`, niveau, ...rest });

/* ====================== Reading ====================== */
A('reading', 'read-1', 1, { thema: 'Breakfast', titel: 'Breakfast around the world', art: 'Profiles',
  lesetext: { titel: 'Breakfast around the world', untertitel: 'Four teenagers tell us what they eat in the morning', absaetze: [
    'Yuki, 13, Japan – For breakfast, I usually have rice, miso soup and a piece of grilled fish. Sometimes we have a little salad, too. I drink green tea. My friends think bread is a snack, not breakfast!',
    'Oliver, 14, England – On school days I just have a bowl of cereal with milk and a glass of orange juice. But on Sundays my dad cooks a "full English breakfast": eggs, bacon, sausages, beans, tomatoes, mushrooms and toast. It\'s delicious, but it\'s not very healthy!',
    'Sofía, 12, Mexico – My favourite breakfast is huevos rancheros. That\'s fried eggs on tortillas with a spicy tomato sauce. We also eat a lot of fruit – mango, papaya and pineapple. I drink hot chocolate.',
    'Nina, 14, Switzerland – I love Birchermüesli. It\'s oats, yoghurt, grated apple, nuts and a few berries. A Swiss doctor, Maximilian Bircher-Benner, invented it in Zurich more than 100 years ago. When I\'m in a hurry, I only eat a slice of bread with butter and jam.'
  ], glossar: [['grilled', 'gegrillt'], ['bowl', 'Schüssel'], ['mushrooms', 'Pilze'], ['oats', 'Haferflocken'], ['grated', 'gerieben'], ['in a hurry', 'in Eile']] },
  fragen: [
    { typ: 'kategorie', frage: 'Who eats it?', kategorien: ['Yuki', 'Oliver', 'Sofía', 'Nina'], items: [['rice and miso soup', 'Yuki'], ['cereal with milk', 'Oliver'], ['eggs with spicy tomato sauce', 'Sofía'], ['oats, yoghurt and apple', 'Nina'], ['bacon and sausages', 'Oliver'], ['mango and papaya', 'Sofía']] },
    { typ: 'zuordnen', frage: 'What do they drink?', paare: [['Yuki', 'green tea'], ['Oliver', 'orange juice'], ['Sofía', 'hot chocolate']] },
    { typ: 'rf', frage: 'True or false?', aussagen: [['Yuki\'s friends eat bread for breakfast.', false, 'They think bread is a snack.'], ['Oliver\'s dad cooks a big breakfast on Sundays.', true], ['A Swiss doctor invented Birchermüesli.', true], ['Oliver thinks the full English breakfast is very healthy.', false, 'He says it is not very healthy.']] },
    { typ: 'single', frage: 'What does Nina eat when she is in a hurry?', optionen: ['*bread with butter and jam', 'Birchermüesli', 'cereal', 'nothing'] },
    { typ: 'offen', frage: 'And you? What do you usually eat and drink for breakfast? Write two sentences in English.', zeilen: 3, muster: 'I usually eat a slice of bread with honey. I drink a glass of milk or a cup of tea.', stichworte: [['eat', 'have'], ['drink'], ['bread', 'cereal', 'müesli', 'muesli', 'egg', 'fruit', 'yoghurt', 'milk', 'tea', 'juice', 'cocoa', 'chocolate', 'coffee', 'nothing']] }
  ] });
const PYR = `<svg viewBox="0 0 640 330" role="img" aria-label="The Swiss food pyramid">
  <rect width="640" height="330" rx="10" fill="#fbfaf6"/>
  ${[['sweets, salty snacks', '#d42a1f', 'a little'], ['oil, fat, nuts', '#e86a1a', 'every day, a little'], ['milk, meat, fish, eggs', '#e0a800', '3 + 1 portions'], ['bread, potatoes, rice, pasta', '#c99700', '3 portions'], ['fruit and vegetables', '#3f9a52', '5 portions'], ['water, tea', '#7fb3e0', '1 – 2 litres']].map(([n, c], k) => { const y = 20 + k * 50, h = 46, w1 = 60 + k * 80, w2 = 60 + (k + 1) * 80; return `<path d="M${320 - w1 / 2} ${y}h${w1}l${(w2 - w1) / 2} ${h}h-${w2}z" fill="${c}"/><text x="320" y="${y + 29}" text-anchor="middle" style="font:700 ${k ? 13 : 11}px Inter,sans-serif;fill:#fff">${k ? n : 'sweets'}</text>`; }).join('')}
</svg>`;
A('reading', 'read-2', 2, { thema: 'Healthy food', titel: 'How to read the food pyramid', art: 'Information text',
  lesetext: { titel: 'How to read the food pyramid', untertitel: 'Healthy eating made easy', absaetze: [
    'Do you know the food pyramid? It shows how much you should eat and drink from each food group every day. The rule is simple: the bigger the part of the pyramid, the more you should eat or drink of it.',
    'At the bottom of the pyramid are drinks. Your body needs one to two litres every day. The best drinks are water and tea without sugar. Soft drinks are not on this level – they have a lot of sugar.',
    'The next level is fruit and vegetables. You should eat five portions every day, for example three portions of vegetables and two portions of fruit. A portion is about as much as fits into your hand.',
    'Above that are bread, potatoes, rice and pasta. They give you energy, so you should eat three portions a day. Then come milk products like cheese and yoghurt (three portions a day), and meat, fish, eggs or tofu (one portion a day).',
    'Near the top are oil, butter and nuts. You need a little of them every day, but not too much. And at the very top? Sweets, chocolate, crisps and soft drinks. You don\'t need them, but you can eat a little now and then. Enjoy them – just don\'t eat too many!'
  ], glossar: [['food group', 'Lebensmittelgruppe'], ['level', 'Stufe'], ['soft drink', 'Süssgetränk'], ['portion', 'Portion'], ['now and then', 'ab und zu']] },
  fragen: [
    { typ: 'tabelle', frage: 'Complete the table with the numbers from the text.', svg: PYR, kopf: ['food group', 'how much per day?'], zeilen: [['drinks', '[[1–2 litres/1-2 litres/1-2/1 to 2 litres/1–2]]'], ['fruit and vegetables', '[[5 portions/5/five portions/five]]'], ['bread, potatoes, rice, pasta', '[[3 portions/3/three portions/three]]'], ['meat, fish, eggs or tofu', '[[1 portion/1/one portion/one]]']] },
    { typ: 'kategorie', frage: 'Where in the pyramid is it?', kategorien: ['bottom (a lot)', 'middle', 'top (only a little)'], items: [['water', 'bottom (a lot)'], ['tea without sugar', 'bottom (a lot)'], ['pasta', 'middle'], ['yoghurt', 'middle'], ['crisps', 'top (only a little)'], ['chocolate', 'top (only a little)']] },
    { typ: 'single', frage: 'How big is one portion of fruit or vegetables?', optionen: ['*about as much as fits into your hand', 'one kilo', 'one plate', 'one piece only'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [['Soft drinks are at the bottom of the pyramid.', false, 'They are at the top – they have a lot of sugar.'], ['You need a little oil every day.', true], ['You should never eat sweets.', false, 'You can eat a little now and then.']] },
    { typ: 'offen', frage: 'Look at the pyramid. What should you eat more of, and what should you eat less of? Write two sentences in English.', zeilen: 3, muster: 'I should eat more vegetables and drink more water. I should eat fewer sweets and less chocolate.', stichworte: [['should'], ['more'], ['less', 'fewer']] }
  ] });
A('reading', 'read-3', 3, { thema: 'Where food comes from', titel: 'The long journey of a banana', art: 'Report',
  lesetext: { titel: 'The long journey of a banana', untertitel: 'From a farm in Ecuador to your lunch box', absaetze: [
    'Bananas are one of the most popular fruits in Switzerland, but they don\'t grow here. It\'s much too cold. Most of our bananas come from Central and South America, for example from Ecuador or Costa Rica. So how does a banana get from a farm near the equator to a supermarket in Zurich?',
    'It all starts on a big plantation. Banana plants need a lot of sun, rain and warm weather all year. The workers cut the bananas when they are still green and hard. Green bananas don\'t get damaged so easily, and they need time for their long trip.',
    'The bananas are washed, put into boxes and taken by truck to the harbour. There, they go onto a special ship. The ship is cooled to about 13°C. At this temperature, the bananas "sleep" and don\'t get ripe. The trip across the Atlantic Ocean to Europe takes about two weeks.',
    'In Europe, the bananas travel on by train or truck to a ripening centre. They stay in warm rooms for four to eight days. There, a natural gas called ethylene "wakes them up", and they slowly turn yellow. Only then are they ready for the supermarket.',
    'All in all, a banana often travels more than 10,000 kilometres before you eat it. That\'s a lot of "food miles". Ships and trucks need fuel, and that is bad for the climate. That\'s why some people try to buy more local fruit – like apples from Thurgau or cherries from Basel-Landschaft. But nobody wants to stop eating bananas completely!'
  ], glossar: [['equator', 'Äquator'], ['plantation', 'Plantage'], ['harbour', 'Hafen'], ['ripe', 'reif'], ['ripening centre', 'Reiferei'], ['fuel', 'Treibstoff'], ['local', 'aus der Region']] },
  fragen: [
    { typ: 'reihenfolge', frage: 'Put the banana\'s journey in the right order.', items: ['Workers cut the green bananas.', 'The bananas are washed and put into boxes.', 'A truck takes them to the harbour.', 'A cooled ship takes them across the Atlantic.', 'In a ripening centre they turn yellow.', 'The bananas are sold in the supermarket.'] },
    { typ: 'zuordnen', frage: 'Match the numbers and the facts.', paare: [['13°C', 'temperature on the ship'], ['2 weeks', 'the trip across the Atlantic'], ['4–8 days', 'time in the ripening centre'], ['10,000 km', 'how far a banana often travels']] },
    { typ: 'single', frage: 'Why do the workers cut the bananas when they are still green?', optionen: ['*Green bananas don\'t get damaged so easily and need time for the trip.', 'Green bananas taste better.', 'Yellow bananas are too heavy.', 'Customers in Europe prefer green bananas.'] },
    { typ: 'fehlersuche', frage: 'This summary has 4 mistakes. Click on them.', text: 'Bananas grow well in [[Switzerland>Ecuador]]. The ship is [[heated>cooled]] so that the bananas don\'t get ripe. In the ripening centre, a [[liquid>gas]] called ethylene helps them to turn yellow. Some people buy local fruit because food miles are [[good>bad]] for the climate.' },
    { typ: 'offen', frage: 'Do you think we should eat fewer bananas? Give your opinion and one reason in English.', zeilen: 3, muster: 'I think we can still eat bananas, but we should eat more local fruit like apples, because they don\'t travel so far.', stichworte: [['i think', 'in my opinion', 'i don\'t think'], ['because'], ['local', 'climate', 'food miles', 'apples', 'travel', 'healthy']] }
  ] });

/* ====================== Listening ====================== */
A('listening', 'listen-clothes', 1, { thema: 'Shopping', titel: 'Shopping for a party outfit', art: 'Video (dialogue)', sprache: 'en',
  youtube: { id: 'kdQYKdbAiFs', titel: 'Shopping for clothes: two friends in a store', dauer: '2 Min.',
    kapitel: [[12, 'Arriving at the store'], [30, 'Browsing for clothes'], [56, 'Trying on the outfit'], [87, 'Paying'], [110, 'Wrap up']],
    glossar: [['outfit', 'Kleidung (für einen Anlass)'], ['to look around', 'sich umschauen'], ['coat', 'Mantel'], ['size (small / medium / large)', 'Grösse'], ['to try on', 'anprobieren'],
      ['changing room / fitting room', 'Umkleidekabine'], ['It suits you.', 'Es steht dir.'], ['How much is it?', 'Wie viel kostet es?'], ['I\'ll take it.', 'Ich nehme es.'], ['dress', 'Kleid']],
    hinweis: 'The video is short. Watch it two times. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'single', frage: 'Why are the two friends going shopping?', optionen: ['*They want to find clothes for a party.', 'They need clothes for school.', 'They want to buy a present for a friend.', 'They need new shoes for sport.'] },
    { typ: 'single', frage: 'The shop assistant asks: «Can I help you?» What do the girls answer?', optionen: ['*No, thanks. We\'re just looking around.', 'Yes, we need a dress, please.', 'Where is the changing room?', 'How much is this coat?'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The first girl loves the coat and wants it for herself.', false, 'It is not her style – but she thinks it suits her friend.'],
      ['The friend asks for the coat in a small size.', true],
      ['The changing rooms are over there.', true],
      ['The coat costs 50 dollars.', false, 'It costs 30 dollars.'],
      ['Together they pay 60 dollars.', true]] },
    { typ: 'reihenfolge', frage: 'Put the steps in the right order.', items: [
      'The friends arrive at the store.', 'They look around.', 'One friend finds a coat.', 'She asks for a small size.', 'She tries it on in the changing room.', 'They pay at the till.'] },
    { typ: 'zuordnen', frage: 'Shopping phrases: match the English with the German.', paare: [
      ['Can I help you?', 'Kann ich Ihnen helfen?'],
      ['We\'re just looking around.', 'Wir schauen uns nur um.'],
      ['Do you have this in a small size?', 'Haben Sie das in einer kleinen Grösse?'],
      ['Can I try it on?', 'Darf ich es anprobieren?'],
      ['How much is it?', 'Was kostet es?'],
      ['I\'ll take it.', 'Ich nehme es.']] },
    { typ: 'luecke', frage: 'Complete the sentences.', text: 'One girl buys a new {{*coat|jacket|T-shirt}}. The other girl buys a new {{*dress|skirt|hat}}. At the end they want to go {{*home|to the party|to school}} and try on their new clothes.' },
    { typ: 'single', frage: 'What does the friend say when she sees the coat on her friend?', optionen: ['*You look fantastic!', 'It\'s too big for you.', 'It\'s too expensive.', 'I don\'t like the colour.'] }
  ] });
A('listening', 'listen-breakfast', 2, { thema: 'Cooking', titel: 'How to make a full English breakfast', art: 'Cooking video', sprache: 'en',
  youtube: { id: '3IoBV7ZIFJc', titel: 'How to make a full English breakfast', kanal: 'Easy English', dauer: '2 Min.',
    kapitel: [[0, 'What is a full English?'], [37, 'Knife, pan and oil'], [56, 'Frying'], [74, 'The eggs'], [94, 'Done!']],
    glossar: [['ingredients', 'Zutaten'], ['pork sausage', 'Schweinswürstchen'], ['bacon', 'Speck'], ['mushrooms', 'Pilze'], ['baked beans', 'Bohnen in Tomatensauce'],
      ['sharp knife', 'scharfes Messer'], ['frying pan', 'Bratpfanne'], ['to flip / to turn', 'wenden'], ['to burn', 'anbrennen'], ['crunchy', 'knusprig'], ['shell', 'Schale (vom Ei)']],
    hinweis: 'The cook doesn\'t talk much – watch carefully what he does, too. You can turn on the English subtitles (CC).' },
  fragen: [
    { typ: 'multi', frage: 'Which ingredients are in a full English breakfast? Choose all ingredients from the video.', optionen: ['*pork sausages', '*bacon', '*mushrooms', '*tomatoes', '*bread', '*baked beans', '*eggs', 'cheese', 'potatoes', 'pancakes'] },
    { typ: 'multi', frage: 'What other names does the cook use for a full English breakfast? Choose all correct answers.', optionen: ['*a cooked breakfast', '*a fry-up', 'a breakfast box', 'a quick snack'] },
    { typ: 'multi', frage: 'What else do you need to make this dish?', optionen: ['*a sharp knife', '*a frying pan', '*lots of oil', 'an oven', 'a microwave'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['The cook says that a full English is the healthiest breakfast.', false, 'He says it\'s obviously not the healthiest thing – because of all the oil.'],
      ['He flips the bacon and turns the sausages.', true],
      ['He likes his bacon really crunchy.', true],
      ['He adds three eggs.', false, 'He adds two eggs.'],
      ['There is no eggshell in the pan.', true]] },
    { typ: 'reihenfolge', frage: 'Put the steps in the right order.', items: [
      'He shows the ingredients.', 'He gets a sharp knife and a frying pan.', 'He puts oil in the pan.', 'He fries the bacon and the sausages.', 'He adds the eggs.', 'The breakfast is ready.'] },
    { typ: 'luecke', frage: 'Complete the sentences.', text: 'You fry the food in a {{*frying pan|pot|bowl}}. He gives the bacon a little {{*flip|cut|wash}}. He likes it really {{*crunchy|soft|cold}}. Be careful – there should be no {{*shell|salt|sugar}} in the eggs!' },
    { typ: 'zuordnen', frage: 'Match the English words with the German.', paare: [['mushrooms', 'Pilze'], ['bacon', 'Speck'], ['baked beans', 'Bohnen in Tomatensauce'], ['frying pan', 'Bratpfanne'], ['crunchy', 'knusprig']] }
  ] });
A('listening', 'listen-mcdonalds', 3, { thema: 'Food around the world', titel: 'McDonald\'s around the world', art: 'Video report', sprache: 'en',
  youtube: { id: 'AGO-c-8QXh0', titel: 'The economics of McDonald\'s international menus', dauer: '6 Min.',
    kapitel: [[0, 'International sales'], [45, 'McDonald\'s background'], [160, 'How to build a menu'], [246, 'Transplanting flavours']],
    glossar: [['exclusive to', 'nur erhältlich in'], ['sales', 'Verkäufe, Umsatz'], ['staple', 'Grundnahrungsmittel, Hauptprodukt'], ['revenue', 'Einnahmen'], ['localization', 'Anpassung an das Land'],
      ['sacred', 'heilig'], ['mutton', 'Schaffleisch'], ['patty', 'Burger-Scheibe (Fleisch oder Gemüse)'], ['franchisee', 'Franchisenehmer (Besitzer einer Filiale)'], ['to compete with', 'konkurrieren mit'],
      ['limited edition', 'nur für kurze Zeit erhältlich'], ['to streamline', 'vereinfachen, straffen'], ['redundancy', 'Doppelspurigkeit']],
    hinweis: 'This is a real news report with many numbers and economic words. Turn on the English subtitles (CC), use the word list and watch the video twice.' },
  fragen: [
    { typ: 'luecke', frage: 'McDonald\'s in numbers: choose the right numbers.', text: 'Only about {{*41|14|91}} % of McDonald\'s sales are in the US. Ray Kroc opened his first restaurant in {{*1955|1967|1996}}. Today there are over {{*40,000|4,000|400,000}} restaurants in over {{*100|10|200}} countries – about {{*13,500|27,000|1,350}} of them in the US. Local menu items make up about {{*30|3|70}} % of food sales.' },
    { typ: 'single', frage: 'What does «localization» mean in the video?', optionen: ['*adapting the menu to the tastes and culture of a country', 'building restaurants only in big cities', 'selling the same menu everywhere', 'making food with local workers only'] },
    { typ: 'single', frage: 'Why did McDonald\'s in India start without beef in 1996?', optionen: ['*Because many people in India believe that cows are sacred.', 'Because beef was too expensive in India.', 'Because Indian law forbids all meat.', 'Because there were no cows in India.'] },
    { typ: 'zuordnen', frage: 'Which country has which special item?', paare: [
      ['India', 'McAloo Tikki – a potato and pea burger with spices'],
      ['Canada', 'poutine'],
      ['Mexico', 'McMolletes for breakfast'],
      ['the Philippines', 'fried chicken with McSpaghetti'],
      ['Spain', 'McPops with chocolate or hazelnut filling'],
      ['Germany', 'the McVegan sandwich']] },
    { typ: 'multi', frage: 'Why does McDonald\'s offer local menu items? Choose all reasons from the video.', optionen: ['*to attract tourists', '*to increase international sales', '*to compete with other restaurants, for example KFC on chicken', '*to offer customers something that tastes like home', 'because local ingredients are always cheaper', 'because the government tells them to'] },
    { typ: 'rf', frage: 'True or false?', aussagen: [
      ['Most McDonald\'s restaurants around the world are owned by franchisees or licensees.', true],
      ['Spicy Chicken McNuggets taste the same in every country.', false, 'Each market has its own idea of «spicy» – curry, Tabasco-like or Thai chili.'],
      ['The McFlurry started in Canada.', true],
      ['The McSpicy started in the US.', false, 'It started as a local taste in China.'],
      ['The BTS meal had sauces inspired by the South Korean market.', true],
      ['The McPlant burger was a big success in the US.', false, 'It seems that customers in the US didn\'t want it.']] },
    { typ: 'reihenfolge', frage: 'Put the events in the right order.', items: [
      'Ray Kroc opens his first restaurant in Illinois.', 'McDonald\'s opens its first restaurant outside the continental US.', 'McDonald\'s opens in India without beef.', 'McDonald\'s launches the BTS meal.'] },
    { typ: 'single', frage: 'What happened during the BTS meal promotion?', optionen: ['*Global sales grew by 40 % compared to the year before, and McNugget sales went up a lot.', 'McDonald\'s sold only in South Korea.', 'Sales went down because nobody liked the sauces.', 'The BTS meal became a permanent menu item everywhere.'] },
    { typ: 'single', frage: 'Why does McDonald\'s want to «streamline» its menus now?', optionen: ['*There are too many similar items – for example 70 different chicken sandwiches around the world.', 'Local items are not popular any more.', 'Customers only want burgers and fries.', 'It wants to close all restaurants outside the US.'] },
    { typ: 'offen', frage: 'Is it a good idea for a global company to change its products for every country? Give your opinion and one example from the video. Write three or four sentences in English.',
      muster: 'I think it is a good idea because people like food that tastes like home. For example, McDonald\'s in India sells the McAloo Tikki with potatoes and spices because many people don\'t eat beef. This brings more customers and more sales. But too many local items can make things complicated.',
      stichworte: [['think', 'opinion', 'good idea', 'bad idea', 'agree'], ['because', 'so'], ['india', 'canada', 'mexico', 'spain', 'philippines', 'germany', 'mcaloo', 'poutine', 'mcpops', 'mcflurry', 'mcspicy', 'bts']] }
  ] });

/* ====================== Countables and uncountables ====================== */
const TH_C = { titel: 'Countables and uncountables', bloecke: [
  { tabelle: { kopf: ['', 'countable (zählbar)', 'uncountable (nicht zählbar)'], zeilen: [
    ['Beispiele', 'an apple – two apples, an egg, a biscuit', 'milk, bread, cheese, meat, money, water'], ['wie viel?', 'How **many** apples?', 'How **much** milk?'], ['viel', 'a lot of apples / (not) **many** apples', 'a lot of milk / (not) **much** milk'], ['wenig', '**a few** apples', '**a little** milk'], ['kein', '**no** / **none**', '**no** / **none**']] } },
  { merke: 'Uncountables zählt man mit Mengenangaben: a **carton** of milk, a **pot** of yoghurt, a **slice** of bread, a **bar** of chocolate, a **bottle** of water, a **piece** of cheese.' }
]};
const C = (nr, niveau, titel, rest) => A('countables', `count-${nr}`, niveau, { thema: ['', 'Can you count it?', 'much, many, a few, a little', 'Questions and mistakes', 'Mixed practice'][niveau], titel, art: 'Exercise', theorie: TH_C, ...rest });
C(1, 1, 'Can you count it?', { fragen: [
  { typ: 'kategorie', frage: 'Countable or uncountable?', kategorien: ['countable', 'uncountable'], items: [['apple', 'countable'], ['milk', 'uncountable'], ['pizza', 'countable'], ['bread', 'uncountable'], ['biscuit', 'countable'], ['cheese', 'uncountable'], ['egg', 'countable'], ['money', 'uncountable'], ['banana', 'countable'], ['sugar', 'uncountable']] },
  { typ: 'luecke', frage: 'a, an or some?', text: 'I\'d like {{*an|a|some}} apple. Can I have {{*some|a|an}} milk, please? She eats {{*a|an|some}} banana every day. There\'s {{*some|a|an}} cheese in the fridge.' }
] });
C(2, 1, 'Much or many?', { fragen: [
  { typ: 'luecke', frage: 'Choose much or many.', text: 'How {{*many|much}} eggs are there in a box? How {{*much|many}} water do you drink every day? There isn\'t {{*much|many}} bread left. I didn\'t eat {{*many|much}} biscuits yesterday. How {{*much|many}} money have you got?' },
  { typ: 'zuordnen', frage: 'Match the questions and answers.', paare: [['How many eggs are there in a dozen?', 'Twelve.'], ['How many grams are there in a kilo?', 'A thousand.'], ['How much milk is there in a carton?', 'One litre.'], ['How many days are there in a week?', 'Seven.']] }
] });
const KUEHL = `<svg viewBox="0 0 640 260" role="img" aria-label="Containers for food">
  <rect width="640" height="260" rx="10" fill="#fbfaf6"/>
  ${[['carton', 'milk'], ['pot', 'yoghurt'], ['bar', 'chocolate'], ['bottle', 'water'], ['slice', 'bread'], ['bag', 'crisps']].map(([g, n], k) => { const x = 20 + k * 102; const f = ['#fff', '#fff', '#6b3e1f', '#7fb3e0', '#e7c98c', '#e0a800'][k];
    const form = [`<path d="M${x + 25} 70h40v120h-40z M${x + 25} 70l20-25 20 25" fill="${f}" stroke="#111" stroke-width="2"/>`, `<path d="M${x + 18} 110h56l-8 80h-40z" fill="${f}" stroke="#111" stroke-width="2"/><rect x="${x + 14}" y="102" width="64" height="10" fill="#d42a1f"/>`, `<rect x="${x + 16}" y="100" width="60" height="90" rx="4" fill="${f}" stroke="#111" stroke-width="2"/><path d="M${x + 16} 130h60M${x + 16} 160h60M${x + 46} 100v90" stroke="#3a2210"/>`, `<path d="M${x + 38} 50h16v20q14 10 14 30v90h-44v-90q0-20 14-30z" fill="${f}" stroke="#111" stroke-width="2"/>`, `<path d="M${x + 16} 190v-70q0-22 30-22t30 22v70z" fill="${f}" stroke="#111" stroke-width="2"/>`, `<path d="M${x + 18} 70h56l-6 120h-44z" fill="${f}" stroke="#111" stroke-width="2"/>`][k];
    return `${form}<text x="${x + 46}" y="222" text-anchor="middle" style="font:700 14px Inter,sans-serif">${k + 1}</text>`; }).join('')}
</svg>`;
C(3, 2, 'A carton of milk', { fragen: [
  { typ: 'zuordnen', frage: 'Look at the pictures. Match the numbers and the words.', svg: KUEHL, svgBreit: true, paare: [['1', 'a carton of milk'], ['2', 'a pot of yoghurt'], ['3', 'a bar of chocolate'], ['4', 'a bottle of water'], ['5', 'a slice of bread'], ['6', 'a bag of crisps']] },
  { typ: 'luecke', frage: 'A few or a little?', text: 'I only drink {{*a little|a few}} milk. There are {{*a few|a little}} apples in the basket. Can I have {{*a little|a few}} sugar in my tea? We only need {{*a few|a little}} eggs for the cake.' }
] });
C(4, 2, 'At the supermarket', { sprache: 'en', sprecher: { A: 'Lina', B: 'Dee' },
  text: [['A', 'So, the last thing we need is chocolate. How many bars do we need?'],
    ['B', 'Not many. Two bars are enough. Come on, Lina, we must hurry.'],
    ['A', 'Why? How much time have we got before the guests arrive?'],
    ['B', 'Not much. Only about half an hour. And how much money have you got?'],
    ['A', 'Only a ten-pound note. Have you got any coins?'],
    ['B', 'Sorry, not many. I\'ve only got three one-pound coins.'],
    ['A', 'That\'s OK. Ten pounds is enough.']],
  fragen: [
    { typ: 'luecke', frage: 'Listen and choose the right words.', text: 'How {{*many|much}} bars do we need? – Not {{*many|much}}. How {{*much|many}} time have we got? – Not {{*much|many}}. Have you got any coins? – Sorry, not {{*many|much}}.' },
    { typ: 'zahl', frage: 'How many bars of chocolate do they buy?', antwort: 2, einheit: 'bars' },
    { typ: 'zahl', frage: 'How many one-pound coins has Dee got?', antwort: 3, einheit: 'coins' }
  ] });
C(5, 3, 'Ask the questions', { fragen: [
  { typ: 'luecke', frage: 'Write How much or How many.', text: '[[How many]] pizzas did you eat last month? – Only one. [[How much]] cheese do you eat every week? – Not much. [[How many]] people live in your house? – Four. [[How much]] water is there in the bottle? – One and a half litres.' },
  { typ: 'kategorie', frage: 'Which word fits?', kategorien: ['many / a few', 'much / a little'], items: [['… biscuits', 'many / a few'], ['… butter', 'much / a little'], ['… tomatoes', 'many / a few'], ['… salt', 'much / a little'], ['… potatoes', 'many / a few'], ['… flour', 'much / a little']] }
] });
C(6, 3, 'Find the mistakes', { fragen: [
  { typ: 'fehlersuche', frage: 'There are 5 mistakes in this text. Click on them.', text: 'For my birthday cake I need [[many>a lot of]] flour and [[a little>a few]] eggs. How [[many>much]] sugar do I need? Not [[many>much]]. I also need [[a few>a little]] milk and some chocolate.' },
  { typ: 'single', frage: 'Which sentence is correct?', optionen: ['*There isn\'t much bread left.', 'There aren\'t much bread left.', 'There isn\'t many bread left.', 'There aren\'t many bread left.'] }
] });
C(7, 4, 'Planning a picnic', { fragen: [
  { typ: 'luecke', frage: 'Write much, many, a few or a little.', text: 'We\'re planning a picnic for ten people. How [[many]] sandwiches do we need? – About twenty. How [[much]] juice should we take? – Three bottles. We don\'t need [[much]] cheese, only one piece. We need [[a few]] apples, maybe five or six. And [[a little]] salt for the eggs. Do we need [[many]] plates? – No, everyone brings their own.' },
  { typ: 'rf', frage: 'Check the rules. True or false?', aussagen: [['"Money" is uncountable.', true], ['We say "How many milk?"', false, 'Milk is uncountable: How much milk?'], ['"A few" goes with countable nouns.', true], ['"A lot of" can go with countable and uncountable nouns.', true]] }
] });
C(8, 4, 'Your eating habits', { fragen: [
  { typ: 'offen', frage: 'Write about what you ate and drank last week. Use a lot of, much, many, a few, a little and not much / not many.', zeilen: 6, muster: 'Last week I ate a lot of pasta and a few apples. I didn\'t eat many vegetables. I drank a lot of water and a little milk. I didn\'t eat much chocolate.', stichworte: [['a lot of'], ['much', 'many'], ['a few', 'a little']] },
  { typ: 'reihenfolge', frage: 'Put the words in the right order.', items: ['How', 'much', 'water', 'do', 'you', 'drink', 'every', 'day?'] }
] });

/* ====================== Ordering food and drinks ====================== */
const TH_R = { titel: 'In a restaurant', bloecke: [
  { tabelle: { kopf: ['waiter / waitress', 'customer'], zeilen: [
    ['Good evening. A table for how many?', 'A table for two, please.'], ['Here\'s the menu.', 'Thank you.'], ['Are you ready to order?', 'Yes, I\'d like the pizza, please.'], ['What would you like to drink?', 'Could I have a glass of water, please?'],
    ['Would you like a dessert?', 'No, thank you. / Yes, the ice cream, please.'], ['Is everything OK?', 'Yes, it\'s delicious, thank you.'], ['Here\'s your bill.', 'Can we have the bill, please?']] } },
  { merke: 'Höflich bestellen: **I\'d like …** / **Could I have …, please?** – nicht: I want …' }
]};
const MENU = `<svg viewBox="0 0 640 330" role="img" aria-label="Menu of the restaurant Bella Italia">
  <rect width="640" height="330" rx="10" fill="#fbf6ea" stroke="#111" stroke-width="2"/>
  <text x="320" y="44" text-anchor="middle" style="font:800 26px Georgia,serif;fill:#d42a1f">Bella Italia</text><text x="320" y="66" text-anchor="middle" style="font:italic 13px Georgia,serif;fill:#555">Menu</text>
  ${[['Starters', [['tomato soup', '4.50'], ['mixed salad', '5.00']]], ['Main courses', [['pizza margherita', '9.00'], ['spaghetti bolognese', '10.50'], ['lasagne', '11.00']]]].map(([t, l], c) => `<text x="${50 + c * 300}" y="104" style="font:700 16px Georgia,serif">${t}</text>${l.map(([n, p], k) => `<text x="${50 + c * 300}" y="${132 + k * 26}" style="font:14px Georgia,serif">${n}</text><text x="${270 + c * 300}" y="${132 + k * 26}" text-anchor="end" style="font:14px Georgia,serif">£${p}</text>`).join('')}`).join('')}
  ${[['Desserts', [['ice cream', '3.50'], ['tiramisu', '5.00']]], ['Drinks', [['mineral water', '2.00'], ['orange juice', '2.50'], ['cola', '2.50']]]].map(([t, l], c) => `<text x="${50 + c * 300}" y="226" style="font:700 16px Georgia,serif">${t}</text>${l.map(([n, p], k) => `<text x="${50 + c * 300}" y="${254 + k * 24}" style="font:14px Georgia,serif">${n}</text><text x="${270 + c * 300}" y="${254 + k * 24}" text-anchor="end" style="font:14px Georgia,serif">£${p}</text>`).join('')}`).join('')}
</svg>`;
const D = (nr, niveau, titel, rest) => A('restaurant', `rest-${nr}`, niveau, { thema: ['', 'Dialogue 1: In a Swiss restaurant', 'Dialogue 2: At Bella Italia', 'Dialogue 3: In a café in London'][niveau], titel, art: 'Dialogue', theorie: TH_R, ...rest });
D(1, 1, 'Fondue for four', { fragen: [
  { typ: 'luecke', frage: 'Complete the dialogue. Choose the right answers.', text: 'Waiter: Good evening. A table for how many? – Customer: {{*There are four of us.|We are hungry.|Yes, please.}} · Waiter: Where would you like to sit? – Customer: {{*By the window, please.|On the floor, please.|At seven o\'clock.}} · Waiter: Here\'s the menu. – Customer: {{*Thank you.|You\'re welcome.|Goodbye.}} · Waiter: Are you ready to order? – Customer: {{*Yes, we\'d like fondue for four, please.|Yes, we are ready.|I want food.}} · Waiter: And what would you like to drink? – Customer: {{*Two bottles of apple juice, please.|Fondue, please.|I\'m not thirsty, thanks you.}} · Waiter: Enjoy your meal! – Customer: {{*Thank you.|Same to you.|Here\'s your bill.}}' },
  { typ: 'kategorie', frage: 'Who says it? The waiter or the customer?', kategorien: ['waiter', 'customer'], items: [['Are you ready to order?', 'waiter'], ['I\'d like the soup, please.', 'customer'], ['Here\'s the menu.', 'waiter'], ['Can we have the bill, please?', 'customer'], ['What would you like to drink?', 'waiter'], ['A table for two, please.', 'customer']] }
] });
D(2, 2, 'Lunch at Bella Italia', { fragen: [
  { typ: 'luecke', frage: 'Complete the dialogue. Write the missing words.', svg: MENU, svgBreit: true, text: 'Waitress: Hello! Are you ready to [[order]]? · Tom: Yes. I\'d [[like]] the spaghetti bolognese, please. · Waitress: And for you? · Anna: Could I [[have]] the lasagne, please? · Waitress: Of course. What would you like to [[drink]]? · Anna: A glass of orange juice, please. · Tom: And a mineral water for me. · Waitress: Would you like a [[dessert]], too? · Tom: Yes, an ice cream, please. · Anna: No, [[thank]] you.' },
  { typ: 'zahl', frage: 'Look at the menu. How much is Tom and Anna\'s bill? (spaghetti, lasagne, orange juice, mineral water, ice cream)', antwort: 29.5, toleranz: 0.001, einheit: '£' },
  { typ: 'single', frage: 'Anna doesn\'t want a dessert. What is the most polite answer?', optionen: ['*No, thank you. I\'m full.', 'No.', 'I don\'t want.', 'Never!'] }
] });
D(3, 3, 'A problem in the café', { sprache: 'en', sprecher: { A: 'Waiter', B: 'Customer' },
  text: [['A', 'Good afternoon. Here\'s the menu.'], ['B', 'Thank you. Could I have a cup of tea and a piece of chocolate cake, please?'], ['A', 'Of course. With milk?'], ['B', 'Yes, please, a little milk.'],
    ['A', 'Here you are. One tea with milk and a piece of chocolate cake.'], ['B', 'Excuse me, I\'m sorry, but this is lemon cake. I ordered chocolate cake.'], ['A', 'Oh, I\'m so sorry! I\'ll bring you the right one immediately.'],
    ['B', 'Thank you. And could we have the bill, please?'], ['A', 'Sure. That\'s six pounds fifty, please.'], ['B', 'Here\'s eight pounds. Keep the change.'], ['A', 'Thank you very much! Have a nice day.']],
  fragen: [
    { typ: 'luecke', frage: 'Listen and complete the dialogue. Write the missing words.', text: 'Customer: [[Could]] I have a cup of tea and a piece of chocolate cake, please? · Waiter: Of course. With milk? · Customer: Yes, please, a [[little]] milk. · Customer: Excuse me, I\'m sorry, but this is [[lemon]] cake. I ordered chocolate cake. · Waiter: Oh, I\'m so [[sorry]]! I\'ll bring you the right one immediately. · Customer: Could we have the [[bill]], please?' },
    { typ: 'zahl', frage: 'How much is the bill?', antwort: 6.5, toleranz: 0.001, einheit: '£' },
    { typ: 'zahl', frage: 'The customer pays £8 and says "Keep the change". How big is the tip?', antwort: 1.5, toleranz: 0.001, einheit: '£' },
    { typ: 'offen', frage: 'Write your own short dialogue: you order a drink and something to eat in a café. Write at least four lines (waiter and customer).', zeilen: 6, muster: 'Waiter: Good morning. What would you like? – Customer: Could I have a hot chocolate and a croissant, please? – Waiter: Here you are. – Customer: Thank you. Can I have the bill, please?', stichworte: [['would you like', 'ready to order', 'can i help'], ['i\'d like', 'could i have', 'can i have'], ['please'], ['thank', 'bill']] }
  ] });

/* ====================== Vocabulary (Seite 76) ====================== */
const VOC = [
  ['basket', 'Korb', 'She only had two items in her shopping basket.', 'Exposure'], ['healthy', 'gesund', 'If you want to be healthy, don\'t eat too much fat and sugar.', 'Exposure'], ['breakfast', 'Frühstück', 'We have breakfast at seven o\'clock.', 'Exposure'],
  ['lunch', 'Mittagessen', 'We always go home for lunch.', 'Exposure'], ['dinner', 'Abendessen', 'We always have a special dinner on Friday evenings.', 'Exposure'], ['delicious', 'lecker', 'The fish was delicious, really wonderful.', 'Exposure'],
  ['tasty', 'schmackhaft', 'The vegetables were very tasty, they were from our garden.', 'Exposure'], ['tasteless', 'fade', 'The bread was tasteless, more like paper than bread.', 'Exposure'], ['disgusting', 'scheusslich', 'The soup was disgusting, it had strange things in it.', 'Exposure'], ['spicy', 'scharf', 'The curry was very spicy.', 'Exposure'],
  ['cookery teacher', 'Kochlehrer/in', 'Jonathan\'s sister is a cookery teacher.', 'Your task'], ['cereals', 'Getreide', 'Different cereals are used to make different types of bread.', 'Your task'], ['flour', 'Mehl', 'You need flour to make bread.', 'Your task'],
  ['oil', 'Öl', 'My mother always uses olive oil.', 'Your task'], ['sugar', 'Zucker', 'Some people put sugar in their tea and coffee.', 'Your task'], ['fruit', 'Obst', 'Which fruit do you like best? – Bananas, I think.', 'Your task'],
  ['vegetables', 'Gemüse', 'Which vegetables do you like best? – Carrots, but only cooked.', 'Your task'], ['a little', 'wenig', 'I only drink a little milk.', 'Your task'], ['cheese', 'Käse', 'Emmentaler is a famous Swiss cheese.', 'Your task'],
  ['nuts', 'Nüsse', 'I don\'t like chocolate with nuts in it.', 'Your task'], ['tidy', 'aufgeräumt', 'Is your room always tidy?', 'Your task'], ['be allowed to', 'dürfen', 'Are you allowed to watch TV on schooldays?', 'Your task'], ['grow – grew – grown', 'anbauen', 'These tomatoes were grown in Spain.', 'Your task'],
  ['a few', 'wenige', 'How many English books have you got at home? – Only a few.', 'Focus on language'], ['carton', 'Packung', 'Do you want a litre or a half litre carton of milk?', 'Focus on language'], ['pot of yoghurt', 'Joghurtbecher', 'She eats a pot of natural yoghurt every day.', 'Focus on language'],
  ['discover', 'entdecken', 'When did the BBC discover Jamie Oliver in London?', 'Life\'s stories'], ['publish', 'herausgeben', 'What sort of book did Jamie Oliver publish?', 'Life\'s stories'], ['apprentice', 'Berufslernende/r', 'My neighbour\'s daughter is an apprentice in a hotel.', 'Life\'s stories'],
  ['unemployed', 'arbeitslos', 'My uncle is unemployed, he lost his job last month.', 'Life\'s stories'], ['homeless', 'obdachlos', 'It\'s sad when people are homeless, everybody needs a home.', 'Life\'s stories'], ['overweight', 'übergewichtig', 'Children who eat junk food are often overweight.', 'Life\'s stories'], ['campaign', 'Kampagne', 'There\'s a national campaign for healthier food for schoolkids.', 'Life\'s stories'],
  ['brush (my) teeth', 'Zähne putzen', 'I brush my teeth every morning and evening.', 'Focus on skills'],
  ['view', 'Aussicht', 'We had a lovely view from the window.', 'Everyday English'], ['menu', 'Speisekarte', 'The waiter brought us the menu.', 'Everyday English'], ['bill', 'Rechnung', 'The waiter gave my father the bill.', 'Everyday English'], ['tip', 'Trinkgeld', 'They usually give the waiter a tip.', 'Everyday English']
];
u6.unterkapitel.find(u => u.id === 'vocabulary').einleitung = { titel: 'Vocabulary Unit 6 (Course Book p. 76)', text: 'Lerne die Wörter mit den Kärtchen. Klicke auf eine Karte, um sie umzudrehen. Weisst du das Wort, klickst du auf «Gewusst» – sonst kommt die Karte bald wieder.', tabs: [
  { titel: 'Vocikärtchen', exponate: [{ typ: 'vocitrainer', woerter: VOC }] },
  { titel: 'Wortliste', exponate: [{ typ: 'bloecke', bloecke: [{ tabelle: { kopf: ['English', 'Deutsch', 'Example'], zeilen: VOC.map(([e, d, b]) => [`**${e}**`, d, b]) } }] }] }
]};
const V = (nr, niveau, titel, fragen) => A('vocabulary', `voc-${nr}`, niveau, { thema: ['', 'Words and meanings', 'Words in sentences', 'Write the words'][niveau], titel, art: 'Vocabulary', fragen });
V(1, 1, 'Match the words (1)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['breakfast', 'Frühstück'], ['lunch', 'Mittagessen'], ['dinner', 'Abendessen'], ['flour', 'Mehl'], ['cheese', 'Käse'], ['vegetables', 'Gemüse'], ['menu', 'Speisekarte'], ['bill', 'Rechnung']] },
  { typ: 'kategorie', frage: 'Positive or negative? How does the food taste?', kategorien: ['positive 😋', 'negative 🤢'], items: [['delicious', 'positive 😋'], ['tasty', 'positive 😋'], ['disgusting', 'negative 🤢'], ['tasteless', 'negative 🤢']] }
]);
V(2, 1, 'Match the words (2)', [
  { typ: 'zuordnen', frage: 'Match the English and German words.', paare: [['healthy', 'gesund'], ['spicy', 'scharf'], ['tidy', 'aufgeräumt'], ['discover', 'entdecken'], ['apprentice', 'Berufslernende/r'], ['unemployed', 'arbeitslos'], ['homeless', 'obdachlos'], ['tip', 'Trinkgeld']] },
  { typ: 'kategorie', frage: 'Which words are food, which are about people?', kategorien: ['food', 'people'], items: [['nuts', 'food'], ['cereals', 'food'], ['sugar', 'food'], ['apprentice', 'people'], ['cookery teacher', 'people'], ['oil', 'food']] }
]);
V(3, 2, 'Words in sentences', [
  { typ: 'luecke', frage: 'Choose the right word.', text: 'The curry was very {{*spicy|tidy|healthy}}. You need {{*flour|nuts|oil}} to make bread. Emmentaler is a famous Swiss {{*cheese|fruit|cereal}}. The waiter brought us the {{*menu|bill|tip}}. Are you {{*allowed|discovered|published}} to watch TV on schooldays?' },
  { typ: 'luecke', frage: 'Choose the right word.', text: 'These tomatoes were {{*grown|grew|grow}} in Spain. She eats a {{*pot|carton|basket}} of natural yoghurt every day. I {{*brush|wash|clean}} my teeth every morning and evening. There\'s a national {{*campaign|apprentice|view}} for healthier food for schoolkids.' }
]);
V(4, 3, 'Write the words', [
  { typ: 'tabelle', frage: 'Write the English words.', kopf: ['Deutsch', 'English'], zeilen: [['gesund', '[[healthy]]'], ['lecker', '[[delicious]]'], ['Zucker', '[[sugar]]'], ['Obst', '[[fruit]]'], ['Nüsse', '[[nuts]]'], ['Rechnung', '[[bill]]'], ['Trinkgeld', '[[tip]]'], ['übergewichtig', '[[overweight]]']] },
  { typ: 'luecke', frage: 'Write the missing words. The first letter is given.', text: 'The bread was t[[asteless]], more like paper than bread. The soup was d[[isgusting]], it had strange things in it. My mother always uses olive o[[il]]. She only had two items in her shopping b[[asket]]. What sort of book did Jamie Oliver p[[ublish]]?' }
]);
})();
