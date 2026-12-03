/* Team 1 AZ – Combat-Mode: Inhalte
   Jede Kompetenz hat drei Stufen (easy, medium, hard) mit je 10 Combats zu 13 Fragen.
   Die Fragen werden mit einem festen Zufallsgenerator erzeugt: Combat 4 auf «Hardcore» ist auf
   allen Geräten genau gleich – so spielen alle im Duell dieselben Fragen.

   Frageformat:
   { typ: 'wahl', f: 'Frage', opts: [...], a: 'richtige Option' }
   { typ: 'text', f: 'Frage', acc: ['akzeptiert', ...], a: 'Musterlösung', gross?: true (Gross/klein zählt), zahl?: true, koord?: true }
   Optional: svg (Zeichnung), erkl (kurze Erklärung nach der Auflösung), sub (Hinweis unter der Frage).
   In f/erkl: **fett**, __unterstrichen__ */
(() => {
const STUFEN = [
  { id: 'easy', name: 'Easy', icon: '👶', sek: 20, gewicht: 1, text: 'Erkennen und auswählen – 3 Möglichkeiten' },
  { id: 'medium', name: 'Medium', icon: '⛰️', sek: 12, gewicht: 2, text: '4 Möglichkeiten mit typischen Fehlern, Sätze, gemischt' },
  { id: 'hard', name: 'Hardcore', icon: '💀', sek: 7, gewicht: 3, text: 'Selbst schreiben – mit Ausnahmen und Fallen' }
];
const N_FRAGEN = 13, N_COMBATS = 10;

/* ---------- Zufall (deterministisch) ---------- */
function hash(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return (h ^= h >>> 16) >>> 0; }; }
function rng(seed) {
  let a = hash(seed)();
  const next = () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    next, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: l => l[Math.floor(next() * l.length)],
    shuffle: l => { const c = [...l]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; },
    sample: (l, n) => r.shuffle(l).slice(0, n),
    ja: (p = 0.5) => next() < p
  };
  return r;
}

/* ---------- Fragen bauen ---------- */
const uniq = l => [...new Set(l)];
/* Auswahlfrage: richtige Antwort + Ablenker (doppelte und die richtige werden entfernt) */
function W(r, f, a, falsche, n, extra = {}) {
  const ab = uniq(falsche.map(String)).filter(x => x !== String(a));
  if (ab.length < n - 1) return null;
  return { typ: 'wahl', f, a: String(a), opts: r.shuffle([String(a), ...ab.slice(0, n - 1)]), ...extra };
}
function T(f, acc, extra = {}) { acc = uniq([].concat(acc).map(String)); return { typ: 'text', f, a: extra.a || acc[0], acc, ...extra }; }
const ANZ = { easy: 3, medium: 4 };
/* Ablenker aus einer Liste: zuerst «passende» (Bewertung), sonst zufällig */
function ablenker(r, liste, richtig, n, score) {
  const k = r.shuffle(liste.filter(x => x !== richtig));
  if (score) k.sort((x, y) => score(y) - score(x));
  return k.slice(0, n);
}

