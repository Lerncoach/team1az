/* ZoPAmP – «Noch einmal üben» mit neuen Zahlen: Natur und Technik (Rechenaufgaben) */
(() => {
const V = window.ZOPAMP_VARIANTE = window.ZOPAMP_VARIANTE || ((id, fn) => {
  const alle = k => [...(k.aufgaben || []), ...(k.unterkapitel || []).flatMap(alle)];
  const a = window.ZOPAMP_FAECHER.flatMap(f => f.themen.flatMap(alle)).find(x => x.id === id);
  if (a) a.variante = fn; else console.error('ZoPAmP: Variante ohne Aufgabe', id);
});
const T = n => `[[${n}]]`;

/* ---------- Biologie ---------- */
V('nt-bio-koerper-blut-puls-2', Z => { const p = Z.int(55, 95); return { 0: { frage: `Ein Herz schlägt ${p}-mal pro Minute. Wie oft schlägt es in einer Stunde?`, antwort: p * 60 } }; });
V('nt-bio-koerper-blut-puls-3', Z => { const ml = Z.int(6, 9) * 10, s = Z.int(60, 90);
  return { 0: { frage: `Bei jedem Schlag pumpt das Herz etwa ${ml} ml Blut. Wie viele Liter pumpt es in einer Minute bei ${s} Schlägen? (eine Stelle nach dem Komma)`, antwort: Z.r(ml * s / 1000, 1) } }; });
V('nt-bio-reize-kette-3', Z => { const [kmh, ms] = Z.pick([[18, 5], [36, 10], [27, 7.5], [14.4, 4], [21.6, 6]]), t = Z.pick([0.6, 0.8, 1, 1.2]), [k2, m2] = Z.pick([[50, 14], [30, 8], [60, 17], [80, 22]]), t2 = Z.pick([1, 2, 3]);
  return { 0: { frage: `Ein Velo fährt ${Z.z(kmh)} km/h, das sind ${Z.z(ms)} m pro Sekunde. Die Fahrerin braucht ${Z.z(t)} Sekunde${t === 1 ? '' : 'n'}, bis sie bremst (Reaktionszeit). Wie viele Meter fährt sie noch ungebremst weiter?`, antwort: Z.r(ms * t, 1), toleranz: 0.1 },
           1: { frage: `Ein Auto fährt ${k2} km/h (rund ${m2} m pro Sekunde). Der Fahrer schaut aufs Handy und reagiert erst nach ${t2} Sekunde${t2 > 1 ? 'n' : ''}. Wie weit fährt das Auto in dieser Zeit ungebremst?`, antwort: m2 * t2 } }; });
V('nt-bio-hoeren-schall-2', Z => { const s = Z.int(2, 12);
  return { 0: { frage: `Du siehst einen Blitz und hörst den Donner ${s} Sekunden später. Schall legt rund 340 m pro Sekunde zurück. Wie viele Kilometer ist das Gewitter entfernt? (eine Stelle nach dem Komma)`, antwort: Z.r(s * 0.34, 1) } }; });
V('nt-bio-hoeren-schall-3', Z => { const t = Z.pick([1, 2, 3, 4, 5, 6]);
  return { 0: { frage: `Du rufst gegen eine Felswand und hörst das Echo nach ${t} Sekunde${t > 1 ? 'n' : ''}. Schall legt 340 m pro Sekunde zurück. Wie weit ist die Wand entfernt?`, antwort: 170 * t } }; });

/* ---------- Physik: Geschwindigkeit ---------- */
V('nt-phy-gesch-rechnen-1', Z => { const v = Z.int(3, 12), t = Z.pick([5, 10, 20, 25]), h = Z.pick([2, 3, 4, 5]), vv = Z.int(10, 22), [tier, pr] = Z.pick([['Ein Hund', 'er'], ['Eine Katze', 'sie'], ['Ein Pferd', 'es'], ['Ein Reh', 'es']]);
  return { 1: { frage: `${tier} rennt ${v * t} m in ${t} s. Wie schnell ist ${pr}?`, antwort: v },
           2: { frage: `Eine Velofahrerin fährt ${vv * h} km in ${h} Stunden. Wie schnell fährt sie im Durchschnitt?`, antwort: vv } }; });
V('nt-phy-gesch-rechnen-2', Z => { const [min, h] = Z.pick([[12, '0,2'], [15, '0,25'], [6, '0,1'], [30, '0,5'], [18, '0,3']]), v = Z.pick([12, 14, 16, 18, 20]), t = Z.int(2, 5), vz = Z.int(8, 16) * 10;
  return { 0: { frage: `Dein Schulweg ist ${Z.z(Z.r(v * min / 60, 2))} km lang. Mit dem Velo brauchst du ${min} Minuten. Wie schnell fährst du in km/h? (Tipp: ${min} min = ${h} h)`, antwort: v },
           2: { frage: `Ein Zug fährt ${t} Stunden lang mit ${vz} km/h. Wie weit kommt er?`, antwort: t * vz } }; });
V('nt-phy-gesch-rechnen-3', Z => { const [ziel, km] = Z.pick([['Bern', 120], ['Basel', 90], ['Luzern', 60], ['St. Gallen', 80], ['Genf', 280]]), v = Z.pick([80, 100, 120, 160]), [fh, ftxt] = Z.pick([[1.5, '1 h 30 min'], [2.5, '2 h 30 min'], [2, '2 h'], [3.5, '3 h 30 min'], [1.25, '1 h 15 min']]), vf = Z.pick([800, 840, 880, 900]);
  if ((km * 60) % v) return null;
  return { 0: { frage: `Die Strecke Zürich–${ziel} ist rund ${km} km lang. Ein Zug fährt im Schnitt ${v} km/h. Wie viele Minuten braucht er?`, antwort: km * 60 / v },
           1: { frage: `Ein Flugzeug fliegt ${ftxt} mit ${vf} km/h. Wie weit fliegt es?`, antwort: fh * vf } }; });
V('nt-phy-gesch-einheiten-2', Z => { const ms = Z.mischen([1, 2, 4, 5, 7, 10, 14, 15, 20, 25, 30, 35]).slice(0, 4).sort((a, b) => a - b), wer = ['Fussgänger', 'Velo', 'Auto in der Stadt', 'Autobahn'], f = v => Z.z(Z.r(v * 3.6, 1));
  const gap = v => { const t = Z.z(Z.r(v * 3.6, 1)); return t.includes(',') ? `[[${t}/${t.replace(',', '.')}]]` : `[[${t}]]`; };
  return { 0: { zeilen: ms.map((v, k) => k % 2 ? [wer[k], f(v), T(v)] : [wer[k], gap(v), String(v)]) } }; });
V('nt-phy-gesch-einheiten-3', Z => { const [tier, ms] = Z.pick([['Ein Gepard', 28], ['Ein Windhund', 18], ['Ein Pferd', 15], ['Ein Strauss', 19], ['Ein Gepard', 30]]), kmh = Z.pick([108, 144, 180, 216, 72]);
  return { 1: { frage: `${tier} rennt ${ms} m/s. Wie viele km/h sind das? (gerundet auf ganze Zahl)`, antwort: Math.round(ms * 3.6) },
           2: { frage: `Ein Tennisball fliegt mit ${kmh} km/h. Wie viele Meter fliegt er in einer Sekunde?`, antwort: kmh / 3.6 } }; });
V('nt-phy-gesch-alltag-2', Z => { const v1 = Z.pick([15, 20, 25]), t1 = Z.int(1, 3), p = Z.pick([0.5, 1]), v2 = Z.pick([10, 15, 20]), t2 = Z.int(1, 2), s = v1 * t1 + v2 * t2, t = t1 + p + t2;
  if (!Number.isInteger(s / t * 2)) return null;
  return { 0: { frage: `Eine Velotour: ${v1 * t1} km in ${t1} h, dann ${p === 1 ? '1 h' : '30 min'} Pause, dann nochmals ${v2 * t2} km in ${t2} h. Wie hoch ist die Durchschnittsgeschwindigkeit für die ganze Tour (mit Pause)?`, antwort: s / t } }; });
V('nt-phy-gleich-tabelle-1', Z => { const v = Z.pick([2, 3, 4, 6, 7, 8]), ts = [3, 5, 10];
  return { 0: { frage: `Ein Velo fährt gleichförmig mit ${v} m/s. Fülle die Tabelle aus.`, zeilen: [['0', '0'], ['1', String(v)], ...ts.map(t => [String(t), T(v * t)])] } }; });
V('nt-phy-gleich-rechnen-1', Z => { const v = Z.pick([0.5, 1.5, 2, 0.8]), t = Z.pick([20, 30, 40, 60]), vb = Z.pick([30, 40, 50, 60, 80]), [ht, h] = Z.pick([['einer halben Stunde', 0.5], ['einer Viertelstunde', 0.25], ['anderthalb Stunden', 1.5], ['zwei Stunden', 2]]);
  return { 0: { frage: `Ein Förderband bewegt sich mit ${Z.z(v)} m/s. Wie weit wird ein Koffer in ${t} s transportiert?`, antwort: Z.r(v * t, 1) },
           1: { frage: `Ein Bus fährt ${vb} km/h. Wie weit kommt er in ${ht}?`, antwort: vb * h } }; });
V('nt-phy-gleich-rechnen-2', Z => { const a = Z.pick([12, 14, 15, 16, 18]), b = Z.pick([18, 20, 21, 24, 25]), min = Z.pick([10, 12, 15, 20]), d = (a + b) * min / 60;
  if (!Number.isInteger(d * 10)) return null;
  return { 0: { frage: `Mia und Noah wohnen ${Z.z(d)} km auseinander. Sie fahren gleichzeitig mit dem Velo los, aufeinander zu: Mia mit ${a} km/h, Noah mit ${b} km/h. Nach wie vielen Minuten treffen sie sich?`, antwort: min },
           1: { antwort: Z.r(a * min / 60, 1) } }; });
V('nt-phy-gleich-rechnen-3', Z => { const v = Z.pick([12, 15, 18, 20]), m = Z.pick([10, 20, 30]), w = v * Z.pick([2, 3]), vor = v * m / 60, auf = vor / (w - v) * 60;
  if (!Number.isInteger(auf) || !Number.isInteger(vor * 10)) return null;
  return { 0: { frage: `Ben fährt mit dem Velo los: ${v} km/h. ${m} Minuten später startet seine Schwester mit dem Mofa am gleichen Ort: ${w} km/h. Wie viele Kilometer Vorsprung hat Ben, wenn sie startet?`, antwort: vor },
           1: { antwort: auf },
           2: { muster: `Ben hat ${Z.z(vor)} km Vorsprung. Die Schwester ist pro Stunde ${w - v} km schneller als Ben (${w} − ${v}). Um ${Z.z(vor)} km aufzuholen, braucht sie ${Z.z(vor)} : ${w - v} Stunden, also ${auf} Minuten.` } }; });

/* ---------- Physik: Beschleunigung ---------- */
V('nt-phy-beschl-rechnen-1', Z => { const a1 = Z.pick([0.5, 1, 1.5, 2]), t1 = Z.int(3, 8), a2 = Z.int(3, 8), t2 = Z.int(2, 6);
  return { 0: { frage: `Ein Velo wird in ${t1} s von 0 auf ${Z.z(a1 * t1)} m/s schneller. Wie gross ist die Beschleunigung?`, antwort: a1 },
           1: { frage: `Ein Motorrad beschleunigt in ${t2} s von 0 auf ${a2 * t2} m/s. Berechne a.`, antwort: a2 } }; });
V('nt-phy-beschl-rechnen-2', Z => { const t1 = Z.int(8, 14), t2 = Z.int(3, 6);
  return { 0: { frage: `Ein Auto beschleunigt von 0 auf 100 km/h in ${t1} s. Rechne zuerst 100 km/h in m/s um (gerundet: 27,8 m/s). Wie gross ist a? (eine Stelle nach dem Komma)`, antwort: Z.r(27.8 / t1, 1) },
           1: { frage: `Ein Elektroauto schafft 0 auf 100 km/h in ${t2} s. Wie gross ist seine Beschleunigung? (eine Stelle nach dem Komma)`, antwort: Z.r(27.8 / t2, 1) } }; });
V('nt-phy-beschl-rechnen-3', Z => { const v0 = Z.int(2, 15), a = Z.pick([0.5, 1]), t = Z.pick([10, 20, 30]), ve = Z.pick([60, 70, 80, 90]), af = Z.pick([2, 2.5, 4, 5]);
  if (!Number.isInteger(ve / af)) return null;
  return { 0: { frage: `Ein Zug fährt mit ${v0} m/s und beschleunigt ${t} s lang mit ${Z.z(a)} m/s². Wie schnell ist er danach?`, antwort: v0 + a * t },
           1: { frage: `Ein Flugzeug muss ${ve} m/s erreichen, um abzuheben. Es beschleunigt mit ${Z.z(af)} m/s². Wie viele Sekunden braucht es auf der Startbahn?`, antwort: ve / af } }; });
V('nt-phy-beschl-bremsen-1', Z => { const a = Z.int(3, 8), t = Z.int(2, 5); return { 0: { frage: `Ein Auto fährt ${a * t} m/s und steht nach ${t} s Bremsen still. Wie gross ist die Verzögerung?`, antwort: a } }; });
V('nt-phy-beschl-bremsen-2', Z => { const a = Z.pick([1, 2, 2.5, 4]), t = Z.int(2, 6), az = Z.pick([0.5, 0.6, 0.8, 1]), tz = Z.pick([25, 30, 40, 50]);
  return { 0: { frage: `Ein Velo fährt ${Z.z(a * t)} m/s und bremst mit ${Z.z(a)} m/s². Nach wie vielen Sekunden steht es?`, antwort: t },
           1: { frage: `Ein Zug fährt ${Z.z(az * tz)} m/s und bremst mit ${Z.z(az)} m/s². Wie lange dauert der Bremsvorgang?`, antwort: tz } }; });
V('nt-phy-beschl-bremsen-3', Z => { const v = Z.pick([16, 20, 24, 30]), a = Z.pick([6, 8, 10]), e = Z.pick([1, 2]);
  if (!Number.isInteger(a / e)) return null;
  return { 1: { frage: `Ein Auto fährt ${v} m/s. Auf trockener Strasse verzögert es mit ${a} m/s², auf Eis nur mit ${e} m/s². Wie viel Mal länger dauert das Bremsen auf Eis?`, antwort: a / e } }; });
V('nt-phy-beschl-anhalteweg-1', Z => { const v = Z.pick([30, 40, 60, 70, 80, 100, 120]); return { 1: { frage: `Faustregel: Reaktionsweg = (Tempo ÷ 10) × 3. Wie lang ist der Reaktionsweg bei ${v} km/h?`, antwort: v / 10 * 3 } }; });
V('nt-phy-beschl-anhalteweg-2', Z => { const vs = Z.mischen([20, 30, 40, 50, 60, 70, 80, 90, 100]).slice(0, 3).sort((a, b) => a - b);
  return { 0: { zeilen: vs.map((v, k) => { const r = v / 10 * 3, b = (v / 10) ** 2; return k === 0 ? [`${v} km/h`, String(r), T(b), T(r + b)] : k === 1 ? [`${v} km/h`, T(r), String(b), T(r + b)] : [`${v} km/h`, T(r), T(b), T(r + b)]; }) } }; });
V('nt-phy-beschl-anhalteweg-3', Z => { const d = Z.int(20, 35); return { 0: { frage: `Ein Kind springt ${d} m vor dem Auto auf die Strasse. Mit 50 km/h ist der Anhalteweg 40 m. Wie viele Meter fehlen, um rechtzeitig zu stehen?`, antwort: 40 - d } }; });
V('nt-phy-beschl-fall-2', Z => { const t = Z.int(2, 6); return { 0: { frage: `Ein Stein fällt aus dem Stand. Er wird jede Sekunde um etwa 10 m/s schneller. Wie schnell ist er nach ${t} Sekunden?`, antwort: 10 * t } }; });

/* ---------- Physik: Energie ---------- */
V('nt-phy-ene-sp-umwandeln-3', Z => { const e = Z.pick([40, 60, 80, 100]), w = 5, led = Z.pick([20, 25, 30, 40]), l = e * w / 100;
  if (!Number.isInteger(l * 100 / led * 10)) return null;
  return { 0: { frage: `Eine Glühlampe bekommt ${e} J elektrische Energie pro Sekunde. Ihr Wirkungsgrad ist ${w} %. Wie viele Joule Licht gibt sie pro Sekunde ab?`, antwort: l },
           1: { frage: `Eine LED gibt gleich viel Licht ab (${Z.z(l)} J pro Sekunde). Ihr Wirkungsgrad ist ${led} %. Wie viel elektrische Energie braucht sie pro Sekunde?`, antwort: Z.r(l * 100 / led, 1), toleranz: 0.05 } }; });
V('nt-phy-ene-th-teilchen-3', Z => { const h = Z.int(6, 9) * 10, k = Z.int(1, 3) * 10, n = Z.pick([2, 3]);
  if ((h + n * k) % (n + 1)) return null;
  return { 0: { frage: `Du mischst 1 Liter Wasser mit ${h} °C und 1 Liter Wasser mit ${k} °C. Welche Temperatur hat die Mischung (ohne Verluste)?`, antwort: (h + k) / 2 },
           1: { frage: `Jetzt mischst du 1 Liter mit ${h} °C und ${n} Liter mit ${k} °C. Welche Temperatur hat die Mischung?`, antwort: (h + n * k) / (n + 1) } }; });
V('nt-phy-ene-th-alltag-3', Z => { const l = Z.pick([1, 1.5, 2, 2.5]), t0 = Z.pick([10, 15, 20, 25]), e = Z.r(4.2 * l * (100 - t0), 1), p = Z.pick([2, 2.5, 3]);
  if (!Number.isInteger(e * 10)) return null;
  return { 0: { frage: `Um 1 Liter Wasser um 1 °C zu erwärmen, braucht man 4,2 kJ. Wie viel Energie braucht man, um ${Z.z(l)} Liter Wasser von ${t0} °C auf 100 °C zu erhitzen?`, antwort: e, toleranz: 0.5 },
           1: { frage: `Ein Wasserkocher liefert pro Sekunde ${Z.z(p)} kJ. Wie viele Sekunden braucht er dafür (ohne Verluste)?`, antwort: Math.round(e / p), toleranz: 1 } }; });
V('nt-phy-ene-er-wohin-3', Z => { const h = Z.pick([2, 4, 6, 8]), v = Z.pick([20, 25, 50]), h1 = h * (100 - v) / 100, h2 = h1 * (100 - v) / 100;
  return { 0: { frage: `Ein Skater startet in der Halfpipe auf ${h} m Höhe. Bei jeder Fahrt durch die Halfpipe werden ${v} % seiner Energie zu Wärme. Wie hoch kommt er auf der anderen Seite?`, antwort: Z.r(h1, 2), toleranz: 0.01 },
           1: { antwort: Z.r(h2, 2), toleranz: 0.011 } }; });

/* ---------- Chemie ---------- */
V('nt-che-trennen-alltag-3', Z => { const g = Z.pick([250, 300]), kg = Z.pick([1.5, 3, 6, 0.75, 4.5]);
  if (!Number.isInteger(kg * 1000 / g * 10)) return null;
  return { 1: { frage: `Ein Liter Sole enthält etwa ${g} g Salz. Wie viele Liter Sole braucht man für ${Z.z(kg)} kg Salz?`, antwort: Z.r(kg * 1000 / g, 1), toleranz: 0.05 } }; });
V('nt-che-energie-exoendo-3', Z => { const a = Z.int(18, 23), d = Z.int(5, 25); return { 0: { frage: `Bei einem Versuch steigt die Temperatur in einem Becherglas von ${a} °C auf ${a + d} °C. Um wie viele Grad wird es wärmer?`, antwort: d } }; });
})();
