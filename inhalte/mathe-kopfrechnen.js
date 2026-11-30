/* Team 1 AZ – Mathe, Kapitel 0: Kopfrechnen
   Rechentabellen in drei Niveaus. Kopfrechnen und 1×1 bekommen mit «↻ Neue Zahlen» jedes Mal neue Rechnungen.
   Fragetyp 'rechnen': zeilen = [{ f: 'Rechnung =', w: Wert, a?: 'Anzeige der Lösung' }] */
(() => {
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = l => l[Math.floor(Math.random() * l.length)];
const d = x => String(+x.toFixed(6)).replace('.', ',');                 // Dezimalzahl mit Komma
const t = x => x.toLocaleString('de-CH');                               // Tausender mit Apostroph
const z = (f, w) => ({ f: `${f} =`, w });
const BLOECKE = 5, PRO = 10;

/* Ein Block = 10 verschiedene Rechnungen */
function block(gen) { const seen = new Set(), out = []; for (let k = 0; out.length < PRO && k < 500; k++) { const r = gen(); if (seen.has(r.f)) continue; seen.add(r.f); out.push(r); } return out; }
function tabelle(gen, titel) { return Array.from({ length: BLOECKE }, (_, i) => ({ typ: 'rechnen', frage: `${titel} – Block ${String.fromCharCode(65 + i)}`, zeilen: block(() => gen(i)) })); }
const variante = (gen, titel) => () => Object.fromEntries(tabelle(gen, titel).map((q, i) => [i, { frage: q.frage, zeilen: q.zeilen }]));

/* ---------- Kopfrechnen ---------- */
const KOPF = [
  /* Niveau 1: Plus und minus bis 100 */
  () => { const s = rnd(0, 3);
    if (s === 0) { const a = rnd(12, 89), b = rnd(2, 9); return z(`${a} + ${b}`, a + b); }
    if (s === 1) { const a = rnd(21, 99), b = rnd(2, 9); return z(`${a} − ${b}`, a - b); }
    if (s === 2) { const a = rnd(11, 60), b = rnd(11, 99 - a); return z(`${a} + ${b}`, a + b); }
    const a = rnd(40, 99), b = rnd(11, a - 5); return z(`${a} − ${b}`, a - b); },
  /* Niveau 2: bis 1000, Verdoppeln und Halbieren, mal einstellig */
  () => { const s = rnd(0, 5);
    if (s === 0) { const a = rnd(12, 60) * 10, b = rnd(11, (990 - a) / 10) * 10; return z(`${a} + ${b}`, a + b); }
    if (s === 1) { const a = rnd(300, 999), b = rnd(12, 99); return z(`${a} − ${b}`, a - b); }
    if (s === 2) { const a = rnd(13, 99) * 2 + 1; return z(`Das Doppelte von ${a}`, 2 * a); }
    if (s === 3) { const a = rnd(11, 99) * 2; return z(`Die Hälfte von ${a}`, a / 2); }
    if (s === 4) { const a = rnd(2, 9) * 10, b = rnd(3, 9); return z(`${a} · ${b}`, a * b); }
    const a = rnd(11, 25), b = rnd(3, 6); return z(`${a} · ${b}`, a * b); },
  /* Niveau 3: gemischt mit grossen Zahlen, Dezimalzahlen und negativen Zahlen */
  () => { const s = rnd(0, 7);
    if (s === 0) { const a = pick([25, 125, 250]), b = pick([4, 8, 12, 16, 24]); return z(`${a} · ${b}`, a * b); }
    if (s === 1) { const b = rnd(3, 9) * 10, q = rnd(12, 90); return z(`${t(b * q)} : ${b}`, q); }
    if (s === 2) { const a = rnd(11, 89) / 10, b = rnd(11, 299) / 100; return z(`${d(a)} + ${d(b)}`, +(a + b).toFixed(2)); }
    if (s === 3) { const a = rnd(30, 99) / 10, b = rnd(105, 295) / 100; return z(`${d(a)} − ${d(b)}`, +(a - b).toFixed(2)); }
    if (s === 4) { const a = rnd(2, 9) / 10, b = rnd(2, 9) / 10; return z(`${d(a)} · ${d(b)}`, +(a * b).toFixed(2)); }
    if (s === 5) { const a = rnd(-15, -2), b = rnd(3, 20); return z(`${String(a).replace('-', '−')} + ${b}`, a + b); }
    if (s === 6) { const a = rnd(101, 999); return z(`${t(1000)} − ${a}`, 1000 - a); }
    const a = rnd(2, 9), b = rnd(3, 9); return z(`${a * 1000 / 10} · ${b * 10}`, a * 100 * b * 10); }
];

/* ---------- 1×1 ---------- */
const EINS = [
  /* Niveau 1: kleines 1×1, nur mal */
  () => { const a = rnd(2, 10), b = rnd(2, 10); return z(`${a} · ${b}`, a * b); },
  /* Niveau 2: mal, geteilt und Lücken */
  () => { const a = rnd(2, 10), b = rnd(2, 10), s = rnd(0, 2);
    if (s === 0) return z(`${a} · ${b}`, a * b);
    if (s === 1) return z(`${a * b} : ${a}`, b);
    return { f: `${a} · ▢ = ${a * b}`, w: b }; },
  /* Niveau 3: grosses 1×1 (11–20) mal, geteilt und Lücken */
  () => { const a = rnd(11, 20), b = rnd(3, 9), s = rnd(0, 2);
    if (s === 0) return z(`${a} · ${b}`, a * b);
    if (s === 1) return z(`${a * b} : ${b}`, a);
    return { f: `▢ · ${b} = ${a * b}`, w: a }; }
];

/* ---------- Prozente und Brüche (je 16 feste Aufgaben) ---------- */
const br = (n, dd) => `<sup>${n}</sup>⁄<sub>${dd}</sub>`;
const B = (f, w, a) => ({ f, w, a });
const PB = [
  [ /* Niveau 1 */
    z('50 % von 80', 40), z('10 % von 250', 25), z('25 % von 60', 15), z('20 % von 50', 10),
    z(`${br(1, 2)} von 36`, 18), z(`${br(1, 4)} von 100`, 25), z(`${br(1, 3)} von 27`, 9), z(`${br(3, 4)} von 40`, 30),
    B(`${br(1, 2)} = ▢ %`, 50), B(`${br(1, 4)} = ▢ %`, 25), B(`${br(3, 4)} = ▢ %`, 75), B(`${br(1, 10)} = ▢ %`, 10),
    B('50 % als Dezimalzahl =', 0.5), B('25 % als Dezimalzahl =', 0.25), z(`${br(1, 2)} + ${br(1, 2)}`, 1), B(`${br(1, 4)} + ${br(1, 4)} =`, 0.5, '1/2')
  ],
  [ /* Niveau 2 */
    z('15 % von 80', 12), z('30 % von 120', 36), z('75 % von 48', 36), z('5 % von 260', 13),
    z(`${br(2, 3)} von 45`, 30), z(`${br(3, 5)} von 35`, 21), z(`${br(5, 8)} von 64`, 40), B(`${br(1, 5)} = ▢ %`, 20),
    B(`${br(3, 20)} = ▢ %`, 15), B('0,35 = ▢ %', 35), B('12 von 48 sind ▢ %', 25), B('18 von 24 sind ▢ %', 75),
    B(`${br(1, 2)} + ${br(1, 4)} =`, 0.75, '3/4'), B(`${br(2, 3)} − ${br(1, 6)} =`, 0.5, '1/2'), z(`${br(3, 4)} · 8`, 6), B(`${br(1, 3)} + ${br(1, 6)} =`, 0.5, '1/2')
  ],
  [ /* Niveau 3 */
    z('12,5 % von 64', 8), z('35 % von 140', 49), z('120 % von 45', 54), B('40 von 250 sind ▢ %', 16),
    B('Ein Velo kostet 600 Fr. Mit 15 % Rabatt kostet es ▢ Fr.', 510), B('Ein Preis steigt um 20 % auf 96 Fr. Vorher kostete es ▢ Fr.', 80), B('30 % sind 21. Der Grundwert (100 %) ist', 70), B(`${br(7, 8)} = ▢ %`, 87.5, '87,5'),
    B('0,045 = ▢ %', 4.5, '4,5'), B(`${br(3, 4)} von ${br(2, 3)} =`, 0.5, '1/2'), B(`${br(5, 6)} − ${br(1, 4)} =`, 7 / 12, '7/12'), B(`${br(2, 5)} + ${br(3, 10)} =`, 0.7, '7/10'),
    z(`${br(3, 4)} : ${br(3, 8)}`, 2), B('1 ⅔ als unechter Bruch =', 5 / 3, '5/3'), B(`${br(1, 8)} der Fläche sind Wald, das sind 300 km². Die ganze Fläche ist ▢ km²`, 2400), B(`${br(3, 8)} von 32 Kindern spielen Fussball. Das sind ▢ Kinder`, 12)
  ]
];

const NIV = ['Grundlagen', 'Mittel', 'Anspruchsvoll'];
for (let n = 1; n <= 3; n++) {
  window.ZOPAMP_AUFGABE({ id: `ma1-k0-kopfrechnen-${n}`, fach: 'mathe', kapitel: 'm1/kap0', niveau: n, thema: 'Kopfrechnen', art: 'Rechentabelle',
    titel: `Kopfrechnen ${NIV[n - 1]}`, beschreibung: '50 Rechnungen im Kopf. Mit «Neue Zahlen» bekommst du jedes Mal neue Rechnungen.',
    fragen: tabelle(() => KOPF[n - 1](), 'Kopfrechnen'), variante: variante(() => KOPF[n - 1](), 'Kopfrechnen') });
  window.ZOPAMP_AUFGABE({ id: `ma1-k0-einmaleins-${n}`, fach: 'mathe', kapitel: 'm1/kap0', niveau: n, thema: '1×1', art: 'Rechentabelle',
    titel: `${['Kleines 1×1', '1×1 mal und geteilt', 'Grosses 1×1'][n - 1]}`, beschreibung: '50 Rechnungen. Mit «Neue Zahlen» bekommst du jedes Mal neue Rechnungen.',
    fragen: tabelle(() => EINS[n - 1](), '1×1'), variante: variante(() => EINS[n - 1](), '1×1') });
  window.ZOPAMP_AUFGABE({ id: `ma1-k0-prozente-brueche-${n}`, fach: 'mathe', kapitel: 'm1/kap0', niveau: n, thema: 'Prozente und Brüche', art: 'Rechentabelle',
    titel: `Prozente und Brüche ${NIV[n - 1]}`, beschreibung: '16 Aufgaben. Brüche darfst du als Bruch (3/4) oder als Dezimalzahl (0,75) schreiben.',
    fragen: [{ typ: 'rechnen', frage: 'Teil 1', zeilen: PB[n - 1].slice(0, 8) }, { typ: 'rechnen', frage: 'Teil 2', zeilen: PB[n - 1].slice(8) }] });
}
})();