/* ---------- Normalisieren und prüfen ---------- */
const ohneAkzent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const grund = s => String(s ?? '').replace(/[’‘`´]/g, "'").replace(/\s*'\s*/g, "'").replace(/[–—−]/g, '-').replace(/\s+/g, ' ').replace(/^[\s.!?,;:]+|[\s.!?,;:]+$/g, '').trim();
const normText = (s, gross) => { s = grund(s).replace(/ß/g, 'ss'); s = ohneAkzent(s); return gross ? s : s.toLowerCase(); };
const zahlWert = s => { const t = String(s ?? '').trim().replace(/[\s'’]/g, '').replace(/^[−–]/, '-').replace(',', '.'); return t !== '' && /^-?\d*\.?\d+$/.test(t) ? +t : NaN; };
const koordWert = s => { const m = String(s ?? '').replace(/[−–]/g, '-').match(/-?\d+/g); return m && m.length === 2 ? m.map(Number) : null; };
const potenzNorm = s => String(s ?? '').replace(/\s/g, '').replace(/\^/g, '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/[·*×]/g, '').replace(/[−–]/g, '-').toLowerCase();
function pruefe(q, eingabe) {
  if (eingabe == null || String(eingabe).trim() === '') return false;
  if (q.typ === 'wahl') return String(eingabe) === q.a;
  if (q.koord) { const e = koordWert(eingabe); return !!e && q.acc.some(x => { const k = koordWert(x); return k && k[0] === e[0] && k[1] === e[1]; }); }
  if (q.zahl) { const e = zahlWert(eingabe); return !isNaN(e) && q.acc.some(x => Math.abs(zahlWert(x) - e) < 1e-9); }
  if (q.term) { const e = potenzNorm(eingabe); return q.acc.some(x => potenzNorm(x) === e); }
  const e = normText(eingabe, q.gross);
  return q.acc.some(x => normText(x, q.gross) === e);
}

/* ---------- Wortschatz aus den Units ---------- */
const VOC_CACHE = {};
function finde(o, seen = new Set()) {
  if (!o || typeof o !== 'object' || seen.has(o)) return null; seen.add(o);
  if (o.typ === 'vocitrainer' && Array.isArray(o.woerter)) return o.woerter;
  for (const k in o) { const x = finde(o[k], seen); if (x) return x; }
  return null;
}
function voc(fachId, unit) {
  const key = fachId + '/' + unit;
  if (!VOC_CACHE[key]) { const f = (window.ZOPAMP_FAECHER || []).find(x => x.id === fachId); const t = f && f.themen.find(x => x.id === unit); VOC_CACHE[key] = ((t && finde(t)) || []).map(v => [String(v[0]).replace(/\s*\((?:m|f|m pl|f pl|m\/f pl|m\/f)\)/g, ''), v[1], v[2], v[3]]); }
  return VOC_CACHE[key];
}
/* Fremdwort-Eintrag → angenommene Schreibweisen */
function varianten(s) {
  let t = String(s).replace(/\s*\((?:m|f|m pl|f pl|m\/f pl|m\/f|pl|voir|dire|faire|avoir)\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  let teile = t.split(/\s*–\s*/).slice(0, 1);                    /* break – broke – broken → break */
  teile = teile.flatMap(x => x.split(/\s+\/\s+|,\s+/));           /* «le voisin / la voisine», «le docteur, le médecin» */
  const out = new Set();
  for (let x of teile) {
    x = x.trim(); if (!x) continue;
    const opt = x.match(/\(([^)]*)\)/);                            /* try (something) out → mit und ohne */
    const basis = opt ? [x.replace(/\s*\([^)]*\)\s*/, ' ').replace(/\s+/g, ' ').trim(), x.replace(/[()]/g, '')] : [x];
    for (const b of basis) {
      const sl = b.match(/^(.*?)(\S*?)\/(\S+)(.*)$/);              /* génial/e, sportif/sportive, le/la même */
      if (sl) {
        const [, vor, w1, w2, nach] = sl;
        const a1 = vor + w1 + nach, a2 = w2.length <= 2 && !/^(le|la|un)$/.test(w2) ? vor + w1 + w2 + nach : vor + w2 + nach;
        out.add(a1.trim()); out.add(a2.trim());
      } else out.add(b.trim());
    }
  }
  [...out].forEach(x => { if (/^to /.test(x)) out.add(x.slice(3)); });
  return [...out].filter(Boolean);
}
const ARTIKEL = /^(le|la|les|l'|un|une|des)\s?/i;
const istSatz = s => /[.!?]$/.test(s.trim()) || s.split(' ').length > 4;
const kurz = s => !istSatz(s) && s.replace(/\([^)]*\)/g, '').trim().split(/\s+/).length <= 3;
const deKurz = s => String(s).replace(/\s*\((?:Planet)\)/, '');

function vocabGen(fachId, unit, sprache) {
  const SP = sprache === 'en' ? 'Englisch' : 'Französisch';
  return (stufe, r) => {
    const V = voc(fachId, unit).filter(v => v && v[0] && v[1]);
    const alleDe = uniq(V.map(v => v[1])), alleFr = uniq(V.map(v => v[0]));
    const out = [];
    const woerter = r.shuffle(V);
    if (stufe === 'easy') {
      for (const w of woerter) {
        if (out.length >= N_FRAGEN) break;
        const q = out.length % 2 === 0
          ? W(r, `Was heisst «**${w[0]}**»?`, w[1], ablenker(r, alleDe, w[1], 2), 3)
          : W(r, `Wie heisst «**${w[1]}**» auf ${SP}?`, w[0], ablenker(r, alleFr, w[0], 2), 3);
        if (q) out.push(q);
      }
    } else if (stufe === 'medium') {
      for (const w of woerter) {
        if (out.length >= N_FRAGEN) break;
        const gleich = x => { const v = V.find(y => y[0] === x || y[1] === x); return (v && v[3] === w[3] ? 2 : 0) + (Math.abs(String(x).length - String(w[0]).length) <= 3 ? 1 : 0) + r.next(); };
        const satz = w[2] && (() => { const vs = varianten(w[0]).sort((a, b) => b.length - a.length); for (const x of vs) { const re = new RegExp(`(^|[^\\p{L}])(${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^\\p{L}]|$)`, 'iu'); if (x.length > 2 && re.test(w[2])) return { x, s: w[2].replace(re, '$1_____') }; } return null; })();
        const art = out.length % 3;
        let q = null;
        if (art === 0 && satz) q = W(r, `Welches Wort passt? «${satz.s}»`, w[0], ablenker(r, alleFr, w[0], 3, gleich), 4, { sub: `(${w[1]})`, erkl: w[2] });
        else if (art === 1) q = W(r, `Was heisst «**${w[0]}**»?`, w[1], ablenker(r, alleDe, w[1], 3, x => { const v = V.find(y => y[1] === x); return (v && v[3] === w[3] ? 2 : 0) + r.next(); }), 4);
        else q = W(r, `Wie heisst «**${w[1]}**» auf ${SP}?`, w[0], ablenker(r, alleFr, w[0], 3, gleich), 4);
        if (q) out.push(q);
      }
    } else {
      const kurze = woerter.filter(w => kurz(w[0]));
      for (const w of [...kurze, ...woerter.filter(w => !kurze.includes(w))]) {
        if (out.length >= N_FRAGEN) break;
        const acc = varianten(w[0]); if (!acc.length) continue;
        /* gleiche deutsche Bedeutung in der Liste → alle passenden Fremdwörter gelten */
        V.filter(v => v !== w && v[1] === w[1]).forEach(v => acc.push(...varianten(v[0])));
        const mitArt = sprache === 'fr' && ARTIKEL.test(w[0]);
        const satzAcc = acc.filter(x => !ARTIKEL.test(x) || sprache === 'en');
        const satz = w[2] && out.length % 3 === 2 && (() => { for (const x of [...satzAcc].sort((a, b) => b.length - a.length)) { const re = new RegExp(`(^|[^\\p{L}])(${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^\\p{L}]|$)`, 'iu'); if (x.length > 2 && re.test(w[2])) return { x, s: w[2].replace(re, '$1_____') }; } return null; })();
        if (satz) out.push(T(`Ergänze auf ${SP}: «${satz.s}»`, [satz.x], { sub: `(${w[1]})`, a: satz.x, erkl: w[2] }));
        else out.push(T(`Schreibe auf ${SP}${mitArt ? ' **mit Artikel**' : ''}: «**${deKurz(w[1])}**»`, acc, { a: w[0], sub: mitArt ? 'mit le, la, l\', les, un oder une' : '' }));
      }
    }
    return out;
  };
}

/* =====================================================================
   DEUTSCH
   ===================================================================== */
/* --- Verben & Zeitformen --- */
const PERS = [['ich', 0], ['du', 1], ['er', 2], ['Lea', 2], ['Mein Bruder', 2], ['wir', 3], ['ihr', 4], ['Die Kinder', 5], ['Meine Eltern', 5]];
const H_PR = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], S_PR = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const H_PT = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], S_PT = ['war', 'warst', 'war', 'waren', 'wart', 'waren'];
const W_PR = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
/* unregelmässig: Infinitiv | Präsens (ich,du,er,wir,ihr,sie) | Präteritum | Partizip | h/s | Ergänzung */
const UNREG = [
  'gehen|gehe,gehst,geht,gehen,geht,gehen|ging,gingst,ging,gingen,gingt,gingen|gegangen|s|nach Hause',
  'kommen|komme,kommst,kommt,kommen,kommt,kommen|kam,kamst,kam,kamen,kamt,kamen|gekommen|s|zu spät',
  'fahren|fahre,fährst,fährt,fahren,fahrt,fahren|fuhr,fuhrst,fuhr,fuhren,fuhrt,fuhren|gefahren|s|mit dem Velo',
  'laufen|laufe,läufst,läuft,laufen,lauft,laufen|lief,liefst,lief,liefen,lieft,liefen|gelaufen|s|durch den Wald',
  'schwimmen|schwimme,schwimmst,schwimmt,schwimmen,schwimmt,schwimmen|schwamm,schwammst,schwamm,schwammen,schwammt,schwammen|geschwommen|s|im See',
  'fliegen|fliege,fliegst,fliegt,fliegen,fliegt,fliegen|flog,flogst,flog,flogen,flogt,flogen|geflogen|s|nach London',
  'bleiben|bleibe,bleibst,bleibt,bleiben,bleibt,bleiben|blieb,bliebst,blieb,blieben,bliebt,blieben|geblieben|s|zu Hause',
  'fallen|falle,fällst,fällt,fallen,fallt,fallen|fiel,fielst,fiel,fielen,fielt,fielen|gefallen|s|vom Stuhl',
  'sehen|sehe,siehst,sieht,sehen,seht,sehen|sah,sahst,sah,sahen,saht,sahen|gesehen|h|einen Film',
  'lesen|lese,liest,liest,lesen,lest,lesen|las,last,las,lasen,last,lasen|gelesen|h|ein Buch',
  'essen|esse,isst,isst,essen,esst,essen|ass,assest,ass,assen,asst,assen|gegessen|h|einen Apfel',
  'geben|gebe,gibst,gibt,geben,gebt,geben|gab,gabst,gab,gaben,gabt,gaben|gegeben|h|eine Antwort',
  'nehmen|nehme,nimmst,nimmt,nehmen,nehmt,nehmen|nahm,nahmst,nahm,nahmen,nahmt,nahmen|genommen|h|den Bus',
  'sprechen|spreche,sprichst,spricht,sprechen,sprecht,sprechen|sprach,sprachst,sprach,sprachen,spracht,sprachen|gesprochen|h|mit der Lehrerin',
  'finden|finde,findest,findet,finden,findet,finden|fand,fandest,fand,fanden,fandet,fanden|gefunden|h|den Schlüssel',
  'schreiben|schreibe,schreibst,schreibt,schreiben,schreibt,schreiben|schrieb,schriebst,schrieb,schrieben,schriebt,schrieben|geschrieben|h|einen Brief',
  'trinken|trinke,trinkst,trinkt,trinken,trinkt,trinken|trank,trankst,trank,tranken,trankt,tranken|getrunken|h|einen Tee',
  'singen|singe,singst,singt,singen,singt,singen|sang,sangst,sang,sangen,sangt,sangen|gesungen|h|ein Lied',
  'schlafen|schlafe,schläfst,schläft,schlafen,schlaft,schlafen|schlief,schliefst,schlief,schliefen,schlieft,schliefen|geschlafen|h|im Zelt',
  'helfen|helfe,hilfst,hilft,helfen,helft,helfen|half,halfst,half,halfen,halft,halfen|geholfen|h|der Nachbarin',
  'treffen|treffe,triffst,trifft,treffen,trefft,treffen|traf,trafst,traf,trafen,traft,trafen|getroffen|h|einen Freund',
  'vergessen|vergesse,vergisst,vergisst,vergessen,vergesst,vergessen|vergass,vergassest,vergass,vergassen,vergasst,vergassen|vergessen|h|die Hausaufgaben',
  'tragen|trage,trägst,trägt,tragen,tragt,tragen|trug,trugst,trug,trugen,trugt,trugen|getragen|h|den Rucksack',
  'denken|denke,denkst,denkt,denken,denkt,denken|dachte,dachtest,dachte,dachten,dachtet,dachten|gedacht|h|an die Ferien',
  'bringen|bringe,bringst,bringt,bringen,bringt,bringen|brachte,brachtest,brachte,brachten,brachtet,brachten|gebracht|h|einen Kuchen',
  'wissen|weiss,weisst,weiss,wissen,wisst,wissen|wusste,wusstest,wusste,wussten,wusstet,wussten|gewusst|h|die Lösung',
  'rufen|rufe,rufst,ruft,rufen,ruft,rufen|rief,riefst,rief,riefen,rieft,riefen|gerufen|h|laut um Hilfe',
  'beginnen|beginne,beginnst,beginnt,beginnen,beginnt,beginnen|begann,begannst,begann,begannen,begannt,begannen|begonnen|h|mit der Arbeit',
  'werfen|werfe,wirfst,wirft,werfen,werft,werfen|warf,warfst,warf,warfen,warft,warfen|geworfen|h|den Ball'
].map(s => { const [inf, pr, pt, p2, hs, erg] = s.split('|'); return { inf, pr: pr.split(','), pt: pt.split(','), p2, hs, erg, unreg: true }; });
/* regelmässig: Infinitiv | Partizip | Ergänzung */
const REG = ['spielen|gespielt|Fussball', 'lernen|gelernt|für die Prüfung', 'kaufen|gekauft|ein Geschenk', 'machen|gemacht|einen Ausflug', 'kochen|gekocht|Spaghetti', 'wohnen|gewohnt|in Zürich', 'hören|gehört|Musik', 'fragen|gefragt|die Lehrerin', 'lachen|gelacht|über den Witz', 'warten|gewartet|auf den Bus', 'arbeiten|gearbeitet|im Garten', 'tanzen|getanzt|auf der Party', 'reisen|gereist|nach Italien', 'besuchen|besucht|die Grossmutter', 'erzählen|erzählt|eine Geschichte', 'telefonieren|telefoniert|mit Mia', 'malen|gemalt|ein Bild', 'putzen|geputzt|die Zähne', 'zeichnen|gezeichnet|eine Karte']
  .map(s => { const [inf, p2, erg] = s.split('|'); const st = inf.slice(0, -2), e = /[td]$|chn$|gn$|ffn$/.test(st) ? 'e' : '', z = /[sßxz]$/.test(st);
    return { inf, pr: [st + 'e', st + (z ? 't' : e + 'st'), st + e + 't', inf, st + e + 't', inf], pt: ['te', 'test', 'te', 'ten', 'tet', 'ten'].map(x => st + e + x), p2, hs: inf === 'reisen' ? 's' : 'h', erg, unreg: false }; });
const VERBEN = [...UNREG, ...REG];
const ZF = ['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II'];
/* Satz in einer Zeitform → { satz, fin (finites Verb), rest (infinite Teile) } */
function zeitform(v, p, zf) {
  const aux = v.hs === 's';
  switch (zf) {
    case 'Präsens': return { fin: v.pr[p], rest: '' };
    case 'Präteritum': return { fin: v.pt[p], rest: '' };
    case 'Perfekt': return { fin: (aux ? S_PR : H_PR)[p], rest: v.p2 };
    case 'Plusquamperfekt': return { fin: (aux ? S_PT : H_PT)[p], rest: v.p2 };
    case 'Futur I': return { fin: W_PR[p], rest: v.inf };
    case 'Futur II': return { fin: W_PR[p], rest: v.p2 + ' ' + (aux ? 'sein' : 'haben') };
  }
}
const gross1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function satzVon(v, [subj, p], zf) { const z = zeitform(v, p, zf); return { ...z, satz: gross1(`${subj} ${z.fin} ${v.erg}${z.rest ? ' ' + z.rest : ''}.`), subj }; }
/* typische Fehlformen */
function fehlformen(v, p, zf) {
  const st = v.inf.slice(0, -2), aux = v.hs === 's', z = zeitform(v, p, zf), f = [];
  const regPt = st + (/[td]$/.test(st) ? 'ete' : 'te') + ['', 'st', '', 'n', 't', 'n'][p];
  const regP2 = 'ge' + st + 't';
  if (zf === 'Präteritum') f.push(regPt, v.pt[(p + 3) % 6], v.pr[p], v.unreg ? v.pt[p] + 'te' : st + 'ete', (aux ? S_PR : H_PR)[p] + ' ' + v.p2);
  if (zf === 'Perfekt') f.push((aux ? H_PR : S_PR)[p] + ' ' + v.p2, (aux ? S_PR : H_PR)[p] + ' ' + regP2, (aux ? S_PT : H_PT)[p] + ' ' + v.p2, (aux ? S_PR : H_PR)[(p + 3) % 6] + ' ' + v.p2);
  if (zf === 'Plusquamperfekt') f.push((aux ? H_PT : S_PT)[p] + ' ' + v.p2, (aux ? S_PR : H_PR)[p] + ' ' + v.p2, (aux ? S_PT : H_PT)[p] + ' ' + regP2);
  if (zf === 'Futur I') f.push(W_PR[(p + 3) % 6] + ' ' + v.inf, W_PR[p] + ' ' + v.p2, 'wurde ' + v.inf, W_PR[p] + ' ' + v.pr[p]);
  if (zf === 'Präsens') f.push(v.pr[(p + 1) % 6], v.pt[p], st + ['e', 'st', 't', 'en', 't', 'en'][p], v.inf);
  return uniq(f).filter(x => x !== (z.fin + (z.rest ? ' ' + z.rest : '')));
}
function deVerben(stufe, r) {
  const out = [], verben = r.shuffle(VERBEN);
  for (let i = 0; out.length < N_FRAGEN && i < 200; i++) {
    const v = verben[i % verben.length], ps = r.pick(PERS), k = out.length % 3;
    if (stufe === 'easy') {
      const zfs = ['Präsens', 'Präteritum', 'Perfekt', 'Futur I'];
      if (k !== 2) { const zf = r.pick(zfs), s = satzVon(v, ps, zf); out.push(W(r, `Welche Zeitform? «${s.satz}»`, zf, r.shuffle(zfs.filter(x => x !== zf)), 3)); }
      else { const zf = r.pick(['Präteritum', 'Perfekt', 'Futur I']), p = ps[1];
        const form = z => { const x = zeitform(v, p, z); return x.fin + (x.rest ? ' … ' + x.rest : ''); };
        out.push(W(r, `Welche Form von «${v.inf}» steht im **${zf}**?`, form(zf), r.shuffle(['Präsens', 'Präteritum', 'Perfekt', 'Futur I'].filter(x => x !== zf)).map(form), 3, { sub: `(Person: ${ps[0] === 'Lea' || ps[0] === 'Die Kinder' ? ps[0] : ps[0]})` })); }
    } else if (stufe === 'medium') {
      if (k === 0) { const zf = r.pick(ZF), s = satzVon(v, ps, zf); out.push(W(r, `Welche Zeitform? «${s.satz}»`, zf, r.shuffle(ZF.filter(x => x !== zf)), 4)); }
      else { const zf = r.pick(['Präteritum', 'Perfekt', 'Präteritum', 'Plusquamperfekt', 'Futur I', 'Präsens']), z = zeitform(v, ps[1], zf), richtig = z.fin + (z.rest ? ' … ' + z.rest : '');
        const falsch = fehlformen(v, ps[1], zf).map(x => { const t = x.split(' '); return t.length > 1 ? t[0] + ' … ' + t.slice(1).join(' ') : x; });
        const luecke = gross1(`${ps[0]} ___ ${v.erg}${z.rest ? ' ___' : ''}.`);
        out.push(W(r, `«${luecke}» – **${zf}** von «${v.inf}»`, richtig, r.shuffle(falsch), 4)); }
    } else {
      const zf = r.pick(k === 0 ? ['Präteritum'] : k === 1 ? ['Perfekt', 'Präsens'] : ['Plusquamperfekt', 'Futur I', 'Präteritum', 'Perfekt']);
      if (zf === 'Präsens' && !/[äie]/.test(v.pr[1] + v.pr[2]) && v.unreg === false) continue;
      const z = zeitform(v, ps[1], zf), loesung = z.fin + (z.rest ? ' ' + z.rest : '');
      const luecke = gross1(`${ps[0]} ___ ${v.erg}${z.rest ? ' ___' : ''}.`);
      out.push(T(`«${luecke}» – **${zf}** von «${v.inf}»`, [loesung], { sub: z.rest ? 'Schreibe beide Verbteile, z. B. «bin gegangen».' : '' }));
    }
    if (out[out.length - 1] === null) out.pop();
  }
  return out;
}

/* --- Wortarten (5 Wortarten: Nomen, Verb, Adjektiv, Pronomen, Partikel) --- */
const WA = ['Nomen', 'Verb', 'Adjektiv', 'Pronomen', 'Partikel'];
/* [Satz mit __Wort__, Wortart, Stufe 1 = leicht, 2 = mittel, 3 = Falle] */
const WA_BANK = [
  ['Der __Hund__ bellt laut.', 'Nomen', 1], ['Die Kinder __spielen__ im Garten.', 'Verb', 1], ['Das Wasser ist __kalt__.', 'Adjektiv', 1], ['__Wir__ gehen ins Kino.', 'Pronomen', 1],
  ['Die Katze liegt __unter__ dem Tisch.', 'Partikel', 1], ['Mein __Bruder__ heisst Luca.', 'Nomen', 1], ['Lena __schreibt__ einen Brief.', 'Verb', 1], ['Das ist ein __schönes__ Bild.', 'Adjektiv', 1],
  ['__Er__ wohnt in Bern.', 'Pronomen', 1], ['Ich komme __heute__.', 'Partikel', 1], ['Die __Sonne__ scheint.', 'Nomen', 1], ['Der Zug __fährt__ ab.', 'Verb', 1], ['Der Berg ist sehr __hoch__.', 'Adjektiv', 1],
  ['Ich trinke Tee __und__ esse Brot.', 'Partikel', 1], ['__Sie__ lacht oft.', 'Pronomen', 1], ['Der __Lehrer__ erklärt die Aufgabe.', 'Nomen', 1], ['Wir __lernen__ Französisch.', 'Verb', 1], ['Der Tee ist __heiss__.', 'Adjektiv', 1],
  ['Das __Velo__ steht vor dem Haus.', 'Nomen', 1], ['Die __Blume__ blüht.', 'Nomen', 1], ['Der Vogel __fliegt__ weg.', 'Verb', 1], ['Die Strasse ist __nass__.', 'Adjektiv', 1], ['__Ich__ heisse Nina.', 'Pronomen', 1],
  ['Wir fahren __mit__ dem Bus.', 'Partikel', 1], ['Mein __Freund__ kommt mit.', 'Nomen', 1], ['Der Hund __rennt__ schnell.', 'Verb', 1], ['Das Brot ist __frisch__.', 'Adjektiv', 1], ['__Ihr__ seid zu spät.', 'Pronomen', 1],
  ['Die Tasche liegt __auf__ dem Stuhl.', 'Partikel', 1], ['Die __Lampe__ ist kaputt.', 'Nomen', 1], ['Wir __essen__ Pizza.', 'Verb', 1], ['Der Film ist __lustig__.', 'Adjektiv', 1], ['__Du__ bist nett.', 'Pronomen', 1],
  ['Ich spiele __oder__ lese.', 'Partikel', 1], ['Die Musik ist __leise__.', 'Adjektiv', 1], ['Mein Vater __kocht__ heute.', 'Verb', 1], ['Der __Schnee__ ist weiss.', 'Nomen', 1], ['Er wartet __hier__.', 'Partikel', 1], ['Ich __schlafe__ lange.', 'Verb', 1], ['Mia hat einen __roten__ Pullover.', 'Adjektiv', 1], ['Wo ist __mein__ Heft?', 'Pronomen', 2],
  ['Er singt __laut__.', 'Adjektiv', 2], ['Wir warten __seit__ einer Stunde.', 'Partikel', 2], ['Das Spiel war __spannend__.', 'Adjektiv', 2], ['__Dieses__ Buch gefällt mir.', 'Pronomen', 2],
  ['Er kommt nicht, __weil__ er krank ist.', 'Partikel', 2], ['Die __Freude__ war gross.', 'Nomen', 2], ['Wir __haben__ viel gelacht.', 'Verb', 2], ['Ich habe __keine__ Zeit.', 'Pronomen', 2],
  ['__Der__ Hund schläft.', 'Pronomen', 2], ['Sie läuft __schneller__ als ich.', 'Adjektiv', 2], ['Das Paket liegt __dort__.', 'Partikel', 2], ['__Jemand__ hat geklopft.', 'Pronomen', 2],
  ['Ich bin __sehr__ müde.', 'Partikel', 2], ['Die __Ferien__ beginnen bald.', 'Nomen', 2], ['Er __wird__ morgen zwölf.', 'Verb', 2], ['Hast __du__ Hunger?', 'Pronomen', 2],
  ['Das Konzert dauerte __lange__.', 'Adjektiv', 2], ['Er wartet __vor__ der Schule.', 'Partikel', 2], ['Das ist __unser__ Klassenzimmer.', 'Pronomen', 2], ['Wir __können__ nicht kommen.', 'Verb', 2],
  ['Die Stimmung war __fröhlich__.', 'Adjektiv', 2], ['Ich gehe __oft__ joggen.', 'Partikel', 2], ['Die __Mannschaft__ hat gewonnen.', 'Nomen', 2], ['Sie hilft __ihm__ bei den Aufgaben.', 'Pronomen', 2],
  ['Das __Lesen__ macht mir Spass.', 'Nomen', 3], ['Beim __Schwimmen__ friere ich.', 'Nomen', 3], ['Sie wünscht ihm alles __Gute__.', 'Nomen', 3], ['Ich habe etwas __Neues__ gekauft.', 'Nomen', 3],
  ['Der __lachende__ Junge winkt.', 'Adjektiv', 3], ['Sie ist am __schnellsten__.', 'Adjektiv', 3], ['Das ist __gestern__ passiert.', 'Partikel', 3], ['__Das__ glaube ich nicht.', 'Pronomen', 3],
  ['Ich weiss, __dass__ du recht hast.', 'Partikel', 3], ['Das Buch, __das__ auf dem Tisch liegt, ist neu.', 'Pronomen', 3], ['Die Suppe ist __zu__ heiss.', 'Partikel', 3], ['Er geht __zu__ seiner Tante.', 'Partikel', 3],
  ['Er __ist__ müde.', 'Verb', 3], ['Ich __werde__ Tierärztin.', 'Verb', 3], ['Der Kuchen riecht __gut__.', 'Adjektiv', 3], ['Sie arbeitet __gern__.', 'Partikel', 3],
  ['Wir sehen uns am __Abend__.', 'Nomen', 3], ['Wir treffen uns __abends__.', 'Partikel', 3], ['__Alle__ haben gelacht.', 'Pronomen', 3], ['Das ist zum __Lachen__.', 'Nomen', 3],
  ['Die Prüfung war __leicht__.', 'Adjektiv', 3], ['Das __Blau__ des Meeres ist wunderschön.', 'Nomen', 3], ['__Ihr__ Hund ist süss.', 'Pronomen', 3], ['Komm __bitte__ her!', 'Partikel', 3],
  ['Er hat __nichts__ gesagt.', 'Pronomen', 3], ['Das __Gelernte__ hilft mir.', 'Nomen', 3], ['Sie hat den Bus __verpasst__.', 'Verb', 3], ['Der Zug kommt __pünktlich__.', 'Adjektiv', 3]
];
function deWortarten(stufe, r) {
  const pool = r.shuffle(WA_BANK.filter(x => stufe === 'easy' ? x[2] === 1 : stufe === 'medium' ? x[2] <= 2 || r.ja(0.4) : x[2] >= 2));
  return pool.slice(0, N_FRAGEN).map(([s, wa]) => stufe === 'hard'
    ? T(`Welche Wortart ist das unterstrichene Wort? «${s}»`, [wa], { sub: 'Nomen, Verb, Adjektiv, Pronomen oder Partikel', erkl: WA_ERKL[wa] })
    : W(r, `Welche Wortart ist das unterstrichene Wort? «${s}»`, wa, stufe === 'easy' ? r.shuffle(['Nomen', 'Verb', 'Adjektiv'].includes(wa) ? ['Nomen', 'Verb', 'Adjektiv'] : [wa === 'Pronomen' ? 'Verb' : 'Nomen', 'Adjektiv', 'Verb', 'Nomen']) : r.shuffle(WA), ANZ[stufe], { erkl: WA_ERKL[wa] }));
}
const WA_ERKL = { Nomen: 'Nomen: Man kann einen Begleiter davorsetzen (das Lesen, etwas Neues).', Verb: 'Verb: Man kann es konjugieren (ich bin, du bist …).', Adjektiv: 'Adjektiv: Man kann es steigern oder zwischen Begleiter und Nomen setzen.', Pronomen: 'Pronomen: Begleiter oder Stellvertreter eines Nomens.', Partikel: 'Partikel: unveränderlich (Adverb, Präposition, Konjunktion).' };

/* --- Gross- und Kleinschreibung --- */
const GK_NOMEN = ['der hund', 'die schule', 'der baum', 'der tisch', 'der freund', 'die sonne', 'das haus', 'das buch', 'das auto', 'der wald', 'der apfel', 'die stadt', 'der berg', 'das fenster', 'die katze', 'das velo', 'die lehrerin', 'das zimmer', 'die blume', 'das brot', 'der garten', 'der fluss', 'der himmel', 'der stuhl'];
const GK_ADJ = ['schnell', 'gross', 'rot', 'lustig', 'warm', 'klein', 'müde', 'dunkel', 'freundlich', 'neu', 'alt', 'schön'];
const GK_ANDERE = ['laufen', 'spielen', 'schnell', 'gross', 'rot', 'schreiben', 'lustig', 'singen', 'warm', 'leise', 'essen', 'klein', 'müde', 'lachen', 'springen', 'dunkel', 'kochen', 'freundlich', 'lesen', 'neu'];
/* Sätze mit {Zielwort} in korrekter Schreibung */
const GK_BANK = [
  'Beim {Lesen} vergesse ich die Zeit.', 'Ich wünsche dir alles {Gute}.', 'Wir treffen uns heute {Abend}.', 'Am {Montag} habe ich Sport.', 'Ich gehe {montags} ins Training.',
  'Das {Schwimmen} macht mir Spass.', 'Sie hat etwas {Neues} gekauft.', 'Nichts {Besonderes} ist passiert.', 'Das ist zum {Lachen}.', 'Viel {Glück} bei der Prüfung!',
  'Er ist der {Schnellste} der Klasse.', 'Er läuft am {schnellsten}.', 'Haben {Sie} gut geschlafen, Herr Meier?', 'Kommt {ihr} morgen mit?', 'Vielen Dank für {Ihre} Hilfe, Frau Huber.',
  'Das {Blau} des Himmels ist schön.', 'Der Himmel ist heute {blau}.', 'Wir essen am {Abend} zusammen.', 'Wir essen {abends} zusammen.', 'Im {Voraus} danke ich dir.',
  'Der {Kleine} weint.', 'Ich freue mich aufs {Wochenende}.', 'Vom vielen {Rennen} bin ich müde.', 'Etwas {Süsses} wäre jetzt fein.', 'Es ist schon {spät}.',
  'Heute {Morgen} war es neblig.', 'Am {besten} kommst du früh.', 'Sie ist die {Beste} im Team.', 'Die {Zürcher} Altstadt ist schön.', 'Er hat grossen {Hunger}.',
  'Ich lerne {schwimmen}.', 'Wir gehen am Samstag {wandern}.', 'Lass das {Schreien}!', 'Er kam zu {Fuss}.', 'Wir fahren gern {Ski}.',
  'Mir ist {kalt}.', 'Das {Wandern} ist schön.', 'Sie wohnt in der {Schweiz}.', 'Alles {Liebe} zum Geburtstag!',
  'Gestern {Nachmittag} regnete es.', 'Sie kommt {morgen} zurück.', 'Er wartet seit {Stunden}.', 'Wir haben {viel} gelacht.', 'Ich habe {nichts} gehört.',
  'Beim {Essen} spricht man nicht mit vollem Mund.', 'Mein {Lieblingsfach} ist Mathe.', 'Die {Schweizer} Berge sind hoch.', 'Sie kauft {zwei} Brote.', 'Er wurde {Zweiter} im Rennen.'
];
const gkZiel = s => s.match(/\{([^}]+)\}/)[1];
const gkSatz = (s, w) => s.replace(/\{[^}]+\}/, w);
const toggle = w => w.charAt(0) === w.charAt(0).toUpperCase() ? w.charAt(0).toLowerCase() + w.slice(1) : gross1(w);
function deGrossKlein(stufe, r) {
  const out = [];
  if (stufe === 'easy') {
    const nomen = r.shuffle(GK_NOMEN), andere = r.shuffle(GK_ANDERE), nw = i => nomen[i % nomen.length].split(' ')[1];
    for (let i = 0; out.length < N_FRAGEN; i++) {
      const k = i % 3;
      if (k === 0) out.push(W(r, 'Welches Wort schreibt man **gross**?', gross1(nw(i)), [andere[(2 * i) % andere.length], andere[(2 * i + 1) % andere.length]], 3, { erkl: 'Nomen schreibt man gross.' }));
      else if (k === 1) out.push(W(r, 'Welches Wort schreibt man **klein**?', andere[(2 * i) % andere.length], [gross1(nw(i + 5)), gross1(nw(i + 9))], 3, { erkl: 'Verben und Adjektive schreibt man klein.' }));
      else { const [art, n] = nomen[(i + 3) % nomen.length].split(' '), adj = GK_ADJ[(i + 7) % GK_ADJ.length], ok = `${gross1(art)} ${gross1(n)} ist ${adj}.`;
        out.push(W(r, 'Welcher Satz ist **richtig** geschrieben?', ok, [`${art} ${gross1(n)} ist ${adj}.`, `${gross1(art)} ${n} ist ${adj}.`, `${gross1(art)} ${gross1(n)} ist ${gross1(adj)}.`], 3, { erkl: 'Satzanfang und Nomen gross, Adjektive klein.' })); }
    }
    return out;
  }
  const bank = r.shuffle(GK_BANK);
  for (const s of bank) {
    if (out.length >= N_FRAGEN) break;
    const z = gkZiel(s), ok = gkSatz(s, z);
    if (stufe === 'medium') {
      const woerter = ok.split(' '), idx = woerter.map((w, i) => i).filter(i => i > 0 && !woerter[i].includes(z) && /^[A-Za-zÄÖÜäöü]{3,}/.test(woerter[i]));
      const j = r.pick(idx); const tw = j != null ? woerter.map((w, i) => i === j ? toggle(w) : w).join(' ') : null;
      const f1 = gkSatz(s, toggle(z)), f2 = tw, f3 = tw && gkSatz(tw.replace(z, '{' + z + '}'), toggle(z));
      const q = W(r, 'Welcher Satz ist **richtig** geschrieben?', ok, [f1, f2, f3].filter(Boolean), 4);
      if (q) out.push(q);
    } else {
      out.push(T(`Schreibe das Wort in der Klammer richtig: «${gkSatz(s, '___')}» (${z.toLowerCase()})`, [z], { gross: true, a: z, erkl: ok }));
    }
  }
  return out;
}

/* =====================================================================
   ENGLISH – Grammatik
   ===================================================================== */
/* Comparatives and superlatives: [adj, comparative, superlative, typischer Fehler-Komparativ, Fehler-Superlativ] */
const ADJ_EN = [
  ['old', 'older', 'the oldest'], ['tall', 'taller', 'the tallest'], ['long', 'longer', 'the longest'], ['short', 'shorter', 'the shortest'], ['fast', 'faster', 'the fastest'], ['cheap', 'cheaper', 'the cheapest'], ['small', 'smaller', 'the smallest'],
  ['nice', 'nicer', 'the nicest'], ['large', 'larger', 'the largest'], ['safe', 'safer', 'the safest'], ['big', 'bigger', 'the biggest'], ['hot', 'hotter', 'the hottest'], ['thin', 'thinner', 'the thinnest'], ['wet', 'wetter', 'the wettest'],
  ['heavy', 'heavier', 'the heaviest'], ['sunny', 'sunnier', 'the sunniest'], ['easy', 'easier', 'the easiest'], ['funny', 'funnier', 'the funniest'], ['busy', 'busier', 'the busiest'], ['happy', 'happier', 'the happiest'], ['early', 'earlier', 'the earliest'],
  ['expensive', 'more expensive', 'the most expensive'], ['beautiful', 'more beautiful', 'the most beautiful'], ['dangerous', 'more dangerous', 'the most dangerous'], ['famous', 'more famous', 'the most famous'], ['interesting', 'more interesting', 'the most interesting'],
  ['exciting', 'more exciting', 'the most exciting'], ['difficult', 'more difficult', 'the most difficult'], ['popular', 'more popular', 'the most popular'], ['modern', 'more modern', 'the most modern'], ['comfortable', 'more comfortable', 'the most comfortable'],
  ['good', 'better', 'the best'], ['bad', 'worse', 'the worst'], ['far', 'further', 'the furthest']
];
const COMP_SAETZE = [
  ['The Thames is ___ than the Aare.', 'long', 'c'], ['Tower Bridge is ___ than the Millennium Bridge.', 'old', 'c'], ['My suitcase is ___ than yours.', 'heavy', 'c'], ['A ferry is ___ than a plane.', 'cheap', 'c'],
  ['Flying is ___ than going by bus.', 'expensive', 'c'], ['Today is ___ than yesterday.', 'hot', 'c'], ['This test is ___ than the last one.', 'easy', 'c'], ['My new phone is ___ than my old one.', 'good', 'c'],
  ['The weather is ___ than last week.', 'bad', 'c'], ['Climbing is ___ than swimming.', 'dangerous', 'c'], ['London is ___ than Zurich.', 'big', 'c'], ['Our school is ___ from the lake than yours.', 'far', 'c'],
  ['Mount Everest is ___ mountain in the world.', 'high', 's'], ['This is ___ day of my life!', 'happy', 's'], ['It was ___ film I have ever seen.', 'bad', 's'], ['She is ___ player in our team.', 'good', 's'],
  ['The Shard is ___ building in London.', 'tall', 's'], ['That was ___ bridge we visited.', 'beautiful', 's'], ['This is ___ room in the hotel.', 'expensive', 's'], ['August is ___ month of the year.', 'hot', 's'],
  ['Which is ___ river in Europe?', 'long', 's'], ['Tom is ___ boy in our class.', 'funny', 's'], ['This is ___ way to school.', 'safe', 's'], ['That is ___ museum in town.', 'famous', 's']
];
ADJ_EN.push(['high', 'higher', 'the highest']);
const adjEn = a => ADJ_EN.find(x => x[0] === a);
function compFehler(x, art) {
  const [a, c, s] = x, lang = c.startsWith('more');
  const f = art === 'c'
    ? [lang ? a + 'er' : 'more ' + a, s.replace('the ', ''), a, c + ' then', lang ? 'most ' + a : 'more ' + c]
    : [c, 'the ' + (lang ? a + 'est' : 'most ' + a), s.replace('the ', ''), 'the more ' + a, 'the ' + c];
  if (a === 'good') f.push(art === 'c' ? 'gooder' : 'the goodest'); if (a === 'bad') f.push(art === 'c' ? 'badder' : 'the baddest');
  if (/[^aeiou][aeiou][bgnt]$/.test(a)) f.push(art === 'c' ? a + 'er' : 'the ' + a + 'est');
  if (/y$/.test(a)) f.push(art === 'c' ? a + 'er' : 'the ' + a + 'est');
  return uniq(f);
}
function enComp(stufe, r) {
  const out = [];
  const saetze = r.shuffle(COMP_SAETZE), adjs = r.shuffle(ADJ_EN);
  for (let i = 0; out.length < N_FRAGEN && i < 60; i++) {
    const k = i % 2;
    if (stufe === 'easy') {
      const x = adjs[i % adjs.length], art = r.ja() ? 'c' : 's';
      out.push(W(r, `What is the **${art === 'c' ? 'comparative' : 'superlative'}** of «${x[0]}»?`, art === 'c' ? x[1] : x[2], [x[0], art === 'c' ? x[2] : x[1]], 3));
    } else if (stufe === 'medium' && k === 1) {
      const x = adjs[i % adjs.length], art = r.ja() ? 'c' : 's', ok = art === 'c' ? x[1] : x[2];
      out.push(W(r, `Which is the correct **${art === 'c' ? 'comparative' : 'superlative'}** of «${x[0]}»?`, ok, r.shuffle(compFehler(x, art)), 4));
    } else if (stufe === 'medium' || k === 0) {
      const [s, a, art] = saetze[i % saetze.length], x = adjEn(a), ok = art === 'c' ? x[1] : x[2];
      if (stufe === 'hard') { out.push(T(`«${s}» (${a})`, [ok, art === 's' ? ok.replace('the ', '') : ok].filter(y => art === 'c' || y.startsWith('the')), { a: ok, sub: art === 's' ? 'mit «the»' : '' })); continue; }
      out.push(W(r, `Choose the right form: «${s}» (${a})`, ok, r.shuffle(compFehler(x, art)), 4));
    } else {
      const x = adjs[i % adjs.length], art = r.ja() ? 'c' : 's';
      out.push(T(`Write the **${art === 'c' ? 'comparative' : 'superlative'}** of «${x[0]}».`, art === 'c' ? [x[1]] : [x[2], x[2].replace('the ', '')], { a: art === 'c' ? x[1] : x[2] }));
    }
    if (out[out.length - 1] === null) out.pop();
  }
  return out;
}

/* Numbers */
const EINER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const ZEHNER = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function enZahl(n) {
  if (n < 20) return EINER[n];
  if (n < 100) return ZEHNER[Math.floor(n / 10)] + (n % 10 ? '-' + EINER[n % 10] : '');
  if (n < 1000) return EINER[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + enZahl(n % 100) : '');
  if (n < 1e6) { const t = Math.floor(n / 1000), rest = n % 1000; return enZahl(t) + ' thousand' + (rest ? (rest < 100 ? ' and ' : ' ') + enZahl(rest) : ''); }
  const m = Math.floor(n / 1e6), rest = n % 1e6; return enZahl(m) + ' million' + (rest ? ' ' + enZahl(rest) : '');
}
const enJahr = j => { const a = Math.floor(j / 100), b = j % 100; return b === 0 ? enZahl(a) + ' hundred' : enZahl(a) + ' ' + (b < 10 ? 'oh ' + EINER[b] : enZahl(b)); };
const enZiffern = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function zahlFehler(n) {
  const s = enZahl(n), f = [];
  f.push(s.replace(' and ', ' '), s.replace('hundred', 'hundreds'), s.replace('thousand', 'thousands'), s.replace('million', 'millions'), s.replace('forty', 'fourty'), s.replace('-', ' '));
  if (n % 100 >= 13 && n % 100 <= 19) { const t = n - n % 100 + (n % 10) * 10; f.push(enZahl(t)); }
  if (n % 100 >= 20 && n % 10 === 0 && n % 100 <= 90) { const t = n - n % 100 + n % 100 / 10 + 10; f.push(enZahl(t)); }
  f.push(enZahl(n + (n > 100 ? 100 : 10)), enZahl(Math.max(1, n - (n > 100 ? 10 : 1))));
  return uniq(f).filter(x => x !== s);
}
function enNumbers(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const k = i % 4;
    if (stufe === 'easy') {
      const n = k === 0 ? r.int(11, 19) : k === 1 ? r.int(2, 9) * 10 : k === 2 ? r.int(21, 99) : r.int(101, 999);
      const fals = [enZahl(n + r.int(2, 6)), enZahl(Math.max(1, n - r.int(2, 6))), enZahl(n * 2 > 999 ? n - 50 : n * 2)];
      out.push(k % 2 === 0 ? W(r, `How do you write **${enZiffern(n)}** in words?`, enZahl(n), r.shuffle(fals), 3) : W(r, `Which number is «**${enZahl(n)}**»?`, enZiffern(n), r.shuffle([n + r.int(3, 9), n * 2, Math.max(1, n - r.int(3, 9))].map(enZiffern)), 3));
    } else if (stufe === 'medium') {
      if (k === 0) { const n = r.pick([r.int(13, 19), r.int(3, 9) * 10, r.int(101, 999), r.int(1001, 9999), r.int(2, 9) * 1e6]); out.push(W(r, `How do you say **${enZiffern(n)}**?`, enZahl(n), r.shuffle(zahlFehler(n)), 4)); }
      else if (k === 1) { const j = r.int(1950, 2025); out.push(W(r, `How do you say the year **${j}**?`, enJahr(j), r.shuffle([enZahl(j), enJahr(j + 10), enJahr(j).replace(/^(\S+) /, '$1 hundred '), enZahl(Math.floor(j / 100)) + ' ' + enZahl(j % 100).replace('-', ' ')]).filter(x => x !== enJahr(j)), 4)); }
      else if (k === 2) { const a = r.int(1, 9), b = r.int(1, 9); out.push(W(r, `How do you say **${a}.${b}**?`, `${EINER[a]} point ${EINER[b]}`, [`${EINER[a]} comma ${EINER[b]}`, `${EINER[a]} dot ${EINER[b]}`, enZahl(a * 10 + b), `${EINER[a]} and ${EINER[b]}`], 4)); }
      else { const n = r.int(1001, 99999); out.push(W(r, `Which number is «**${enZahl(n)}**»?`, enZiffern(n), r.shuffle([String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), enZiffern(n + 100), enZiffern(Math.floor(n / 10)), enZiffern(n + 1000)]), 4, { erkl: 'Tausender trennt man im Englischen mit Komma: 7,954.' })); }
    } else {
      if (k === 0) { const n = r.pick([r.int(101, 999), r.int(1001, 9999), r.int(11000, 99000)]); out.push(T(`Write in digits: «${enZahl(n)}»`, [String(n)], { zahl: true, a: enZiffern(n) })); }
      else if (k === 1) { const n = r.pick([14, 15, 16, 18, 19, 40, 50, 80, 90, 12, 13, 30, 11, 100]); out.push(T(`Write in words: **${n}**`, n === 100 ? ['one hundred', 'a hundred'] : [enZahl(n)], { erkl: n === 40 ? 'forty – ohne u!' : '' })); }
      else if (k === 2) { const j = r.pick([1984, 1999, 2010, 1966, 2025, 1848, 1291, 2008, 1975]); out.push(T(`Write the year in digits: «${enJahr(j)}»`, [String(j)], { zahl: true })); }
      else { const a = r.int(1, 9), b = r.int(1, 9); out.push(T(`Write in digits: «${EINER[a]} point ${EINER[b]}»`, [`${a}.${b}`], { zahl: true, a: `${a}.${b}` })); }
    }
  }
  return out.filter(Boolean);
}

/* Present continuous / present simple */
const PC_VERBEN = [
  ['run', 'running', 'runs', 'in the park'], ['swim', 'swimming', 'swims', 'in the lake'], ['make', 'making', 'makes', 'a cake'], ['sit', 'sitting', 'sits', 'on the sofa'], ['lie', 'lying', 'lies', 'on the beach'],
  ['write', 'writing', 'writes', 'an email'], ['watch', 'watching', 'watches', 'TV'], ['play', 'playing', 'plays', 'football'], ['study', 'studying', 'studies', 'for a test'], ['go', 'going', 'goes', 'to school'],
  ['have', 'having', 'has', 'breakfast'], ['do', 'doing', 'does', 'homework'], ['read', 'reading', 'reads', 'a comic'], ['eat', 'eating', 'eats', 'an apple'], ['dance', 'dancing', 'dances', 'in the kitchen'],
  ['cook', 'cooking', 'cooks', 'dinner'], ['wait', 'waiting', 'waits', 'for the bus'], ['fly', 'flying', 'flies', 'to London'], ['take', 'taking', 'takes', 'photos'], ['get', 'getting', 'gets', 'up'],
  ['stop', 'stopping', 'stops', 'at the corner'], ['ride', 'riding', 'rides', 'a horse'], ['carry', 'carrying', 'carries', 'a bag'], ['wash', 'washing', 'washes', 'the car'], ['tidy', 'tidying', 'tidies', 'the room']
];
const PC_SUBJ = [['I', 'am', 0], ['You', 'are', 1], ['He', 'is', 2], ['She', 'is', 2], ['Tom', 'is', 2], ['My sister', 'is', 2], ['We', 'are', 1], ['They', 'are', 1], ['My parents', 'are', 1]];
const SIG_C = [['Look! ', ''], ['Listen! ', ''], ['', ' at the moment'], ['', ' right now'], ['', ' now']], SIG_S = [['', ' every day'], ['', ' on Saturdays'], ['', ' every morning'], ['', ' twice a week']], SIG_S2 = ['always', 'usually', 'often', 'never', 'sometimes'];
const pcSimple = (v, s) => s[2] === 2 ? v[2] : v[0];
const KURZ = { am: "'m", is: "'s", are: "'re" };
function enPresent(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const v = r.pick(PC_VERBEN), s = r.pick(PC_SUBJ), cont = r.ja(), k = i % 4;
    if (v[0] === 'lie' && s[0] === 'I' && !cont) continue;
    let satz, ok;
    if (cont) { const g = r.pick(SIG_C); satz = `${g[0]}${s[0]} ___ ${v[3]}${g[1]}.`; ok = `${s[1]} ${v[1]}`; }
    else if (r.ja()) { const g = r.pick(SIG_S); satz = `${s[0]} ___ ${v[3]}${g[1]}.`; ok = pcSimple(v, s); }
    else { const g = r.pick(SIG_S2); satz = `${s[0]} ${g} ___ ${v[3]}.`; ok = pcSimple(v, s); }
    if (stufe === 'easy') {
      if (k === 3) { const fs = `${s[0]} ${s[1]} ${v[1]} ${v[3]}.`; out.push(W(r, `Which tense is this? «${fs}»`, 'present continuous', ['present simple', 'past simple'], 3)); continue; }
      out.push(W(r, `Choose: «${satz}» (${v[0]})`, ok, cont ? [pcSimple(v, s), v[0] + 'ed'] : [`${s[1]} ${v[1]}`, v[1]], 3));
    } else if (stufe === 'medium') {
      if (k === 3) { const st = r.pick([['know', 'the answer'], ['like', 'pizza'], ['want', 'a new phone'], ['understand', 'the question'], ['love', 'my dog']]), x = r.pick(PC_SUBJ.filter(y => !['I', 'You'].includes(y[0]))), sim = x[2] === 2 ? st[0] + 's' : st[0];
        out.push(W(r, `«${x[0]} ___ ${st[1]} right now.» (${st[0]})`, sim, [`${x[1]} ${st[0]}ing`, x[2] === 2 ? st[0] : st[0] + 's', `${x[1]} ${st[0]}`], 4, { erkl: `«${st[0]}» steht fast nie in der -ing-Form.` })); continue; }
      const fehl = cont ? [pcSimple(v, s), `${s[1]} ${v[0]}`, `${s[1]} ${v[0]}ing`, v[1], `${s[1] === 'is' ? 'are' : 'is'} ${v[1]}`] : [`${s[1]} ${v[1]}`, s[2] === 2 ? v[0] : v[2], `${s[1]} ${v[0]}`, v[1]];
      out.push(W(r, `Choose: «${satz}» (${v[0]})`, ok, r.shuffle(uniq(fehl).filter(x => x !== ok && x !== v[0] + 'ing' || v[0] + 'ing' !== v[1])), 4));
    } else {
      const acc = cont ? [ok, KURZ[s[1]] + ' ' + v[1]] : [ok];
      out.push(T(`«${satz}» (${v[0]})`, acc, { a: ok, sub: cont ? 'present continuous oder present simple?' : 'present continuous oder present simple?' }));
    }
  }
  return out.filter(Boolean);
}

/* Questions with who */
const WHO = [
  ['Bell', 'invented', 'invent', 'the telephone'], ['Mia', 'won', 'win', 'the race'], ['Tim', 'broke', 'break', 'the window'], ['Grandma', 'baked', 'bake', 'the cake'], ['Lisa', 'wrote', 'write', 'the poem'],
  ['Ben', 'found', 'find', 'the key'], ['The teacher', 'told', 'tell', 'a story'], ['Sara', 'saw', 'see', 'the accident'], ['My dad', 'bought', 'buy', 'the tickets'], ['Leo', 'ate', 'eat', 'the last cookie'],
  ['Picasso', 'painted', 'paint', 'this picture'], ['Noah', 'called', 'call', 'the police'], ['Emma', 'took', 'take', 'the photo'], ['Farnsworth', 'invented', 'invent', 'the television'], ['Jack', 'sang', 'sing', 'the song'],
  ['The children', 'built', 'build', 'the snowman'], ['Anna', 'met', 'meet', 'the singer'], ['Luca', 'lost', 'lose', 'his phone'], ['Edison', 'invented', 'invent', 'the light bulb'], ['Nina', 'drew', 'draw', 'the map'],
  ['Max', 'drove', 'drive', 'the car'], ['Lena', 'opened', 'open', 'the door'], ['Our class', 'cleaned', 'clean', 'the classroom'], ['Tom', 'forgot', 'forget', 'the tickets'], ['Zoe', 'made', 'make', 'the pizza'], ['Mr Brown', 'gave', 'give', 'the prize']
];
const WHO_PR = [['Tim', 'speaks', 'speak', 'Italian at home'], ['Mia', 'plays', 'play', 'the piano'], ['Ben', 'lives', 'live', 'next door'], ['Sara', 'watches', 'watch', 'the news'], ['My mum', 'goes', 'go', 'to work by bike'], ['Leo', 'has', 'have', 'a dog'], ['Anna', 'teaches', 'teach', 'French'], ['Noah', 'likes', 'like', 'horror films'], ['My brother', 'knows', 'know', 'the answer'], ['Sara', 'does', 'do', 'judo'], ['Ben', 'works', 'work', 'in a café']];
function enWho(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const past = r.ja(0.7), x = past ? r.pick(WHO) : r.pick(WHO_PR), k = i % 3, obj = r.ja(0.45);
    const aux = past ? 'did' : 'does';
    if (stufe === 'easy') {
      if (k === 0) out.push(W(r, `«${x[0]} ${x[1]} ${x[3]}.» – Ask about **${x[0]}**: «___ ${x[1]} ${x[3]}?»`, 'Who', ['What', 'Where'], 3));
      else out.push(W(r, `Choose: «Who ___ ${x[3]}?» – ${x[0]} ${past ? 'did' : 'does'}.`, x[1], [x[2] + 'ing', 'to ' + x[2]], 3));
    } else if (stufe === 'medium') {
      if (obj && past) { const p = r.pick(['Lisa', 'Tom', 'Mia', 'Ben']), y = r.pick(WHO.filter(z => ['met', 'saw', 'called', 'told'].includes(z[1])));
        out.push(W(r, `«${p} ${y[1]} Anna.» – Ask about **Anna**: «Who ___ ${p} ${y[2]}?»`, 'did', ['does', y[1], 'was'], 4, { erkl: 'Frage nach dem Objekt (wen?): mit did/does.' })); }
      else out.push(W(r, `«${x[0]} ${x[1]} ${x[3]}.» – Ask about **${x[0]}**: «Who ___ ${x[3]}?»`, x[1], [`${aux} ${x[2]}`, `${aux} ${x[1]}`, x[2]], 4, { erkl: 'Frage nach dem Subjekt (wer?): ohne do/does/did.' }));
    } else {
      if (obj && past) { const p = r.pick(['Lisa', 'Tom', 'Mia', 'Ben']), y = r.pick(WHO.filter(z => ['met', 'saw', 'called'].includes(z[1])));
        out.push(T(`«Who ___ ${p} ${y[2]} yesterday?» – ${p} ${y[1]} Anna.`, ['did'], { erkl: 'Objektfrage: Who did … ?' })); }
      else out.push(T(`«Who ___ ${x[3]}?» (${x[2]}) – ${x[0]} ${aux}.`, [x[1]], { erkl: 'Subjektfrage: ohne do/does/did.' }));
    }
  }
  return out.filter(Boolean);
}

/* =====================================================================
   FRANZÖSISCH – Grammatik
   ===================================================================== */
const FR_P = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['on', 2], ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5]];
const KONJ = {
  être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], apprendre: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'], comprendre: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'],
  vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent']
};
const vok = w => /^[aeiouéèêhâ]/i.test(w);
const pron = (p, form) => p === 'je' && vok(form) ? "j'" : p + ' ';
/* typische Fehlformen eines Verbs: andere Personen + Formen eines ähnlichen Verbs */
function konjFehler(verb, i, andere) { const l = KONJ[verb]; return uniq([...l.filter((x, j) => j !== i && x !== l[i]), ...(andere ? KONJ[andere].slice(i, i + 1) : []), verb]).filter(x => x !== l[i]); }
function konjFrage(r, stufe, verb, ctx, andere) {
  const [p, i] = r.pick(FR_P), form = KONJ[verb][i], satz = `${pron(p, form) === "j'" ? "J'" : gross1(p) + ' '}___ ${ctx}`;
  if (stufe === 'hard') return T(`«${satz}» (${verb})`, [form]);
  const f = konjFehler(verb, i, andere);
  return W(r, `«${satz}» – Welche Form von «${verb}»?`, form, stufe === 'easy' ? r.shuffle([f.find(x => x !== form && x.slice(0, 2) !== form.slice(0, 2)) || f[0], verb, ...f]) : r.shuffle(f), ANZ[stufe]);
}
const CTX = {
  être: ['sympathique.', 'en classe.', 'en retard.', 'à la maison.', 'en vacances.'], faire: ['du vélo.', 'de la danse.', 'la cuisine.', 'des grillades.', 'la fête.', 'du foot.'],
  aller: ['à la piscine.', 'au cinéma.', 'en ville.', 'à Genève.', 'chez le médecin.'], prendre: ['le bus.', 'un comprimé.', 'des photos.', 'le train.'], apprendre: ['le français.', 'une poésie.', 'à nager.'],
  comprendre: ['la question.', 'le problème.', 'le texte.'], vouloir: ['un nouveau portable.', 'aller au cinéma.', 'jouer au foot.'], pouvoir: ['venir demain.', 'nager avec ce portable.', 'aider la voisine.'],
  devoir: ['ranger la chambre.', 'faire les devoirs.', 'partir maintenant.'], avoir: ['un chien.', 'mal à la tête.', 'treize ans.']
};
/* Adjektive: [m sg, f sg, m pl, f pl, vorne?] */
const FR_ADJ = [
  ['petit', 'petite', 'petits', 'petites', 1, 'b'], ['grand', 'grande', 'grands', 'grandes', 1, 'b'], ['joli', 'jolie', 'jolis', 'jolies', 1, 'b'], ['bon', 'bonne', 'bons', 'bonnes', 1, 'o'], ['beau', 'belle', 'beaux', 'belles', 1, 'b'], ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles', 1, 'b'],
  ['pratique', 'pratique', 'pratiques', 'pratiques', 0, 'o'], ['heureux', 'heureuse', 'heureux', 'heureuses', 0, 'p'], ['décoratif', 'décorative', 'décoratifs', 'décoratives', 0, 'o'], ['cher', 'chère', 'chers', 'chères', 0, 'o'], ['sportif', 'sportive', 'sportifs', 'sportives', 0, 'p'],
  ['génial', 'géniale', 'géniaux', 'géniales', 0, 'b'], ['drôle', 'drôle', 'drôles', 'drôles', 0, 'b'], ['patient', 'patiente', 'patients', 'patientes', 0, 'p'], ['joyeux', 'joyeuse', 'joyeux', 'joyeuses', 0, 'p'], ['généreux', 'généreuse', 'généreux', 'généreuses', 0, 'p'],
  ['original', 'originale', 'originaux', 'originales', 0, 'b'], ['compréhensif', 'compréhensive', 'compréhensifs', 'compréhensives', 0, 'p'], ['rapide', 'rapide', 'rapides', 'rapides', 0, 'o'], ['écologique', 'écologique', 'écologiques', 'écologiques', 0, 'o'],
  ['mauvais', 'mauvaise', 'mauvais', 'mauvaises', 1, 'o'], ['content', 'contente', 'contents', 'contentes', 0, 'p'], ['ennuyeux', 'ennuyeuse', 'ennuyeux', 'ennuyeuses', 0, 'b'], ['gentil', 'gentille', 'gentils', 'gentilles', 0, 'p']
];
const FR_N = { o: { m: ['sac', 'stylo', 'portable', 'gadget', 'vélo', 'livre', 'robot', 'produit'], f: ['montre', 'lampe', 'tablette', 'robe', 'bouteille', 'voiture', 'invention', 'idée'] },
  p: { m: ['garçon', 'copain', 'voisin', 'frère', 'ami'], f: ['fille', 'copine', 'voisine', 'sœur', 'amie'] } };
function adjFrage(r, stufe, nurSg) {
  const g = r.pick(['m', 'f']), pl = nurSg ? false : r.ja(), adj = r.pick(FR_ADJ), idx = (g === 'f' ? 1 : 0) + (pl ? 2 : 0), form = adj[idx];
  const art0 = adj[5] === 'b' ? r.pick(['o', 'p']) : adj[5], n = r.pick(FR_N[art0][g].filter(x => !(adj[4] && vok(x)))), nom = n + (pl ? 's' : '');
  const art = pl ? 'les ' : vok(n) && !adj[4] ? "l'" : g === 'm' ? 'le ' : 'la ';
  const gruppe = adj[4] ? `${art}___ ${nom}` : `${art}${nom} ___`;
  const info = `${g === 'm' ? 'masculin' : 'féminin'}, ${pl ? 'pluriel' : 'singulier'}`;
  if (stufe === 'hard') return T(`«${gruppe}» (${adj[0]})`, [form], { sub: info });
  const fehl = uniq([adj[0], adj[1], adj[2], adj[3], adj[0] + 'e', adj[0] + 's', adj[1] + 's']).filter(x => x !== form);
  return W(r, `«${gruppe}» – Welche Form von «${adj[0]}» passt?`, form, r.shuffle(fehl), ANZ[stufe], { sub: info });
}
/* U2: être, faire, Adjektive (masculin/féminin), faire du/de la/des, jouer au/du */
const FAIRE_ART = [['vélo', 'du'], ['foot', 'du'], ['danse', 'de la'], ['cuisine', 'la'], ['grillades', 'des'], ['natation', 'de la'], ['ski', 'du'], ['musique', 'de la'], ['devoirs', 'les'], ['sport', 'du'], ['gymnastique', 'de la'], ['fête', 'la']];
const JOUER = [['foot', 'au'], ['piano', 'du'], ['guitare', 'de la'], ['cartes', 'aux'], ["ordinateur", "à l'"], ['tennis', 'au'], ['flûte', 'de la'], ['basket', 'au'], ['violon', 'du'], ['échecs', 'aux']];
function frU2(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const k = i % 5;
    if (k === 0) out.push(konjFrage(r, stufe, 'être', r.pick(CTX.être), 'avoir'));
    else if (k === 1) out.push(konjFrage(r, stufe, 'faire', r.pick(CTX.faire), 'être'));
    else if (k === 2) out.push(adjFrage(r, stufe, stufe !== 'hard'));
    else if (k === 3) { const [n, a] = r.pick(FAIRE_ART); const sub = stufe === 'hard' ? 'du, de la, des …' : '';
      if (stufe === 'hard') out.push(T(`«Je fais ___ ${n}.»`, [a], { sub })); else out.push(W(r, `«Je fais ___ ${n}.»`, a, r.shuffle(['du', 'de la', 'des', 'le', 'la', 'de']), ANZ[stufe])); }
    else { const [n, a] = r.pick(JOUER); const fr = `«Je joue ${a === "à l'" ? '___' + n : '___ ' + n}.»`;
      if (stufe === 'hard') out.push(T(fr, [a.trim()], { a, sub: 'au, aux, à l\', du, de la …' })); else out.push(W(r, fr, a, r.shuffle(['au', 'du', 'de la', 'aux', "à l'", 'à la', 'le']), ANZ[stufe])); }
  }
  return out.filter(Boolean);
}
/* U3: aller, futur proche, à/en/au/aux */
const ORTE = { à: ['Genève', 'Paris', 'Londres', 'Rome', 'Berne', 'Lausanne', 'Madrid', 'Berlin', 'Nice', 'Lyon', 'New York'], en: ['Suisse', 'France', 'Italie', 'Allemagne', 'Espagne', 'Autriche', 'Belgique', 'Angleterre', 'Afrique', 'Europe', 'Chine', 'Grèce'], au: ['Portugal', 'Canada', 'Japon', 'Maroc', 'Brésil', 'Mexique', 'Danemark', 'Sénégal'], aux: ['États-Unis', 'Pays-Bas'] };
const INF_FP = ['visiter', 'manger', 'dormir', 'voyager', 'partir', 'nager', 'lire', 'jouer', 'regarder', 'découvrir'];
const FP_CTX = { visiter: 'le musée', manger: 'une pizza', dormir: 'à l\'hôtel', voyager: 'en train', partir: 'demain', nager: 'dans la mer', lire: 'un livre', jouer: 'au foot', regarder: 'un film', découvrir: 'la ville' };
function frU3(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const k = i % 3;
    if (k === 0) out.push(konjFrage(r, stufe, 'aller', r.pick(CTX.aller), 'avoir'));
    else if (k === 1) { const [p, j] = r.pick(FR_P), inf = r.pick(INF_FP), form = KONJ.aller[j], ok = `${form} ${inf}`, S = gross1(p);
      if (stufe === 'hard') out.push(T(`Futur proche: «Demain, ${p} ___ ___ ${FP_CTX[inf]}.» (${inf})`, [ok], { sub: 'Schreibe beide Wörter.' }));
      else out.push(W(r, `Futur proche: «${S} ___ ${FP_CTX[inf]}.» (${inf})`, ok, r.shuffle([`${KONJ.aller[(j + 2) % 6]} ${inf}`, `${form} ${inf.replace(/r$/, '')}${/er$/.test(inf) ? '' : 's'}`.replace(/er$/, 'é'), `${KONJ.avoir[j]} ${inf}`, `${form} à ${inf}`, `${KONJ.être[j]} ${inf}`]), ANZ[stufe])); }
    else { const prep = stufe === 'easy' ? r.pick(['à', 'en', 'au']) : r.pick(['à', 'en', 'au', 'aux', 'en', 'au']), ort = r.pick(ORTE[prep]);
      const f = r.pick([`Je vais ___ ${ort}.`, `J'habite ___ ${ort}.`, `Nous passons les vacances ___ ${ort}.`]);
      if (stufe === 'hard') out.push(T(`«${f}»`, [prep], { erkl: { à: 'Stadt → à', en: 'weibliches Land / Kontinent → en', au: 'männliches Land → au', aux: 'Land in der Mehrzahl → aux' }[prep] }));
      else out.push(W(r, `«${f}»`, prep, stufe === 'easy' ? r.shuffle(['à', 'en', 'au'].filter(x => x !== prep)) : r.shuffle(['à', 'en', 'au', 'aux', 'à la'].filter(x => x !== prep)), ANZ[stufe], { erkl: { à: 'Stadt → à', en: 'weibliches Land / Kontinent → en', au: 'männliches Land → au', aux: 'Land in der Mehrzahl → aux' }[prep] })); }
  }
  return out.filter(Boolean);
}
/* U4: passé composé */
const PC_FR = [
  ['chercher', 'cherché', 'a', 'le chat'], ['manger', 'mangé', 'a', 'une crêpe'], ['regarder', 'regardé', 'a', 'un clip'], ['jouer', 'joué', 'a', 'au foot'], ['trouver', 'trouvé', 'a', 'un chat'], ['acheter', 'acheté', 'a', 'un cadeau'],
  ['gagner', 'gagné', 'a', 'le match'], ['oublier', 'oublié', 'a', 'le porte-monnaie'], ['casser', 'cassé', 'a', 'un verre'], ['inviter', 'invité', 'a', 'des amis'], ['avoir', 'eu', 'a', 'un accident'], ['être', 'été', 'a', 'malade'],
  ['faire', 'fait', 'a', 'une randonnée'], ['dire', 'dit', 'a', 'la vérité'], ['voir', 'vu', 'a', 'un film'], ['prendre', 'pris', 'a', 'le train'], ['lire', 'lu', 'a', 'un livre'], ['écrire', 'écrit', 'a', 'un e-mail'], ['boire', 'bu', 'a', 'un coca'], ['attendre', 'attendu', 'a', 'le bus'], ['finir', 'fini', 'a', 'les devoirs'], ['dormir', 'dormi', 'a', 'longtemps'],
  ['aller', 'allé', 'e', 'en ville'], ['arriver', 'arrivé', 'e', 'à la gare'], ['entrer', 'entré', 'e', 'dans la maison'], ['monter', 'monté', 'e', 'dans le bus'], ['tomber', 'tombé', 'e', 'du vélo'], ['rentrer', 'rentré', 'e', 'à la maison'],
  ['rester', 'resté', 'e', 'au lit'], ['partir', 'parti', 'e', 'en vacances'], ['venir', 'venu', 'e', 'à la fête'], ['sortir', 'sorti', 'e', 'avec des amis']
];
const PC_SUB = [['je', 0, ''], ['tu', 1, ''], ['il', 2, ''], ['elle', 2, 'e'], ['nous', 3, 's'], ['vous', 4, 's'], ['ils', 5, 's'], ['elles', 5, 'es']];
function frU4(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const v = r.pick(PC_FR), s = r.pick(stufe === 'easy' ? PC_SUB.filter(x => ['je', 'il', 'elle', 'tu'].includes(x[0])) : PC_SUB), k = i % 3;
    const etre = v[2] === 'e', aux = (etre ? KONJ.être : KONJ.avoir)[s[1]], part = v[1] + (etre ? s[2] : '');
    const ok = `${aux} ${part}`, satz = `Hier, ${s[0] === 'je' && !etre ? "j'" : s[0] + ' '}___ ${v[3]}.`;
    if (stufe === 'easy') {
      if (k === 0) out.push(W(r, `«Hier, ${s[0] === 'je' && !etre ? "j'" : s[0] + ' '}___ ${part} ${v[3]}.» – avoir oder être?`, aux, [(etre ? KONJ.avoir : KONJ.être)[s[1]], KONJ.aller[s[1]]], 3, { erkl: etre ? `«${v[0]}» bildet das passé composé mit être.` : `«${v[0]}» bildet das passé composé mit avoir.` }));
      else out.push(W(r, `Partizip von «${v[0]}»?`, v[1], [v[0], v[0].replace(/(er|ir|re)$/, 'ons')], 3));
    } else if (stufe === 'medium') {
      const fehl = [`${(etre ? KONJ.avoir : KONJ.être)[s[1]]} ${v[1]}`, `${aux} ${v[0]}`, etre ? `${aux} ${v[1]}${s[2] ? '' : 'e'}` : `${aux} ${v[1]}e`, `${KONJ.aller[s[1]]} ${v[0]}`, v[0].endsWith('er') ? `${aux} ${v[0].slice(0, -2)}er` : `${aux} ${v[0].slice(0, -2)}é`];
      out.push(W(r, `Passé composé: «${satz}» (${v[0]})`, ok, r.shuffle(uniq(fehl).filter(x => x !== ok)), 4));
    } else {
      const acc = [ok]; if (etre && (s[0] === 'je' || s[0] === 'tu')) acc.push(`${aux} ${v[1]}e`); if (etre && s[0] === 'vous') acc.push(`${aux} ${v[1]}`, `${aux} ${v[1]}e`, `${aux} ${v[1]}es`);
      out.push(T(`Passé composé: «${satz}» (${v[0]})`, acc, { a: ok, sub: 'Hilfsverb + Partizip', erkl: etre ? 'Mit être passt sich das Partizip an.' : '' }));
    }
  }
  return out.filter(Boolean);
}
/* U5: Fragen mit est-ce que, impératif, prendre/apprendre/comprendre */
const FRAGEN_FR = [['Où', 'tu habites?', 'À Lausanne.'], ['Quand', 'tu pars en vacances?', 'Demain.'], ['Pourquoi', 'tu restes au lit?', 'Parce que je suis malade.'], ['Combien', 'ça coûte?', 'Vingt francs.'], ['Qu\'', 'tu as fait hier?', 'J\'ai joué au foot.'],
  ['Comment', 'tu te sens?', 'Je me sens mal.'], ['Où', 'vous avez mal?', 'À la tête.'], ['Quand', 'ça s\'est passé?', 'Ce matin.'], ['Avec qui', 'tu vas au cinéma?', 'Avec Léa.'], ['Pourquoi', 'tu tousses?', 'J\'ai la grippe.'], ['Qu\'', 'tu manges?', 'Une pomme.']];
