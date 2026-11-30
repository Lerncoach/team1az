/* Team 1 AZ – Sprint (Ghost Race)
   Schnelle Runden mit 20 Fragen. Man läuft gegen den eigenen «Geist» – die eigene Bestzeit.
   Falsche Antworten kosten 5 Strafsekunden.
   Jede Disziplin hat: id (nie mehr ändern!), titel, text, art ('zahl' | 'text' | 'wahl') und frage() → { f, a, w? }
     f = Frage (HTML erlaubt), a = Liste richtiger Antworten, w = Auswahlmöglichkeiten (nur bei art 'wahl') */
(() => {
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const zufall = l => l[Math.floor(Math.random() * l.length)];
const dez = x => String(+x.toFixed(6)).replace('.', ',');
const zahl = (f, a) => ({ f, a: [a] });

/* ---------- Mathe: Kapitel 0 Kopfrechnen ---------- */
const mathe = [
  { id: 'einmaleins', titel: 'Kleines Einmaleins', text: 'Mal und geteilt bis 10 · 10.', art: 'zahl', frage() {
    const a = rnd(2, 10), b = rnd(2, 10);
    return Math.random() < 0.6 ? zahl(`${a} · ${b}`, a * b) : zahl(`${a * b} : ${b}`, a); } },
  { id: 'plusminus', titel: 'Plus und minus', text: 'Zweistellige Zahlen zusammenzählen und abziehen.', art: 'zahl', frage() {
    if (Math.random() < 0.5) { const a = rnd(23, 99), b = rnd(12, 99); return zahl(`${a} + ${b}`, a + b); }
    const a = rnd(101, 250), b = rnd(12, 99); return zahl(`${a} − ${b}`, a - b); } },
  { id: 'grosses-einmaleins', titel: 'Grosses Einmaleins', text: 'Zahlen von 11 bis 20 mal und geteilt.', art: 'zahl', frage() {
    const a = rnd(11, 20), b = rnd(2, 9);
    return Math.random() < 0.6 ? zahl(`${a} · ${b}`, a * b) : zahl(`${a * b} : ${b}`, a); } },
  { id: 'nullen', titel: 'Rechnen mit Nullen', text: 'Zehner, Hunderter und Tausender mal und geteilt.', art: 'zahl', frage() {
    const a = rnd(2, 9), b = rnd(2, 9), i = rnd(0, 2), j = rnd(1, 2), x = a * 10 ** i, y = b * 10 ** j;
    return Math.random() < 0.5 ? zahl(`${x.toLocaleString('de-CH')} · ${y.toLocaleString('de-CH')}`, x * y) : zahl(`${(x * y).toLocaleString('de-CH')} : ${y.toLocaleString('de-CH')}`, x); } },
  { id: 'prozent-brueche', titel: 'Prozente und Brüche', text: 'Anteile von Zahlen im Kopf berechnen.', art: 'zahl', frage() {
    if (Math.random() < 0.5) { const p = zufall([10, 20, 25, 50, 75, 5, 30, 40]), g = (p % 25 === 0 ? 4 : p === 5 ? 20 : 10) * rnd(2, 15); return zahl(`${p} % von ${g}`, p * g / 100); }
    const d = zufall([2, 3, 4, 5, 6, 8, 10]), n = rnd(1, d - 1), g = d * rnd(2, 12); return zahl(`<sup>${n}</sup>⁄<sub>${d}</sub> von ${g}`, n * g / d); } },
  { id: 'dezimal', titel: 'Dezimalzahlen', text: 'Mit Kommazahlen rechnen. Schreibe das Komma als «,».', art: 'zahl', frage() {
    const t = rnd(0, 3);
    if (t === 0) { const a = rnd(1, 99) / 10, b = rnd(1, 99) / 100; return zahl(`${dez(a)} + ${dez(b)}`, +(a + b).toFixed(2)); }
    if (t === 1) { const a = rnd(20, 99) / 10, b = rnd(1, 19) / 10; return zahl(`${dez(a)} − ${dez(b)}`, +(a - b).toFixed(1)); }
    if (t === 2) { const a = rnd(2, 9) / 10, b = rnd(2, 12); return zahl(`${dez(a)} · ${b}`, +(a * b).toFixed(1)); }
    const a = rnd(2, 9) / 10, b = rnd(2, 9) / 10; return zahl(`${dez(a)} · ${dez(b)}`, +(a * b).toFixed(2)); } },
  { id: 'negativ', titel: 'Negative Zahlen', text: 'Plus, minus und mal mit negativen Zahlen.', art: 'zahl', frage() {
    const a = rnd(-12, 12) || -5, b = rnd(-12, 12) || 7, k = x => x < 0 ? `(${x})`.replace('-', '−') : x, op = zufall(['+', '−', '·']);
    return zahl(`${String(a).replace('-', '−')} ${op} ${k(b)}`, op === '+' ? a + b : op === '−' ? a - b : a * b); } },
  { id: 'quadrat', titel: 'Quadratzahlen und Wurzeln', text: 'Quadratzahlen bis 20² und ihre Wurzeln.', art: 'zahl', frage() {
    const n = rnd(2, 20); return Math.random() < 0.55 ? zahl(`${n}²`, n * n) : zahl(`√${n * n}`, n); } },
  { id: 'einheiten', titel: 'Einheiten umrechnen', text: 'Länge, Gewicht, Zeit und Volumen umrechnen.', art: 'zahl', frage() {
    const E = [['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['t', 'kg', 1000], ['h', 'min', 60], ['min', 's', 60], ['l', 'dl', 10], ['l', 'ml', 1000], ['m²', 'dm²', 100]];
    const [g, k, f] = zufall(E), n = rnd(2, 12);
    if (Math.random() < 0.5) return zahl(`${n} ${g} = ? ${k}`, n * f);
    return zahl(`${(n * f).toLocaleString('de-CH')} ${k} = ? ${g}`, n); } },
  { id: 'runden', titel: 'Runden', text: 'Runde auf Zehner, Hunderter oder Tausender.', art: 'zahl', frage() {
    const s = zufall([[10, 'Zehner'], [100, 'Hunderter'], [1000, 'Tausender']]), x = rnd(1001, 99999);
    return zahl(`${x.toLocaleString('de-CH')} auf ${s[1]}`, Math.round(x / s[0]) * s[0]); } },
  { id: 'gleichungen', titel: 'Gleichungen', text: 'Finde x im Kopf.', art: 'zahl', frage() {
    const x = rnd(2, 15), a = rnd(2, 9), b = rnd(3, 30), s = rnd(0, 3);
    if (s === 0) return zahl(`x + ${b} = ${x + b}`, x);
    if (s === 1) return zahl(`x − ${b} = ${x - b}`.replace('-', '−'), x);
    if (s === 2) return zahl(`${a}x = ${a * x}`, x);
    return zahl(`${a}x + ${b} = ${a * x + b}`, x); } },
  { id: 'teilbar', titel: 'Teilbarkeit', text: 'Ist die Zahl ohne Rest teilbar? Ja oder nein?', art: 'wahl', frage() {
    const t = zufall([2, 3, 4, 5, 6, 9, 10]), ja = Math.random() < 0.5; let n = rnd(10, 400) * (ja ? t : 1);
    if (!ja && n % t === 0) n += 1;
    return { f: `Ist ${n.toLocaleString('de-CH')} durch ${t} teilbar?`, a: [n % t === 0 ? 'ja' : 'nein'], w: ['ja', 'nein'] }; } }
];

/* ---------- Deutsch ---------- */
const VERBEN = [ /* Infinitiv, Präteritum (er/sie/es), Partizip II */
  ['gehen', 'ging', 'gegangen'], ['kommen', 'kam', 'gekommen'], ['sehen', 'sah', 'gesehen'], ['geben', 'gab', 'gegeben'], ['nehmen', 'nahm', 'genommen'],
  ['essen', 'ass', 'gegessen'], ['trinken', 'trank', 'getrunken'], ['schreiben', 'schrieb', 'geschrieben'], ['lesen', 'las', 'gelesen'], ['sprechen', 'sprach', 'gesprochen'],
  ['finden', 'fand', 'gefunden'], ['denken', 'dachte', 'gedacht'], ['bringen', 'brachte', 'gebracht'], ['wissen', 'wusste', 'gewusst'], ['laufen', 'lief', 'gelaufen'],
  ['fahren', 'fuhr', 'gefahren'], ['fallen', 'fiel', 'gefallen'], ['fangen', 'fing', 'gefangen'], ['halten', 'hielt', 'gehalten'], ['helfen', 'half', 'geholfen'],
  ['liegen', 'lag', 'gelegen'], ['sitzen', 'sass', 'gesessen'], ['stehen', 'stand', 'gestanden'], ['schlafen', 'schlief', 'geschlafen'], ['schwimmen', 'schwamm', 'geschwommen'],
  ['singen', 'sang', 'gesungen'], ['springen', 'sprang', 'gesprungen'], ['sterben', 'starb', 'gestorben'], ['tragen', 'trug', 'getragen'], ['treffen', 'traf', 'getroffen'],
  ['vergessen', 'vergass', 'vergessen'], ['verlieren', 'verlor', 'verloren'], ['werfen', 'warf', 'geworfen'], ['ziehen', 'zog', 'gezogen'], ['bleiben', 'blieb', 'geblieben'],
  ['beginnen', 'begann', 'begonnen'], ['bitten', 'bat', 'gebeten'], ['fliegen', 'flog', 'geflogen'], ['fliehen', 'floh', 'geflohen'], ['fliessen', 'floss', 'geflossen'],
  ['frieren', 'fror', 'gefroren'], ['giessen', 'goss', 'gegossen'], ['greifen', 'griff', 'gegriffen'], ['heben', 'hob', 'gehoben'], ['heissen', 'hiess', 'geheissen'],
  ['kennen', 'kannte', 'gekannt'], ['lassen', 'liess', 'gelassen'], ['leiden', 'litt', 'gelitten'], ['leihen', 'lieh', 'geliehen'], ['lügen', 'log', 'gelogen'],
  ['messen', 'mass', 'gemessen'], ['nennen', 'nannte', 'genannt'], ['pfeifen', 'pfiff', 'gepfiffen'], ['raten', 'riet', 'geraten'], ['reiten', 'ritt', 'geritten'],
  ['rennen', 'rannte', 'gerannt'], ['riechen', 'roch', 'gerochen'], ['rufen', 'rief', 'gerufen'], ['schieben', 'schob', 'geschoben'], ['schiessen', 'schoss', 'geschossen'],
  ['schneiden', 'schnitt', 'geschnitten'], ['schreien', 'schrie', 'geschrien'], ['schweigen', 'schwieg', 'geschwiegen'], ['stehlen', 'stahl', 'gestohlen'], ['steigen', 'stieg', 'gestiegen'],
  ['stossen', 'stiess', 'gestossen'], ['streiten', 'stritt', 'gestritten'], ['tun', 'tat', 'getan'], ['verbieten', 'verbot', 'verboten'], ['wachsen', 'wuchs', 'gewachsen'],
  ['waschen', 'wusch', 'gewaschen'], ['werden', 'wurde', 'geworden'], ['wiegen', 'wog', 'gewogen'], ['zwingen', 'zwang', 'gezwungen'], ['brennen', 'brannte', 'gebrannt'],
  ['gewinnen', 'gewann', 'gewonnen'], ['befehlen', 'befahl', 'befohlen'], ['empfehlen', 'empfahl', 'empfohlen'], ['schmelzen', 'schmolz', 'geschmolzen'], ['biegen', 'bog', 'gebogen']
];
const DASDASS = [ /* ___ = Lücke, Lösung */
  ['Ich hoffe, ___ du morgen kommst.', 'dass'], ['Das Buch, ___ auf dem Tisch liegt, gehört mir.', 'das'], ['Weisst du, ___ heute Training ist?', 'dass'],
  ['___ Velo ist schon alt.', 'Das'], ['Er sagt, ___ er krank ist.', 'dass'], ['Ich glaube, ___ stimmt nicht.', 'das'],
  ['Das Haus, ___ wir gekauft haben, ist gross.', 'das'], ['Es ist schade, ___ du nicht mitkommst.', 'dass'], ['Sie freut sich, ___ die Ferien beginnen.', 'dass'],
  ['___ ist mein Lieblingslied.', 'Das'], ['Das Kind, ___ dort spielt, heisst Mia.', 'das'], ['Es ist wichtig, ___ wir pünktlich sind.', 'dass'],
  ['Ich weiss, ___ du recht hast.', 'dass'], ['Wer hat ___ gesagt?', 'das'], ['Das Spiel, ___ wir gestern gespielt haben, war spannend.', 'das'],
  ['Wir merkten, ___ es dunkel wurde.', 'dass'], ['Kannst du mir ___ Salz geben?', 'das'], ['Er war so müde, ___ er sofort einschlief.', 'dass'],
  ['Das Foto, ___ du gemacht hast, ist super.', 'das'], ['Ich bin froh, ___ alles geklappt hat.', 'dass'], ['___ du das weisst, überrascht mich.', 'Dass'],
  ['Das Mädchen, ___ neben mir sitzt, ist neu.', 'das'], ['Wir hoffen, ___ es morgen nicht regnet.', 'dass'], ['Glaubst du ___ wirklich?', 'das'],
  ['Das Problem ist, ___ niemand Zeit hat.', 'dass'], ['Das Fenster, ___ offen steht, muss zu.', 'das'], ['Sie hat vergessen, ___ wir heute eine Prüfung haben.', 'dass'],
  ['Ist ___ dein Rucksack?', 'das'], ['Es stimmt, ___ Wale Säugetiere sind.', 'dass'], ['Das Tier, ___ im Wald lebt, ist scheu.', 'das'],
  ['Ich verspreche dir, ___ ich helfe.', 'dass'], ['Das Lied, ___ im Radio läuft, kenne ich.', 'das'], ['Er zeigte mir, ___ es ganz einfach ist.', 'dass'],
  ['___ Wetter ist heute schön.', 'Das'], ['Es ärgert mich, ___ der Bus zu spät ist.', 'dass'], ['Das Handy, ___ ich verloren habe, ist wieder da.', 'das'],
  ['Mir ist aufgefallen, ___ du fehlst.', 'dass'], ['Wir wissen nicht, ob ___ stimmt.', 'das'], ['Ich bin sicher, ___ wir gewinnen.', 'dass'], ['Das Brot, ___ du gebacken hast, schmeckt fein.', 'das']
];
const WA = ['Nomen', 'Verb', 'Adjektiv', 'Pronomen', 'Partikel'];
const WORTARTEN = [ /* Satz mit *Wort*, Wortart */
  ['Der *Hund* bellt laut.', 'Nomen'], ['Der Hund *bellt* laut.', 'Verb'], ['Der Hund bellt *laut*.', 'Adjektiv'], ['*Wir* gehen ins Kino.', 'Pronomen'],
  ['Wir gehen *ins* Kino.', 'Partikel'], ['Das Wasser ist *kalt*.', 'Adjektiv'], ['Ich *schwimme* auch.', 'Verb'], ['Ich schwimme *auch*.', 'Partikel'],
  ['*Sie* liest ein Buch.', 'Pronomen'], ['Sie liest ein *Buch*.', 'Nomen'], ['Morgen *regnet* es.', 'Verb'], ['*Morgen* regnet es.', 'Partikel'],
  ['Die *Freundschaft* ist wichtig.', 'Nomen'], ['Er kommt, *weil* er Hunger hat.', 'Partikel'], ['Er kommt, weil *er* Hunger hat.', 'Pronomen'], ['Er kommt, weil er *Hunger* hat.', 'Nomen'],
  ['Das ist ein *schneller* Zug.', 'Adjektiv'], ['Das *Lesen* macht mir Spass.', 'Nomen'], ['Wir *lesen* jeden Tag.', 'Verb'], ['Das Auto steht *unter* der Brücke.', 'Partikel'],
  ['Die Katze ist *müde*.', 'Adjektiv'], ['*Mein* Bruder spielt Fussball.', 'Pronomen'], ['Mein Bruder *spielt* Fussball.', 'Verb'], ['Mein Bruder spielt *Fussball*.', 'Nomen'],
  ['Sie lacht *nie*.', 'Partikel'], ['Ich habe *dich* gesehen.', 'Pronomen'], ['Ich habe dich *gesehen*.', 'Verb'], ['Der Film war *spannend*.', 'Adjektiv'],
  ['Wir warten *und* warten.', 'Partikel'], ['*Niemand* hat angerufen.', 'Pronomen'], ['Die *Angst* war gross.', 'Nomen'], ['Die Angst war *gross*.', 'Adjektiv'],
  ['Er rennt *schnell* nach Hause.', 'Adjektiv'], ['Er rennt schnell nach *Hause*.', 'Nomen'], ['Er rennt schnell *nach* Hause.', 'Partikel'], ['Ich *kann* das.', 'Verb'],
  ['*Dieses* Velo gehört mir.', 'Pronomen'], ['Das Velo gehört *mir*.', 'Pronomen'], ['Das Velo *gehört* mir.', 'Verb'], ['Wir fahren *heute* weg.', 'Partikel'],
  ['Das *Blau* des Meeres ist schön.', 'Nomen'], ['Das Meer ist *blau*.', 'Adjektiv'], ['Sie *träumte* von Ferien.', 'Verb'], ['Sie träumte *von* Ferien.', 'Partikel'],
  ['Sie träumte von *Ferien*.', 'Nomen'], ['*Jemand* klopft an die Tür.', 'Pronomen'], ['Leider *ist* er krank.', 'Verb'], ['*Leider* ist er krank.', 'Partikel'],
  ['Leider ist er *krank*.', 'Adjektiv'], ['Wir haben *vielleicht* Glück.', 'Partikel']
];
const PLURAL = [['der Baum', 'die Bäume'], ['das Haus', 'die Häuser'], ['die Maus', 'die Mäuse'], ['der Vogel', 'die Vögel'], ['das Buch', 'die Bücher'], ['der Apfel', 'die Äpfel'],
  ['die Stadt', 'die Städte'], ['das Kind', 'die Kinder'], ['der Fuss', 'die Füsse'], ['die Hand', 'die Hände'], ['der Zahn', 'die Zähne'], ['das Museum', 'die Museen'],
  ['der Atlas', 'die Atlanten/die Atlasse'], ['das Thema', 'die Themen'], ['der Bus', 'die Busse'], ['das Ergebnis', 'die Ergebnisse'], ['die Nuss', 'die Nüsse'], ['der Ball', 'die Bälle'],
  ['das Glas', 'die Gläser'], ['der Wald', 'die Wälder'], ['die Kuh', 'die Kühe'], ['das Blatt', 'die Blätter'], ['der Bruder', 'die Brüder'], ['die Mutter', 'die Mütter'],
  ['das Auto', 'die Autos'], ['der Lehrer', 'die Lehrer'], ['die Firma', 'die Firmen'], ['das Virus', 'die Viren'], ['der Kaktus', 'die Kakteen'], ['das Datum', 'die Daten'],
  ['der Saal', 'die Säle'], ['das Boot', 'die Boote'], ['der Koch', 'die Köche'], ['das Schloss', 'die Schlösser'], ['die Wand', 'die Wände'], ['der Turm', 'die Türme']];
const STEIG = [['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten'],
  ['gross', 'grösser', 'am grössten'], ['alt', 'älter', 'am ältesten'], ['jung', 'jünger', 'am jüngsten'], ['kalt', 'kälter', 'am kältesten'], ['warm', 'wärmer', 'am wärmsten'],
  ['kurz', 'kürzer', 'am kürzesten'], ['lang', 'länger', 'am längsten'], ['stark', 'stärker', 'am stärksten'], ['klug', 'klüger', 'am klügsten'], ['dunkel', 'dunkler', 'am dunkelsten'],
  ['teuer', 'teurer', 'am teuersten'], ['schnell', 'schneller', 'am schnellsten'], ['laut', 'lauter', 'am lautesten'], ['heiss', 'heisser', 'am heissesten'], ['nass', 'nässer/nasser', 'am nässesten/am nassesten'],
  ['dumm', 'dümmer', 'am dümmsten'], ['arm', 'ärmer', 'am ärmsten'], ['scharf', 'schärfer', 'am schärfsten'], ['wild', 'wilder', 'am wildesten'], ['sauer', 'saurer', 'am sauersten']];
const deutsch = [
  { id: 'das-dass', titel: 'das oder dass?', text: 'Wähle das richtige Wort für die Lücke.', art: 'wahl', frage() {
    const [s, l] = zufall(DASDASS), gross = /^[A-Z]/.test(l);
    return { f: s.replace('___', '<span class="sp-luecke">___</span>'), a: [l], w: gross ? ['Das', 'Dass'] : ['das', 'dass'] }; } },
  { id: 'praeteritum', titel: 'Präteritum', text: 'Setze das Verb ins Präteritum (er/sie/es).', art: 'text', frage() {
    const [i, p] = zufall(VERBEN); return { f: `${i} → er/sie <span class="sp-luecke">___</span>`, a: [p] }; } },
  { id: 'partizip', titel: 'Partizip II', text: 'Schreibe das Partizip II (z. B. gehen → gegangen).', art: 'text', frage() {
    const [i, , p] = zufall(VERBEN); return { f: `${i} → hat/ist <span class="sp-luecke">___</span>`, a: [p] }; } },
  { id: 'wortarten', titel: 'Wortarten', text: 'Bestimme die Wortart des fetten Wortes.', art: 'wahl', frage() {
    const [s, w] = zufall(WORTARTEN); return { f: s.replace(/\*(.+?)\*/, '<b class="sp-wort">$1</b>'), a: [w], w: WA }; } },
  { id: 'plural', titel: 'Mehrzahl', text: 'Schreibe die Mehrzahl mit Artikel (der Baum → die Bäume).', art: 'text', frage() {
    const [e, m] = zufall(PLURAL); return { f: `${e} → <span class="sp-luecke">___</span>`, a: m.split('/') }; } },
  { id: 'steigerung', titel: 'Steigern', text: 'Schreibe die gesuchte Steigerungsform des Adjektivs.', art: 'text', frage() {
    const [g, k, s] = zufall(STEIG); return Math.random() < 0.5 ? { f: `${g} → <span class="sp-luecke">___</span> (Komparativ)`, a: k.split('/') } : { f: `${g} → <span class="sp-luecke">___</span> (Superlativ)`, a: s.split('/') }; } }
];

/* ---------- English ---------- */
const IRR = [
  ['be', 'was/were', 'been'], ['become', 'became', 'become'], ['begin', 'began', 'begun'], ['bite', 'bit', 'bitten'], ['blow', 'blew', 'blown'], ['break', 'broke', 'broken'],
  ['bring', 'brought', 'brought'], ['build', 'built', 'built'], ['buy', 'bought', 'bought'], ['catch', 'caught', 'caught'], ['choose', 'chose', 'chosen'], ['come', 'came', 'come'],
  ['cost', 'cost', 'cost'], ['cut', 'cut', 'cut'], ['do', 'did', 'done'], ['draw', 'drew', 'drawn'], ['drink', 'drank', 'drunk'], ['drive', 'drove', 'driven'],
  ['eat', 'ate', 'eaten'], ['fall', 'fell', 'fallen'], ['feed', 'fed', 'fed'], ['feel', 'felt', 'felt'], ['fight', 'fought', 'fought'], ['find', 'found', 'found'],
  ['fly', 'flew', 'flown'], ['forget', 'forgot', 'forgotten'], ['freeze', 'froze', 'frozen'], ['get', 'got', 'got/gotten'], ['give', 'gave', 'given'], ['go', 'went', 'gone'],
  ['grow', 'grew', 'grown'], ['have', 'had', 'had'], ['hear', 'heard', 'heard'], ['hide', 'hid', 'hidden'], ['hit', 'hit', 'hit'], ['hold', 'held', 'held'],
  ['hurt', 'hurt', 'hurt'], ['keep', 'kept', 'kept'], ['know', 'knew', 'known'], ['lead', 'led', 'led'], ['learn', 'learnt/learned', 'learnt/learned'], ['leave', 'left', 'left'],
  ['lend', 'lent', 'lent'], ['let', 'let', 'let'], ['lose', 'lost', 'lost'], ['make', 'made', 'made'], ['mean', 'meant', 'meant'], ['meet', 'met', 'met'],
  ['pay', 'paid', 'paid'], ['put', 'put', 'put'], ['read', 'read', 'read'], ['ride', 'rode', 'ridden'], ['ring', 'rang', 'rung'], ['rise', 'rose', 'risen'],
  ['run', 'ran', 'run'], ['say', 'said', 'said'], ['see', 'saw', 'seen'], ['sell', 'sold', 'sold'], ['send', 'sent', 'sent'], ['shake', 'shook', 'shaken'],
  ['shoot', 'shot', 'shot'], ['show', 'showed', 'shown'], ['shut', 'shut', 'shut'], ['sing', 'sang', 'sung'], ['sink', 'sank', 'sunk'], ['sit', 'sat', 'sat'],
  ['sleep', 'slept', 'slept'], ['speak', 'spoke', 'spoken'], ['spend', 'spent', 'spent'], ['stand', 'stood', 'stood'], ['steal', 'stole', 'stolen'], ['swim', 'swam', 'swum'],
  ['take', 'took', 'taken'], ['teach', 'taught', 'taught'], ['tell', 'told', 'told'], ['think', 'thought', 'thought'], ['throw', 'threw', 'thrown'], ['understand', 'understood', 'understood'],
  ['wake', 'woke', 'woken'], ['wear', 'wore', 'worn'], ['win', 'won', 'won'], ['write', 'wrote', 'written'], ['dream', 'dreamt/dreamed', 'dreamt/dreamed'], ['spell', 'spelt/spelled', 'spelt/spelled']
];
const KOMP = [ /* adjective, comparative, superlative */
  ['good', 'better', 'best'], ['bad', 'worse', 'worst'], ['big', 'bigger', 'biggest'], ['small', 'smaller', 'smallest'], ['happy', 'happier', 'happiest'], ['easy', 'easier', 'easiest'],
  ['hot', 'hotter', 'hottest'], ['thin', 'thinner', 'thinnest'], ['funny', 'funnier', 'funniest'], ['far', 'further/farther', 'furthest/farthest'], ['beautiful', 'more beautiful', 'most beautiful'],
  ['interesting', 'more interesting', 'most interesting'], ['expensive', 'more expensive', 'most expensive'], ['dangerous', 'more dangerous', 'most dangerous'], ['fast', 'faster', 'fastest'],
  ['old', 'older', 'oldest'], ['young', 'younger', 'youngest'], ['heavy', 'heavier', 'heaviest'], ['nice', 'nicer', 'nicest'], ['large', 'larger', 'largest'], ['wet', 'wetter', 'wettest'],
  ['busy', 'busier', 'busiest'], ['famous', 'more famous', 'most famous'], ['difficult', 'more difficult', 'most difficult'], ['cheap', 'cheaper', 'cheapest'], ['little', 'less', 'least'],
  ['many', 'more', 'most'], ['sad', 'sadder', 'saddest'], ['early', 'earlier', 'earliest'], ['important', 'more important', 'most important']
];
const PLU = [['child', 'children'], ['man', 'men'], ['woman', 'women'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice'], ['person', 'people'], ['sheep', 'sheep'], ['fish', 'fish'],
  ['knife', 'knives'], ['wife', 'wives'], ['leaf', 'leaves'], ['half', 'halves'], ['life', 'lives'], ['wolf', 'wolves'], ['shelf', 'shelves'], ['city', 'cities'], ['baby', 'babies'],
  ['party', 'parties'], ['day', 'days'], ['boy', 'boys'], ['box', 'boxes'], ['bus', 'buses'], ['glass', 'glasses'], ['watch', 'watches'], ['dish', 'dishes'], ['potato', 'potatoes'],
  ['tomato', 'tomatoes'], ['hero', 'heroes'], ['photo', 'photos'], ['piano', 'pianos'], ['deer', 'deer'], ['goose', 'geese'], ['country', 'countries'], ['key', 'keys']];
const english = [
  { id: 'past-simple', titel: 'Past simple', text: 'Irregular verbs: write the past simple.', art: 'text', frage() {
    const [i, p] = zufall(IRR); return { f: `${i} → yesterday I <span class="sp-luecke">___</span>`, a: p.split('/') }; } },
  { id: 'past-participle', titel: 'Past participle', text: 'Irregular verbs: write the past participle (3rd form).', art: 'text', frage() {
    const [i, , p] = zufall(IRR); return { f: `${i} → I have <span class="sp-luecke">___</span>`, a: p.split('/') }; } },
  { id: 'comparison', titel: 'Comparatives and superlatives', text: 'Write the comparative or the superlative.', art: 'text', frage() {
    const [a, k, s] = zufall(KOMP); return Math.random() < 0.5 ? { f: `${a} → <span class="sp-luecke">___</span> (than)`, a: k.split('/') } : { f: `${a} → the <span class="sp-luecke">___</span>`, a: s.split('/') }; } },
  { id: 'plurals', titel: 'Irregular plurals', text: 'Write the plural (child → children).', art: 'text', frage() {
    const [e, m] = zufall(PLU); return { f: `one ${e} → two <span class="sp-luecke">___</span>`, a: [m] }; } }
];

window.ZOPAMP_SPRINT = { mathe, deutsch, english };
})();
