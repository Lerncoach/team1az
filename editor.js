/* Team 1 AZ – Aufgabeneditor für Lehrpersonen
   Eigene Aufgaben erstellen: Ort wählen, Material (Text, Video, Hörtext), Fragen, Live-Vorschau.
   Gespeichert wird in der Datenbank (Tabelle eigene_aufgaben) bzw. im Demo-Modus im Browser. */
(() => {
const ZA = () => window.ZoPAmPAufgaben;
let C = null, E = null, dirty = false, vTimer = null, vLetzt = '';

const TYPEN = [
  ['single', 'Eine richtige Antwort', 'Mehrere Antworten, genau eine ist richtig.'],
  ['multi', 'Mehrere richtige Antworten', 'Mehrere Antworten, eine oder mehrere sind richtig.'],
  ['rf', 'Richtig oder falsch', 'Aussagen beurteilen.'],
  ['luecke', 'Lückentext', 'Wörter einsetzen oder auswählen.'],
  ['zuordnen', 'Paare zuordnen', 'Links und rechts verbinden.'],
  ['kategorie', 'In Gruppen einordnen', 'Begriffe Gruppen zuordnen.'],
  ['reihenfolge', 'Reihenfolge', 'Schritte ordnen.'],
  ['zahl', 'Zahl als Antwort', 'Eine Zahl, auf Wunsch mit Einheit.'],
  ['offen', 'Kurze Antwort', 'Eigene Worte, Punkte über Stichworte.'],
  ['schreiben', 'Freier Text', 'Längerer Text, die Lehrperson korrigiert.']
];
const TYP_NAME = Object.fromEntries(TYPEN.map(([t, n]) => [t, n]));
const MATERIAL = [['keiner', 'Kein Material'], ['lesetext', 'Lesetext'], ['video', 'YouTube-Video'], ['hoertext', 'Hörtext (wird vorgelesen)']];

const esc = v => C.esc(v);
const neueId = () => 'eigen-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const zeilen = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
const absaetze = t => String(t || '').split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
const mmss = s => s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
const sek = v => { v = String(v || '').trim(); if (!v) return 0; const m = v.match(/^(\d+):(\d{1,2})$/); return m ? +m[1] * 60 + +m[2] : /^\d+$/.test(v) ? +v : NaN; };
const zahl = v => parseFloat(String(v ?? '').replace(/['’\s]/g, '').replace(',', '.'));
const sauber = o => JSON.parse(JSON.stringify(o, (k, v) => k.startsWith('_') ? undefined : v));

/* ---------- Leere Fragen ---------- */
const LEER = {
  single: () => ({ typ: 'single', frage: '', optionen: ['*', '', ''] }),
  multi: () => ({ typ: 'multi', frage: '', optionen: ['*', '*', ''] }),
  rf: () => ({ typ: 'rf', frage: 'Richtig oder falsch?', aussagen: [['', true], ['', false]] }),
  luecke: () => ({ typ: 'luecke', frage: 'Fülle die Lücken.', roh: '' }),
  zuordnen: () => ({ typ: 'zuordnen', frage: 'Ordne richtig zu.', paare: [['', ''], ['', ''], ['', '']] }),
  kategorie: () => ({ typ: 'kategorie', frage: 'Ordne jeden Begriff der richtigen Gruppe zu.', kategorien: ['', ''], items: [['', ''], ['', ''], ['', '']] }),
  reihenfolge: () => ({ typ: 'reihenfolge', frage: 'Bringe in die richtige Reihenfolge.', items: ['', '', ''] }),
  zahl: () => ({ typ: 'zahl', frage: '', antwort: '', einheit: '', toleranz: '' }),
  offen: () => ({ typ: 'offen', frage: '', muster: '', sw: '' }),
  schreiben: () => ({ typ: 'schreiben', frage: '', woerter: '', cl: '', muster: '' })
};

/* ---------- Lückentext: einfache Schreibweise <-> interne Schreibweise ----------
   [Bern]            → Eingabefeld (mehrere richtige Lösungen mit / trennen: [Bern/bern])
   [Bern|Zürich|Genf] → Auswahl, die erste Antwort ist richtig */
const lueckeIntern = roh => String(roh || '').replace(/\[([^\[\]]+)\]/g, (_, s) => s.includes('|')
  ? `{{${s.split('|').map((x, k) => (k === 0 ? '*' : '') + x.trim()).join('|')}}}` : `[[${s.trim()}]]`);
const lueckeRoh = t => String(t || '')
  .replace(/\{\{(.+?)\}\}/g, (_, s) => { const o = s.split('|'); const r = o.find(x => x.startsWith('*')) || o[0]; return `[${[r, ...o.filter(x => x !== r)].map(x => x.replace(/^\*/, '')).join('|')}]`; })
  .replace(/\[\[(.+?)\]\]/g, '[$1]');

/* ---------- interne Aufgabe -> Editor ---------- */
function vonIntern(q) {
  q = sauber(q);
  if (q.typ === 'luecke') { q.roh = lueckeRoh(q.text); delete q.text; }
  if (q.typ === 'offen') { q.sw = (q.stichworte || []).map(g => g.join(' / ')).join('\n'); delete q.stichworte; }
  if (q.typ === 'schreiben') { q.cl = (q.checkliste || []).join('\n'); delete q.checkliste; q.woerter = q.woerter || ''; }
  if (q.typ === 'zahl') { q.antwort = q.antwort ?? ''; q.toleranz = q.toleranz ?? ''; q.einheit = q.einheit || ''; }
  if (q.typ === 'rf') q.aussagen = q.aussagen.map(([t, w, k]) => [t, !!w, k || '']);
  return q;
}
function vonAufgabe(id, status, a) {
  const d = { fach: a.fach || 'deutsch', kapitel: a.kapitel || '', niveau: a.niveau || 0, thema: a.thema || '', titel: a.titel || '', art: a.art || '',
    material: a.lesetext ? 'lesetext' : a.youtube ? 'video' : a.text ? 'hoertext' : 'keiner',
    lt: { titel: a.lesetext?.titel || '', text: (a.lesetext?.absaetze || []).join('\n\n'), glossar: (a.lesetext?.glossar || []).map(([w, e]) => `${w} = ${e}`).join('\n') },
    vid: { url: a.youtube ? `https://www.youtube.com/watch?v=${a.youtube.id}` : '', start: mmss(a.youtube?.start || 0), ende: mmss(a.youtube?.ende || 0), hinweis: a.youtube?.hinweis || '' },
    hoer: { text: (a.text || []).map(([, t]) => t).join('\n\n') },
    erkl: { an: !!a.theorie, titel: a.theorie?.titel || '', text: (a.theorie?.bloecke || []).map(b => typeof b === 'string' ? b : b.liste ? b.liste.map(x => '- ' + x).join('\n') : b.merke ? 'Merke: ' + b.merke : '').filter(Boolean).join('\n\n') },
    fragen: (a.fragen || []).filter(q => TYP_NAME[q.typ]).map(vonIntern) };
  return { id, status, d };
}

/* ---------- Editor -> interne Aufgabe (mit Prüfung) ---------- */
function frageIntern(q) {
  const f = [], { typ } = q, frage = (q.frage || '').trim();
  const basis = { ...sauber(q), frage };
  ['roh', 'sw', 'cl'].forEach(k => delete basis[k]);
  if (!frage) f.push('Die Frage fehlt.');
  if (q.bild && !/^https:\/\/\S+$/.test(q.bild.trim())) f.push('Die Bildadresse muss mit https:// beginnen.');
  if (q.bild) basis.bild = q.bild.trim(); else delete basis.bild;
  if (q.hinweis) basis.hinweis = q.hinweis.trim(); else delete basis.hinweis;
  if (typ === 'single' || typ === 'multi') {
    basis.optionen = q.optionen.filter(o => o.replace(/^\*/, '').trim()).map(o => o.startsWith('*') ? '*' + o.slice(1).trim() : o.trim());
    const n = basis.optionen.filter(o => o.startsWith('*')).length;
    if (basis.optionen.length < 2) f.push('Mindestens zwei Antworten.');
    if (typ === 'single' && n !== 1) f.push('Genau eine Antwort als richtig markieren.');
    if (typ === 'multi' && n < 1) f.push('Mindestens eine Antwort als richtig markieren.');
  }
  if (typ === 'rf') { basis.aussagen = q.aussagen.filter(([t]) => t.trim()).map(([t, w, k]) => k?.trim() ? [t.trim(), w, k.trim()] : [t.trim(), w]); if (!basis.aussagen.length) f.push('Mindestens eine Aussage.'); }
  if (typ === 'luecke') { basis.text = lueckeIntern(q.roh); if (!/\[\[.+?\]\]|\{\{.+?\}\}/.test(basis.text)) f.push('Mindestens eine Lücke in eckigen Klammern, z. B. [Bern].'); }
  if (typ === 'zuordnen') { basis.paare = q.paare.filter(([l, r]) => l.trim() || r.trim()).map(([l, r]) => [l.trim(), r.trim()]); if (basis.paare.length < 2) f.push('Mindestens zwei Paare.'); if (basis.paare.some(([l, r]) => !l || !r)) f.push('Jedes Paar braucht links und rechts einen Eintrag.'); }
  if (typ === 'kategorie') {
    basis.kategorien = q.kategorien.map(x => x.trim()).filter(Boolean);
    basis.items = q.items.filter(([t]) => t.trim()).map(([t, c]) => [t.trim(), c]);
    if (basis.kategorien.length < 2) f.push('Mindestens zwei Gruppen.');
    if (basis.items.length < 2) f.push('Mindestens zwei Begriffe.');
    if (basis.items.some(([, c]) => !basis.kategorien.includes(c))) f.push('Jeden Begriff einer Gruppe zuordnen.');
  }
  if (typ === 'reihenfolge') { basis.items = q.items.map(x => x.trim()).filter(Boolean); if (basis.items.length < 2) f.push('Mindestens zwei Schritte.'); }
  if (typ === 'zahl') {
    const a = zahl(q.antwort), t = zahl(q.toleranz);
    if (isNaN(a)) f.push('Die richtige Zahl fehlt.'); else basis.antwort = a;
    if (String(q.toleranz).trim() && !isNaN(t)) basis.toleranz = Math.abs(t); else delete basis.toleranz;
    if (q.einheit?.trim()) basis.einheit = q.einheit.trim(); else delete basis.einheit;
  }
  if (typ === 'offen') {
    basis.muster = (q.muster || '').trim();
    basis.stichworte = zeilen(q.sw).map(z => z.split('/').map(x => x.trim()).filter(Boolean)).filter(g => g.length);
    if (!basis.stichworte.length) f.push('Mindestens ein Stichwort, damit Punkte vergeben werden.');
    if (!basis.muster) f.push('Die Musterlösung fehlt.');
  }
  if (typ === 'schreiben') {
    const w = parseInt(q.woerter, 10); if (w > 0) basis.woerter = w; else delete basis.woerter;
    const cl = zeilen(q.cl); if (cl.length) basis.checkliste = cl; else delete basis.checkliste;
    if (q.muster?.trim()) basis.muster = q.muster.trim(); else delete basis.muster;
  }
  return { q: basis, fehler: f };
}
function aufgabeIntern(st) {
  const d = st.d, fehler = [], proFrage = [];
  const a = { fach: d.fach, kapitel: d.kapitel, titel: d.titel.trim(), thema: d.thema.trim() || 'Eigene Aufgaben' };
  if (d.niveau) a.niveau = +d.niveau;
  if (!a.titel) fehler.push('Der Titel fehlt.');
  if (!d.kapitel) fehler.push('Wähle ein Kapitel.');
  if (d.material === 'lesetext') {
    const abs = absaetze(d.lt.text);
    a.lesetext = { titel: d.lt.titel.trim() || a.titel, absaetze: abs };
    const gl = zeilen(d.lt.glossar).map(z => z.split('=')).filter(x => x.length > 1).map(([w, ...e]) => [w.trim(), e.join('=').trim()]);
    if (gl.length) a.lesetext.glossar = gl;
    if (!abs.length) fehler.push('Der Lesetext ist leer.');
  }
  if (d.material === 'video') {
    const id = ZA().YT_ID(d.vid.url || ''), s = sek(d.vid.start), e = sek(d.vid.ende);
    if (!id) fehler.push('Der YouTube-Link ist ungültig.');
    if (isNaN(s) || isNaN(e)) fehler.push('Start und Ende als Minuten:Sekunden schreiben, z. B. 1:30.');
    else if (e && e <= s) fehler.push('Das Ende muss nach dem Start liegen.');
    a.youtube = { id: id || '', titel: a.titel };
    if (s > 0) a.youtube.start = s; if (e > 0) a.youtube.ende = e;
    if (d.vid.hinweis.trim()) a.youtube.hinweis = d.vid.hinweis.trim();
  }
  if (d.material === 'hoertext') {
    const abs = absaetze(d.hoer.text);
    a.text = abs.map(t => ['A', t]); a.sprecher = { A: 'Sprecher' };
    if (!abs.length) fehler.push('Der Hörtext ist leer.');
  }
  a.art = d.art.trim() || ({ lesetext: 'Leseverstehen', video: 'Video-Aufgabe', hoertext: 'Hörverstehen' })[d.material] || 'Übung';
  if (d.erkl.an) {
    const bloecke = String(d.erkl.text || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).map(b => {
      const z = b.split('\n').map(x => x.trim());
      if (z.every(x => x.startsWith('- '))) return { liste: z.map(x => x.slice(2).trim()) };
      if (/^merke:/i.test(b)) return { merke: b.replace(/^merke:\s*/i, '').replace(/\s*\n\s*/g, ' ') };
      return b.replace(/\s*\n\s*/g, ' ');
    });
    a.theorie = { titel: d.erkl.titel.trim() || 'Kurz erklärt', bloecke };
    if (!bloecke.length) fehler.push('Die Erklärung ist leer.');
  }
  a.fragen = [];
  d.fragen.forEach((q, i) => { const r = frageIntern(q); proFrage[i] = r.fehler; if (!r.fehler.length) a.fragen.push(r.q); });
  if (!d.fragen.length) fehler.push('Füge mindestens eine Frage hinzu.');
  const nFehlerFragen = proFrage.filter(x => x.length).length;
  if (nFehlerFragen) fehler.push(`${nFehlerFragen} ${nFehlerFragen === 1 ? 'Frage ist' : 'Fragen sind'} noch nicht vollständig.`);
  return { a, fehler, proFrage };
}

/* ---------- Formular ---------- */
function kapitelListe(fachId) {
  const f = C.FAECHER.find(x => x.id === fachId); if (!f) return [];
  return C.kapitelBaum(f.themen).filter(p => { const k = p[p.length - 1]; return !k.diktat && !k.sprint && !k.ausstellung; })
    .map(p => ({ wert: p.map(k => k.id).join('/'), text: p.map(k => k.titel).join(' › '), tiefe: p.length - 1, k: p[p.length - 1] }));
}
const opt = (v, t, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(t)}</option>`;
const zeile = (inhalt, i, k, del = true) => `<div class="ed-row" data-k="${k}">${inhalt}${del ? `<button type="button" class="ed-x" data-act="del-row" data-i="${i}" data-k="${k}" aria-label="Zeile entfernen" title="Entfernen">✕</button>` : ''}</div>`;
const plus = (i, text) => `<button type="button" class="btn ghost sm ed-plus" data-act="add-row" data-i="${i}">+ ${text}</button>`;

function frageHtml(q, i, n, fehler) {
  let b = '';
  switch (q.typ) {
    case 'single': case 'multi':
      b = `<div class="ed-rows">${q.optionen.map((o, k) => zeile(`<label class="ed-ok" title="Diese Antwort ist richtig"><input type="checkbox" data-f="ok"${o.startsWith('*') ? ' checked' : ''}><span>richtig</span></label><input data-f="txt" value="${esc(o.replace(/^\*/, ''))}" placeholder="Antwort ${k + 1}" aria-label="Antwort ${k + 1}">`, i, k)).join('')}</div>${plus(i, 'Antwort')}`; break;
    case 'rf':
      b = `<div class="ed-rows">${q.aussagen.map(([t, w, korr], k) => zeile(`<select data-f="w" aria-label="Lösung">${opt('1', 'richtig', w)}${opt('0', 'falsch', !w)}</select><input data-f="txt" value="${esc(t)}" placeholder="Aussage ${k + 1}" aria-label="Aussage ${k + 1}"><input data-f="korr" class="ed-klein" value="${esc(korr || '')}" placeholder="Erklärung (freiwillig)" aria-label="Erklärung">`, i, k)).join('')}</div>${plus(i, 'Aussage')}`; break;
    case 'luecke':
      b = `<label>Text mit Lücken<textarea data-f="roh" rows="5" placeholder="Die Hauptstadt der Schweiz ist [Bern]. Der längste Fluss ist der [Rhein|Inn|Aare].">${esc(q.roh)}</textarea></label>
        <p class="small ed-hilfe"><b>[Bern]</b> = Eingabefeld · <b>[Bern/bern]</b> = mehrere Lösungen erlaubt · <b>[Rhein|Inn|Aare]</b> = Auswahl, die erste Antwort ist richtig.</p>`; break;
    case 'zuordnen':
      b = `<div class="ed-rows">${q.paare.map(([l, r], k) => zeile(`<input data-f="l" value="${esc(l)}" placeholder="links" aria-label="links ${k + 1}"><span class="ed-pfeil">→</span><input data-f="r" value="${esc(r)}" placeholder="passt zu" aria-label="rechts ${k + 1}">`, i, k)).join('')}</div>${plus(i, 'Paar')}`; break;
    case 'kategorie': {
      const kats = q.kategorien.filter(x => x.trim());
      b = `<label>Gruppen (eine pro Zeile)<textarea data-f="kats" rows="${Math.max(2, q.kategorien.length)}" placeholder="Laubbaum&#10;Nadelbaum">${esc(q.kategorien.join('\n'))}</textarea></label>
        <div class="ed-rows">${q.items.map(([t, c], k) => zeile(`<input data-f="txt" value="${esc(t)}" placeholder="Begriff ${k + 1}" aria-label="Begriff ${k + 1}"><select data-f="kat" aria-label="Gruppe">${opt('', 'Gruppe wählen …', !c)}${kats.map(x => opt(x, x, x === c)).join('')}</select>`, i, k)).join('')}</div>${plus(i, 'Begriff')}`; break; }
    case 'reihenfolge':
      b = `<p class="small ed-hilfe">In der richtigen Reihenfolge eingeben – die Schülerinnen und Schüler sehen sie gemischt.</p><div class="ed-rows">${q.items.map((t, k) => zeile(`<span class="ed-nr">${k + 1}.</span><input data-f="txt" value="${esc(t)}" placeholder="Schritt ${k + 1}" aria-label="Schritt ${k + 1}">`, i, k)).join('')}</div>${plus(i, 'Schritt')}`; break;
    case 'zahl':
      b = `<div class="ed-drei"><label>Richtige Zahl<input data-f="antwort" inputmode="decimal" value="${esc(q.antwort)}" placeholder="z. B. 42,5"></label><label>Einheit (freiwillig)<input data-f="einheit" value="${esc(q.einheit)}" placeholder="z. B. km"></label><label>Toleranz ± (freiwillig)<input data-f="toleranz" inputmode="decimal" value="${esc(q.toleranz)}" placeholder="z. B. 0,5"></label></div>`; break;
    case 'offen':
      b = `<label>Musterlösung<textarea data-f="muster" rows="2" placeholder="So könnte eine gute Antwort lauten …">${esc(q.muster)}</textarea></label>
        <label>Stichworte für die Punkte (eines pro Zeile, Varianten mit / trennen)<textarea data-f="sw" rows="3" placeholder="Wasserkreislauf&#10;verdunstet / Verdunstung">${esc(q.sw)}</textarea></label>
        <p class="small ed-hilfe">Pro gefundenes Stichwort gibt es einen Punkt. Sehr kurze Antworten erhalten weniger Punkte. Du kannst die Punkte später unter «Korrigieren» anpassen.</p>`; break;
    case 'schreiben':
      b = `<div class="ed-drei"><label>Ziel: ungefähr so viele Wörter (freiwillig)<input data-f="woerter" inputmode="numeric" value="${esc(q.woerter)}" placeholder="z. B. 150"></label></div>
        <label>Checkliste zur Selbstkontrolle (ein Punkt pro Zeile, freiwillig)<textarea data-f="cl" rows="3" placeholder="Ich habe eine Überschrift.&#10;Ich schreibe im Präteritum.">${esc(q.cl)}</textarea></label>
        <label>Mustertext (wird nach der Abgabe gezeigt, freiwillig)<textarea data-f="muster" rows="3">${esc(q.muster || '')}</textarea></label>
        <p class="small ed-hilfe">Freie Texte werden nicht automatisch bewertet. Du findest sie unter «Korrigieren».</p>`; break;
  }
  return `<fieldset class="ed-frage${fehler.length ? ' ed-unvollst' : ''}" data-i="${i}" data-typ="${q.typ}">
    <div class="ed-fkopf"><span class="f-nr">${i + 1}</span><b>${esc(TYP_NAME[q.typ])}</b>
      <span class="ed-ftools"><button type="button" class="btn ghost sm" data-act="q-up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Frage nach oben" title="Nach oben">↑</button><button type="button" class="btn ghost sm" data-act="q-down" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="Frage nach unten" title="Nach unten">↓</button><button type="button" class="btn ghost sm" data-act="q-dup" data-i="${i}" title="Frage duplizieren">Duplizieren</button><button type="button" class="btn danger sm" data-act="q-del" data-i="${i}" title="Frage löschen">Löschen</button></span></div>
    <label>Frage / Auftrag<input data-f="frage" value="${esc(q.frage)}" placeholder="Was …?"></label>
    ${b}
    <details class="ed-mehr"${q.hinweis || q.bild ? ' open' : ''}><summary>Hinweis und Bild (freiwillig)</summary>
      <label>Eigener Hinweis unter der Frage<input data-f="hinweis" value="${esc(q.hinweis || '')}" placeholder="${esc(ZA().TYP_HINWEIS?.[q.typ] || '')}"></label>
      <label>Bild aus dem Internet (Adresse beginnt mit https://)<input data-f="bild" value="${esc(q.bild || '')}" placeholder="https://upload.wikimedia.org/…"></label></details>
    ${fehler.length ? `<p class="ed-ffehler" role="status">${fehler.map(esc).join(' ')}</p>` : ''}
  </fieldset>`;
}

function formHtml() {
  const d = E.d, kl = kapitelListe(d.fach), k = kl.find(x => x.wert === d.kapitel)?.k;
  const niv = k ? C.nivListe(k) : [];
  const themen = k ? [...new Set((k.aufgaben || []).map(a => a.thema).filter(Boolean))] : [];
  const { proFrage } = aufgabeIntern(E);
  return `<section class="panel ed-teil"><h2>1 · Wo erscheint die Aufgabe?</h2>
      <div class="ed-zwei"><label>Fach<select data-m="fach">${C.FAECHER.map(f => opt(f.id, f.name, f.id === d.fach)).join('')}</select></label>
      <label>Kapitel<select data-m="kapitel">${kl.length ? opt('', 'Kapitel wählen …', !d.kapitel) + kl.map(x => opt(x.wert, ' '.repeat(x.tiefe) + x.k.titel, x.wert === d.kapitel)).join('') : opt('', 'Dieses Fach hat noch keine Kapitel', true)}</select></label></div>
      <div class="ed-zwei"><label>Niveau<select data-m="niveau">${opt(0, 'ohne Niveau', !d.niveau)}${niv.map((n, j) => opt(j + 1, `${'★'.repeat(j + 1)} Niveau ${j + 1} · ${n}`, +d.niveau === j + 1)).join('')}</select></label>
      <label>Gruppe im Kapitel (Thema)<input data-m="thema" list="edThemen" value="${esc(d.thema)}" placeholder="Eigene Aufgaben"><datalist id="edThemen">${themen.map(t => `<option value="${esc(t)}">`).join('')}</datalist></label></div>
    </section>
    <section class="panel ed-teil"><h2>2 · Titel und Material</h2>
      <div class="ed-zwei"><label>Titel der Aufgabe<input data-m="titel" value="${esc(d.titel)}" placeholder="z. B. Der Wasserkreislauf" maxlength="90"></label>
      <label>Art (freiwillig)<input data-m="art" value="${esc(d.art)}" placeholder="z. B. Lesetext, Quiz, Übung" maxlength="40"></label></div>
      <label>Material zur Aufgabe<select data-m="material">${MATERIAL.map(([v, t]) => opt(v, t, v === d.material)).join('')}</select></label>
      ${d.material === 'lesetext' ? `<label>Titel des Textes<input data-m="lt.titel" value="${esc(d.lt.titel)}" placeholder="Wie der Titel der Aufgabe"></label>
        <label>Text (Abschnitte mit einer Leerzeile trennen)<textarea data-m="lt.text" rows="9">${esc(d.lt.text)}</textarea></label>
        <label>Wörterliste (freiwillig, pro Zeile: Wort = Erklärung)<textarea data-m="lt.glossar" rows="3" placeholder="Delta = Mündung mit vielen Armen">${esc(d.lt.glossar)}</textarea></label>
        <p class="small ed-hilfe">Vor dem Lesetext fragt die Plattform automatisch nach dem Vorwissen.</p>` : ''}
      ${d.material === 'video' ? `<label>YouTube-Link<input data-m="vid.url" value="${esc(d.vid.url)}" placeholder="https://www.youtube.com/watch?v=…"></label>
        <div class="ed-drei"><label>Start (freiwillig)<input data-m="vid.start" value="${esc(d.vid.start)}" placeholder="0:00"></label><label>Ende (freiwillig)<input data-m="vid.ende" value="${esc(d.vid.ende)}" placeholder="z. B. 4:30"></label></div>
        <label>Hinweis zum Video (freiwillig)<input data-m="vid.hinweis" value="${esc(d.vid.hinweis)}" placeholder="Schau das Video zweimal an …"></label>` : ''}
      ${d.material === 'hoertext' ? `<label>Hörtext (wird vom Browser vorgelesen; Abschnitte mit einer Leerzeile trennen)<textarea data-m="hoer.text" rows="8">${esc(d.hoer.text)}</textarea></label>` : ''}
      <label class="ed-check"><input type="checkbox" data-m="erkl.an"${d.erkl.an ? ' checked' : ''}><span>Kurze Erklärung über den Fragen anzeigen</span></label>
      ${d.erkl.an ? `<label>Titel der Erklärung<input data-m="erkl.titel" value="${esc(d.erkl.titel)}" placeholder="Kurz erklärt"></label>
        <label>Erklärung (Abschnitte mit Leerzeile trennen · Zeilen mit «- » werden zur Liste · «Merke: …» wird hervorgehoben · **fett**)<textarea data-m="erkl.text" rows="6">${esc(d.erkl.text)}</textarea></label>` : ''}
    </section>
    <section class="panel ed-teil"><h2>3 · Fragen <span class="small">${d.fragen.length}</span></h2>
      <div class="ed-fragen">${d.fragen.map((q, i) => frageHtml(q, i, d.fragen.length, proFrage[i] || [])).join('') || '<p class="small">Noch keine Fragen. Wähle unten einen Fragetyp.</p>'}</div>
      <div class="ed-neu"><span class="small">Neue Frage:</span>${TYPEN.map(([t, n, h]) => `<button type="button" class="btn ghost sm" data-act="q-add" data-typ="${t}" title="${esc(h)}">+ ${esc(n)}</button>`).join('')}</div>
    </section>`;
}

/* ---------- Formular lesen ---------- */
function lesen() {
  const L = C.app.querySelector('#edForm'); if (!L) return;
  L.querySelectorAll('[data-m]').forEach(el => {
    const [a, b] = el.dataset.m.split('.'), v = el.type === 'checkbox' ? el.checked : el.value;
    if (b) E.d[a][b] = v; else E.d[a] = a === 'niveau' ? +v : v;
  });
  L.querySelectorAll('.ed-frage').forEach(fs => {
    const q = E.d.fragen[+fs.dataset.i]; if (!q) return;
    const w = f => fs.querySelector(`:scope [data-f="${f}"]`);
    const rows = () => [...fs.querySelectorAll('.ed-row')];
    q.frage = w('frage').value; q.hinweis = w('hinweis').value; q.bild = w('bild').value;
    if (q.typ === 'single' || q.typ === 'multi') q.optionen = rows().map(r => (r.querySelector('[data-f="ok"]').checked ? '*' : '') + r.querySelector('[data-f="txt"]').value);
    if (q.typ === 'rf') q.aussagen = rows().map(r => [r.querySelector('[data-f="txt"]').value, r.querySelector('[data-f="w"]').value === '1', r.querySelector('[data-f="korr"]').value]);
    if (q.typ === 'luecke') q.roh = w('roh').value;
    if (q.typ === 'zuordnen') q.paare = rows().map(r => [r.querySelector('[data-f="l"]').value, r.querySelector('[data-f="r"]').value]);
    if (q.typ === 'kategorie') { q.kategorien = w('kats').value.split('\n'); q.items = rows().map(r => [r.querySelector('[data-f="txt"]').value, r.querySelector('[data-f="kat"]').value]); }
    if (q.typ === 'reihenfolge') q.items = rows().map(r => r.querySelector('[data-f="txt"]').value);
    if (q.typ === 'zahl') ['antwort', 'einheit', 'toleranz'].forEach(k => { q[k] = w(k).value; });
    if (q.typ === 'offen') { q.muster = w('muster').value; q.sw = w('sw').value; }
    if (q.typ === 'schreiben') { q.woerter = w('woerter').value; q.cl = w('cl').value; q.muster = w('muster').value; }
  });
}

/* ---------- Anzeige ---------- */
function formZeigen(fokus) {
  const L = C.app.querySelector('#edForm'), y = window.scrollY;
  L.innerHTML = formHtml();
  window.scrollTo(0, y);
  if (fokus) L.querySelector(fokus)?.focus();
  statusZeigen(); vorschau(true);
}
function statusZeigen() {
  const { fehler, proFrage } = aufgabeIntern(E), el = C.app.querySelector('#edStatus');
  C.app.querySelectorAll('.ed-frage').forEach(fs => {
    const f = proFrage[+fs.dataset.i] || []; fs.classList.toggle('ed-unvollst', f.length > 0);
    let p = fs.querySelector('.ed-ffehler');
    if (!f.length) { p?.remove(); return; }
    if (!p) { p = document.createElement('p'); p.className = 'ed-ffehler'; p.setAttribute('role', 'status'); fs.appendChild(p); }
    p.textContent = f.join(' ');
  });
  if (!el) return;
  el.innerHTML = `<span class="ed-st ${E.status === 'frei' ? 'frei' : ''}">${E.status === 'frei' ? 'Freigegeben – für die Klasse sichtbar' : 'Entwurf – nur für dich sichtbar'}</span>${dirty ? '<span class="small ed-dirty">Ungespeicherte Änderungen</span>' : ''}
    ${fehler.length ? `<ul class="ed-fehler">${fehler.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : '<p class="small ed-ok-txt">✓ Vollständig – bereit zum Freigeben.</p>'}`;
  C.app.querySelectorAll('#edFrei,[data-save="frei"]').forEach(b => { b.disabled = !!fehler.length; });
}
function vorschau(sofort) {
  clearTimeout(vTimer);
  vTimer = setTimeout(() => {
    const box = C.app.querySelector('#edVorschau'); if (!box) return;
    const { a, proFrage } = aufgabeIntern(E);
    const key = JSON.stringify(a); if (key === vLetzt && box.childElementCount) return; vLetzt = key;
    const aus = proFrage.map((f, i) => f.length ? i + 1 : 0).filter(Boolean);
    const kopf = `<p class="small ed-vkopf">${aus.length ? `Noch unvollständig und darum hier ausgelassen: Frage ${aus.join(', ')}.` : 'So sehen die Schülerinnen und Schüler die Aufgabe. Du kannst sie hier ausprobieren.'}</p>
      <h2 class="ed-vtitel">${esc(a.titel || 'Ohne Titel')}</h2>`;
    box.innerHTML = kopf + '<div id="edAufgabe"></div>';
    if (!a.fragen.length && !a.lesetext && !a.youtube && !a.text && !a.theorie) { box.querySelector('#edAufgabe').innerHTML = '<div class="leer"><b>Noch nichts zu sehen.</b>Füge eine Frage hinzu.</div>'; return; }
    try { ZA().render(box.querySelector('#edAufgabe'), { ...a, id: 'vorschau', fragen: a.fragen }, { vorschau: true, _vorwissen: 'Vorschau', speichern: () => {} }); }
    catch (e) { console.error(e); box.querySelector('#edAufgabe').innerHTML = `<div class="msg">Die Vorschau konnte nicht angezeigt werden: ${esc(e.message)}</div>`; }
  }, sofort ? 0 : 500);
}

/* ---------- Speichern ---------- */
async function speichern(status) {
  lesen();
  const { a, fehler } = aufgabeIntern(E);
  if (status === 'frei' && fehler.length) { statusZeigen(); C.toast('Bitte zuerst alle Punkte in der Liste ergänzen.'); return; }
  if (!a.titel) { C.toast('Gib der Aufgabe zuerst einen Titel.'); C.app.querySelector('[data-m="titel"]')?.focus(); return; }
  if (!E.d.kapitel) { C.toast('Wähle zuerst ein Kapitel.'); return; }
  const btns = C.app.querySelectorAll('.ed-aktionen button'); btns.forEach(b => { b.disabled = true; });
  try {
    /* Unvollständige Fragen bleiben im Entwurf erhalten */
    const data = { ...a, fragen: E.d.fragen.map(q => frageIntern(q).q) };
    await C.api.eigeneSpeichern({ id: E.id, status, data: sauber(data) });
    E.status = status; dirty = false;
    await C.neuLaden();
    C.toast(status === 'frei' ? `«${a.titel}» ist freigegeben.` : `«${a.titel}» ist als Entwurf gespeichert.`);
    if (location.hash !== '#editor-' + E.id) { history.replaceState(null, '', '#editor-' + E.id); }
    seiteZeigen();
  } catch (e) { C.toast(e.message); }
  finally { btns.forEach(b => { b.disabled = false; }); statusZeigen(); }
}

function seiteZeigen() {
  const neu = !C.eigene().some(r => r.id === E.id);
  C.app.innerHTML = `<a class="back" href="#editor">← Alle eigenen Aufgaben</a>
    <div class="hello ed-hello"><div><h1>${neu ? 'Neue Aufgabe' : 'Aufgabe bearbeiten'}</h1><p>Links bearbeiten, rechts siehst du sofort die Vorschau.</p></div></div>
    <div class="ed-layout"><div class="ed-links"><form id="edForm" class="ed-form" novalidate></form>
      <div class="row ed-unten"><button type="button" class="btn ghost" data-save="entwurf">Als Entwurf speichern</button><button type="button" class="btn" data-save="frei">${E.status === 'frei' ? 'Änderungen freigeben' : 'Freigeben'}</button></div></div>
      <aside class="ed-seite"><div class="ed-sticky">
        <div class="panel ed-status-box"><div id="edStatus"></div>
          <div class="row ed-aktionen"><button type="button" class="btn ghost" id="edEntwurf">Als Entwurf speichern</button>
          ${E.status === 'frei' ? '<button type="button" class="btn ghost" id="edZurueck">Zurück auf Entwurf</button><button type="button" class="btn" id="edFrei">Änderungen freigeben</button>' : '<button type="button" class="btn" id="edFrei">Freigeben</button>'}
          ${neu ? '' : `<a class="btn ghost" href="#aufgabe-${esc(E.id)}">Ansehen</a><button type="button" class="btn danger" id="edLoeschen">Löschen</button>`}</div></div>
        <section class="panel ed-vorschau"><h2>Vorschau</h2><div id="edVorschau"></div></section>
      </div></aside></div>`;
  const L = C.app.querySelector('#edForm');
  L.addEventListener('input', e => {
    if (e.target.matches('[data-m="kapitel"],[data-m="fach"],[data-m="material"],[data-m="erkl.an"]')) return;
    lesen(); dirty = true; statusZeigen(); vorschau();
  });
  L.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-f="ok"]') && t.closest('.ed-frage') && E.d.fragen[+t.closest('.ed-frage').dataset.i].typ === 'single' && t.checked)
      t.closest('.ed-rows').querySelectorAll('[data-f="ok"]').forEach(x => { if (x !== t) x.checked = false; });
    lesen(); dirty = true;
    if (t.matches('[data-m="fach"]')) { E.d.kapitel = ''; E.d.niveau = 0; formZeigen('[data-m="kapitel"]'); return; }
    if (t.matches('[data-m="kapitel"]')) { const k = kapitelListe(E.d.fach).find(x => x.wert === E.d.kapitel)?.k; if (k && E.d.niveau > C.nivListe(k).length) E.d.niveau = 0; formZeigen('[data-m="niveau"]'); return; }
    if (t.matches('[data-m="material"],[data-m="erkl.an"]')) { formZeigen(`[data-m="${t.dataset.m}"]`); return; }
    if (t.matches('[data-f="kats"]')) { formZeigen(); return; }
    if (t.matches('[data-f="ok"]')) { statusZeigen(); vorschau(); }
  });
  L.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    lesen(); dirty = true;
    const i = +b.dataset.i, q = E.d.fragen[i], F = E.d.fragen;
    const listen = { single: 'optionen', multi: 'optionen', rf: 'aussagen', zuordnen: 'paare', kategorie: 'items', reihenfolge: 'items' };
    const neuZeile = { single: '', multi: '', rf: ['', true, ''], zuordnen: ['', ''], kategorie: ['', ''], reihenfolge: '' };
    switch (b.dataset.act) {
      case 'q-add': F.push(LEER[b.dataset.typ]()); formZeigen(`.ed-frage[data-i="${F.length - 1}"] [data-f="frage"]`); C.app.querySelector(`.ed-frage[data-i="${F.length - 1}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      case 'q-del': C.dialog(`<h2>Frage ${i + 1} löschen?</h2><p>${esc(q.frage || TYP_NAME[q.typ])}</p>`, async () => { F.splice(i, 1); formZeigen(); }); return;
      case 'q-dup': F.splice(i + 1, 0, JSON.parse(JSON.stringify(q))); formZeigen(`.ed-frage[data-i="${i + 1}"] [data-f="frage"]`); return;
      case 'q-up': if (i > 0) { [F[i - 1], F[i]] = [F[i], F[i - 1]]; formZeigen(`.ed-frage[data-i="${i - 1}"] [data-act="q-up"]`); } return;
      case 'q-down': if (i < F.length - 1) { [F[i + 1], F[i]] = [F[i], F[i + 1]]; formZeigen(`.ed-frage[data-i="${i + 1}"] [data-act="q-down"]`); } return;
      case 'add-row': { const l = q[listen[q.typ]]; l.push(JSON.parse(JSON.stringify(neuZeile[q.typ]))); formZeigen(`.ed-frage[data-i="${i}"] .ed-row:last-child input:not([type=checkbox])`); return; }
      case 'del-row': { const l = q[listen[q.typ]]; l.splice(+b.dataset.k, 1); formZeigen(); return; }
    }
  });
  C.app.querySelector('#edEntwurf').onclick = () => speichern('entwurf');
  C.app.querySelectorAll('[data-save]').forEach(b => { b.onclick = () => speichern(b.dataset.save); });
  C.app.querySelector('#edFrei').onclick = () => speichern('frei');
  const zr = C.app.querySelector('#edZurueck'); if (zr) zr.onclick = () => speichern('entwurf');
  const lo = C.app.querySelector('#edLoeschen'); if (lo) lo.onclick = () => loeschenDialog(E.id, E.d.titel, true);
  formZeigen();
}

function loeschenDialog(id, titel, zurListe) {
  C.dialog(`<h2>Aufgabe löschen?</h2><p>«${esc(titel || 'Ohne Titel')}» wird endgültig gelöscht. Bereits gespeicherte Ergebnisse der Schülerinnen und Schüler bleiben in der Übersicht erhalten.</p>`, async () => {
    await C.api.eigeneLoeschen(id); dirty = false; await C.neuLaden(); C.toast('Aufgabe gelöscht.');
    if (zurListe) C.go('editor'); else liste(C);
  });
}

/* ---------- Seiten ---------- */
async function bearbeiten(ctx, id) {
  C = ctx; dirty = false; vLetzt = '';
  if (id === 'neu') {
    let vorlage = null; try { vorlage = JSON.parse(sessionStorage.getItem('zopamp-ed-vorlage') || 'null'); sessionStorage.removeItem('zopamp-ed-vorlage'); } catch (e) {}
    if (vorlage) {
      const n = (vorlage.fragen || []).length;
      E = vonAufgabe(neueId(), 'entwurf', { ...vorlage, titel: vorlage.titel ? vorlage.titel + ' (Kopie)' : '' });
      const weg = n - E.d.fragen.length;
      if (weg > 0) setTimeout(() => C.toast(`${weg} ${weg === 1 ? 'Frage konnte' : 'Fragen konnten'} nicht übernommen werden (Fragetyp im Editor nicht verfügbar).`), 300);
      dirty = true;
    } else {
      const zuletzt = ctx.store.get('zopamp-ed-ort', {});
      E = vonAufgabe(neueId(), 'entwurf', { fach: zuletzt.fach || 'deutsch', kapitel: zuletzt.kapitel || '', fragen: [LEER.single()] });
      if (!kapitelListe(E.d.fach).some(x => x.wert === E.d.kapitel)) E.d.kapitel = '';
    }
  } else {
    const r = C.eigene().find(x => x.id === id);
    if (!r) { C.app.innerHTML = '<a class="back" href="#editor">← Alle eigenen Aufgaben</a><div class="leer"><b>Diese Aufgabe gibt es nicht mehr.</b></div>'; return; }
    E = vonAufgabe(r.id, r.status, r.data);
  }
  seiteZeigen();
  const merkeOrt = () => ctx.store.set('zopamp-ed-ort', { fach: E.d.fach, kapitel: E.d.kapitel });
  C.app.querySelector('#edForm').addEventListener('change', merkeOrt);
}

async function liste(ctx) {
  C = ctx; dirty = false;
  C.app.innerHTML = '<p class="small">Daten werden geladen …</p>';
  await C.neuLaden();
  const L = C.eigene();
  let prog = []; try { prog = await C.api.allProgress(); } catch (e) {}
  const nBearb = id => new Set(prog.filter(p => p.activity_id === id).map(p => p.user_id)).size;
  const ort = d => { const kl = kapitelListe(d.fach).find(x => x.wert === d.kapitel); const f = C.FAECHER.find(x => x.id === d.fach); return [f?.name || d.fach, kl ? kl.text : 'Kapitel fehlt'].join(' › '); };
  C.app.innerHTML = `<div class="hello"><div><h1>Editor</h1><p>Erstelle eigene Aufgaben. Sie erscheinen im gewählten Kapitel – zuerst als Entwurf nur für dich, nach dem Freigeben für alle Klassen.</p></div><a class="btn" href="#editor-neu">+ Neue Aufgabe</a></div>
    ${L.fehltTabelle ? '<div class="msg">Die Datenbank kennt den Editor noch nicht. Führe im Supabase-Dashboard einmal das Update <b>supabase/5-update-editor.sql</b> aus (SQL Editor → New query → einfügen → Run).</div>' : ''}
    ${L.length ? `<div class="panel"><div class="scroll"><table class="stack ed-tab"><thead><tr><th>Aufgabe</th><th>Ort</th><th>Fragen</th><th>Status</th><th>Bearbeitet von</th><th>Geändert</th><th></th></tr></thead><tbody>
      ${L.map(r => { const d = r.data || {}; const n = nBearb(r.id); return `<tr><td><a href="#editor-${esc(r.id)}"><b>${esc(d.titel || 'Ohne Titel')}</b></a>${d.niveau ? ` <span class="small">${'★'.repeat(d.niveau)}</span>` : ''}</td>
        <td class="small">${esc(ort(d))}</td><td>${(d.fragen || []).length}</td>
        <td><span class="ed-st ${r.status === 'frei' ? 'frei' : ''}">${r.status === 'frei' ? 'Freigegeben' : 'Entwurf'}</span></td>
        <td>${n ? `${n} ${n === 1 ? 'Kind' : 'Kindern'}` : '–'}</td><td class="small">${esc(C.datum(r.updated_at))}</td>
        <td><div class="row ed-zeile"><a class="btn ghost sm" href="#editor-${esc(r.id)}">Bearbeiten</a><a class="btn ghost sm" href="#aufgabe-${esc(r.id)}">Ansehen</a><button type="button" class="btn ghost sm" data-dup="${esc(r.id)}">Duplizieren</button><button type="button" class="btn danger sm" data-del="${esc(r.id)}">Löschen</button></div></td></tr>`; }).join('')}
    </tbody></table></div></div>` : `<div class="leer"><b>Noch keine eigenen Aufgaben.</b>Klicke auf «Neue Aufgabe». Oder öffne unter «Inhalte» eine bestehende Aufgabe und wähle «In den Editor kopieren».</div>`}
    <section class="panel ed-info"><h2>So funktioniert es</h2><ol class="ed-schritte">
      <li><b>Ort wählen:</b> Fach, Kapitel und Niveau – dort erscheint die Aufgabe später.</li>
      <li><b>Material und Fragen:</b> Lesetext, YouTube-Video oder Hörtext dazu nehmen und Fragen aus zehn Fragetypen zusammenstellen.</li>
      <li><b>Ausprobieren:</b> Die Vorschau rechts zeigt die Aufgabe genau so, wie die Klasse sie sieht.</li>
      <li><b>Freigeben:</b> Erst dann ist die Aufgabe für die Schülerinnen und Schüler sichtbar. Ein Entwurf bleibt privat.</li></ol>
      <p class="small">Tipp: Bestehende Aufgaben der Plattform kannst du als Vorlage verwenden – unter «Inhalte» die Aufgabe öffnen und «In den Editor kopieren» wählen.</p></section>`;
  C.app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const r = L.find(x => x.id === b.dataset.del); loeschenDialog(r.id, r.data?.titel, false); });
  C.app.querySelectorAll('[data-dup]').forEach(b => b.onclick = async () => {
    const r = L.find(x => x.id === b.dataset.dup); b.disabled = true;
    try { await C.api.eigeneSpeichern({ id: neueId(), status: 'entwurf', data: { ...r.data, titel: (r.data.titel || '') + ' (Kopie)' } }); C.toast('Kopie als Entwurf erstellt.'); liste(C); }
    catch (e) { C.toast(e.message); b.disabled = false; }
  });
}

/* Vorlage aus einer bestehenden Aufgabe */
function vorlageSetzen(x) {
  const a = x.a;
  const v = sauber({ fach: x.f.id, kapitel: x.pfad.map(k => k.id).join('/'), niveau: a.niveau, thema: a.thema, titel: a.titel, art: a.art, fragen: a.fragen, lesetext: a.lesetext, youtube: a.youtube, text: a.text, theorie: a.theorie });
  const kl = kapitelListe(x.f.id); if (!kl.some(k => k.wert === v.kapitel)) v.kapitel = '';
  try { sessionStorage.setItem('zopamp-ed-vorlage', JSON.stringify(v)); } catch (e) {}
}
const kopierbar = a => !a.diktat && (a.fragen || []).some(q => TYP_NAME[q.typ]);

window.ZoPAmPEditor = { liste, bearbeiten, vorlageSetzen, kopierbar, geaendert: () => dirty, verwerfen: () => { dirty = false; } };
})();