const IMP = [['rester', 'Reste', 'Restez', 'au lit'], ['prendre', 'Prends', 'Prenez', 'un comprimé'], ['ouvrir', 'Ouvre', 'Ouvrez', 'la bouche'], ['aller', 'Va', 'Allez', 'chez le médecin'], ['boire', 'Bois', 'Buvez', 'beaucoup d\'eau'], ['manger', 'Mange', 'Mangez', 'des fruits'],
  ['mettre', 'Mets', 'Mettez', 'une écharpe'], ['écouter', 'Écoute', 'Écoutez', 'le docteur'], ['faire', 'Fais', 'Faites', 'du sport'], ['dormir', 'Dors', 'Dormez', 'beaucoup'], ['bouger', 'Bouge', 'Bougez', 'le bras'], ['téléphoner', 'Téléphone', 'Téléphonez', 'au médecin']];
function frU5(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const k = i % 3;
    if (k === 0) { const [qw, rest, antw] = r.pick(FRAGEN_FR), ok = qw === 'Qu\'' ? 'Qu\'est-ce que' : `${qw} est-ce que`, fr = `«___ ${rest}» – ${antw}`;
      if (stufe === 'hard') out.push(T(`${fr} (Fragewort + est-ce que)`, [ok, ok.replace('est-ce que', "est-ce qu'")], { a: ok }));
      else { const alle = FRAGEN_FR.map(x => x[0] === 'Qu\'' ? 'Qu\'est-ce que' : `${x[0]} est-ce que`); out.push(W(r, fr, ok, stufe === 'easy' ? r.shuffle(alle.filter(x => x !== ok)) : r.shuffle([...alle.filter(x => x !== ok).slice(0, 2), qw === 'Qu\'' ? 'Que est-ce que' : `${qw} est-ce`, 'Est-ce que']), ANZ[stufe])); } }
    else if (k === 1) { const x = r.pick(IMP), vous = r.ja(), neg = stufe !== 'easy' && r.ja(0.35), ok = vous ? x[2] : x[1];
      const satz = neg ? `«Ne ___ pas ${x[3]}!» (${x[0]}, ${vous ? 'vous' : 'tu'})` : `«___ ${x[3]}!» (${x[0]}, ${vous ? 'vous' : 'tu'})`, okN = neg ? ok.toLowerCase() : ok;
      if (stufe === 'hard') out.push(T(`Impératif: ${satz}`, [okN], { erkl: 'Verben auf -er: bei «tu» ohne -s (Reste!).' }));
      else out.push(W(r, `Impératif: ${satz}`, okN, r.shuffle([vous ? x[1] : x[2], `${vous ? 'Vous' : 'Tu'} ${(vous ? x[2] : x[1]).toLowerCase()}`, x[1] + (/e$/.test(x[1]) ? 's' : ''), x[0]].map(y => neg ? y.toLowerCase() : y)), ANZ[stufe])); }
    else { const verb = r.pick(['prendre', 'apprendre', 'comprendre']); out.push(konjFrage(r, stufe, verb, r.pick(CTX[verb]), verb === 'prendre' ? 'comprendre' : 'prendre')); }
  }
  return out.filter(Boolean);
}
/* U6: vouloir, pouvoir, devoir, Adjektive (vier Formen) */
function frU6(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 80; i++) {
    const k = i % 2;
    if (k === 0) { const verb = r.pick(['vouloir', 'pouvoir', 'devoir']); out.push(konjFrage(r, stufe, verb, r.pick(CTX[verb]), verb === 'vouloir' ? 'pouvoir' : 'vouloir')); }
    else out.push(adjFrage(r, stufe, stufe === 'easy'));
  }
  return out.filter(Boolean);
}

