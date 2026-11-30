/* ZoPAmP – «Noch einmal üben» mit neuen Zahlen: Mathematik 1
   Jede Funktion bekommt den Zufallshelfer Z (int, pick, mischen, z = Zahl als Text, r = runden)
   und gibt zurück, welche Fragen der Aufgabe mit neuen Werten ersetzt werden: { index: { … } }.
   Gibt sie null zurück, wird neu gewürfelt. */
(() => {
const V = window.ZOPAMP_VARIANTE = window.ZOPAMP_VARIANTE || ((id, fn) => {
  const alle = k => [...(k.aufgaben || []), ...(k.unterkapitel || []).flatMap(alle)];
  const a = window.ZOPAMP_FAECHER.flatMap(f => f.themen.flatMap(alle)).find(x => x.id === id);
  if (a) a.variante = fn; else console.error('ZoPAmP: Variante ohne Aufgabe', id);
});
const M = window.ZoPAmPMathe, { F, koord } = M;
const K1 = { s: 30, xmin: 0, xmax: 10, ymin: 0, ymax: 8 };
const linie = (x1, y1, x2, y2) => ({ pts: [[x1, y1], [x2, y2]], fill: 'none', stroke: F.rot, dash: true });
const ggT = (a, b) => b ? ggT(b, a % b) : a, kgV = (a, b) => a * b / ggT(a, b);
const neg = n => n < 0 ? `(${'−' + -n})` : String(n);   // Zahl mit Klammer, falls negativ
const T = n => n < 0 ? `[[${n}/−${-n}]]` : `[[${n}]]`;  // Tabellenlücke

/* ---------- 1 Symmetrie ---------- */
V('ma1-k1-1-3', Z => { const a = Z.int(3, 7), x = Z.int(Math.max(0, 2 * a - 10), a - 1), y = Z.int(1, 7);
  return { 0: { frage: `Der Punkt P(${x}|${y}) wird an der roten Achse x = ${a} gespiegelt. Wie heisst die x-Koordinate des Bildpunktes P'?`, svg: koord({ ...K1, punkte: [{ x, y, name: 'P' }], polys: [linie(a, 0, a, 8)] }), antwort: 2 * a - x },
           1: { antwort: y } }; });
V('ma1-k1-3-3', Z => { const a = Z.int(2, 8), d = Z.int(1, Math.min(a, 10 - a)), y = Z.int(1, 7), b = Z.int(2, 6), e = Z.int(1, Math.min(b, 8 - b)), x = Z.int(1, 9);
  return { 0: { frage: `A(${a - d}|${y}) wird auf A'(${a + d}|${y}) gespiegelt. Die Spiegelachse ist eine senkrechte Gerade x = ?`, svg: koord({ ...K1, punkte: [{ x: a - d, y, name: 'A' }, { x: a + d, y, name: "A'" }] }), antwort: a },
           1: { frage: `B(${x}|${b - e}) wird auf B'(${x}|${b + e}) gespiegelt. Die Spiegelachse ist eine waagrechte Gerade y = ?`, antwort: b } }; });
V('ma1-k1-4-2', Z => { const a = Z.int(1, 3), b = a + Z.int(1, 3), p = Z.int(0, a - 1), y = Z.int(1, 7), e = p + 2 * (b - a);
  if (e > 10) return null;
  return { 0: { frage: `P(${p}|${y}) wird zuerst an der Achse x = ${a} gespiegelt, das Bild P' danach an der Achse x = ${b}. Welche x-Koordinate hat P''?`, svg: koord({ ...K1, punkte: [{ x: p, y, name: 'P' }], polys: [linie(a, 0, a, 8), linie(b, 0, b, 8)] }), antwort: e } }; });
V('ma1-k1-4-3', Z => { const zx = Z.int(3, 7), zy = Z.int(2, 6), dx = Z.int(1, 3), dy = Z.int(1, 3);
  return { 1: { frage: `A(${zx - dx}|${zy - dy}) und A'(${zx + dx}|${zy + dy}) liegen punktsymmetrisch zum Zentrum Z. Wo liegt Z?`, zeilen: [['Z', T(zx), T(zy)]] } }; });

/* ---------- 2 Potenzen, Variablen und Teiler ---------- */
const HOCH = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷' };
V('ma1-k2-1-1', Z => { const b = Z.int(2, 9), c = Z.int(2, 6);
  return { 1: { frage: `${b}² = ?`, antwort: b * b }, 2: { frage: `10${HOCH[c]} = ?`, antwort: 10 ** c } }; });
V('ma1-k2-1-3', Z => { const x = Z.int(2, 9), a = Z.int(2, 9), b = Z.int(2, 12), m = Z.int(2, 5), c = Z.int(1, 9), ns = Z.mischen([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((p, q) => p - q);
  return { 0: { frage: `Setze x = ${x} ein: ${a} · x = ?`, antwort: a * x }, 1: { frage: `Setze x = ${x} ein: x + ${b} = ?`, antwort: x + b },
           2: { frage: `Berechne den Term ${m} · n + ${c}.`, kopf: ['n', `${m} · n + ${c}`], zeilen: ns.map(n => [String(n), T(m * n + c)]) } }; });
V('ma1-k2-2-1', Z => { const a = Z.int(2, 9), b = Z.int(2, 9), c = Z.int(2, 9), d = Z.int(2, 9), e = Z.int(2, 6);
  return { 0: { frage: `${a} + ${b} · ${c} = ?`, antwort: a + b * c }, 1: { frage: `(${a} + ${b}) · ${c} = ?`, antwort: (a + b) * c }, 2: { frage: `${d} + ${e}² = ?`, antwort: d + e * e } }; });
V('ma1-k2-3-1', Z => { const [b1, n1] = Z.pick([[2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [4, 3], [2, 7]]), [b2, n2] = Z.pick([[6, 2], [7, 2], [2, 4], [10, 3], [9, 2], [5, 2], [4, 4]]);
  return { 1: { frage: `${b1}${HOCH[n1]} = ?`, antwort: b1 ** n1 }, 2: { frage: `${b2}${HOCH[n2]} = ?`, antwort: b2 ** n2 } }; });
V('ma1-k2-3-2', Z => { const g = Z.int(2, 12), m = Z.int(2, 7), n = Z.int(2, 7), p = Z.int(2, 12), q = Z.int(2, 12);
  if (m === n || ggT(m, n) !== 1 || g * Math.max(m, n) > 99 || p === q || kgV(p, q) === p * q && p * q > 100) return null;
  return { 0: { frage: `Bestimme den grössten gemeinsamen Teiler: ggT(${g * m}, ${g * n}) = ?`, antwort: g },
           1: { frage: `Bestimme das kleinste gemeinsame Vielfache: kgV(${p}, ${q}) = ?`, antwort: kgV(p, q) } }; });
V('ma1-k2-3-3', Z => { const a = Z.int(3, 9), [b, k] = Z.pick([[98, -2], [99, -1], [101, 1], [102, 2], [97, -3], [103, 3]]);
  return { 0: { frage: `Rechne geschickt mit dem Verteilungsgesetz: ${a} · ${b} = ${a} · 100 ${k < 0 ? '−' : '+'} ${a} · ${Math.abs(k)} = ?`, antwort: a * b } }; });
V('ma1-k2-4-2', Z => { const n = Z.int(7, 20); return { 2: { frage: `Wie viele Punkte hat Figur ${n}?`, antwort: n * (n + 1) / 2 } }; });
V('ma1-k2-4-3', Z => { const [a, b] = Z.pick([[12, 18], [10, 15], [8, 12], [15, 20], [6, 10], [12, 20], [9, 12]]), [l, w] = Z.pick([[84, 60], [90, 60], [72, 48], [96, 72], [80, 60], [120, 90], [75, 45]]);
  return { 0: { frage: `Bus A fährt alle ${a} Minuten, Bus B alle ${b} Minuten. Um 8.00 Uhr fahren beide gleichzeitig ab. Nach wie vielen Minuten fahren sie wieder gleichzeitig?`, antwort: kgV(a, b) },
           1: { frage: `Ein Boden misst ${l} cm × ${w} cm. Er soll ohne Zuschnitt mit möglichst grossen quadratischen Platten belegt werden. Wie lang ist eine Plattenseite?`, antwort: ggT(l, w) } }; });

/* ---------- 3 Daten, Grössen und Prozente ---------- */
V('ma1-k3-1-3', Z => { const m = Z.int(2, 9), kg = Z.pick([1.5, 2, 3, 4, 2.5, 0.5, 7]), h = Z.pick([0.5, 1.5, 2, 2.5, 3, 0.25, 0.75]);
  return { 0: { frage: `${m} m = ? cm`, antwort: m * 100 }, 1: { frage: `${Z.z(kg)} kg = ? g`, antwort: kg * 1000 }, 2: { frage: `${Z.z(h)} h = ? min`, antwort: h * 60 } }; });
V('ma1-k3-2-1', Z => { const t = [0, 0, 0, 0].map(() => Z.int(4, 22)), s = t.reduce((p, q) => p + q, 0);
  if (Math.max(...t) === Math.min(...t)) return null;
  return { 0: { frage: `An vier Tagen wurden mittags ${t.slice(0, 3).map(v => v + ' °C').join(', ')} und ${t[3]} °C gemessen. Berechne den Mittelwert.`, antwort: s / 4 }, 1: { antwort: Math.max(...t) - Math.min(...t) } }; });
V('ma1-k3-2-2', Z => { const p = Z.pick([10, 20, 25, 30, 40, 50, 75, 5, 15]), g = Z.int(2, 30) * 20, n = Z.pick([20, 25, 40, 50, 60, 80, 120]), q = Z.pick([10, 20, 25, 30, 40, 50, 60, 75]);
  if ((p * g) % 100 || (n * q) % 100) return null;
  return { 0: { frage: `Wie viel sind ${p} % von ${g} Fr.?`, antwort: p * g / 100 }, 1: { frage: `${n * q / 100} von ${n} Kindern spielen Fussball. Wie viel Prozent sind das?`, antwort: q } }; });
V('ma1-k3-2-3', Z => { const a = Z.int(2, 9), b = Z.int(2, 40) * 100;
  return { 1: { frage: `${a} m² = ? cm²`, antwort: a * 10000 }, 2: { frage: `${Z.z(b)} cm² = ? dm²`, antwort: b / 100 } }; });
V('ma1-k3-3-2', Z => { const g = Z.int(4, 30) * 10, r = Z.pick([10, 20, 25, 30, 40, 50]), h = Z.int(10, 60) * 20, s = Z.pick([5, 10, 15, 20]);
  if ((g * r) % 100 || (h * s) % 100) return null;
  const ding = Z.pick([['Eine Jacke', 'sie'], ['Ein Paar Schuhe', 'es'], ['Ein Rucksack', 'er'], ['Eine Uhr', 'sie']]);
  return { 0: { frage: `${ding[0]} kostet ${g} Fr. Im Ausverkauf gibt es ${r} % Rabatt. Wie viel kostet ${ding[1]} jetzt?`, antwort: g * (100 - r) / 100 },
           1: { frage: `${Z.pick(['Ein Velo', 'Ein Tablet', 'Ein Handy'])} kostet ${h} Fr. Der Preis steigt um ${s} %. Wie viel kostet es neu?`, antwort: h * (100 + s) / 100 } }; });
V('ma1-k3-3-3', Z => { const l = Z.pick([0.5, 1.5, 2.5, 3, 4, 0.75, 1.2]), a = Z.pick([40, 50, 60, 80, 100]), b = Z.pick([20, 25, 30, 40]), c = Z.pick([30, 40, 50]);
  return { 0: { frage: `${Z.z(l)} l = ? cm³ (Tipp: 1 cm³ = 1 ml)`, antwort: l * 1000 },
           1: { frage: `Ein Aquarium ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viele Liter fasst es?`, antwort: a * b * c / 1000 } }; });
V('ma1-k3-4-1', Z => { const w = [0, 0, 0, 0].map(() => Z.int(2, 8)).sort((p, q) => p - q), aus = Z.int(25, 50), alle = [...w, aus], m = w.reduce((p, q) => p + q, aus) / 5;
  return { 0: { frage: `Fünf Kinder haben ${w.join(', ')} und ${aus} Fr. Sackgeld pro Woche. Berechne den Mittelwert.`, antwort: m }, 1: { antwort: alle[2] },
           2: { muster: `Der Median (${alle[2]} Fr.) beschreibt es besser. Der eine Wert von ${aus} Fr. ist ein Ausreisser und zieht den Mittelwert (${Z.z(m)} Fr.) stark nach oben. Vier von fünf Kindern haben deutlich weniger als den Mittelwert.` } }; });
V('ma1-k3-4-2', Z => { const p = Z.pick([10, 20, 25, 30, 40, 60]), g = Z.int(5, 40) * 10, alt = Z.int(4, 20) * 10, s = Z.pick([5, 10, 15, 20, 25, 30]);
  if ((p * g) % 100 || (alt * s) % 100) return null;
  return { 0: { frage: `${p} % der Besucher eines Konzerts sind Kinder. Das sind ${p * g / 100} Kinder. Wie viele Besucher sind es insgesamt?`, antwort: g },
           1: { frage: `Ein Preis steigt von ${alt} Fr. auf ${alt * (100 + s) / 100} Fr. Um wie viel Prozent ist er gestiegen?`, antwort: s } }; });
V('ma1-k3-4-3', Z => { const l = Z.int(90, 120), b = Z.int(45, 90), pl = Z.pick([6, 8, 10, 12, 25]), pb = Z.pick([3, 4, 5, 6]), pt = Z.pick([1.2, 1.5, 2, 1.8]);
  return { 0: { frage: `Ein Fussballfeld ist ${l} m lang und ${b} m breit. Wie viele Hektaren sind das? (1 ha = 10 000 m², drei Stellen nach dem Komma)`, antwort: Z.r(l * b / 10000, 3) },
           1: { frage: `Ein Pool ist ${pl} m lang, ${pb} m breit und ${Z.z(pt)} m tief. Wie viele Liter Wasser braucht es, um ihn ganz zu füllen?`, antwort: Z.r(pl * pb * pt * 1000) } }; });

/* ---------- 4 Körper ---------- */
const ECK = { 3: 'Dreieck', 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck', 7: 'Siebeneck', 8: 'Achteck', 9: 'Neuneck', 10: 'Zehneck' };
V('ma1-k4-4-1', Z => { const n = Z.int(3, 10), m = Z.int(3, 10), pyr = Z.pick([true, false]), E = pyr ? m + 1 : 2 * m, K = pyr ? 2 * m : 3 * m;
  return { 0: { frage: `Ein Prisma hat ein ${ECK[n]} als Grund- und Deckfläche. Ergänze.`, zeilen: [['Ecken', T(2 * n)], ['Flächen', T(n + 2)], ['Kanten', T(3 * n)]] },
           1: { frage: `Ein Körper hat ${E} Ecken und ${K} Kanten. Wie viele Flächen hat er? (E − K + F = 2)`, antwort: K - E + 2 } }; });

/* ---------- 5 Zufall ---------- */
V('ma1-k5-2-2', Z => { const n = Z.pick([60, 80, 100, 120, 200, 240]), p = Z.pick([10, 15, 20, 25, 30]);
  if ((n * p) % 100) return null;
  return { 0: { frage: `Luca würfelt ${n}-mal und erhält ${n * p / 100} Sechser. Wie gross ist die relative Häufigkeit der Sechs in Prozent?`, antwort: p },
           1: { optionen: ['*Die relative Häufigkeit der Sechs kommt nahe an 1/6 (etwa 16,7 %).', `Es bleiben ${p} %.`, 'Die Sechs kommt nie mehr.', 'Genau 2000 Sechser, keiner mehr und keiner weniger.'] } }; });
V('ma1-k5-3-2', Z => { const w = Z.int(2, 20) * 60, [f, g] = Z.pick([[8, 2], [10, 3], [6, 1], [5, 2], [12, 3], [4, 1]]), d = Z.int(2, 10) * f * 10 / ggT(f, 10);
  return { 0: { frage: `Du würfelst ${w}-mal. Wie viele Sechser erwartest du ungefähr?`, antwort: w / 6 },
           1: { frage: `Ein Glücksrad hat ${f} gleich grosse Felder, ${g} davon ${g === 1 ? 'ist ein Gewinnfeld' : 'sind Gewinnfelder'}. Wie oft gewinnt man bei ${d} Drehungen ungefähr?`, antwort: d * g / f } }; });
V('ma1-k5-4-2', Z => { const [n, p] = Z.pick([[12, 25], [20, 25], [20, 10], [10, 30], [8, 25], [16, 25], [20, 35], [10, 40]]), [m, k] = Z.pick([[20, 4], [10, 3], [25, 5], [20, 7], [50, 10], [4, 1], [5, 2]]);
  return { 0: { frage: `Ein Glücksrad hat ${n} gleich grosse Felder. Die Gewinnwahrscheinlichkeit soll ${p} % sein. Wie viele Felder müssen Gewinnfelder sein?`, antwort: n * p / 100 },
           1: { frage: `Ein Glücksrad hat ${m} Felder, davon ${k} Gewinnfeld${k === 1 ? '' : 'er'}. Wie gross ist die Gewinnwahrscheinlichkeit in Prozent?`, antwort: 100 * k / m } }; });

/* ---------- 6 Negative Zahlen ---------- */
V('ma1-k6-2-1', Z => { const a = -Z.int(2, 12), b = Z.int(2, 15), c = -Z.int(1, 8), d = Z.int(3, 12);
  return { 0: { frage: `Am Morgen sind es ${Z.z(a)} °C, am Mittag ${b} °C. Um wie viele Grad ist es wärmer geworden?`, antwort: b - a },
           1: { frage: `In der Nacht sind es ${Z.z(c)} °C. Bis am Morgen sinkt die Temperatur um ${d} Grad. Wie kalt ist es dann?`, antwort: c - d } }; });
V('ma1-k6-2-3', Z => { const a = -Z.int(2, 15), b = Z.int(2, 15), c = Z.int(1, 9), d = c + Z.int(1, 9), e = -Z.int(2, 12), f = Z.int(2, 9), g = Z.int(1, 9), h = Z.int(1, 9);
  return { 0: { frage: `${Z.z(a)} + ${b} = ?`, antwort: a + b }, 1: { frage: `${c} − ${d} = ?`, antwort: c - d }, 2: { frage: `${Z.z(e)} − ${f} = ?`, antwort: e - f }, 3: { frage: `${g} − (−${h}) = ?`, antwort: g + h } }; });
V('ma1-k6-3-1', Z => { const a = Z.int(2, 9), b = Z.int(2, 9), c = Z.int(2, 9), d = Z.int(2, 9), e = Z.int(2, 9), f = Z.int(2, 9), g = Z.int(2, 9), h = Z.int(2, 9);
  return { 0: { frage: `(−${a}) · ${b} = ?`, antwort: -a * b }, 1: { frage: `(−${c}) · (−${d}) = ?`, antwort: c * d }, 2: { frage: `(−${e * f}) : ${f} = ?`, antwort: -e }, 3: { frage: `(−${g * h}) : (−${h}) = ?`, antwort: g } }; });
V('ma1-k6-3-3', Z => { const k = Z.int(5, 20) * 10, r = k + Z.int(2, 15) * 10, l = Z.int(5, 30) * 10;
  const name = Z.pick(['Mia', 'Elias', 'Lara', 'Noah', 'Sofia']);
  return { 0: { frage: `Auf ${name}s Konto sind ${k} Fr. ${name} bezahlt eine Rechnung über ${r} Fr. Wie hoch ist der Kontostand danach?`, antwort: k - r },
           1: { frage: `Danach kommt der Lohn von ${l} Fr. dazu. Wie hoch ist der Kontostand jetzt?`, antwort: k - r + l } }; });
V('ma1-k6-4-1', Z => { const a = Z.int(2, 5), b = Z.int(2, 6), c = Z.int(1, 6), d = c + Z.int(1, 6), e = Z.int(2, 6), f = Z.int(2, 6), g = Z.int(1, 9);
  return { 0: { frage: `(−${a})³ = ?`, antwort: -(a ** 3) }, 1: { frage: `−${b} · (${c} − ${d}) = ?`, antwort: -b * (c - d) }, 2: { frage: `(−${e * f}) : (−${f}) + (−${g}) = ?`, antwort: e - g } }; });
V('ma1-k6-4-3', Z => { const [ort, h] = Z.pick([['der Säntis', 2502], ['der Pilatus', 2128], ['die Rigi', 1798], ['das Matterhorn', 4478], ['der Titlis', 3238], ['der Uetliberg', 870]]), t = Z.int(5, 30) * 10, s = Z.int(2, 9) * 5;
  return { 0: { frage: `Das Ufer des Toten Meeres liegt rund 430 m unter dem Meeresspiegel (−430 m), ${ort} ${h} m darüber. Wie gross ist der Höhenunterschied?`, antwort: h + 430 },
           1: { frage: `Ein U-Boot taucht auf −${t} m. Danach steigt es um ${s} m. Auf welcher Höhe ist es jetzt?`, antwort: -t + s } }; });

/* ---------- 7 Vierecke und Dreiecke ---------- */
V('ma1-k7-2-1', Z => { const l = Z.int(4, 12), b = Z.int(2, 9), L = Z.int(5, 14), B = Z.int(2, 9);
  if (l === b) return null;
  return { 0: { frage: `Ein Rechteck hat den Flächeninhalt ${l * b} cm² und ist ${l} cm lang. Wie breit ist es?`, antwort: b },
           1: { frage: `Ein Rechteck hat den Umfang ${2 * (L + B)} cm und ist ${L} cm lang. Wie breit ist es?`, antwort: B } }; });
V('ma1-k7-3-2', Z => { const g = Z.int(4, 14), h = Z.int(3, 9), g2 = Z.int(3, 12), h2 = Z.int(3, 9);
  if ((g2 * h2) % 2) return null;
  return { 0: { frage: `Ein Parallelogramm hat die Grundlinie ${g} cm und die Höhe ${h} cm. Flächeninhalt?`, antwort: g * h },
           1: { frage: `Ein stumpfwinkliges Dreieck hat die Grundlinie ${g2} cm. Die Höhe (sie liegt ausserhalb des Dreiecks) ist ${h2} cm. Flächeninhalt?`, antwort: g2 * h2 / 2 } }; });
V('ma1-k7-4-2', Z => { const l = Z.int(30, 60) / 10, b = Z.int(25, 45) / 10, p = Z.pick([35, 40, 45, 50, 55, 60]), A = Z.r(l * b, 2);
  return { 0: { frage: `Ein Zimmer ist ${Z.z(l)} m lang und ${Z.z(b)} m breit. Wie gross ist die Bodenfläche?`, antwort: A },
           1: { frage: `Parkett kostet ${p} Fr. pro m². Wie viel kostet das Parkett für das Zimmer? (auf Rappen genau)`, antwort: Z.r(A * p, 2), toleranz: 0.01 } }; });

/* ---------- 8 Terme und Gleichungen ---------- */
V('ma1-k8-1-1', Z => { const x = Z.int(2, 9), a = Z.int(2, 9), b = Z.int(2, 12), c = Z.int(2, 5), d = Z.int(1, 9);
  return { 0: { frage: `Setze x = ${x} ein.`, zeilen: [[`${a}x`, T(a * x)], [`x + ${b}`, T(x + b)], [`${c}x − ${d}`, T(c * x - d)], ['x · x', T(x * x)]] } }; });
V('ma1-k8-2-2', Z => { const x1 = Z.int(2, 20), a = Z.int(2, 15), x2 = Z.int(2, 12), b = Z.int(2, 9), x3 = Z.int(2, 20), c = Z.int(2, 12);
  return { 0: { frage: `x + ${a} = ${x1 + a} → x = ?`, antwort: x1 }, 1: { frage: `${b}x = ${b * x2} → x = ?`, antwort: x2 }, 2: { frage: `x − ${c} = ${x3 - c} → x = ?`, antwort: x3 } }; });
V('ma1-k8-3-1', Z => { const x = Z.int(2, 12), a = Z.int(2, 6), b = Z.int(1, 12), y = Z.int(2, 12), c = Z.int(2, 6), d = Z.int(1, 9), z = Z.int(2, 10), e = Z.int(3, 7), f = Z.int(1, e - 1), g = Z.int(1, 9);
  if (c * y - d <= 0) return null;
  return { 0: { frage: `${a}x + ${b} = ${a * x + b} → x = ?`, antwort: x }, 1: { frage: `${c}x − ${d} = ${c * y - d} → x = ?`, antwort: y },
           2: { frage: `${e}x + ${g} = ${f === 1 ? '' : f}x + ${(e - f) * z + g} → x = ?`, antwort: z } }; });
V('ma1-k8-3-3', Z => { const x = Z.int(3, 25), m = Z.pick([2, 3, 4]), a = Z.int(2, 15), b = Z.int(3, 12);
  const wort = { 2: 'verdopple', 3: 'verdreifache', 4: 'vervierfache' }[m];
  return { 0: { frage: `Ich denke mir eine Zahl, ${wort} sie und addiere ${a}. Ich erhalte ${m * x + a}. Welche Zahl habe ich gedacht?`, antwort: x },
           1: { frage: `Ein Rechteck ist doppelt so lang wie breit. Sein Umfang beträgt ${6 * b} cm. Wie breit ist es?`, antwort: b } }; });
V('ma1-k8-4-1', Z => { const x = Z.int(3, 12), a = Z.int(2, 5), b = Z.int(1, x - 1), c = a * (x - b) - x, k = Z.int(2, 5), q = Z.int(2, 6), r = Z.int(1, 9);
  if (c <= 0) return null;
  let g = null;   /* m · (x + s) = n · (x − t) mit ganzzahligen, positiven s und t */
  for (let i = 0; i < 200 && !g; i++) { const m = Z.int(2, 3), n = Z.int(m + 1, 6), y = Z.int(2, 12), t = Z.int(1, y - 1), s = n * (y - t) / m - y; if (Number.isInteger(s) && s > 0 && s < 15) g = { m, n, y, t, s }; }
  if (!g) return null;
  return { 0: { frage: `${a} · (x − ${b}) = x + ${c} → x = ?`, antwort: x }, 1: { frage: `x : ${k} + ${r} = ${q + r} → x = ?`, antwort: k * q },
           2: { frage: `${g.m} · (x + ${g.s}) = ${g.n} · (x − ${g.t}) → x = ?`, antwort: g.y } }; });
V('ma1-k8-4-2', Z => { const k = Z.pick([3, 4]), s = k === 3 ? Z.int(6, 14) : Z.pick([6, 8, 10, 12]), j = s * (k - 2);
  if (k * s > 50 || k * s < 25) return null;
  const wk = { 3: 'dreimal', 4: 'viermal' }[k];
  return { 0: { frage: `Eine Mutter ist ${wk} so alt wie ihr Sohn. In ${j} Jahren ist sie doppelt so alt wie er. Wie alt ist der Sohn heute?`, antwort: s },
           1: { optionen: [`*${k}x + ${j} = 2 · (x + ${j})`, `${k}x = 2x + ${j}`, `${k} · (x + ${j}) = 2x`, `x + ${j} = ${k}x`] } }; });

/* ---------- 9 Volumen und Oberfläche ---------- */
V('ma1-k9-1-2', Z => { const a = Z.int(2, 9); return { 1: { frage: `Ein Würfel hat die Kantenlänge ${a} cm. Volumen?`, antwort: a ** 3 } }; });
V('ma1-k9-2-1', Z => { const a = Z.int(2, 12); return { 0: { frage: `Ein Würfel hat die Kantenlänge ${a} cm. Wie gross ist seine Oberfläche?`, antwort: 6 * a * a }, 1: { antwort: a * a } }; });
V('ma1-k9-3-1', Z => { const l = Z.int(3, 12), b = Z.int(2, 10), h = Z.int(2, 10), a = Z.int(2, 10);
  return { 0: { frage: `Ein Quader hat das Volumen ${l * b * h} cm³. Er ist ${l} cm lang und ${b} cm breit. Wie hoch ist er?`, antwort: h },
           1: { frage: `Ein Würfel hat das Volumen ${a ** 3} cm³. Wie lang ist eine Kante?`, antwort: a } }; });
V('ma1-k9-3-2', Z => { const l = Z.pick([20, 30, 40, 50, 60]), b = Z.pick([10, 20, 25, 30]), h = Z.pick([20, 25, 30, 40]), m = Z.pick([1.2, 1.5, 2.4, 3, 0.8, 4.5]);
  return { 0: { frage: `Ein Gefäss in Quaderform ist innen ${l} cm lang, ${b} cm breit und ${h} cm hoch. Wie viele Liter fasst es?`, antwort: l * b * h / 1000 },
           1: { frage: `Ein Tank fasst ${Z.z(m)} m³. Wie viele Liter sind das?`, antwort: Z.r(m * 1000) } }; });
V('ma1-k9-4-1', Z => { const a = Z.int(2, 10), [l, b, h] = Z.pick([[20, 15, 10], [30, 20, 10], [25, 20, 10], [40, 30, 20], [30, 15, 10], [20, 20, 10]]), o = 2 * (l * b + l * h + b * h);
  return { 0: { frage: `Ein Würfel hat das Volumen ${a ** 3} cm³. Wie gross ist seine Oberfläche?`, antwort: 6 * a * a },
           1: { frage: `Ein Geschenk in Quaderform (${l} cm × ${b} cm × ${h} cm) wird eingepackt. Für Überlappungen rechnet man 10 % Papier dazu. Wie viel Papier braucht es?`, antwort: Z.r(o * 1.1) } }; });
})();