/* =====================================================================
   MATHE
   ===================================================================== */
const fz = x => { const s = String(Math.round(x * 1e6) / 1e6).replace('.', ','); return s.replace(/^(-?\d+)(\d{3})(?=$|,)/, '$1 $2').replace(/^(-?\d+)(\d{3}) /, '$1 $2 '); };
const minus = s => String(s).replace(/^-/, '−');
const zw = x => minus(fz(x));
function zahlFrage(r, stufe, f, a, fehl, extra = {}) {
  if (stufe === 'hard') return T(f, [String(a)], { zahl: true, a: zw(a), ...extra });
  const falsch = uniq(fehl.filter(x => Math.abs(x - a) > 1e-9 && isFinite(x)).map(zw));
  return W(r, f, zw(a), falsch, ANZ[stufe], extra);
}
function maKopf(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 100; i++) {
    const k = i % 6;
    if (stufe === 'easy') {
      if (k === 0) { const a = r.int(12, 68), b = r.int(11, 31); out.push(zahlFrage(r, stufe, `${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 9, a + b + 20])); }
      else if (k === 1) { const a = r.int(40, 99), b = r.int(11, 39); out.push(zahlFrage(r, stufe, `${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 11, a + b])); }
      else if (k === 2 || k === 4) { const a = r.int(3, 9), b = r.int(3, 9); out.push(zahlFrage(r, stufe, `${a} · ${b} = ?`, a * b, [a * b + a + 1, a * b - b - 2, a + b])); }
      else if (k === 3) { const b = r.int(3, 9), q = r.int(3, 9); out.push(zahlFrage(r, stufe, `${b * q} : ${b} = ?`, q, [q + 3, q * 2 + 1, b * q - b])); }
      else { const a = r.int(2, 9) * 10, b = r.int(2, 9); out.push(zahlFrage(r, stufe, `${a} · ${b} = ?`, a * b, [a * b + 100, a + b, a * b / 10 + 7])); }
    } else if (stufe === 'medium') {
      if (k === 0) { const a = r.int(13, 19), b = r.int(3, 9); out.push(zahlFrage(r, stufe, `${a} · ${b} = ?`, a * b, [a * b + 10, a * b - b, (a - 10) * b + 10, a * b + 1])); }
      else if (k === 1) { const a = r.int(301, 899), b = r.int(105, 299); out.push(zahlFrage(r, stufe, `${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 10, a - b + 100, a + b - 2 * Math.floor(b / 10) * 10])); }
      else if (k === 2) { const b = r.int(6, 12), q = r.int(12, 25); out.push(zahlFrage(r, stufe, `${b * q} : ${b} = ?`, q, [q + 1, q - 1, q + 10, q * 2])); }
      else if (k === 3) { const a = r.int(11, 49) / 10, b = r.int(2, 6); out.push(zahlFrage(r, stufe, `${zw(a)} · ${b} = ?`, a * b, [a * b * 10, a * b + 1, Math.floor(a) * b + (a * 10 % 10) / 10, a + b])); }
      else if (k === 4) { const p = r.pick([10, 20, 25, 50, 75]), g = r.pick([40, 80, 120, 200, 360, 60]); out.push(zahlFrage(r, stufe, `${p} % von ${g} = ?`, g * p / 100, [g * p / 10, g - g * p / 100, g * p / 100 + 10, p])); }
      else { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9); out.push(zahlFrage(r, stufe, `${a} + ${b} · ${c} = ?`, a + b * c, [(a + b) * c, a + b + c, a * b + c, a + b * c + 1])); }
    } else {
      if (k === 0) { const a = r.int(13, 29), b = r.int(4, 9); out.push(zahlFrage(r, stufe, `${a} · ${b} = ?`, a * b)); }
      else if (k === 1) { const b = r.int(1001, 9989); out.push(zahlFrage(r, stufe, `10 000 − ${fz(b)} = ?`, 10000 - b)); }
      else if (k === 2) { const b = r.pick([12, 14, 15, 16, 25]), q = r.int(11, 40); out.push(zahlFrage(r, stufe, `${fz(b * q)} : ${b} = ?`, q)); }
      else if (k === 3) { const a = r.int(11, 99) / 10, b = r.int(11, 99) / 10; out.push(zahlFrage(r, stufe, `${zw(a)} + ${zw(b)} = ?`, Math.round((a + b) * 10) / 10)); }
      else if (k === 4) { const a = r.int(-15, -2), b = r.int(3, 20), c = r.pick([8, 11, 13]); out.push(zahlFrage(r, stufe, `(${minus(a)}) + ${b} − ${c} = ?`, a + b - c)); }
      else { const a = r.pick([0.5, 0.25, 0.2, 0.1, 1.5]), g = r.pick([36, 48, 120, 64, 250, 18]); out.push(zahlFrage(r, stufe, `${zw(a)} · ${g} = ?`, Math.round(a * g * 100) / 100)); }
    }
  }
  return out.filter(Boolean);
}
/* Körper */
const KS = 'stroke="#f2d27a" stroke-width="2.5" fill="rgba(242,210,122,.12)" stroke-linejoin="round"', KD = 'stroke="#f2d27a" stroke-width="1.6" stroke-dasharray="5 4" fill="none"';
const KOERPER_SVG = {
  'Würfel': `<path ${KS} d="M50 70h70v70H50z"/><path ${KS} d="M50 70l30-25h70l-30 25M120 140l30-25V45"/><path ${KD} d="M50 140l30-25h70M80 115V45"/>`,
  'Quader': `<path ${KS} d="M30 80h110v55H30z"/><path ${KS} d="M30 80l35-25h110l-35 25M140 135l35-25V55"/><path ${KD} d="M30 135l35-25h110M65 110V55"/>`,
  'Zylinder': `<ellipse ${KS} cx="100" cy="45" rx="45" ry="14"/><path ${KS} d="M55 45v95M145 45v95"/><path ${KS} d="M55 140a45 14 0 0 0 90 0"/><path ${KD} d="M55 140a45 14 0 0 1 90 0"/>`,
  'Kegel': `<path ${KS} d="M100 25L55 140M100 25l45 115"/><path ${KS} d="M55 140a45 14 0 0 0 90 0"/><path ${KD} d="M55 140a45 14 0 0 1 90 0"/>`,
  'Kugel': `<circle ${KS} cx="100" cy="90" r="60"/><path ${KD} d="M40 90a60 18 0 0 1 120 0"/><path stroke="#f2d27a" stroke-width="1.8" fill="none" d="M40 90a60 18 0 0 0 120 0"/>`,
  'Pyramide': `<path ${KS} d="M40 140h90l40-30M40 140l70-110 20 110M110 30l60 80"/><path ${KD} d="M40 140l40-30h90M80 110l30-80"/>`,
  'Prisma': `<path ${KS} d="M40 140h80l-40-70zM80 70h80l40 70h-80M120 140l-40-70"/><path ${KD} d="M40 140l40 0"/><path ${KS} d="M200 140H120"/>`
};
const svgK = n => `<svg viewBox="0 0 210 165" width="210" height="165" role="img" aria-label="Körper">${KOERPER_SVG[n]}</svg>`;
const KOERPER_INFO = { 'Würfel': [6, 12, 8], 'Quader': [6, 12, 8], 'Pyramide': [5, 8, 5], 'Prisma': [5, 9, 6], 'Zylinder': [3, 2, 0], 'Kegel': [2, 1, 1], 'Kugel': [1, 0, 0] };
function maKoerper(stufe, r) {
  const out = [], namen = Object.keys(KOERPER_SVG), FACH = { 'Pyramide': 'quadratische Pyramide', 'Prisma': 'Dreiecksprisma' };
  for (let i = 0; out.length < N_FRAGEN && i < 100; i++) {
    const k = i % 4;
    if (stufe === 'easy') {
      if (k <= 1) { const n = r.pick(namen); out.push(W(r, 'Wie heisst dieser Körper?', n, r.shuffle(namen.filter(x => x !== n && !(n === 'Würfel' && x === 'Quader') && !(n === 'Quader' && x === 'Würfel'))), 3, { svg: svgK(n) })); }
      else if (k === 2) { const n = r.pick(['Würfel', 'Quader']), [f, kt, e] = KOERPER_INFO[n], w = r.pick([['Flächen', f], ['Kanten', kt], ['Ecken', e]]); out.push(zahlFrage(r, stufe, `Wie viele **${w[0]}** hat ein ${n}?`, w[1], [w[1] + 4, w[1] - 3, w[1] * 2, 4].filter(x => x !== w[1] && x > 0), { svg: svgK(n) })); }
      else { const fakt = r.pick([['Welcher Körper hat **keine Ecken und keine Kanten**?', 'Kugel', ['Würfel', 'Pyramide']], ['Welcher Körper hat **6 gleich grosse quadratische Flächen**?', 'Würfel', ['Kugel', 'Zylinder']], ['Welcher Körper hat **eine Spitze und eine runde Grundfläche**?', 'Kegel', ['Quader', 'Prisma']],
          ['Welcher Körper hat **zwei runde Flächen**?', 'Zylinder', ['Pyramide', 'Würfel']], ['Welcher Körper hat **eine viereckige Grundfläche und eine Spitze**?', 'Pyramide', ['Zylinder', 'Kugel']], ['Welcher Körper sieht aus wie eine **Schuhschachtel**?', 'Quader', ['Kegel', 'Kugel']],
          ['Welcher Körper sieht aus wie eine **Dose**?', 'Zylinder', ['Pyramide', 'Quader']], ['Welcher Körper sieht aus wie ein **Fussball**?', 'Kugel', ['Würfel', 'Kegel']], ['Welcher Körper sieht aus wie eine **Eistüte**?', 'Kegel', ['Würfel', 'Prisma']], ['Welcher Körper sieht aus wie ein **Spielwürfel**?', 'Würfel', ['Zylinder', 'Kegel']],
          ['Wie viele Ecken hat eine Kugel?', '0', ['1', '8']], ['Welcher Körper hat **8 Ecken und 12 Kanten**?', 'Quader', ['Kegel', 'Pyramide']], ['Welcher Körper hat **zwei Dreiecke** als Grund- und Deckfläche?', 'Prisma', ['Kegel', 'Würfel']]]);
        if (r.ja(0.35)) { const a = r.int(2, 5); out.push(zahlFrage(r, stufe, `Ein Würfel aus kleinen Einheitswürfeln hat die Kantenlänge ${a}. Wie viele Einheitswürfel sind es?`, a ** 3, [a * 3, a * a, a * 6].filter(x => x !== a ** 3))); }
        else out.push(W(r, fakt[0], fakt[1], fakt[2], 3)); }
    } else if (stufe === 'medium') {
      if (k === 0) { const n = r.pick(['Würfel', 'Quader', 'Pyramide', 'Prisma']), [f, kt, e] = KOERPER_INFO[n], w = r.pick([['Flächen', f], ['Kanten', kt], ['Ecken', e]]); out.push(zahlFrage(r, stufe, `Wie viele **${w[0]}** hat ein${n === 'Pyramide' ? 'e' : ''} ${FACH[n] || n}?`, w[1], [f, kt, e, w[1] + 1, w[1] * 2], { svg: svgK(n) })); }
      else if (k === 1) { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 6); out.push(zahlFrage(r, stufe, `Quader ${a} cm × ${b} cm × ${c} cm. **Volumen** in cm³?`, a * b * c, [2 * (a * b + b * c + a * c), a + b + c, a * b + c, a * b * c * 2])); }
      else if (k === 2) { const a = r.int(2, 9); out.push(zahlFrage(r, stufe, `Würfel mit Kante ${a} cm. **Oberfläche** in cm²?`, 6 * a * a, [a ** 3, 4 * a * a, 12 * a, 6 * a])); }
      else { const u = r.pick([['1 dm³', 'Liter', 1, [10, 100, 1000]], ['1 Liter', 'cm³', 1000, [100, 10, 10000]], ['1 m³', 'Liter', 1000, [100, 10, 1000000]], ['1 dl', 'cm³', 100, [10, 1000, 1]]]); out.push(zahlFrage(r, stufe, `${u[0]} = ? ${u[1]}`, u[2], u[3])); }
    } else {
      if (k === 0) { const n = r.int(5, 8), typ = r.pick(['Prisma', 'Pyramide']), w = r.pick(['Kanten', 'Ecken', 'Flächen']), ecke = ['', '', '', 'Dreieck', 'Viereck', 'Fünfeck', 'Sechseck', 'Siebeneck', 'Achteck'][n];
        const v = typ === 'Prisma' ? { Kanten: 3 * n, Ecken: 2 * n, Flächen: n + 2 } : { Kanten: 2 * n, Ecken: n + 1, Flächen: n + 1 };
        out.push(zahlFrage(r, stufe, `Wie viele **${w}** hat ein${typ === 'Pyramide' ? 'e' : ''} ${typ} mit einem ${ecke} als Grundfläche?`, v[w])); }
      else if (k === 1) { const a = r.int(3, 12), b = r.int(2, 9), c = r.int(2, 9); out.push(zahlFrage(r, stufe, `Quader ${a} cm × ${b} cm × ${c} cm. **Oberfläche** in cm²?`, 2 * (a * b + b * c + a * c))); }
      else if (k === 2) { const a = r.int(4, 11); out.push(zahlFrage(r, stufe, `Würfel mit Kante ${a} cm. **Volumen** in cm³?`, a ** 3)); }
      else { const u = r.pick([[2.5, 'Liter', 'cm³', 1000], [3500, 'cm³', 'Liter', 0.001], [4, 'dm³', 'Liter', 1], [0.75, 'Liter', 'dl', 10], [2, 'm³', 'Liter', 1000], [600, 'cm³', 'dl', 0.01]]);
        out.push(zahlFrage(r, stufe, `${zw(u[0])} ${u[1]} = ? ${u[2]}`, Math.round(u[0] * u[3] * 1000) / 1000)); }
    }
  }
  return out.filter(Boolean);
}
/* Koordinaten */
function koordSvg(pkte, min, max) {
  const S = 22, n = max - min, W = n * S + 40, X = x => 20 + (x - min) * S, Y = y => 20 + (max - y) * S;
  let g = '';
  for (let v = min; v <= max; v++) g += `<path d="M${X(v)} ${Y(min)}V${Y(max)}M${X(min)} ${Y(v)}H${X(max)}" stroke="rgba(255,255,255,.13)"/>`;
  const ax = min < 0 ? 0 : min;
  g += `<path d="M${X(min)} ${Y(ax)}H${X(max) + 8}M${X(ax)} ${Y(min)}V${Y(max) - 8}" stroke="#ddd" stroke-width="1.6"/><path d="M${X(max) + 8} ${Y(ax)}l-7-4v8zM${X(ax)} ${Y(max) - 8}l-4 7h8z" fill="#ddd"/>`;
  for (let v = min; v <= max; v++) if (v !== 0 || min >= 0) { if (v % (n > 10 ? 2 : 1) === 0) { g += `<text x="${X(v)}" y="${Y(ax) + 15}" font-size="10" fill="#bbb" text-anchor="middle">${minus(v)}</text>`; if (v !== ax) g += `<text x="${X(ax) - 6}" y="${Y(v) + 3.5}" font-size="10" fill="#bbb" text-anchor="end">${minus(v)}</text>`; } }
  g += `<text x="${X(max) + 6}" y="${Y(ax) - 7}" font-size="11" fill="#ddd">x</text><text x="${X(ax) + 7}" y="${Y(max) - 4}" font-size="11" fill="#ddd">y</text>`;
  for (const [nm, x, y] of pkte) g += `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="#e0453a" stroke="#fff" stroke-width="1.5"/><text x="${X(x) + 7}" y="${Y(y) - 7}" font-size="14" font-weight="700" fill="#f2d27a">${nm}</text>`;
  return `<svg viewBox="0 0 ${W} ${W}" width="${Math.min(W, 300)}" height="${Math.min(W, 300)}" role="img" aria-label="Koordinatensystem">${g}</svg>`;
}
const pk = (x, y) => `(${minus(x)} | ${minus(y)})`;
function maKoord(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 100; i++) {
    const k = i % 4, nm = 'ABCDEFGPQR'[i % 10];
    if (stufe === 'easy') {
      if (k <= 2) { let x = r.int(1, 7), y = r.int(1, 7); if (x === y) y = (y % 7) + 1; out.push(W(r, `Welche Koordinaten hat der Punkt **${nm}**?`, pk(x, y), [pk(x, Math.min(8, y + 2)), pk(Math.max(0, x - 2), y), pk(x + 1, y + 1)].filter(p => p !== pk(x, y)), 3, { svg: koordSvg([[nm, x, y]], 0, 8) })); }
      else { const x = r.int(0, 8), y = r.int(0, 8), ach = r.ja() ? 'x' : 'y', w = ach === 'x' ? x : y, andere = ach === 'x' ? y : x; out.push(zahlFrage(r, stufe, `Der Punkt ${nm}${pk(x, y)}: Wie gross ist die **${ach}-Koordinate**?`, w, [andere, w + 3, w + 6, Math.abs(w - 4)])); }
    } else if (stufe === 'medium') {
      if (k <= 1) { let x = r.int(-5, 5), y = r.int(-5, 5); if (x === 0 || y === 0 || Math.abs(x) === Math.abs(y)) { x = r.pick([-4, -3, 2, 5]); y = r.pick([3, -2, -5, 4]); }
        out.push(W(r, `Welche Koordinaten hat der Punkt **${nm}**?`, pk(x, y), [pk(y, x), pk(-x, y), pk(x, -y), pk(-y, -x)].filter(p => p !== pk(x, y)), 4, { svg: koordSvg([[nm, x, y]], -6, 6) })); }
      else if (k === 2) { const x = r.pick([-6, -4, -2, 3, 5, 7]), y = r.pick([-5, -3, 2, 4, 6]), q = x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III');
        out.push(W(r, `In welchem **Quadranten** liegt ${nm}${pk(x, y)}?`, q, r.shuffle(['I', 'II', 'III', 'IV'].filter(z => z !== q)), 4, { erkl: 'Quadranten zählt man gegen den Uhrzeigersinn: I oben rechts, II oben links, III unten links, IV unten rechts.' })); }
      else { const x = r.int(-6, 6) || 2, y = r.int(-6, 6) || -3, ach = r.pick(['x', 'y']), ok = ach === 'x' ? pk(x, -y) : pk(-x, y);
        out.push(W(r, `Spiegle ${nm}${pk(x, y)} an der **${ach}-Achse**. Wo liegt der Bildpunkt?`, ok, [ach === 'x' ? pk(-x, y) : pk(x, -y), pk(-x, -y), pk(y, x)].filter(p => p !== ok), 4)); }
    } else {
      if (k <= 1) { let x = r.int(-6, 6), y = r.int(-6, 6); if (x === 0 && y === 0) x = -3; out.push(T(`Gib die Koordinaten von **${nm}** an.`, [`${x}|${y}`], { koord: true, a: pk(x, y), sub: 'z. B. −3|4', svg: koordSvg([[nm, x, y]], -6, 6) })); }
      else if (k === 2) { const x = r.int(-6, 6) || 4, y = r.int(-6, 6) || -2, ach = r.pick(['x-Achse', 'y-Achse', 'Nullpunkt']), b = ach === 'x-Achse' ? [x, -y] : ach === 'y-Achse' ? [-x, y] : [-x, -y];
        out.push(T(ach === 'Nullpunkt' ? `Spiegle ${nm}${pk(x, y)} am **Nullpunkt**. Bildpunkt?` : `Spiegle ${nm}${pk(x, y)} an der **${ach}**. Bildpunkt?`, [`${b[0]}|${b[1]}`], { koord: true, a: pk(...b) })); }
      else { const x = r.int(-5, 5), y = r.int(-5, 5), dx = r.int(-4, 4) || 3, dy = r.int(-4, 4) || -2;
        out.push(T(`Verschiebe ${nm}${pk(x, y)} um ${Math.abs(dx)} nach ${dx > 0 ? 'rechts' : 'links'} und ${Math.abs(dy)} nach ${dy > 0 ? 'oben' : 'unten'}. Neue Koordinaten?`, [`${x + dx}|${y + dy}`], { koord: true, a: pk(x + dx, y + dy) })); }
    }
  }
  return out.filter(Boolean);
}
/* Terme und Gleichungen */
const tm = (k, v) => k === 0 ? '' : (k === 1 ? '' : k === -1 ? '−' : minus(k)) + v;
const summe = (a, va, b, vb) => { const t1 = tm(a, va), t2 = tm(b, vb); if (!t1) return t2 || '0'; if (!t2) return t1; return `${t1} ${b < 0 ? '−' : '+'} ${tm(Math.abs(b), vb)}`; };
const termAcc = (a, va, b, vb) => uniq([summe(a, va, b, vb), summe(b, vb, a, va)].map(x => x.replace(/\s/g, '').replace(/−/g, '-')));
function maTerme(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 100; i++) {
    const k = i % 4, v = r.pick(['x', 'a', 'y', 'b']);
    if (stufe === 'easy') {
      if (k === 0) { const x = r.int(2, 15), b = r.int(2, 20); out.push(zahlFrage(r, stufe, `${v} + ${b} = ${x + b}. ${v} = ?`, x, [x + 2 * b, x + b, b])); }
      else if (k === 1) { const a = r.int(2, 9), c = r.int(2, 8); out.push(W(r, `Vereinfache: ${a}${v} + ${c}${v}`, `${a + c}${v}`, [`${a * c}${v}`, `${a + c}`, `${a + c}${v}²`], 3)); }
      else if (k === 2) { const a = r.int(2, 6), b = r.int(1, 9), x = r.int(2, 6); out.push(zahlFrage(r, stufe, `Berechne ${a}·${v} + ${b} für ${v} = ${x}.`, a * x + b, [a + x + b, a * (x + b), a * x])); }
      else { const a = r.int(2, 9), x = r.int(2, 9); out.push(zahlFrage(r, stufe, `${a}·${v} = ${a * x}. ${v} = ?`, x, [a * x - a, a * x * a, x + a])); }
    } else if (stufe === 'medium') {
      if (k === 0) { const a = r.int(2, 9), b = r.int(1, 15), x = r.int(2, 12); out.push(zahlFrage(r, stufe, `${a}${v} − ${b} = ${minus(a * x - b)}. ${v} = ?`, x, [(a * x - 2 * b) / a, a * x, x + 1, (a * x - b) - a].map(z => Math.round(z * 100) / 100))); }
      else if (k === 1) { const a = r.int(2, 6), b = r.int(2, 9); out.push(W(r, `Löse die Klammer auf: ${a}·(${v} + ${b})`, `${a}${v} + ${a * b}`, [`${a}${v} + ${b}`, `${v} + ${a * b}`, `${a + b}${v}`, `${a}${v} + ${a + b}`], 4)); }
      else if (k === 2) { const a = r.int(3, 9), b = r.int(2, 8), c = r.int(1, a - 1), w = r.pick(['b', 'y']); out.push(W(r, `Vereinfache: ${a}${v} + ${b}${w} − ${c === 1 ? '' : c}${v}`, summe(a - c, v, b, w), [summe(a + c, v, b, w), `${a - c + b}${v}${w}`, summe(a - c, v, b - c, w), summe(a, v, b - c, w)], 4)); }
      else { const x = r.int(-5, -2), e = r.pick([2, 3]); out.push(zahlFrage(r, stufe, `Berechne ${v}${e === 2 ? '²' : '³'} für ${v} = ${minus(x)}.`, x ** e, [-(x ** e), x * e, -x * e, x ** e + 1])); }
    } else {
      if (k === 0) { const x = r.int(-6, 12) || 7, a = r.int(3, 9), c = r.int(1, a - 1), b = r.int(-15, 15), d = (a - c) * x + b; out.push(zahlFrage(r, stufe, `Löse: ${a}${v} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c === 1 ? '' : c}${v} ${d < 0 ? '−' : '+'} ${Math.abs(d)}`.replace(`= ${v} + 0`, `= ${v}`), x, [], { sub: `${v} = ?` })); }
      else if (k === 1) { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, 9), d = r.int(1, 9), w = 'b'; const ra = a - c, rb = b + d;
        out.push(T(`Vereinfache: ${a}a + ${b}${w} − ${c === 1 ? '' : c}a + ${d === 1 ? '' : d}${w}`, termAcc(ra, 'a', rb, w), { term: true, a: summe(ra, 'a', rb, w) })); }
      else if (k === 2) { const a = r.int(2, 7), b = r.int(2, 9), c = r.int(2, 5); out.push(T(`Löse die Klammer auf und vereinfache: ${a}·(${v} + ${b}) + ${c}${v}`, termAcc(a + c, v, a * b, ''), { term: true, a: summe(a + c, v, a * b, '') })); }
      else { const x = r.int(-4, 5) || 3, a = r.int(2, 5), b = r.int(1, 9); out.push(zahlFrage(r, stufe, `Berechne ${a}·${v}² − ${b} für ${v} = ${minus(x)}.`, a * x * x - b)); }
    }
  }
  return out.filter(Boolean);
}
/* Potenzen */
const HOCH = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
function maPotenzen(stufe, r) {
  const out = [];
  for (let i = 0; out.length < N_FRAGEN && i < 100; i++) {
    const k = i % 4;
    if (stufe === 'easy') {
      if (k <= 1) { const a = r.int(2, 9), n = a <= 5 ? r.pick([2, 3]) : 2; out.push(zahlFrage(r, stufe, `${a}${HOCH(n)} = ?`, a ** n, [a ** n + a, a ** n * 2 + 1, a ** n - a - 1].filter(x => x > 0 && x !== a * n))); }
      else if (k === 2) { const n = r.int(2, 6); out.push(zahlFrage(r, stufe, `10${HOCH(n)} = ?`, 10 ** n, [10 ** (n + 2), 10 ** (n - 1) * 5, 10 * n])); }
      else if (r.ja()) { const a = r.int(2, 9), n = r.int(3, 5); out.push(W(r, `Schreibe als Potenz: ${Array(n).fill(a).join(' · ')}`, `${a}${HOCH(n)}`, [`${a * n}`, `${a}${HOCH(n + 2)}`, `${a + n}`], 3)); }
      else { const a = r.int(2, 9), n = r.int(2, 4); out.push(W(r, `Was bedeutet ${a}${HOCH(n)}?`, Array(n).fill(a).join(' · '), [`${a} · ${n}`, `${a} + ${n}`, `${n} · ${n}`], 3)); }
    } else if (stufe === 'medium') {
      if (k === 0) { const a = r.int(2, 5), n = r.int(3, 4); out.push(zahlFrage(r, stufe, `${a}${HOCH(n)} = ?`, a ** n, [a * n, n ** a, a ** (n - 1), a + n])); }
      else if (k === 1) { const a = r.int(2, 4), n = r.pick([2, 3, 4]); out.push(zahlFrage(r, stufe, `(−${a})${HOCH(n)} = ?`, (-a) ** n, [-((-a) ** n), -a * n, a * n, (-a) ** n + 1])); }
      else if (k === 2) { const a = r.pick([0.5, 0.2, 0.3, 0.1]); out.push(zahlFrage(r, stufe, `${zw(a)}² = ?`, Math.round(a * a * 100) / 100, [a * 2, a * a * 10, a * a * 100 / 1000 * 10 + a, Math.round(a * a * 1000) / 100].map(x => Math.round(x * 1000) / 1000))); }
      else if (r.ja(0.4)) { const q = r.int(5, 15) ** 2; out.push(W(r, 'Welche Zahl ist eine **Quadratzahl**?', fz(q), r.shuffle([q + 1, q - 2, q + 10, q * 2]).map(fz), 4, { erkl: `${Math.sqrt(q)}² = ${q}` })); }
      else if (r.ja(0.4)) { const [a, b] = r.pick([[2, 5], [3, 4], [2, 6], [3, 5], [4, 3], [2, 7]]); const x = a ** b, y = b ** a, ok = x > y ? `${a}${HOCH(b)}` : x < y ? `${b}${HOCH(a)}` : 'beide gleich'; out.push(W(r, `Was ist grösser: ${a}${HOCH(b)} oder ${b}${HOCH(a)}?`, ok, [`${a}${HOCH(b)}`, `${b}${HOCH(a)}`, 'beide gleich', 'kann man nicht sagen'], 4, { erkl: `${a}${HOCH(b)} = ${x}, ${b}${HOCH(a)} = ${y}` })); }
      else { const n = r.int(3, 9); out.push(W(r, `Schreibe als Zehnerpotenz: ${fz(10 ** n)}`, `10${HOCH(n)}`, [`10${HOCH(n + 1)}`, `10${HOCH(n - 1)}`, `${n}${HOCH(10)}`, `10 · ${n}`], 4, { erkl: 'Zähle die Nullen.' })); }
    } else {
      if (k === 0) { const a = r.int(2, 6), n = r.int(3, 5); if (a ** n > 2000) { i--; continue; } out.push(zahlFrage(r, stufe, `${a}${HOCH(n)} = ?`, a ** n)); }
      else if (k === 1) { const a = r.int(2, 5), b = r.int(2, 4), n = r.pick([2, 3]); out.push(zahlFrage(r, stufe, `${a}${HOCH(n)} + ${b}${HOCH(2)} − 2${HOCH(3)} = ?`, a ** n + b * b - 8)); }
      else if (k === 2) { const n = r.int(4, 9); out.push(T(`Schreibe als Zehnerpotenz: ${fz(10 ** n)}`, [`10^${n}`, `10${HOCH(n)}`], { term: true, a: `10${HOCH(n)}`, sub: 'z. B. 10^3' })); }
      else { const x = r.int(4, 15), w = r.pick([2, 3]); if (w === 3 && x > 10) { i--; continue; } out.push(zahlFrage(r, stufe, `Welche positive Zahl x erfüllt x${HOCH(w)} = ${fz(x ** w)}?`, x)); }
    }
  }
  return out.filter(Boolean);
}

/* =====================================================================
   Liste der Kompetenzen
   ===================================================================== */
const K = (id, fach, titel, gen, gruppe) => ({ id, fach, titel, gruppe: gruppe || '', gen });
const LISTE = [
  K('de-verben', 'deutsch', 'Verben & Zeitformen', deVerben, 'Grammatik'),
  K('de-wortarten', 'deutsch', 'Wortarten erkennen', deWortarten, 'Grammatik'),
  K('de-grossklein', 'deutsch', 'Gross- und Kleinschreibung', deGrossKlein, 'Rechtschreibung'),
  K('en-u3-voc', 'english', 'U3 Vocabulary', vocabGen('english', 'u3', 'en'), 'U3 Across the water'),
  K('en-u3-comp', 'english', 'U3 Comparatives and superlatives', enComp, 'U3 Across the water'),
  K('en-u4-voc', 'english', 'U4 Vocabulary', vocabGen('english', 'u4', 'en'), 'U4 Around the world'),
  K('en-u4-num', 'english', 'U4 Numbers', enNumbers, 'U4 Around the world'),
  K('en-u5-voc', 'english', 'U5 Vocabulary', vocabGen('english', 'u5', 'en'), 'U5 Forces of nature'),
  K('en-u5-pc', 'english', 'U5 Present continuous', enPresent, 'U5 Forces of nature'),
  K('en-u6-voc', 'english', 'U6 Vocabulary', vocabGen('english', 'u6', 'en'), 'U6 Enjoy your meal'),
  K('en-u7-voc', 'english', 'U7 Vocabulary', vocabGen('english', 'u7', 'en'), 'U7 Living with screens'),
  K('en-u7-who', 'english', 'U7 Questions with who', enWho, 'U7 Living with screens'),
  ...[2, 3, 4, 5, 6].flatMap(u => [
    K(`fr-u${u}-gram`, 'franzoesisch', `Unité ${u} · Grammaire`, { 2: frU2, 3: frU3, 4: frU4, 5: frU5, 6: frU6 }[u], `Unité ${u}`),
    K(`fr-u${u}-voc`, 'franzoesisch', `Unité ${u} · Vocabulaire`, vocabGen('franzoesisch', `u${u}`, 'fr'), `Unité ${u}`)
  ]),
  K('ma-kopf', 'mathe', 'Kopfrechnen', maKopf), K('ma-koerper', 'mathe', 'Körper', maKoerper), K('ma-koord', 'mathe', 'Koordinaten', maKoord),
  K('ma-terme', 'mathe', 'Terme und Gleichungen', maTerme), K('ma-potenzen', 'mathe', 'Potenzen', maPotenzen)
];
const GRAMMATIK_INFO = {
  'de-verben': 'Easy: Zeitform erkennen · Medium: richtige Form unter typischen Fehlern wählen (alle 6 Zeitformen) · Hardcore: Verb selbst in die Zeitform setzen',
  'de-wortarten': '5 Wortarten (Nomen, Verb, Adjektiv, Pronomen, Partikel) · Hardcore mit Fallen: das Lesen, am schnellsten, dass/das …',
  'de-grossklein': 'Easy: Nomen erkennen · Medium: richtigen Satz finden · Hardcore: Wort selbst schreiben (Gross/klein zählt!)',
  'fr-u2-gram': 'être, faire, faire du/de la, jouer au/du, Adjektive masculin/féminin', 'fr-u3-gram': 'aller, futur proche, à/en/au/aux', 'fr-u4-gram': 'passé composé mit avoir und être, Partizipien',
  'fr-u5-gram': 'Fragen mit est-ce que, impératif, prendre/apprendre/comprendre', 'fr-u6-gram': 'vouloir, pouvoir, devoir, Adjektive mit vier Formen',
  'ma-kopf': 'Easy: Einmaleins, + und − bis 100 · Medium: grössere Zahlen, Dezimalzahlen, Prozente, Punkt vor Strich · Hardcore: selbst rechnen, negative Zahlen',
  'ma-koerper': 'Easy: Körper erkennen · Medium: Ecken/Kanten/Flächen, Volumen, Oberfläche, Einheiten · Hardcore: Prismen und Pyramiden, Umrechnungen',
  'ma-koord': 'Easy: Punkte im 1. Quadranten ablesen · Medium: alle Quadranten, Spiegeln · Hardcore: Koordinaten eintippen, Spiegeln, Verschieben',
  'ma-terme': 'Easy: einfache Gleichungen, gleichartige Terme · Medium: Klammern, typische Fehler · Hardcore: Gleichungen mit x auf beiden Seiten, Terme vereinfachen',
  'ma-potenzen': 'Easy: Quadrat- und Kubikzahlen, Zehnerpotenzen · Medium: negative Basis, Dezimalzahlen, typische Fehler · Hardcore: selbst berechnen und schreiben',
  'en-u3-comp': 'comparative and superlative, -er/-est, more/most, good/bad/far', 'en-u4-num': 'numbers, years, decimals', 'en-u5-pc': 'present continuous vs. present simple, signal words, state verbs', 'en-u7-who': 'subject and object questions with who'
};
LISTE.forEach(k => { k.info = GRAMMATIK_INFO[k.id] || (/voc$/.test(k.id) ? 'Wortschatz der Unit: Easy auswählen · Medium mit ähnlichen Wörtern und Sätzen · Hardcore selbst schreiben' + (k.fach === 'franzoesisch' ? ' (Nomen mit Artikel)' : '') : ''); });

const CACHE = {};
function fragen(id, stufe, nr) {
  const key = `${id}|${stufe}|${nr}`;
  if (CACHE[key]) return CACHE[key];
  const k = LISTE.find(x => x.id === id);
  if (!k) return [];
  const r = rng(key), l = [], seen = new Set();
  const ok = q => q && q.f && (q.typ === 'text' ? q.acc && q.acc.length : q.opts && q.opts.includes(q.a));
  /* so lange erzeugen, bis 13 verschiedene Fragen beisammen sind */
  for (let runde = 0; runde < 12 && l.length < N_FRAGEN; runde++) {
    let neu = []; try { neu = k.gen(stufe, r) || []; } catch (e) { console.error('Combat', key, e); break; }
    for (const q of neu) { if (!ok(q)) continue; const s = q.f + '|' + q.a; if (seen.has(s)) continue; seen.add(s); l.push(q); if (l.length >= N_FRAGEN) break; }
  }
  return (CACHE[key] = l.slice(0, N_FRAGEN));
}

window.ZOPAMP_COMBAT = { STUFEN, N_FRAGEN, N_COMBATS, liste: LISTE, fragen, pruefe, stufe: id => STUFEN.find(s => s.id === id) };
})();
