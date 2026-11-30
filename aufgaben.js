/*
  ZoPAmP – Aufgaben-Baukasten
  ---------------------------
  Stellt eine Aufgabe dar (Hörtext oder Video + Fragen), wertet sie aus und
  liefert das Ergebnis an die Plattform zurück.

  Fragetypen (typ):
    single       eine richtige Antwort          optionen: ["*richtig", "falsch", ...]
    multi        mehrere richtige Antworten     optionen: ["*richtig", "falsch", "*richtig"]
    rf           Richtig/Falsch                 aussagen: [["Aussage", true], ["Aussage", false, "Korrektur"]], begruenden: true|false
    zuordnen     Paare verbinden                paare: [["links", "rechts"], ...]
    reihenfolge  in die richtige Reihenfolge    items: ["zuerst", "dann", ...]
    luecke       Lückentext                     text: "... [[Antwort/Alternative]] ... {{*richtig|falsch|falsch}} ..."
    zahl         Zahl notieren                  antwort: 90, toleranz: 0, einheit: "Minuten"
    offen        freie Antwort                  muster: "Musterlösung", stichworte: [["wort","synonym"], ...]
    kategorie    in Gruppen einordnen           kategorien: ["Pro", "Contra"], items: [["Aussage", "Pro"], ...]
    fehlersuche  falsche Wörter anklicken       text: "Der Biber ist ein [[Raubtier>Nagetier]] ..." (falsch>richtig)
    markieren    Wörter im Text anklicken       text: "Der [[Hund]] bellt." (gesuchte Wörter in [[ ]]), hinweis: "Klicke alle Nomen an."
    tabelle      Tabelle ausfüllen              kopf: ["Positiv", ...], zeilen: [["klein", "[[kleiner]]", "[[am kleinsten]]"], ...]

  Textauszeichnung in Fragen, Antworten und Theorie: __unterstrichen__ und **fett**.
  Grammatikübungen haben statt eines Textes eine Theorie-Box: theorie: { titel, bloecke: [...] }
    Block: "Absatz" | { liste: [...] } | { tabelle: { kopf: [...], zeilen: [[...]] } } | { merke: "..." }

  Lesetexte (lesetext) und Deutsch-Hörtexte zeigen vorher ein Feld «Vorwissen». Das Thema steht in "vorwissen", sonst gilt der Titel.
*/
{
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s ?? '').replace(/[−–]/g, '-').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9%.,\s-]/g, ' ').replace(/\s+/g, ' ').trim();
const mischen = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = v => esc(v).replace(/__(.+?)__/g, '<u>$1</u>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = v => String(v ?? '').replace(/__(.+?)__/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1');
const richtig = o => o.startsWith('*');
const exakt = v => String(v ?? '').replace(/ß/g, 'ss').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const gleich = (q, l, v) => q.exakt ? exakt(l) === exakt(v) : norm(l) === norm(v);
const ohneStern = o => o.replace(/^\*/, '');
const NIVEAU = { 1: 'Einstieg', 2: 'Mittel', 3: 'Anspruchsvoll' };
const TYP_HINWEIS = {
  single: 'Wähle eine Antwort.', multi: 'Mehrere Antworten sind richtig.', rf: 'Wähle bei jeder Aussage «richtig» oder «falsch».',
  zuordnen: 'Ordne richtig zu.', reihenfolge: 'Bringe in die richtige Reihenfolge.', luecke: 'Fülle die Lücken.',
  zahl: 'Notiere die Zahl.', offen: 'Antworte in eigenen Worten.', kategorie: 'Ordne jede Aussage einer Gruppe zu.', markieren: 'Klicke die gesuchten Wörter an. Falsch markierte Wörter geben Abzug.', tabelle: 'Fülle die leeren Felder aus.', klimadiagramm: 'Zeichne das Klimadiagramm: zuerst die Niederschlagsbalken, dann die Temperaturpunkte.', fehlersuche: 'Klicke alle falschen Wörter an. Achtung: Richtige Wörter anzuklicken gibt Abzug.', platzieren: 'Setze jeden Begriff an die richtige Stelle.', netz: 'Klicke auf eine Verbindung, um sie auszuwählen. Ein zweiter Klick entfernt sie wieder.', schreiben: 'Schreibe deinen Text. Er wird nicht automatisch bewertet – deine Lehrperson liest ihn. Bitte keine echten Namen, Adressen oder Telefonnummern.', komma: 'Klicke zwischen zwei Wörter, um ein Komma zu setzen. Ein zweiter Klick entfernt es wieder.', beschriften: 'Schreibe zu jeder Nummer den richtigen Begriff.', diktat: 'Hör dir den Satz an und schreibe ihn genau auf. Satzzeichen zählen mit.', rechnen: 'Rechne im Kopf und schreibe nur das Ergebnis ins Feld.', portrait: 'Wähle eine Person, sammle Informationen, ordne sie und schreibe dann deinen Informationstext. Deine Lehrperson liest ihn.', term: 'Vereinfache und schreibe den Term ins Feld.', spiegeln: 'Zeichne die gespiegelte Figur auf dem Karopapier.', diagramm: 'Zeichne das Diagramm mit den Werten aus der Tabelle.', mauer: 'Jeder Stein ist die Summe der beiden Steine darunter. Fülle die leeren Steine aus.', erzaehlung: 'Zuerst sammelst du Ideen, dann schreibst du Einleitung, Hauptteil und Schluss. Deine Lehrperson liest die Erzählung.'
};

/* Lösungen im Bild/Text anzeigen? Beim 1. Versuch nicht (nur richtig/falsch markieren). */
let LSG_ZEIGEN = true;

/* ---------- Fragetypen ---------- */
const ERZ_MIN_IDEEN = 5, PT_MIN = 10;
const ERZ_TEILE = [
  { titel: 'Einleitung', hinweis: 'Wer? Wo? Wann? Stelle die Figuren und den Ort vor.', anteil: 0.2, zeilen: 5 },
  { titel: 'Hauptteil', hinweis: 'Hier steigt die **Spannung** Schritt für Schritt bis zum **Höhepunkt**.', anteil: 0.6, zeilen: 12 },
  { titel: 'Schluss', hinweis: 'Löse die Spannung auf: Wie geht es aus? Wie fühlen sich die Figuren?', anteil: 0.2, zeilen: 5 }];
const TYPEN = {
  single: {
    html(q, i) {
      q._opt = mischen(q.optionen);
      return q._opt.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${fmt(ohneStern(o))}</span></label>`).join('');
    },
    check(q, el) {
      const k = el.querySelector('input:checked')?.value;
      const wahl = k == null ? null : q._opt[k];
      const max = q.punkte || 1;
      return { punkte: wahl && richtig(wahl) ? max : 0, max, antwort: wahl ? ohneStern(wahl) : '–', loesung: ohneStern(q.optionen.find(richtig)) };
    }
  },
  multi: {
    html(q, i) {
      q._opt = mischen(q.optionen);
      return q._opt.map((o, k) => `<label class="opt"><input type="checkbox" name="q${i}" value="${k}"><span>${fmt(ohneStern(o))}</span></label>`).join('');
    },
    check(q, el) {
      const gew = [...el.querySelectorAll('input:checked')].map(x => q._opt[x.value]);
      const nRichtig = q.optionen.filter(richtig).length, max = q.punkte || nRichtig;
      const treffer = gew.filter(richtig).length, fehler = gew.length - treffer;
      return { punkte: Math.round(Math.max(0, treffer - fehler) / nRichtig * max * 2) / 2, max, antwort: gew.map(ohneStern).join('; ') || '–', loesung: q.optionen.filter(richtig).map(ohneStern).join('; ') };
    }
  },
  rf: {
    html(q, i) {
      return `<div class="rf">${q.aussagen.map(([t], k) => `<div class="rf-z"><p>${fmt(t)}</p><div class="rf-w">
        <label><input type="radio" name="q${i}-${k}" value="1"><span>richtig</span></label>
        <label><input type="radio" name="q${i}-${k}" value="0"><span>falsch</span></label></div>
        ${q.begruenden ? `<input class="begr" data-k="${k}" placeholder="Begründung: Was sagt der Text genau?" aria-label="Begründung zu Aussage ${k + 1}">` : ''}</div>`).join('')}</div>`;
    },
    check(q, el) {
      let p = 0; const ant = [], loes = [];
      q.aussagen.forEach(([t, w, korr], k) => {
        const v = el.querySelector(`input[name$="-${k}"]:checked`)?.value;
        const ok = v != null && (v === '1') === w; if (ok) p++;
        const b = el.querySelector(`.begr[data-k="${k}"]`)?.value.trim();
        ant.push(`${k + 1}) ${v == null ? '–' : v === '1' ? 'richtig' : 'falsch'}${b ? ` (${b})` : ''}`);
        loes.push(`${k + 1}) ${w ? 'richtig' : 'falsch'}${korr ? ' – ' + korr : ''}`);
      });
      return { punkte: p, max: q.aussagen.length, antwort: ant.join(' · '), loesung: loes.join('\n') };
    }
  },
  platzieren: {
    html(q) {
      const namen = mischen([...q.ziele.map(z => z.name), ...(q.extra || [])]);
      return `<div class="pl"><div class="pl-bank" role="group" aria-label="Begriffe">${namen.map(n => `<button type="button" class="pl-chip" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>
        <p class="small pl-info">Wähle einen Begriff und klicke dann auf den passenden Punkt im Bild.</p>
        <div class="pl-bild ${q.breit ? 'breit' : ''} ${q.gross ? 'gross' : ''}">${q.bild}${q.ziele.map((z, k) => `<button type="button" class="pl-ziel ${z.s === 'l' ? 'links' : ''}" style="left:${z.x}%;top:${z.y}%" data-k="${k}" aria-label="Punkt ${k + 1}"><span class="pl-pkt"></span><span class="pl-tag"></span></button>`).join('')}</div></div>`;
    },
    bind(el) {
      let wahl = null;
      const chips = () => el.querySelectorAll('.pl-chip');
      chips().forEach(c => c.onclick = () => { if (el.querySelector('.pl').dataset.fertig) return; wahl = wahl === c ? null : c; chips().forEach(x => x.setAttribute('aria-pressed', x === wahl ? 'true' : 'false')); });
      el.querySelectorAll('.pl-ziel').forEach(z => z.onclick = () => {
        if (el.querySelector('.pl').dataset.fertig) return;
        const alt = z.dataset.wert;
        if (alt) { const c = [...chips()].find(x => x.dataset.n === alt); if (c) c.hidden = false; delete z.dataset.wert; z.querySelector('.pl-tag').textContent = ''; }
        if (wahl) { z.dataset.wert = wahl.dataset.n; z.querySelector('.pl-tag').textContent = wahl.dataset.n; wahl.hidden = true; wahl.setAttribute('aria-pressed', 'false'); wahl = null; }
      });
    },
    check(q, el) {
      let p = 0; const ant = [];
      el.querySelector('.pl').dataset.fertig = '1';
      q.ziele.forEach((z, k) => { const t = el.querySelector(`.pl-ziel[data-k="${k}"]`), v = t.dataset.wert || ''; const ok = v === z.name; if (ok) p++; t.classList.add(ok ? 'ok' : 'falsch'); if (!ok && LSG_ZEIGEN) t.querySelector('.pl-tag').textContent = (v ? v + ' → ' : '') + z.name; ant.push(`${k + 1}: ${v || '–'}`); });
      return { punkte: p, max: q.ziele.length, antwort: ant.join(' · '), loesung: q.ziele.map((z, k) => `${k + 1}: ${z.name}`).join('\n') };
    }
  },
  beschriften: {
    html(q) {
      return `<div class="be ${q.breit ? 'breit' : ''}"><div class="pl-bild ${q.gross ? 'gross' : ''}">${q.bild}${q.ziele.map((z, k) => `<span class="be-nr" style="left:${z.x}%;top:${z.y}%">${k + 1}</span>`).join('')}</div>
        <ol class="be-liste">${q.ziele.map((z, k) => `<li><label><span class="be-n">${k + 1}</span><input class="gap" autocomplete="off" data-k="${k}" aria-label="Beschriftung ${k + 1}"></label></li>`).join('')}</ol></div>`;
    },
    check(q, el) {
      let p = 0; const ant = [];
      q.ziele.forEach((z, k) => { const i = el.querySelector(`input[data-k="${k}"]`), v = i.value.trim(); const ok = z.name.split('/').some(n => gleich(q, n, v)); if (ok) p++; i.classList.add(ok ? 'gut' : 'falsch'); ant.push(`${k + 1}: ${v || '–'}`); });
      return { punkte: p, max: q.ziele.length, antwort: ant.join(' · '), loesung: q.ziele.map((z, k) => `${k + 1}: ${z.name.split('/')[0]}`).join('\n') };
    }
  },
  zuordnen: {
    html(q, i) {
      const rechts = mischen(q.paare.map(p => p[1]));
      return `<div class="zu">${q.paare.map(([l], k) => `<label class="zu-z"><span>${fmt(l)}</span><select data-k="${k}"><option value="">wählen …</option>${rechts.map(r => `<option value="${esc(r)}">${esc(plain(r))}</option>`).join('')}</select></label>`).join('')}</div>`;
    },
    check(q, el) {
      let p = 0; const ant = [];
      q.paare.forEach(([l, r], k) => { const v = el.querySelector(`select[data-k="${k}"]`).value; if (v === r) p++; ant.push(`${l} → ${v || '–'}`); });
      return { punkte: p, max: q.paare.length, antwort: ant.join(' · '), loesung: q.paare.map(([l, r]) => `${l} → ${r}`).join('\n') };
    }
  },
  reihenfolge: {
    html(q) {
      let m; do { m = mischen(q.items); } while (q.items.length > 1 && m.every((x, k) => x === q.items[k]));
      return `<ol class="rh">${m.map(t => `<li><span>${esc(t)}</span><span class="rh-b"><button type="button" class="btn ghost sm" data-d="-1" aria-label="nach oben">↑</button><button type="button" class="btn ghost sm" data-d="1" aria-label="nach unten">↓</button></span></li>`).join('')}</ol>`;
    },
    bind(el) {
      el.querySelectorAll('.rh button').forEach(b => b.onclick = () => {
        const li = b.closest('li'), d = +b.dataset.d;
        if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
        if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
        b.focus();
      });
    },
    check(q, el) {
      const ist = [...el.querySelectorAll('.rh li > span:first-child')].map(s => s.textContent);
      const p = ist.filter((t, k) => t === q.items[k]).length;
      return { punkte: p, max: q.items.length, antwort: ist.map((t, k) => `${k + 1}. ${t}`).join(' · '), loesung: q.items.map((t, k) => `${k + 1}. ${t}`).join('\n') };
    }
  },
  luecke: {
    html(q) {
      let n = 0;
      return `<p class="lt">${fmt(q.text)
        .replace(/\[\[(.+?)\]\]/g, () => `<input class="gap" data-n="${n++}" autocomplete="off" spellcheck="false" aria-label="Lücke ${n}">`)
        .replace(/\{\{(.+?)\}\}/g, (_, s) => `<select class="gap" data-n="${n++}" aria-label="Lücke ${n}"><option value="">…</option>${mischen(s.split('|')).map(o => `<option value="${ohneStern(o)}">${ohneStern(o)}</option>`).join('')}</select>`)}</p>`;
    },
    check(q, el) {
      // Lösungen in der Reihenfolge der Platzhalter sammeln
      const loes = [];
      q.text.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (_, a, b) => { loes.push(a ? a.split('/') : [ohneStern(b.split('|').find(richtig))]); });
      // Eingabefelder werden zuerst nummeriert, dann Auswahlfelder: Reihenfolge im Text herstellen
      const felder = [...el.querySelectorAll('.gap')];
      let p = 0; const ant = [];
      const reihenfolge = []; q.text.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (_, a) => { reihenfolge.push(a ? 'i' : 's'); });
      let ii = 0, si = 0; const inputs = felder.filter(f => f.tagName === 'INPUT'), selects = felder.filter(f => f.tagName === 'SELECT');
      reihenfolge.forEach((t, k) => {
        const f = t === 'i' ? inputs[ii++] : selects[si++];
        const v = f.value.trim();
        const ok = loes[k].some(l => gleich(q, l, v)); if (ok) p++;
        f.classList.add(ok ? 'gut' : 'falsch'); ant.push(v || '–');
      });
      return { punkte: p, max: loes.length, antwort: ant.join(' · '), loesung: loes.map(l => l[0]).join(' · ') };
    }
  },
  kategorie: {
    html(q) {
      q._it = mischen(q.items.map((it, k) => [...it, k]));
      return `<div class="zu">${q._it.map(([t, , k]) => `<label class="zu-z"><span>${fmt(t)}</span><select data-k="${k}"><option value="">wählen …</option>${q.kategorien.map(c => `<option>${esc(c)}</option>`).join('')}</select></label>`).join('')}</div>`;
    },
    check(q, el) {
      let p = 0; const ant = [];
      q.items.forEach(([t, c], k) => { const v = el.querySelector(`select[data-k="${k}"]`).value; if (v === c) p++; ant.push(`${t} → ${v || '–'}`); });
      return { punkte: p, max: q.items.length, antwort: ant.join(' · '), loesung: q.items.map(([t, c]) => `${t} → ${c}`).join('\n') };
    }
  },
  fehlersuche: {
    html(q) {
      q._f = [];
      return woerterKnoepfe(q.text.replace(/\[\[(.+?)>(.+?)\]\]/g, (_, f, r) => { q._f.push([f, r]); return `\u0001${q._f.length - 1}\u0001`; }), q._f.map(x => x[0]));
    },
    bind(el) {
      el.querySelectorAll('.fs-w').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'));
    },
    check(q, el) {
      const bt = [...el.querySelectorAll('.fs-w')];
      let treffer = 0, falsch = 0; const ant = [];
      bt.forEach(b => {
        const an = b.getAttribute('aria-pressed') === 'true', f = b.dataset.f != null;
        if (an && f) { treffer++; b.classList.add('hit'); ant.push(b.textContent); }
        else if (an) { falsch++; b.classList.add('falschmark'); ant.push(b.textContent + ' (kein Fehler)'); }
        else if (f && LSG_ZEIGEN) b.classList.add('verpasst');
      });
      const max = q._f.length;
      return { punkte: Math.max(0, treffer - falsch), max, antwort: ant.join(' · ') || '–', loesung: q._f.map(([f, r]) => `${f} → richtig: ${r}`).join('\n') };
    }
  },
  markieren: {
    html(q) {
      q._f = [];
      return woerterKnoepfe(q.text.replace(/\[\[(.+?)\]\]/g, (_, w) => { q._f.push(w); return `\u0001${q._f.length - 1}\u0001`; }), q._f);
    },
    bind(el) { TYPEN.fehlersuche.bind(el); },
    check(q, el) {
      let treffer = 0, falsch = 0; const ant = [];
      el.querySelectorAll('.fs-w').forEach(b => {
        const an = b.getAttribute('aria-pressed') === 'true', f = b.dataset.f != null;
        if (an && f) { treffer++; b.classList.add('hit'); ant.push(b.textContent); }
        else if (an) { falsch++; b.classList.add('falschmark'); ant.push(b.textContent + ' (falsch)'); }
        else if (f && LSG_ZEIGEN) b.classList.add('verpasst');
      });
      return { punkte: Math.max(0, treffer - falsch), max: q._f.length, antwort: ant.join(' · ') || '–', loesung: q._f.join(' · ') };
    }
  },
  tabelle: {
    html(q) {
      let n = 0;
      return `<div class="scroll"><table class="tab-ueb"><thead><tr>${q.kopf.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${q.zeilen.map(z => `<tr>${z.map((c, ci) => {
        const m = String(c).match(/^\[\[(.+)\]\]$/);
        return m ? `<td><input class="gap" data-n="${n++}" autocomplete="off" spellcheck="false" aria-label="${esc(plain(q.kopf[ci] || ''))}, ${esc(plain(z[0]))}"></td>` : `<td>${fmt(c)}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    check(q, el) {
      const loes = [];
      q.zeilen.forEach(z => z.forEach(c => { const m = String(c).match(/^\[\[(.+)\]\]$/); if (m) loes.push(m[1].split('/')); }));
      let p = 0; const ant = [];
      el.querySelectorAll('input.gap').forEach((f, k) => {
        const v = f.value.trim(), ok = loes[k].some(l => gleich(q, l, v));
        if (ok) p++; f.classList.add(ok ? 'gut' : 'falsch'); ant.push(v || '–');
      });
      return { punkte: p, max: loes.length, antwort: ant.join(' · '), loesung: q.zeilen.map(z => z.map(c => String(c).replace(/^\[\[(.+?)(\/.*)?\]\]$/, '$1')).join(' – ')).join('\n') };
    }
  },
  klimadiagramm: {
    html(q, i) {
      q._w = { t: Array(12).fill(null), n: Array(12).fill(null), modus: 'n' };
      return `<div class="kd-zeichnen" data-gesetzt="0">
        <div class="row kd-modus" role="group" aria-label="Was zeichnest du?">
          <button type="button" class="btn sm on" data-m="n">▮ Niederschlag (Balken)</button>
          <button type="button" class="btn ghost sm" data-m="t">● Temperatur (Punkte)</button>
          <button type="button" class="btn ghost sm" data-m="x">Monat löschen</button>
        </div>
        <p class="small kd-info">Klicke oder ziehe in jeder Monatsspalte auf die richtige Höhe.</p>
        <div class="kd-flaeche"></div>
        ${q.daten ? `<div class="scroll"><table class="tab-ueb kd-daten"><thead><tr><th></th>${MONATE.map(m => `<th>${m}</th>`).join('')}</tr></thead><tbody>
          <tr><th>°C</th>${q.ziel.t.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>mm</th>${q.ziel.n.map(v => `<td>${v}</td>`).join('')}</tr></tbody></table></div>` : ''}
      </div>`;
    },
    bind(el, q) {
      const box = el.querySelector('.kd-zeichnen'), fl = el.querySelector('.kd-flaeche'), info = el.querySelector('.kd-info');
      const d = { ort: q.ort, hoehe: q.hoehe, t: q._w.t, n: q._w.n, nMax: Math.max(...q.ziel.n) + 20, tMin: Math.min(...q.ziel.t) };
      const sk = klimaSkala(d);
      const W = 560, H = 340, L = 46, R = 50, T = 46, B = 30, PW = W - L - R, PH = H - T - B, cw = PW / 12;
      const zeichnen = () => { fl.innerHTML = klimaSvg(d, { extra: `<rect x="${L}" y="${T}" width="${PW}" height="${PH}" class="kd-fang"/>` }); };
      zeichnen();
      const setzen = ev => {
        const svg = fl.querySelector('svg'), r = svg.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width * W, y = (ev.clientY - r.top) / r.height * H;
        const i = Math.floor((x - L) / cw);
        if (i < 0 || i > 11 || y < T - 6 || y > T + PH + 6) return;
        const u = sk.yMax - (Math.min(Math.max(y, T), T + PH) - T) / PH * (sk.yMax - sk.tMin);
        if (q._w.modus === 'x') { q._w.t[i] = null; q._w.n[i] = null; }
        else if (q._w.modus === 't') q._w.t[i] = Math.round(u * 2) / 2;
        else q._w.n[i] = Math.max(0, Math.round(sk.uZuMm(Math.max(0, u)) / 5) * 5);
        box.dataset.gesetzt = String(q._w.t.filter(v => v != null).length + q._w.n.filter(v => v != null).length);
        info.textContent = `${MONATSNAMEN[i]}: ${q._w.n[i] != null ? q._w.n[i] + ' mm' : '– mm'} · ${q._w.t[i] != null ? q._w.t[i] + ' °C' : '– °C'}`;
        zeichnen();
      };
      let unten = false;
      fl.addEventListener('pointerdown', e => { if (box.dataset.fertig) return; unten = true; fl.setPointerCapture?.(e.pointerId); setzen(e); e.preventDefault(); });
      fl.addEventListener('pointermove', e => { if (unten && !box.dataset.fertig) setzen(e); });
      fl.addEventListener('pointerup', () => { unten = false; });
      el.querySelectorAll('.kd-modus button').forEach(b => b.onclick = () => {
        q._w.modus = b.dataset.m;
        el.querySelectorAll('.kd-modus button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.classList.toggle('ghost', !on); });
        info.textContent = b.dataset.m === 'n' ? 'Niederschlag: Klicke auf die Höhe des Balkens (rechte Achse, mm).' : b.dataset.m === 't' ? 'Temperatur: Klicke auf die Höhe des Punktes (linke Achse, °C).' : 'Klicke in einen Monat, um ihn zu löschen.';
      });
      q._zeichnen = (loes) => { fl.innerHTML = klimaSvg(d, { extra: loes }); };
      q._d = d; q._geo = { L, T, PW, PH, cw, sk };
    },
    check(q, el) {
      const tolT = q.toleranzT ?? 1.5, tolN = q.toleranzN ?? 10;
      let p = 0; const ant = [];
      q.ziel.t.forEach((z, i) => { const v = q._w.t[i]; if (v != null && Math.abs(v - z) <= tolT) p++; });
      q.ziel.n.forEach((z, i) => { const v = q._w.n[i]; if (v != null && Math.abs(v - z) <= tolN) p++; });
      MONATE.forEach((m, i) => ant.push(`${MONATSNAMEN[i].slice(0, 3)}: ${q._w.t[i] ?? '–'} °C / ${q._w.n[i] ?? '–'} mm`));
      el.querySelector('.kd-zeichnen').dataset.fertig = '1';
      const { L, T, PW, PH, cw, sk } = q._geo, Y = u => T + (sk.yMax - u) / (sk.yMax - sk.tMin) * PH;
      const loes = q.ziel.n.map((v, i) => `<rect x="${L + cw * i + cw * 0.15}" y="${Y(sk.mmZuU(v))}" width="${cw * 0.7}" height="${Y(0) - Y(sk.mmZuU(v))}" class="kd-ziel"/>`).join('')
        + `<polyline points="${q.ziel.t.map((v, i) => `${L + cw * i + cw / 2},${Y(v)}`).join(' ')}" class="kd-ziel-linie"/>`;
      if (LSG_ZEIGEN) q._zeichnen(loes);
      return { punkte: p, max: 24, antwort: ant.join(' · '), loesung: `Gestrichelt im Diagramm: die richtigen Werte. Toleranz: ±${tolT} °C und ±${tolN} mm pro Monat.` };
    }
  },
  zahl: {
    html(q) { return `<label class="zahl"><input inputmode="decimal" autocomplete="off" aria-label="Zahl">${q.einheit ? `<span>${esc(q.einheit)}</span>` : ''}</label>`; },
    check(q, el) {
      const raw = el.querySelector('input').value.trim(), v = parseFloat(raw.replace(/['’\s\u202f]/g, '').replace(/[−–]/g, '-').replace(',', '.'));
      const max = q.punkte || 1;
      return { punkte: !isNaN(v) && Math.abs(v - q.antwort) <= (q.toleranz || 1e-9) ? max : 0, max, antwort: raw || '–', loesung: `${Z.z(q.antwort)}${q.einheit ? ' ' + q.einheit : ''}` };
    }
  },
  netz: {
    /* Netz mit klickbaren Verbindungen.
       modus: 'weg' (start, via?, ziel, gesperrt?) · 'baum' (günstigstes Netz, kosten an den Kanten) · 'schnitt' (gruppeA/gruppeB trennen)
       knoten: [{ id, x, y, name?, typ?: 'router'|'server'|'person'|'stern'|'punkt', farbe? }] · kanten: [[a, b, kosten?]] · w/h: Grösse · bild: Hintergrund (SVG-Elemente) */
    html(q) {
      const W = q.w || 600, H = q.h || 380, K = Object.fromEntries(q.knoten.map(k => [k.id, k])), gesp = new Set(q.gesperrt || []);
      const sym = k => { const x = k.x, y = k.y, f = k.farbe;
        if (k.typ === 'router') return `<circle cx="${x}" cy="${y}" r="13" fill="${f || '#7a4fa0'}" stroke="#fff" stroke-width="2"/><path d="M${x - 6} ${y}h12M${x} ${y - 6}v12M${x + 3} ${y - 3}l3 3-3 3M${x - 3} ${y - 3}l-3 3 3 3" stroke="#fff" stroke-width="1.8" fill="none"/>`;
        if (k.typ === 'server') return `<rect x="${x - 11}" y="${y - 13}" width="22" height="26" rx="3" fill="${f || '#5a6b8c'}" stroke="#fff" stroke-width="2"/><path d="M${x - 7} ${y - 6}h14M${x - 7} ${y}h14M${x - 7} ${y + 6}h14" stroke="#fff" stroke-width="2"/>`;
        if (k.typ === 'person') return `<circle cx="${x}" cy="${y}" r="13" fill="${f || '#e0a800'}" stroke="#111" stroke-width="2"/><circle cx="${x}" cy="${y - 3}" r="4" fill="#111"/><path d="M${x - 7} ${y + 8}q7-8 14 0" fill="#111"/>`;
        if (k.typ === 'stern') return `<path d="M${x} ${y - 15}l4.4 9 9.9 1.4-7.2 7 1.7 9.8-8.8-4.6-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="${f || '#d42a1f'}" stroke="#7a0f0a" stroke-width="1.5"/>`;
        return `<circle cx="${x}" cy="${y}" r="11" fill="${f || '#fff'}" stroke="#111" stroke-width="3"/>`; };
      return `<div class="nz" data-modus="${esc(q.modus)}"><svg class="nz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Netz mit ${q.knoten.length} Knoten">
        <rect width="${W}" height="${H}" rx="10" fill="${q.hintergrund || '#f6f3ea'}"/>${q.bild || ''}
        ${q.kanten.map(([a, b, c], k) => { const A = K[a], B = K[b], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
          return `<g class="nz-kante" data-k="${k}"><line class="nz-k" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/><line class="nz-hit" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/>${c != null ? `<circle cx="${mx}" cy="${my}" r="11" class="nz-kost-bg"/><text x="${mx}" y="${my + 4.5}" text-anchor="middle" class="nz-kost">${c}</text>` : ''}</g>`; }).join('')}
        ${q.knoten.map(k => `<g class="nz-knoten ${gesp.has(k.id) ? 'kaputt' : ''}">${sym(k)}${k.name ? `<text x="${k.x + (k.lx ?? 0)}" y="${k.y + (k.ly ?? 26)}" text-anchor="middle" class="nz-name">${esc(k.name)}</text>` : ''}${gesp.has(k.id) ? `<path d="M${k.x - 12} ${k.y - 12}l24 24M${k.x + 12} ${k.y - 12}l-24 24" stroke="#d42a1f" stroke-width="4" stroke-linecap="round"/>` : ''}</g>`).join('')}
      </svg><div class="nz-leiste"><span class="small nz-info"></span><button type="button" class="btn ghost sm nz-reset">Alle Verbindungen entfernen</button></div></div>`;
    },
    bind(el, q) {
      const info = el.querySelector('.nz-info'), sel = new Set();
      const update = () => { const c = [...sel].reduce((s, k) => s + (q.kanten[k][2] || 0), 0);
        info.textContent = `${sel.size} ${sel.size === 1 ? 'Verbindung' : 'Verbindungen'} gewählt${q.modus === 'baum' ? ` · Kosten: ${c}` : ''}`;
        el.querySelectorAll('.nz-kante').forEach(g => g.classList.toggle('an', sel.has(+g.dataset.k))); };
      el.querySelectorAll('.nz-kante').forEach(g => g.addEventListener('click', () => { if (el.querySelector('.nz').dataset.fertig) return; const k = +g.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); update(); }));
      el.querySelector('.nz-reset').onclick = () => { sel.clear(); update(); };
      el._nz = sel; el._nzLoesung = NETZ_LOESUNG(q); update();
    },
    check(q, el) {
      const sel = el._nz, ids = q.knoten.map(k => k.id), name = id => q.knoten.find(k => k.id === id).name || id;
      const kn = k => `${name(q.kanten[k][0])}–${name(q.kanten[k][1])}${q.kanten[k][2] != null ? ` (${q.kanten[k][2]})` : ''}`;
      const L = NETZ_LOESUNG(q), box = el.querySelector('.nz'); box.dataset.fertig = '1';
      let p = 0, max = 1, loes = '';
      if (q.modus === 'baum') {
        max = 2; const kost = [...sel].reduce((s, k) => s + (q.kanten[k][2] || 0), 0), opt = L.reduce((s, k) => s + q.kanten[k][2], 0);
        const ganz = new Set(netzKomponenten(ids, [...sel].map(k => q.kanten[k])).values()).size === 1;
        if (ganz) p++; if (ganz && sel.size === ids.length - 1 && kost === opt) p++;
        loes = `Günstigstes Netz: ${L.map(kn).join(', ')} · Gesamtkosten ${opt}`;
      } else if (q.modus === 'schnitt') {
        max = 2; const rest = q.kanten.filter((_, k) => !sel.has(k)), komp = netzKomponenten(ids, rest);
        const getrennt = q.gruppeA.every(a => q.gruppeB.every(b => komp.get(a) !== komp.get(b)));
        if (getrennt) p++; if (getrennt && sel.size === L.length) p++;
        loes = `Mit ${L.length} Unterbrüchen geht es: ${L.map(kn).join(', ')}`;
      } else {
        const gesp = new Set(q.gesperrt || []), kanten = [...sel].map(k => q.kanten[k]);
        const sauber = kanten.every(([a, b]) => !gesp.has(a) && !gesp.has(b)), komp = netzKomponenten(ids, kanten), noetig = [q.start, ...(q.via || []), q.ziel];
        if (sauber && noetig.every(n => komp.get(n) === komp.get(q.start))) p++;
        loes = `Ein möglicher Weg: ${L.map(kn).join(', ')}`;
      }
      if (LSG_ZEIGEN) L.forEach(k => el.querySelector(`.nz-kante[data-k="${k}"]`)?.classList.add('lsg'));
      return { punkte: p, max, antwort: sel.size ? [...sel].map(kn).join(', ') : '–', loesung: loes };
    }
  },
  schreiben: {
    /* Freies Schreiben ohne automatische Punkte: die Lehrperson liest den Text.
       platzhalter, zeilen, checkliste: ["…", …] (Selbstkontrolle), muster (Beispiel nach dem Abgeben) */
    html(q) {
      return `${q.hilfe ? `<div class="sch-hilfe"><span class="small">${esc(q.hilfeTitel || 'Hilfen')} – klicke, um sie in deinen Text einzufügen:</span><div class="sch-chips">${q.hilfe.map(h => `<button type="button" class="sch-chip">${esc(h)}</button>`).join('')}</div></div>` : ''}
        <textarea class="sch-text" rows="${q.zeilen || 12}" placeholder="${esc(q.platzhalter ?? 'Schreibe hier …')}" aria-label="${esc(q.frage)}"></textarea>
        <p class="small sch-zaehler"${q.woerter ? ` data-ziel="${q.woerter}"` : ''}>0 ${q.woerter ? `von ca. ${q.woerter} Wörtern` : 'Wörter'}</p>
        ${q.checkliste ? `<fieldset class="sch-check"><legend>Selbstkontrolle – hake ab, was du erfüllt hast</legend>${q.checkliste.map((c, k) => `<label><input type="checkbox" data-k="${k}"><span>${fmt(c)}</span></label>`).join('')}</fieldset>` : ''}`;
    },
    bind(el) {
      const t = el.querySelector('.sch-text'), z = el.querySelector('.sch-zaehler');
      el.querySelectorAll('.sch-chip').forEach(b => b.onclick = () => {
        const txt = b.textContent.replace(/\s*(…|\.\.\.)\s*$/, ' ').replace(/^…\s*/, '');
        const a0 = t.selectionStart ?? t.value.length, vor = t.value.slice(0, a0), nach = t.value.slice(t.selectionEnd ?? a0);
        const einf = (vor && !/\s$/.test(vor) ? ' ' : '') + txt;
        t.value = vor + einf + nach; t.focus(); t.selectionStart = t.selectionEnd = (vor + einf).length; t.dispatchEvent(new Event('input'));
      });
      t.addEventListener('input', () => { const n = t.value.trim() ? t.value.trim().split(/\s+/).length : 0; const ziel = +z.dataset.ziel || 0; z.textContent = ziel ? `${n} von ca. ${ziel} Wörtern` : `${n} ${n === 1 ? 'Wort' : 'Wörter'}`; z.classList.toggle('erreicht', ziel > 0 && n >= ziel * 0.9); });
    },
    check(q, el) {
      const t = el.querySelector('.sch-text').value.trim();
      const haken = q.checkliste ? q.checkliste.filter((c, k) => el.querySelector(`.sch-check input[data-k="${k}"]`).checked) : [];
      const zusatz = q.checkliste ? `\n\n[Selbstkontrolle: ${haken.length} von ${q.checkliste.length} abgehakt${haken.length < q.checkliste.length ? ' – offen: ' + q.checkliste.filter(c => !haken.includes(c)).map(plain).join('; ') : ''}]` : '';
      const nw = t ? t.split(/\s+/).length : 0;
      return { punkte: 0, max: 0, antwort: (t || '–') + (q.woerter ? `\n\n[${nw} Wörter, Ziel ca. ${q.woerter}]` : '') + zusatz, loesung: q.muster || '', frei: true };
    }
  },
  erzaehlung: {
    /* Erzählung in zwei Schritten: 1) Ideen sammeln, 2) Einleitung – Hauptteil – Schluss mit den Notizen rechts daneben.
       ideenFragen: [...], teile: [{ titel, hinweis, anteil }], woerter (gesamt), checkliste, muster */
    html(q) {
      const teile = q.teile || ERZ_TEILE;
      return `<div class="erz" data-schritt="1">
        <div class="erz-s1"><p class="erz-schritt"><b>Schritt 1 von 2</b> · Ideen sammeln</p>
          ${q.material ? `<div class="erz-mat">${fmt(q.material)}</div>` : ''}
          ${q.ideenFragen ? `<ul class="erz-leit">${q.ideenFragen.map(f => `<li>${fmt(f)}</li>`).join('')}</ul>` : ''}
          <textarea class="erz-ideen" rows="9" placeholder="${esc(q.ideenPlatzhalter || 'Stichworte genügen …')}" aria-label="Ideen sammeln"></textarea>
          <p class="small sch-zaehler erz-iz">0 Wörter</p>
          <div class="msg hidden erz-msg">Sammle zuerst ein paar Ideen (mindestens ${ERZ_MIN_IDEEN} Wörter).</div>
          <button type="button" class="btn erz-weiter">Weiter zum Schreiben →</button></div>
        <div class="erz-s2 hidden"><p class="erz-schritt"><b>Schritt 2 von 2</b> · Erzählung schreiben${q.woerter ? ` – insgesamt ca. ${q.woerter} Wörter` : ''}</p>
          <div class="erz-grid"><div class="erz-links">
            ${teile.map((t, k) => `<label class="erz-teil"><span class="erz-titel">${esc(t.titel)}${q.woerter && t.anteil ? ` <span class="small">ca. ${Math.round(q.woerter * t.anteil / 10) * 10} Wörter</span>` : ''}</span>
              ${t.hinweis ? `<span class="small erz-hinweis">${fmt(t.hinweis)}</span>` : ''}
              <textarea class="erz-text" data-k="${k}" rows="${t.zeilen || 6}" aria-label="${esc(t.titel)}"></textarea><span class="small sch-zaehler erz-tz">0 Wörter</span></label>`).join('')}
            <p class="erz-total sch-zaehler"${q.woerter ? ` data-ziel="${q.woerter}"` : ''}>0 Wörter</p>
            ${q.checkliste ? `<fieldset class="sch-check"><legend>Selbstkontrolle – hake ab, was du erfüllt hast</legend>${q.checkliste.map((c, k) => `<label><input type="checkbox" data-k="${k}"><span>${fmt(c)}</span></label>`).join('')}</fieldset>` : ''}
            <button type="button" class="btn ghost sm erz-zurueck">← Zurück zu den Ideen</button></div>
          <aside class="erz-notiz" aria-label="Deine Ideen"><span class="small">Deine Ideen aus Schritt 1</span><div class="erz-notiz-text"></div></aside></div></div></div>`;
    },
    bind(el) {
      const box = el.querySelector('.erz'), form = el.closest('form'), ideen = box.querySelector('.erz-ideen');
      const nW = t => (t.trim() ? t.trim().split(/\s+/).length : 0);
      const zaehlen = () => {
        box.querySelector('.erz-iz').textContent = `${nW(ideen.value)} Wörter`;
        let total = 0;
        box.querySelectorAll('.erz-text').forEach(ta => { const n = nW(ta.value); total += n; ta.parentElement.querySelector('.erz-tz').textContent = `${n} ${n === 1 ? 'Wort' : 'Wörter'}`; });
        const tz = box.querySelector('.erz-total'), ziel = +tz.dataset.ziel || 0;
        tz.textContent = ziel ? `Insgesamt ${total} von ca. ${ziel} Wörtern` : `Insgesamt ${total} Wörter`;
        tz.classList.toggle('erreicht', ziel > 0 && total >= ziel * 0.9);
      };
      const schritt = n => {
        box.dataset.schritt = n;
        box.querySelector('.erz-s1').classList.toggle('hidden', n !== 1);
        box.querySelector('.erz-s2').classList.toggle('hidden', n !== 2);
        form?.classList.toggle('erz-schritt1', n === 1);
        box.querySelector('.erz-notiz-text').textContent = ideen.value.trim() || '(keine Notizen)';
      };
      box.addEventListener('input', zaehlen);
      box.querySelector('.erz-weiter').onclick = () => {
        if (nW(ideen.value) < ERZ_MIN_IDEEN) { box.querySelector('.erz-msg').classList.remove('hidden'); ideen.focus(); return; }
        box.querySelector('.erz-msg').classList.add('hidden'); schritt(2);
        box.querySelector('.erz-text').focus(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      box.querySelector('.erz-zurueck').onclick = () => { schritt(1); ideen.focus(); };
      schritt(1); zaehlen();
      /* Wiederhergestellter Entwurf: direkt beim Schreiben weitermachen */
      setTimeout(() => { zaehlen(); if ([...box.querySelectorAll('.erz-text')].some(t => t.value.trim()) && nW(ideen.value) >= 1) schritt(2); }, 0);
    },
    check(q, el) {
      const teile = q.teile || ERZ_TEILE, box = el.querySelector('.erz');
      const ideen = box.querySelector('.erz-ideen').value.trim(), texte = [...box.querySelectorAll('.erz-text')].map(t => t.value.trim());
      const nw = texte.reduce((n, t) => n + (t ? t.split(/\s+/).length : 0), 0);
      const haken = q.checkliste ? q.checkliste.filter((c, k) => box.querySelector(`.sch-check input[data-k="${k}"]`)?.checked) : [];
      const antwort = `IDEEN\n${ideen || '–'}\n\n${teile.map((t, k) => `${t.titel.toUpperCase()}\n${texte[k] || '–'}`).join('\n\n')}\n\n[${nw} Wörter${q.woerter ? `, Ziel ca. ${q.woerter}` : ''}]`
        + (q.checkliste ? `\n[Selbstkontrolle: ${haken.length} von ${q.checkliste.length} abgehakt${haken.length < q.checkliste.length ? ' – offen: ' + q.checkliste.filter(c => !haken.includes(c)).map(plain).join('; ') : ''}]` : '');
      box.querySelector('.erz-s1').classList.add('hidden'); box.querySelector('.erz-s2').classList.remove('hidden'); el.closest('form')?.classList.remove('erz-schritt1');
      return { punkte: 0, max: 0, antwort, loesung: q.muster || '', frei: true };
    }
  },
  portrait: {
    /* Portrait in drei Schritten: 1) Person wählen und Infos sammeln, 2) Infos ordnen, 3) Informationstext schreiben.
       personen: [{ name, kurz, fakten?: [], link? }], sammeln, ordnen (Platzhalter), woerter, checkliste, muster, hilfe (Text in Schritt 3) */
    html(q) {
      const S = (n, t) => `<p class="erz-schritt"><b>Schritt ${n} von 3</b> · ${t}</p>`;
      return `<div class="pt" data-schritt="1"><textarea class="pt-wahl" hidden aria-hidden="true" tabindex="-1"></textarea>
        <div class="pt-s pt-s1">${S(1, 'Person wählen und Informationen sammeln')}
          <div class="pt-personen" role="group" aria-label="Person wählen">${q.personen.map((p, k) => `<button type="button" class="pt-p" data-k="${k}" aria-pressed="false"><b>${esc(p.name)}</b><span>${esc(p.kurz)}</span></button>`).join('')}</div>
          <div class="pt-karte hidden"></div>
          <div class="pt-sammeln hidden"><p class="erz-titel">Informationen sammeln</p>
            <p class="small">Notiere in Stichworten. Die grauen Fragen helfen dir – du kannst sie auch als Gerüst einfügen.</p>
            <textarea class="pt-t pt-t1" rows="12" placeholder="${esc(q.sammeln)}" aria-label="Informationen sammeln"></textarea>
            <div class="row"><button type="button" class="btn ghost sm pt-geruest" data-t="1">W-Fragen als Gerüst einfügen</button><span class="small sch-zaehler pt-z1">0 Wörter</span></div>
            <div class="msg hidden pt-msg1">Sammle zuerst Informationen (mindestens ${PT_MIN} Wörter).</div>
            <button type="button" class="btn pt-weiter" data-n="2">Weiter: Informationen ordnen →</button></div></div>
        <div class="pt-s pt-s2 hidden">${S(2, 'Informationen ordnen')}
          <div class="erz-grid"><div class="erz-links"><p class="small">Ordne deine Stichworte den Teilen deines Textes zu. Was kommt zuerst, was danach? Streiche, was nicht wichtig ist.</p>
            <textarea class="pt-t pt-t2" rows="14" placeholder="${esc(q.ordnen)}" aria-label="Informationen ordnen"></textarea>
            <div class="row"><button type="button" class="btn ghost sm pt-geruest" data-t="2">Gliederung als Gerüst einfügen</button><span class="small sch-zaehler pt-z2">0 Wörter</span></div>
            <div class="msg hidden pt-msg2">Ordne zuerst deine Informationen (mindestens ${PT_MIN} Wörter).</div>
            <div class="row"><button type="button" class="btn ghost sm pt-zurueck" data-n="1">← Zurück</button><button type="button" class="btn pt-weiter" data-n="3">Weiter: Text schreiben →</button></div></div>
          <aside class="erz-notiz"><span class="small">Gesammelte Informationen</span><div class="erz-notiz-text pt-n1"></div></aside></div></div>
        <div class="pt-s pt-s3 hidden">${S(3, 'Informationstext schreiben')}
          <div class="erz-grid"><div class="erz-links">${q.hilfe ? `<div class="erz-mat">${fmt(q.hilfe)}</div>` : ''}
            <textarea class="pt-t pt-t3" rows="18" placeholder="Titel&#10;&#10;Einleitung …&#10;&#10;Hauptteil …&#10;&#10;Schluss …" aria-label="Informationstext"></textarea>
            <p class="erz-total sch-zaehler pt-z3"${q.woerter ? ` data-ziel="${q.woerter}"` : ''}>0 Wörter</p>
            ${q.checkliste ? `<fieldset class="sch-check"><legend>Selbstkontrolle – hake ab, was du erfüllt hast</legend>${q.checkliste.map((c, k) => `<label><input type="checkbox" data-k="${k}"><span>${fmt(c)}</span></label>`).join('')}</fieldset>` : ''}
            <button type="button" class="btn ghost sm pt-zurueck" data-n="2">← Zurück zum Ordnen</button></div>
          <aside class="erz-notiz"><span class="small">Deine Gliederung</span><div class="erz-notiz-text pt-n2"></div></aside></div></div></div>`;
    },
    bind(el, q) {
      const box = el.querySelector('.pt'), form = el.closest('form'), wahl = box.querySelector('.pt-wahl');
      const T = n => box.querySelector('.pt-t' + n), nW = t => (t.trim() ? t.trim().split(/\s+/).length : 0);
      const zaehlen = () => { [1, 2].forEach(n => { box.querySelector('.pt-z' + n).textContent = `${nW(T(n).value)} Wörter`; });
        const z = box.querySelector('.pt-z3'), ziel = +z.dataset.ziel || 0, n = nW(T(3).value);
        z.textContent = ziel ? `${n} von ca. ${ziel} Wörtern` : `${n} Wörter`; z.classList.toggle('erreicht', ziel > 0 && n >= ziel * 0.9); };
      const person = () => q.personen[+wahl.value];
      const waehlen = k => {
        wahl.value = k; box.querySelectorAll('.pt-p').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.k === +k)));
        const p = q.personen[k], karte = box.querySelector('.pt-karte');
        karte.innerHTML = `<b>${esc(p.name)}</b> <span class="small">· ${esc(p.kurz)}</span>${p.fakten?.length ? `<ul>${p.fakten.map(f => `<li>${fmt(f)}</li>`).join('')}</ul>` : ''}${q.recherche ? `<p class="small">${fmt(q.recherche)}</p>` : ''}${p.link ? `<p class="small"><a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.name)} im Lexikon nachschlagen ↗</a></p>` : ''}`;
        karte.classList.remove('hidden'); box.querySelector('.pt-sammeln').classList.remove('hidden');
      };
      const schritt = n => {
        box.dataset.schritt = n;
        [1, 2, 3].forEach(i => box.querySelector('.pt-s' + i).classList.toggle('hidden', i !== n));
        form?.classList.toggle('erz-schritt1', n < 3);
        box.querySelector('.pt-n1').textContent = T(1).value.trim() || '(noch keine Notizen)';
        box.querySelector('.pt-n2').textContent = T(2).value.trim() || '(noch keine Gliederung)';
      };
      box.querySelectorAll('.pt-p').forEach(b => b.onclick = () => { waehlen(+b.dataset.k); wahl.dispatchEvent(new Event('input')); T(1).focus(); });
      box.querySelectorAll('.pt-geruest').forEach(b => b.onclick = () => { const t = T(b.dataset.t), g = b.dataset.t === '1' ? q.sammeln : q.ordnen;
        t.value = t.value.trim() ? t.value.replace(/\s*$/, '') + '\n\n' + g : g; t.dispatchEvent(new Event('input')); t.focus(); });
      box.querySelectorAll('.pt-weiter').forEach(b => b.onclick = () => { const n = +b.dataset.n, vor = n - 1;
        if (nW(T(vor).value.replace(new RegExp((vor === 1 ? q.sammeln : q.ordnen).split('\n').map(z => z.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'), '')) < PT_MIN) { box.querySelector('.pt-msg' + vor).classList.remove('hidden'); T(vor).focus(); return; }
        box.querySelector('.pt-msg' + vor).classList.add('hidden'); schritt(n); T(n).focus(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      box.querySelectorAll('.pt-zurueck').forEach(b => b.onclick = () => schritt(+b.dataset.n));
      box.addEventListener('input', zaehlen);
      schritt(1); zaehlen();
      /* Wiederhergestellter Entwurf: Person und Schritt wiederherstellen */
      setTimeout(() => { zaehlen(); if (wahl.value !== '' && q.personen[+wahl.value]) waehlen(+wahl.value);
        if (T(3).value.trim()) schritt(3); else if (T(2).value.trim()) schritt(2); }, 0);
      el._ptPerson = person;
    },
    check(q, el) {
      const box = el.querySelector('.pt'), w = box.querySelector('.pt-wahl').value, p = q.personen[+w];
      const t = n => box.querySelector('.pt-t' + n).value.trim(), nw = t(3) ? t(3).split(/\s+/).length : 0;
      const haken = q.checkliste ? q.checkliste.filter((c, k) => box.querySelector(`.sch-check input[data-k="${k}"]`)?.checked) : [];
      const antwort = `PERSON: ${p ? p.name : '–'}\n\nINFORMATIONEN GESAMMELT\n${t(1) || '–'}\n\nINFORMATIONEN GEORDNET\n${t(2) || '–'}\n\nINFORMATIONSTEXT\n${t(3) || '–'}\n\n[${nw} Wörter${q.woerter ? `, Ziel ca. ${q.woerter}` : ''}]`
        + (q.checkliste ? `\n[Selbstkontrolle: ${haken.length} von ${q.checkliste.length} abgehakt${haken.length < q.checkliste.length ? ' – offen: ' + q.checkliste.filter(c => !haken.includes(c)).map(plain).join('; ') : ''}]` : '');
      el.closest('form')?.classList.remove('erz-schritt1');
      return { punkte: 0, max: 0, antwort, loesung: q.muster || '', frei: true };
    }
  },
  offen: {
    html(q) { return `<textarea rows="${q.zeilen || 3}" placeholder="Deine Antwort …" aria-label="Antwort"></textarea>`; },
    check(q, el) {
      const t = el.querySelector('textarea').value.trim(), n = norm(t);
      const gruppen = q.stichworte || [];
      const max = q.punkte || gruppen.length || 1;
      const treffer = gruppen.filter(g => g.some(w => n.includes(norm(w)))).length;
      /* Versteckte Mindestlänge: reine Stichwort-Listen geben weniger Punkte (wird den Kindern nicht angezeigt) */
      const mw = (q.muster || '').split(/\s+/).filter(Boolean).length;
      const minW = q.minWoerter ?? (mw >= 12 ? Math.min(15, Math.max(10, Math.round(mw * 0.5))) : Math.max(4, mw - 3));
      const nW = t ? t.split(/\s+/).filter(Boolean).length : 0, faktor = Math.min(1, nW / minW);
      const roh = gruppen.length ? treffer / gruppen.length * max : 0;
      return { punkte: Math.min(max, Math.round(roh * faktor * 2) / 2), max, antwort: t || '–', loesung: q.muster, offen: true, zuKurz: t && faktor < 1 };
    }
  }
};


/* ---------- Hilfsfunktionen für Netze ---------- */
function netzKomponenten(ids, kanten) {
  const v = Object.fromEntries(ids.map(i => [i, i])), f = x => v[x] === x ? x : (v[x] = f(v[x]));
  kanten.forEach(([a, b]) => { v[f(a)] = f(b); });
  return new Map(ids.map(i => [i, f(i)]));
}
function NETZ_LOESUNG(q) {
  const ids = q.knoten.map(k => k.id), E = q.kanten.map((e, k) => ({ a: e[0], b: e[1], c: e[2] ?? 1, k }));
  if (q.modus === 'baum') {   /* Algorithmus von Prim */
    const drin = new Set([q.start || ids[0]]), out = [];
    while (drin.size < ids.length) { const kand = E.filter(e => drin.has(e.a) !== drin.has(e.b)).sort((x, y) => x.c - y.c || x.k - y.k)[0]; if (!kand) break; out.push(kand.k); drin.add(kand.a); drin.add(kand.b); }
    return out;
  }
  if (q.modus === 'schnitt') {   /* kleinste Zahl von Verbindungen, die man kappen muss */
    const trennt = set => { const komp = netzKomponenten(ids, q.kanten.filter((_, k) => !set.has(k))); return q.gruppeA.every(a => q.gruppeB.every(b => komp.get(a) !== komp.get(b))); };
    const n = E.length;
    for (let gr = 1; gr <= Math.min(5, n); gr++) { const idx = Array.from({ length: gr }, (_, i) => i);
      while (true) { if (trennt(new Set(idx))) return [...idx];
        let i = gr - 1; while (i >= 0 && idx[i] === n - gr + i) i--; if (i < 0) break; idx[i]++; for (let j = i + 1; j < gr; j++) idx[j] = idx[j - 1] + 1; } }
    return [];
  }
  /* Weg: kürzeste Wege über die Zwischenstationen, gesperrte Knoten meiden */
  const gesp = new Set(q.gesperrt || []), ok = E.filter(e => !gesp.has(e.a) && !gesp.has(e.b));
  const bfs = (s, z) => { const vor = { [s]: null }, Q = [s]; while (Q.length) { const x = Q.shift(); if (x === z) break; for (const e of ok) { const y = e.a === x ? e.b : e.b === x ? e.a : null; if (y != null && !(y in vor)) { vor[y] = e.k; Q.push(y); } } }
    const weg = []; let x = z; while (vor[x] != null) { const e = E[vor[x]]; weg.push(e.k); x = e.a === x ? e.b : e.a; } return weg.reverse(); };
  const punkte = [q.start, ...(q.via || []), q.ziel], out = [];
  for (let i = 0; i < punkte.length - 1; i++) out.push(...bfs(punkte[i], punkte[i + 1]));
  return [...new Set(out)];
}

/* ---------- Klimadiagramme ---------- */
const MONATE = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const MONATSNAMEN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
function klimaSkala(d) {
  // Walter-Lieth: 10 °C entspricht 20 mm. Über 100 mm wird gestaucht, wenn die Werte sehr gross sind.
  const nMax = Math.max(...(d.n || [0]).filter(v => v != null), d.nMax || 0);
  const stauchen = nMax > 200;
  const mmZuU = m => stauchen && m > 100 ? 50 + (m - 100) / 20 : m / 2;
  const uZuMm = u => stauchen && u > 50 ? 100 + (u - 50) * 20 : u * 2;
  const tMin = Math.min(-10, Math.floor(Math.min(...(d.t || [0]).filter(v => v != null), d.tMin ?? 0) / 10) * 10);
  const yMax = stauchen ? 50 + Math.ceil((nMax - 100) / 100) * 5 : Math.max(40, Math.ceil(mmZuU(nMax) / 10) * 10);
  return { mmZuU, uZuMm, tMin, yMax, stauchen };
}
function klimaSvg(d, opt = {}) {
  const W = 560, H = 340, L = 46, R = 50, T = 46, B = 30, PW = W - L - R, PH = H - T - B;
  const sk = klimaSkala(d), cw = PW / 12;
  const Y = u => T + (sk.yMax - u) / (sk.yMax - sk.tMin) * PH;
  const t = d.t || [], n = d.n || [];
  const voll = t.length === 12 && t.every(v => v != null) && n.length === 12 && n.every(v => v != null);
  const mittel = voll ? (t.reduce((a, b) => a + b, 0) / 12).toFixed(1) : null, summe = voll ? Math.round(n.reduce((a, b) => a + b, 0)) : null;
  let g = '';
  for (let u = sk.tMin; u <= sk.yMax; u += 10) {
    g += `<line x1="${L}" x2="${L + PW}" y1="${Y(u)}" y2="${Y(u)}" class="kd-gitter${u === 0 ? ' null' : ''}"/>`;
    if (u <= 40) g += `<text x="${L - 6}" y="${Y(u) + 4}" class="kd-tl">${u}</text>`;
    if (u >= 0) g += `<text x="${L + PW + 6}" y="${Y(u) + 4}" class="kd-nl">${Math.round(sk.uZuMm(u))}</text>`;
  }
  if (sk.stauchen) g += `<line x1="${L}" x2="${L + PW}" y1="${Y(50)}" y2="${Y(50)}" class="kd-stauch"/>`;
  MONATE.forEach((m, i) => { g += `<text x="${L + cw * i + cw / 2}" y="${H - 10}" class="kd-m">${m}</text>`; });
  const bars = n.map((v, i) => v == null ? '' : `<rect x="${L + cw * i + cw * 0.15}" y="${Y(sk.mmZuU(v))}" width="${cw * 0.7}" height="${Math.max(0, Y(0) - Y(sk.mmZuU(v)))}" class="kd-bar${opt.loesung ? ' loes' : ''}"/>`).join('');
  const pts = t.map((v, i) => v == null ? null : [L + cw * i + cw / 2, Y(v)]);
  const linie = pts.filter(Boolean).length > 1 ? `<polyline points="${pts.filter(Boolean).map(p => p.join(',')).join(' ')}" class="kd-linie${opt.loesung ? ' loes' : ''}"/>` : '';
  const punkte = pts.map(p => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="4" class="kd-pt${opt.loesung ? ' loes' : ''}"/>` : '').join('');
  const kopf = opt.ohneKopf ? '' : `<text x="${L}" y="18" class="kd-titel">${esc(d.ort || 'Klimadiagramm')}${d.hoehe != null ? `, ${esc(d.hoehe)} m ü. M.` : ''}</text>
    <text x="${L}" y="36" class="kd-sub">${mittel != null ? `Ø ${mittel} °C · ${summe} mm pro Jahr` : ''}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="kd-svg" role="img" aria-label="Klimadiagramm ${esc(d.ort || '')}">
    ${kopf}<text x="${L - 6}" y="${T - 8}" class="kd-tl kd-ach">°C</text><text x="${L + PW + 6}" y="${T - 8}" class="kd-nl kd-ach">mm</text>
    ${g}<g class="kd-bars">${bars}</g>${linie}${punkte}${opt.extra || ''}
    <rect x="${L}" y="${T}" width="${PW}" height="${PH}" class="kd-rahmen"/></svg>`;
}

/* ---------- Kommas setzen: {,} = Komma fehlt, {+} = richtiges Komma steht schon, {-} = falsches Komma steht schon ---------- */
function kommaTeile(text) {
  const w = text.split(/\s+/).filter(Boolean).map(t => { const m = t.match(/\{([,+-])\}$/); return { t: m ? t.slice(0, -3) : t, soll: m ? m[1] !== '-' : false, start: m ? m[1] !== ',' : false }; });
  return w;
}
TYPEN.komma = {
  html(q) {
    const w = kommaTeile(q.text);
    return `<p class="km">${w.map((x, i) => `<span class="km-w">${esc(x.t)}</span>${i < w.length - 1 && !/[.!?:]$/.test(x.t) ? `<button type="button" class="km-l" data-k="${i}" aria-pressed="${x.start}" aria-label="Komma nach «${esc(x.t)}»"><span>,</span></button>` : ''}`).join(' ')}</p>`;
  },
  bind(el) { el.querySelectorAll('.km-l').forEach(b => b.onclick = () => { if (el.querySelector('.km').dataset.fertig) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }); },
  check(q, el) {
    const w = kommaTeile(q.text); el.querySelector('.km').dataset.fertig = '1';
    let gut = 0, extra = 0, max = 0; const fehl = [];
    el.querySelectorAll('.km-l').forEach(b => {
      const x = w[+b.dataset.k], an = b.getAttribute('aria-pressed') === 'true', wichtig = x.soll || x.start;
      if (wichtig) max++;
      if (an === x.soll) { if (wichtig) { gut++; if (an) b.classList.add('ok'); else b.classList.add('weg'); } }
      else if (x.soll) { if (LSG_ZEIGEN) b.classList.add('fehlt'); fehl.push(`Komma fehlt nach «${x.t}»`); }
      else { b.classList.add('falsch'); if (!x.start) extra++; fehl.push(`kein Komma nach «${x.t}»`); }
    });
    const loesung = w.map((x, i) => x.t + (x.soll ? ',' : '')).join(' ');
    return { punkte: Math.max(0, gut - extra), max: max || 1, antwort: fehl.length ? fehl.join(' · ') : 'alle Kommas richtig', loesung };
  }
};

/* ---------- YouTube-Videos direkt auf der Seite (eingebettet, datensparsam über youtube-nocookie) ---------- */
const YT_ID = url => { const m = String(url || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/); return m ? m[1] : null; };
const ytSrc = (id, start = 0, auto = false, ende = 0) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1', ...(start ? { start: String(start) } : {}), ...(ende ? { end: String(ende) } : {}), ...(auto ? { autoplay: '1' } : {}) })}`;
/* In der Vorschau auf claude.ai sind eingebettete fremde Inhalte gesperrt – dort erscheint statt des Players ein Link */
const YT_EINBETTEN = !/claude|anthropic/i.test(location.hostname);
function ytEmbed(id, { titel = 'Video', start = 0, ende = 0 } = {}) {
  if (!YT_EINBETTEN) return `<a class="yt-ersatz" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}${start ? `&t=${start}s` : ''}" target="_blank" rel="noopener"><span class="m-vid-play">▶</span><span><b>${esc(titel)}</b><span class="small">Video auf YouTube öffnen${ende ? ` · bis ${Math.floor(ende / 60)}:${String(ende % 60).padStart(2, '0')} schauen` : ''}</span><span class="small yt-ersatz-info">In der Vorschau auf claude.ai können Videos nicht eingebettet werden. Auf der Plattform (GitHub Pages) erscheinen sie direkt hier.</span></span></a>`;
  return `<div class="yt" data-ende="${ende || ''}"><iframe src="${ytSrc(id, start, false, ende)}" title="${esc(titel)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <p class="small yt-alt">Video lädt nicht? <a href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}${start ? `&t=${start}s` : ''}" target="_blank" rel="noopener">Auf YouTube öffnen</a></p>`;
}
/* Kapitelknöpfe: springen im eingebetteten Video an die richtige Stelle */
document.addEventListener('click', e => { const b = e.target.closest('[data-yt-sprung]'); if (!b) return; e.preventDefault();
  const box = b.closest('.yt-gruppe'), f = box?.querySelector('.yt iframe');
  if (!f) { window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(b.dataset.ytId)}&t=${b.dataset.ytSprung}s`, '_blank', 'noopener'); return; }
  f.src = ytSrc(b.dataset.ytId, +b.dataset.ytSprung, true, +(f.closest('.yt').dataset.ende || 0)); f.closest('.yt').scrollIntoView({ behavior: 'smooth', block: 'center' }); });

/* Rechentabelle: viele kurze Rechnungen, jede Zeile gibt einen Punkt. ▢ in der Rechnung = Platz für das Eingabefeld */
const reWert = v => { const t = String(v).trim().replace(/['’\s ]/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
  const m = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); if (m) return +m[2] ? +m[1] / +m[2] : NaN;
  return /^-?\d*\.?\d+$/.test(t) ? +t : NaN; };
const reAnz = z => z.a ?? String(+z.w.toFixed(6)).replace('.', ',');
TYPEN.rechnen = {
  html(q) {
    return `<div class="re-tab">${q.zeilen.map((z, k) => { const [vor, nach = ''] = String(z.f).split('▢');
      return `<label class="re-z"><span class="re-f">${vor}</span><input class="re-ein" data-k="${k}" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Ergebnis ${k + 1}">${nach ? `<span class="re-f">${nach}</span>` : ''}</label>`; }).join('')}</div>`;
  },
  check(q, el) {
    let p = 0; const ant = [], falsch = [];
    el.querySelectorAll('.re-ein').forEach((f, k) => { const z = q.zeilen[k], v = reWert(f.value), ok = !isNaN(v) && Math.abs(v - z.w) < 1e-6;
      if (ok) p++; else falsch.push(`${plain(String(z.f).replace('▢', '…'))} ${String(z.f).includes('▢') ? '→ ' : ''}${reAnz(z)}`);
      f.classList.remove('gut', 'falsch'); f.classList.add(ok ? 'gut' : 'falsch'); ant.push(f.value.trim() || '–'); });
    return { punkte: p, max: q.zeilen.length, antwort: ant.join(' · '), loesung: falsch.length ? falsch.join('\n') : 'Alles richtig!' };
  }
};

/* ---------- Terme: Eingabe auswerten und vergleichen ----------
   Erlaubt: Zahlen (auch mit Komma), Variablen (ein Buchstabe), + − · * : / ( ) und «3x», «2(x + 1)». */
function termParse(src) {
  const t = String(src).replace(/[−–]/g, '-').replace(/[·×*]/g, '*').replace(/:/g, '/').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '');
  if (!t || /[^0-9a-z.+\-*/()^]/i.test(t)) return null;
  let i = 0;
  const peek = () => t[i], eat = c => t[i] === c ? (i++, true) : false;
  function prim() {
    if (eat('(')) { const e = sum(); if (!eat(')')) throw 0; return e; }
    if (eat('-')) { const e = factor(); return v => -e(v); }
    if (eat('+')) return factor();
    let m = t.slice(i).match(/^\d+(\.\d+)?|^\.\d+/); if (m) { i += m[0].length; const n = +m[0]; return () => n; }
    m = t.slice(i).match(/^[a-z]/i); if (m) { i++; const k = m[0].toLowerCase(); return v => v[k]; }
    throw 0;
  }
  function pot() { const b = prim(); if (eat('^')) { const m = t.slice(i).match(/^\d/); if (!m) throw 0; i++; const n = +m[0]; return v => b(v) ** n; } return b; }
  function factor() { let e = pot(); while (i < t.length && /[a-z(0-9.]/i.test(peek()) ) { const l = e, r = pot(); e = v => l(v) * r(v); } return e; }
  function prod() { let e = factor(); for (;;) { if (eat('*')) { const l = e, r = factor(); e = v => l(v) * r(v); } else if (eat('/')) { const l = e, r = factor(); e = v => l(v) / r(v); } else return e; } }
  function sum() { let e = prod(); for (;;) { if (eat('+')) { const l = e, r = prod(); e = v => l(v) + r(v); } else if (peek() === '-') { i++; const l = e, r = prod(); e = v => l(v) - r(v); } else return e; } }
  try { const e = sum(); return i === t.length ? e : null; } catch (x) { return null; }
}
const TERM_PROBE = [{}, {}, {}].map((_, k) => Object.fromEntries('abcdefghijklmnopqrstuvwxyz'.split('').map((c, j) => [c, 1.37 + k * 2.71 + j * 0.53 + (k === 1 ? -9.1 : 0)])));
const termGleich = (ein, soll) => { const a = termParse(ein), b = termParse(soll); if (!a || !b) return false; return TERM_PROBE.every(v => Math.abs(a(v) - b(v)) < 1e-6 * Math.max(1, Math.abs(b(v)))); };
/* Form prüfen: 'summe' = vollständig vereinfacht ohne Klammern, 'faktor' = ausgeklammert k(…) */
const termMonome = t => { const s = String(t).replace(/[−–]/g, '-').replace(/[·×*]/g, '').replace(/\s+/g, '').replace(/,/g, '.'); if (/[()]/.test(s)) return null;
  const teile = s.replace(/^-/, '').split(/[+-]/); if (teile.some(x => !/^(\d+(\.\d+)?)?([a-z][²³]?)*$/i.test(x) || !x)) return null; return teile.map(x => x.replace(/^[\d.]+/, '').toLowerCase().split(/(?=[a-z])/).sort().join('') || '#'); };
const termForm = (ein, form, k) => {
  if (!form) return true;
  if (form === 'summe') { const m = termMonome(ein); return !!m && new Set(m).size === m.length; }
  if (form === 'faktor') { const s = String(ein).replace(/[−–]/g, '-').replace(/\s+/g, ''); const m = s.match(/^(-?\d+(?:[.,]\d+)?)[·*]?\((.+)\)$/); return !!m && termForm(m[2], 'summe') && (k == null || Math.abs(parseFloat(m[1].replace(',', '.'))) === Math.abs(k)); }
  return true;
};
TYPEN.term = {
  html(q) {
    return `<div class="re-tab te-tab">${q.zeilen.map((z, k) => `<label class="re-z te-z"><span class="re-f">${String(z.f)}</span><input class="re-ein te-ein" data-k="${k}" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Term ${k + 1}"></label>`).join('')}</div>
      <p class="small te-hilfe">Schreibe zum Beispiel <b>7x − 5</b>, <b>3a + 2b</b> oder <b>4(2x + 3)</b>. Mal-Punkt nicht nötig.</p>`;
  },
  check(q, el) {
    let p = 0; const ant = [], falsch = [];
    el.querySelectorAll('.te-ein').forEach((f, k) => { const z = q.zeilen[k], v = f.value.trim(), ok = !!v && termGleich(v, z.w) && termForm(v, z.form, z.k);
      if (ok) p++; else falsch.push(`${plain(z.f)} ${z.w}${v && termGleich(v, z.w) && !termForm(v, z.form, z.k) ? ' (dein Term stimmt, ist aber noch nicht fertig ' + (z.form === 'faktor' ? 'ausgeklammert' : 'vereinfacht') + ')' : ''}`);
      f.classList.remove('gut', 'falsch'); f.classList.add(ok ? 'gut' : 'falsch'); ant.push(v || '–'); });
    return { punkte: p, max: q.zeilen.length, antwort: ant.join(' · '), loesung: falsch.length ? falsch.join('\n') : 'Alles richtig!' };
  }
};
/* ---------- Rechenmauer: Jeder Stein ist die Summe der zwei Steine darunter ----------
   mauer: Reihen von unten nach oben (Zahlen oder Terme als Text), offen: ['r-c', …] = leere Steine */
TYPEN.mauer = {
  html(q) {
    const offen = new Set(q.offen), anz = v => typeof v === 'number' ? String(v).replace('-', '−').replace('.', ',') : esc(v);
    return `<div class="ma-mauer" role="group" aria-label="Rechenmauer">${q.mauer.map((reihe, r) => `<div class="ma-reihe">${reihe.map((v, c) => offen.has(`${r}-${c}`)
      ? `<input class="ma-st ma-ein" data-rc="${r}-${c}" autocomplete="off" spellcheck="false" ${typeof v === 'number' ? 'inputmode="decimal"' : ''} aria-label="Stein Reihe ${r + 1}, Nr. ${c + 1}">`
      : `<span class="ma-st">${anz(v)}</span>`).join('')}</div>`).reverse().join('')}</div>`;
  },
  check(q, el) {
    let p = 0; const ant = [], falsch = [];
    el.querySelectorAll('.ma-ein').forEach(f => { const [r, c] = f.dataset.rc.split('-').map(Number), soll = q.mauer[r][c], v = f.value.trim();
      const ok = typeof soll === 'number' ? Math.abs(reWert(v) - soll) < 1e-6 : (!!v && termGleich(v, soll));
      if (ok) p++; else falsch.push(String(soll).replace('-', '−'));
      f.classList.remove('gut', 'falsch'); f.classList.add(ok ? 'gut' : 'falsch'); ant.push(v || '–'); });
    return { punkte: p, max: q.offen.length, antwort: ant.join(' · '), loesung: falsch.length ? 'Richtig wären: ' + falsch.join(' · ') : 'Alles richtig!' };
  }
};

/* ---------- Zeichnen auf Karopapier: eine Figur an einer Achse spiegeln ----------
   figur: Eckpunkte [[x, y], …] in Häuschen (x nach rechts, y nach unten), achse: [x1, y1, x2, y2] */
const zgSpiegel = (q) => { const [x1, y1, x2, y2] = q.achse, dx = x2 - x1, dy = y2 - y1, n = dx * dx + dy * dy;
  return q.figur.map(([x, y]) => { const t = ((x - x1) * dx + (y - y1) * dy) / n, px = x1 + t * dx, py = y1 + t * dy; return [Math.round(2 * px - x), Math.round(2 * py - y)]; }); };
const ZG_S = 28;
function zgSvg(q, pkt, loesung) {
  const s = ZG_S, W = q.cols * s + 20, H = q.rows * s + 20, X = x => 10 + x * s, Y = y => 10 + y * s, P = l => l.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
  let o = '';
  for (let c = 0; c <= q.cols; c++) o += `<path d="M${X(c)} ${Y(0)}V${Y(q.rows)}" stroke="#dcd6c8"/>`;
  for (let r = 0; r <= q.rows; r++) o += `<path d="M${X(0)} ${Y(r)}H${X(q.cols)}" stroke="#dcd6c8"/>`;
  o += `<polygon points="${P(q.figur)}" fill="rgba(59,111,216,.25)" stroke="#3b6fd8" stroke-width="2.5"/>`;
  const [a, b, c, d] = q.achse, ex = (c - a), ey = (d - b), k = 40;
  o += `<path d="M${X(a - ex * k)} ${Y(b - ey * k)}L${X(c + ex * k)} ${Y(d + ey * k)}" stroke="#d42a1f" stroke-width="2.5" stroke-dasharray="10 5"/>`;
  if (loesung) o += `<polygon points="${P(loesung)}" fill="rgba(63,154,82,.18)" stroke="#3f9a52" stroke-width="2.5" stroke-dasharray="6 4"/>`;
  if (pkt && pkt.length) { o += pkt.length > 2 ? `<polygon points="${P(pkt)}" fill="rgba(224,168,0,.25)" stroke="#b88a00" stroke-width="3"/>` : `<polyline points="${P(pkt)}" fill="none" stroke="#b88a00" stroke-width="3"/>`;
    o += pkt.map(([x, y], i) => `<circle cx="${X(x)}" cy="${Y(y)}" r="${i ? 5 : 6.5}" fill="#e0a800" stroke="#111" stroke-width="1.5"/>`).join(''); }
  return `<svg class="zg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Karopapier mit Figur und Spiegelachse"><rect width="${W}" height="${H}" rx="8" fill="#fffdf6"/><defs><clipPath id="zgc${q.cols}x${q.rows}"><rect x="10" y="10" width="${q.cols * s}" height="${q.rows * s}"/></clipPath></defs><g clip-path="url(#zgc${q.cols}x${q.rows})">${o}</g></svg>`;
}
TYPEN.spiegeln = {
  html(q) {
    return `<div class="zg" data-pkt="[]"><p class="small">Klicke auf die Gitterpunkte, um die Ecken der gespiegelten Figur zu setzen. Die Ecken werden der Reihe nach verbunden.</p>
      <div class="zg-flaeche">${zgSvg(q, [])}</div>
      <div class="row zg-knoepfe"><button type="button" class="btn ghost sm zg-zurueck">↶ Letzte Ecke löschen</button><button type="button" class="btn ghost sm zg-leeren">Alles löschen</button><span class="small zg-n">0 Ecken gesetzt</span></div></div>`;
  },
  bind(el, q) {
    const box = el.querySelector('.zg'), fl = el.querySelector('.zg-flaeche');
    const get = () => JSON.parse(box.dataset.pkt || '[]'), set = p => { box.dataset.pkt = JSON.stringify(p); fl.innerHTML = zgSvg(q, p); el.querySelector('.zg-n').textContent = `${p.length} ${p.length === 1 ? 'Ecke' : 'Ecken'} gesetzt`; };
    fl.addEventListener('click', ev => {
      const svg = fl.querySelector('svg'); if (!svg || box.classList.contains('fertig')) return; const r = svg.getBoundingClientRect(), W = q.cols * ZG_S + 20, H = q.rows * ZG_S + 20;
      const x = Math.round(((ev.clientX - r.left) / r.width * W - 10) / ZG_S), y = Math.round(((ev.clientY - r.top) / r.height * H - 10) / ZG_S);
      if (x < 0 || y < 0 || x > q.cols || y > q.rows) return;
      const p = get(); if (p.some(([a, b]) => a === x && b === y)) return; p.push([x, y]); set(p);
    });
    el.querySelector('.zg-zurueck').onclick = () => { if (box.classList.contains('fertig')) return; const p = get(); p.pop(); set(p); };
    el.querySelector('.zg-leeren').onclick = () => { if (!box.classList.contains('fertig')) set([]); };
  },
  check(q, el) {
    const box = el.querySelector('.zg'), p = JSON.parse(box.dataset.pkt || '[]'), soll = zgSpiegel(q), key = ([x, y]) => x + '|' + y, S = new Set(soll.map(key));
    const gut = p.filter(x => S.has(key(x))).length, falsch = p.length - gut, punkte = Math.max(0, gut - falsch);
    el.querySelector('.zg-flaeche').innerHTML = zgSvg(q, p, soll);
    return { punkte, max: soll.length, antwort: p.map(([x, y]) => `(${x}|${y})`).join(' ') || '–', loesung: punkte === soll.length ? 'Alles richtig!' : 'Die richtige Figur ist grün gestrichelt eingezeichnet. Jede Ecke hat auf der anderen Seite der Achse den gleichen Abstand zur Achse.' };
  }
};
/* ---------- Diagramm zeichnen: Balken- oder Liniendiagramm ----------
   art: 'balken' | 'linie', kategorien, werte (Lösung), max, schritt (Beschriftung), raster (Einrasten), einheit, titel */
function dgSvg(q, w, mitLoesung) {
  const W = 560, H = 320, L = 56, R = 16, T = 40, B = 44, PW = W - L - R, PH = H - T - B, n = q.kategorien.length, cw = PW / n, Y = v => T + PH - v / q.max * PH;
  let o = q.titel ? `<text x="${L}" y="22" style="font:700 14px Inter,Arial,sans-serif">${esc(q.titel)}</text>` : '';
  const fein = q.raster || q.schritt;
  for (let v = 0; v <= q.max + 1e-9; v += fein) { const haupt = Math.abs(v / q.schritt - Math.round(v / q.schritt)) < 1e-9; o += `<path d="M${L} ${Y(v)}H${L + PW}" stroke="${haupt ? '#d8d2c4' : '#efebe2'}"/>${haupt ? `<text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" style="font:12px Inter,Arial,sans-serif;fill:#555">${String(+v.toFixed(2)).replace('.', ',')}</text>` : ''}`; }
  q.kategorien.forEach((k, i) => { o += `<text x="${L + cw * (i + .5)}" y="${T + PH + 18}" text-anchor="middle" style="font:12px Inter,Arial,sans-serif">${esc(k)}</text>`; });
  o += `<path d="M${L} ${T - 6}V${T + PH}H${L + PW}" stroke="#111" stroke-width="2" fill="none"/>${q.einheit ? `<text x="8" y="${T - 14}" style="font:12px Inter,Arial,sans-serif;fill:#555">${esc(q.einheit)}</text>` : ''}${q.xTitel ? `<text x="${L + PW}" y="${H - 6}" text-anchor="end" style="font:12px Inter,Arial,sans-serif;fill:#555">${esc(q.xTitel)}</text>` : ''}`;
  const zeichne = (werte, farbe, stil) => { if (q.art === 'balken') return werte.map((v, i) => v == null ? '' : `<rect x="${L + cw * i + cw * .2}" y="${Y(v)}" width="${cw * .6}" height="${Y(0) - Y(v)}" fill="${stil ? 'none' : farbe}" ${stil ? `stroke="${farbe}" stroke-width="2.5" stroke-dasharray="6 4"` : 'opacity=".85"'}/>`).join('');
    const pts = werte.map((v, i) => v == null ? null : [L + cw * (i + .5), Y(v)]); let s = '';
    for (let i = 1; i < pts.length; i++) if (pts[i] && pts[i - 1]) s += `<path d="M${pts[i - 1].join(' ')}L${pts[i].join(' ')}" stroke="${farbe}" stroke-width="2.5" ${stil ? 'stroke-dasharray="6 4"' : ''}/>`;
    return s + pts.map(p => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${stil ? '#fff' : farbe}" stroke="${farbe}" stroke-width="2"/>` : '').join(''); };
  o += zeichne(w, q.art === 'balken' ? '#3b6fd8' : '#d42a1f');
  if (mitLoesung) o += zeichne(q.werte, '#3f9a52', true);
  return `<svg class="dg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${q.art === 'balken' ? 'Balkendiagramm' : 'Liniendiagramm'} zum Zeichnen"><rect width="${W}" height="${H}" rx="8" fill="#fffdf6"/>${o}<rect class="dg-fang" x="${L}" y="${T - 8}" width="${PW}" height="${PH + 8}" fill="transparent"/></svg>`;
}
TYPEN.diagramm = {
  html(q) {
    const leer = JSON.stringify(q.kategorien.map(() => null));
    return `<div class="dg" data-w='${leer}'>${q.tabelle === false ? '' : `<div class="scroll"><table class="tab-ueb dg-daten"><thead><tr><th>${esc(q.kopf?.[0] || '')}</th>${q.kategorien.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody><tr><th>${esc(q.kopf?.[1] || q.einheit || '')}</th>${q.werte.map(v => `<td>${String(v).replace('.', ',')}</td>`).join('')}</tr></tbody></table></div>`}
      <p class="small">${q.art === 'balken' ? 'Klicke in jeder Spalte auf die richtige Höhe. Der Balken wächst bis dorthin.' : 'Klicke in jeder Spalte auf die richtige Höhe. Die Punkte werden zu einer Linie verbunden.'} Ein neuer Klick in der gleichen Spalte ändert den Wert.</p>
      <div class="dg-flaeche">${dgSvg(q, q.kategorien.map(() => null))}</div>
      <div class="row"><button type="button" class="btn ghost sm dg-leeren">Alles löschen</button><span class="small dg-n"></span></div></div>`;
  },
  bind(el, q) {
    const box = el.querySelector('.dg'), fl = el.querySelector('.dg-flaeche'), fein = q.raster || q.schritt;
    const get = () => JSON.parse(box.dataset.w), set = w => { box.dataset.w = JSON.stringify(w); fl.innerHTML = dgSvg(q, w); const n = w.filter(v => v != null).length; el.querySelector('.dg-n').textContent = `${n} von ${w.length} Werten gesetzt`; };
    const setzen = ev => {
      if (box.classList.contains('fertig')) return;
      const svg = fl.querySelector('svg'), r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 560, y = (ev.clientY - r.top) / r.height * 320;
      const L = 56, T = 40, PW = 560 - 56 - 16, PH = 320 - 40 - 44, i = Math.floor((x - L) / (PW / q.kategorien.length));
      if (i < 0 || i >= q.kategorien.length || y < T - 10 || y > T + PH + 6) return;
      const v = Math.max(0, Math.min(q.max, Math.round((T + PH - y) / PH * q.max / fein) * fein));
      const w = get(); w[i] = +v.toFixed(4); set(w);
    };
    fl.addEventListener('click', setzen);
    el.querySelector('.dg-leeren').onclick = () => { if (!box.classList.contains('fertig')) set(q.kategorien.map(() => null)); };
    set(get());
  },
  check(q, el) {
    const w = JSON.parse(el.querySelector('.dg').dataset.w), fein = q.raster || q.schritt;
    let p = 0; w.forEach((v, i) => { if (v != null && Math.abs(v - q.werte[i]) < fein / 2) p++; });
    el.querySelector('.dg-flaeche').innerHTML = dgSvg(q, w, true);
    return { punkte: p, max: q.werte.length, antwort: w.map(v => v == null ? '–' : String(v)).join(' · '), loesung: p === q.werte.length ? 'Alles richtig!' : 'Die richtigen Werte sind grün gestrichelt eingezeichnet: ' + q.kategorien.map((k, i) => `${k}: ${q.werte[i]}`).join(' · ') };
  }
};

TYPEN.diktat = {
  html(q, i) {
    return `<div class="dk"><div class="dk-steuer"><button type="button" class="btn sm dk-play">${ICON_PLAY}<span>Satz anhören</span></button><button type="button" class="btn ghost sm dk-langsam">Langsam in Teilen</button><span class="small dk-n">noch nicht gehört</span></div>
      <textarea class="dk-ein" rows="2" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Satz ${i + 1} schreiben" placeholder="${q.sprache === 'en' ? 'Write what you hear …' : 'Schreibe hier, was du hörst …'}"></textarea></div>`;
  },
  bind(el, q) {
    let n = 0, stopp = () => {};
    const info = el.querySelector('.dk-n'), play = el.querySelector('.dk-play'), lang = el.querySelector('.dk-langsam');
    const ende = () => { play.classList.remove('an'); lang.classList.remove('an'); };
    const los = (btn, teile, rate, pause) => {
      const an = btn.classList.contains('an'); stopp(); ende(); if (an) return;
      btn.classList.add('an'); n++; info.textContent = `${n}× gehört`;
      stopp = vorlesen(teile, q.sprache || 'de', { rate, pause, fertig: okay => { ende(); if (okay === false) info.textContent = 'Vorlesen ist auf diesem Gerät nicht möglich.'; } });
    };
    play.onclick = () => los(play, [satzText(q.satz)], q.tempo || 0.9, 0);
    lang.onclick = () => los(lang, dkTeile(q.satz), Math.min(0.8, (q.tempo || 0.9) - 0.1), 1400);
    el.querySelector('.dk-ein').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) e.preventDefault(); });
  },
  check(q, el) {
    const ist = el.querySelector('.dk-ein').value.trim(), v = dkVergleich(q.satz, ist, q.sprache || 'de');
    return { punkte: v.punkte, max: v.max, antwort: ist || '–', loesung: satzText(q.satz), diffHtml: v.html, fehler: v.fehler };
  }
};

function woerterKnoepfe(t, ziele) {
  return `<p class="fs">${t.split(/\s+/).filter(Boolean).map(w => {
    const m = w.match(/\u0001(\d+)\u0001/);
    const txt = m ? w.replace(m[0], ziele[+m[1]]) : w;
    return `<button type="button" class="fs-w" aria-pressed="false"${m ? ` data-f="${m[1]}"` : ''}>${esc(txt)}</button>`;
  }).join(' ')}</p>`;
}
function theorieHtml(th) {
  if (!th) return '';
  const block = b => typeof b === 'string' ? `<p>${fmt(b)}</p>`
    : b.liste ? `<ul>${b.liste.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`
    : b.tabelle ? `<div class="scroll"><table><thead><tr>${b.tabelle.kopf.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${b.tabelle.zeilen.map(z => `<tr>${z.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : b.merke ? `<p class="merke">${fmt(b.merke)}</p>` : '';
  return `<details class="theorie" open><summary><span class="small">Kurz erklärt</span><b>${fmt(th.titel)}</b></summary><div class="th-inhalt">${th.bloecke.map(block).join('')}</div></details>`;
}

/* ---------- Vorleser (Sprachausgabe des Browsers) ---------- */
function vorleser(box, aufgabe) {
  const synth = window.speechSynthesis;
  const saetze = [];
  aufgabe.text.forEach(([sp, t]) => (t.match(/[^.!?…]+[.!?…]+["»«“”)]*|[^.!?…]+$/g) || [t]).forEach(s => { s = s.trim(); if (s) saetze.push({ sp, t: s }); }));
  const woerter = saetze.reduce((a, s) => a + s.t.split(/\s+/).length, 0);
  let idx = 0, laeuft = false, tempo = 1, token = 0, stimmen = {};
  const SP = aufgabe.sprache || 'de';
  const st = { gehoert: 0 };
  if (!synth || !window.SpeechSynthesisUtterance) {
    box.innerHTML = '<div class="msg">Dieser Browser kann keine Texte vorlesen. Bitte verwende Chrome, Edge oder Safari.</div>';
    return st;
  }
  box.innerHTML = `<div class="player">
    <button type="button" class="pl-play" aria-label="Abspielen">${ICON_PLAY}</button>
    <div class="pl-mitte"><div class="pl-zeile"><b class="pl-wer">Bereit</b><span class="small pl-zeit"></span></div>
      <div class="pl-bar" aria-hidden="true"><i></i></div></div>
    <div class="pl-tools">
      <button type="button" class="btn ghost sm pl-zur" title="Einen Satz zurück">« Satz</button>
      <button type="button" class="btn ghost sm pl-neu" title="Von vorne">Von vorne</button>
      <label class="pl-tempo"><span class="small">Tempo</span><select><option value="0.8">langsam</option><option value="0.9">etwas langsamer</option><option value="1" selected>normal</option><option value="1.15">schneller</option></select></label>
    </div></div>
    <p class="small pl-info">Ca. ${Math.max(1, Math.round(woerter / 140))} Min. · ${Object.values(aufgabe.sprecher || {}).length > 1 ? 'Mehrere Stimmen · ' : ''}Lies zuerst die Fragen, dann hör zu. Du kannst den Text mehrmals anhören.</p>`;
  const $ = s => box.querySelector(s);
  const wahlStimmen = () => {
    const alle = synth.getVoices().filter(v => new RegExp('^' + SP, 'i').test(v.lang));
    const bevorzugt = SP === 'en' ? [/en-GB/i, /en-(US|AU|IE|CA)/i] : [/de-CH/i, /de-DE/i];
    const rang = v => (bevorzugt[0].test(v.lang) ? 0 : bevorzugt[1].test(v.lang) ? 1 : 2) + (/google|natural|neural|online|premium|enhanced/i.test(v.name) ? -0.5 : 0);
    alle.sort((a, b) => rang(a) - rang(b));
    const keys = Object.keys(aufgabe.sprecher || { A: '' });
    keys.forEach((k, n) => { stimmen[k] = { voice: alle.length ? alle[n % alle.length] : null, pitch: alle.length > n ? 1 : [1, 0.8, 1.2][n % 3] }; });
  };
  wahlStimmen();
  synth.onvoiceschanged = wahlStimmen;
  const anzeigen = () => {
    $('.pl-play').innerHTML = laeuft ? ICON_PAUSE : ICON_PLAY;
    $('.pl-play').setAttribute('aria-label', laeuft ? 'Pause' : 'Abspielen');
    $('.pl-bar i').style.width = `${Math.round(idx / saetze.length * 100)}%`;
    const wer = saetze[Math.min(idx, saetze.length - 1)].sp;
    $('.pl-wer').textContent = laeuft ? `Es spricht: ${(aufgabe.sprecher || {})[wer] || 'Sprecher'}` : idx === 0 ? (st.gehoert ? `${st.gehoert}× gehört – nochmals?` : 'Bereit') : 'Pausiert';
    $('.pl-zeit').textContent = `${idx}/${saetze.length} Sätze`;
  };
  const sprich = () => {
    const meins = ++token;
    if (idx >= saetze.length) { laeuft = false; idx = 0; st.gehoert++; anzeigen(); return; }
    const s = saetze[idx], u = new SpeechSynthesisUtterance(s.t), sv = stimmen[s.sp] || {};
    u.lang = sv.voice?.lang || (SP === 'en' ? 'en-GB' : 'de-DE'); if (sv.voice) u.voice = sv.voice; u.pitch = sv.pitch || 1; u.rate = tempo;
    u.onend = () => { if (meins !== token || !laeuft) return; idx++; anzeigen(); sprich(); };
    u.onerror = e => {
      if (meins !== token) return;
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        laeuft = false; anzeigen();
        $('.pl-wer').textContent = 'Vorlesen nicht möglich';
        $('.pl-info').textContent = `Dieses Gerät hat keine passende Vorlesestimme. Versuche es mit einem anderen Browser (Chrome, Edge, Safari) oder installiere in den Systemeinstellungen eine ${SP === 'en' ? 'englische' : 'deutsche'} Sprachausgabe.`;
      }
    };
    synth.speak(u);
  };
  const stopp = () => { laeuft = false; token++; synth.cancel(); anzeigen(); };
  const start = () => { synth.cancel(); laeuft = true; anzeigen(); sprich(); };
  $('.pl-play').onclick = () => laeuft ? stopp() : start();
  $('.pl-neu').onclick = () => { stopp(); idx = 0; start(); };
  $('.pl-zur').onclick = () => { const war = laeuft; stopp(); idx = Math.max(0, idx - 1); anzeigen(); if (war) start(); };
  $('.pl-tempo select').onchange = e => { tempo = +e.target.value; if (laeuft) { stopp(); start(); } };
  anzeigen();
  st.stopp = stopp;
  return st;
}
const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';

/* ---------- Diktat ----------
   Sätze stehen in window.ZOPAMP_DIKTAT[sprache][niveau]. {,} = Komma, das stehen darf, aber nicht muss.
   Vergleich Wort für Wort (mit Satzzeichen), danach werden die Fehler nach Fehlerarten eingeteilt. */
const satzText = s => String(s).replace(/\{,\}/g, ',');
const DK_PUNKT = /^[.,!?;:]$/;
function dkTokens(s) {
  return (String(s).replace(/[’‘`´]/g, "'").replace(/\{,\}/g, ' ⁣ ').match(/⁣|[\p{L}\p{N}]+(?:['\-][\p{L}\p{N}]+)*'?|[.,!?;:]/gu) || [])
    .map(t => t === '⁣' ? { t: ',', opt: true } : { t });
}
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length]; };
/* Britische und amerikanische Schreibweise gelten beide (colour/color, realise/realize …) */
const enNorm = w => w.toLowerCase().replace(/'$/, '').replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1').replace(/our(s|hood|ite|ites)?$/, 'or$1').replace(/tre(s)?$/, 'ter$1').replace(/practis/, 'practic').replace(/ll(ed|ing|er)$/, 'l$1').replace(/^mum(s)?$/, 'mom$1').replace(/^grey$/, 'gray');
const HOMOPHONE = [['their', 'there', "they're"], ['your', "you're"], ['its', "it's"], ['to', 'too', 'two'], ['where', 'were', 'wear', "we're"], ['than', 'then'], ['whose', "who's"], ['weather', 'whether'], ['know', 'no'], ['knew', 'new'], ['write', 'right'], ['hear', 'here'], ['buy', 'by', 'bye'], ['which', 'witch'], ['piece', 'peace'], ['our', 'are'], ['for', 'four'], ['one', 'won'], ['sea', 'see'], ['week', 'weak'], ['allowed', 'aloud'], ['passed', 'past'], ['quite', 'quiet'], ['lose', 'loose'], ['accept', 'except'], ['affect', 'effect']];
function dkKategorie(soll, ist, sp) {
  if (DK_PUNKT.test(soll) || DK_PUNKT.test(ist)) return soll === ',' || ist === ',' ? (sp === 'en' ? 'Comma' : 'Komma') : (sp === 'en' ? 'Punctuation' : 'Satzzeichen');
  const s = soll.toLowerCase(), i = ist.toLowerCase(), k = [];
  if (s === i) return sp === 'en' ? 'Capital letters' : 'Gross-/Kleinschreibung';
  if (soll[0] !== ist[0] && s[0] === i[0]) k.push(sp === 'en' ? 'Capital letters' : 'Gross-/Kleinschreibung');
  const gleich = f => f(s) === f(i);
  if (sp === 'en') {
    if (HOMOPHONE.some(g => g.includes(s) && g.includes(i))) k.push("Homophones (there/their …)");
    else if (gleich(x => x.replace(/'/g, ''))) k.push('Apostrophe');
    else if (gleich(x => x.replace(/(.)\1/g, '$1'))) k.push('Double letters');
    else if (gleich(x => x.replace(/ie|ei/g, 'I'))) k.push('ie / ei');
    else if (gleich(x => x.replace(/[aeiouy]/g, ''))) k.push('Vowels');
    else if (gleich(x => x.replace(/^(k|w|g)n/, 'n').replace(/^wr/, 'r').replace(/mb$/, 'm').replace(/gh/g, '').replace(/^h/, ''))) k.push('Silent letters');
    else k.push('Spelling');
    return [...new Set(k)].join(' · ');
  }
  if ((s === 'das' && i === 'dass') || (s === 'dass' && i === 'das')) k.push('das / dass');
  else if (['seit', 'seid'].includes(s) && ['seit', 'seid'].includes(i)) k.push('seit / seid');
  else if (['wider', 'wieder'].includes(s) && ['wider', 'wieder'].includes(i)) k.push('wider / wieder');
  else if (gleich(x => x.replace(/ss/g, 's'))) k.push('s / ss');
  else if (gleich(x => x.replace(/(.)\1/g, '$1'))) k.push('Doppelkonsonant');
  else if (gleich(x => x.replace(/ck/g, 'k').replace(/tz/g, 'z'))) k.push('ck / tz');
  else if (gleich(x => x.replace(/ie/g, 'i'))) k.push('ie / i');
  else if (gleich(x => x.replace(/([aeiouäöü])h/g, '$1'))) k.push('Dehnungs-h');
  else if (gleich(x => x.replace(/äu/g, 'eu').replace(/ä/g, 'e'))) k.push('ä / e, äu / eu');
  else if (gleich(x => x.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü'))) k.push('Umlaut');
  else if (gleich(x => x.replace(/[dt]/g, 't').replace(/[bp]/g, 'p').replace(/[gk]/g, 'k'))) k.push('d/t, b/p, g/k');
  else if (gleich(x => x.replace(/v/g, 'f').replace(/ph/g, 'f'))) k.push('v / f / ph');
  else if (gleich(x => x.replace(/th/g, 't').replace(/rh/g, 'r').replace(/y/g, 'ü'))) k.push('Fremdwort');
  else k.push('Rechtschreibung');
  return [...new Set(k)].join(' · ');
}
function dkVergleich(sollS, istS, sp = 'de') {
  const A = dkTokens(sollS), B = dkTokens(sp === 'de' ? istS.replace(/ß/g, 'ss') : istS);
  const opt = a => a.opt || (sp === 'en' && a.t === ',');
  const ok = (a, b) => a === b || (sp === 'en' && a[0] === b[0] && a.toLowerCase() !== b.toLowerCase() && enNorm(a) === enNorm(b));
  const cost = (a, b) => { if (ok(a, b)) return 0; if (DK_PUNKT.test(a) !== DK_PUNKT.test(b)) return 9; if (DK_PUNKT.test(a)) return 1;
    const al = a.toLowerCase(), bl = b.toLowerCase(); return al === bl || lev(al, bl) <= Math.max(1, Math.floor(al.length / 2.5)) ? 1 : 1.9; };
  const n = A.length, m = B.length, D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  const del = i => opt(A[i]) ? 0 : 1, ins = j => sp === 'en' && B[j].t === ',' ? 0 : 1;
  for (let i = 1; i <= n; i++) D[i][0] = D[i - 1][0] + del(i - 1);
  for (let j = 1; j <= m; j++) D[0][j] = D[0][j - 1] + ins(j - 1);
  /* Getrennt geschrieben (Sommer Lager) oder zusammengeschrieben (gehtnicht): zählt als ein Fehler */
  const L = t => t.toLowerCase(), wort = t => !DK_PUNKT.test(t);
  const split = (i, j) => j >= 2 && wort(B[j - 2].t) && wort(B[j - 1].t) && L(A[i - 1].t) === L(B[j - 2].t + B[j - 1].t);
  const join = (i, j) => i >= 2 && wort(A[i - 2].t) && wort(A[i - 1].t) && L(A[i - 2].t + A[i - 1].t) === L(B[j - 1].t);
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    D[i][j] = Math.min(D[i - 1][j - 1] + cost(A[i - 1].t, B[j - 1].t), D[i - 1][j] + del(i - 1), D[i][j - 1] + ins(j - 1));
    if (split(i, j)) D[i][j] = Math.min(D[i][j], D[i - 1][j - 2] + 1);
    if (join(i, j)) D[i][j] = Math.min(D[i][j], D[i - 2][j - 1] + 2);
  }
  const ops = []; let i = n, j = m;
  const GZ = sp === 'en' ? 'Spelling' : 'Getrennt-/Zusammenschreibung';
  while (i > 0 || j > 0) {
    if (i > 0 && j > 1 && split(i, j) && D[i][j] === D[i - 1][j - 2] + 1) { ops.push({ typ: 'sub', soll: A[i - 1], ist: B[j - 2].t + ' ' + B[j - 1].t, kat: GZ }); i--; j -= 2; }
    else if (i > 1 && j > 0 && join(i, j) && D[i][j] === D[i - 2][j - 1] + 2) { ops.push({ typ: 'sub', soll: A[i - 1], ist: '', kat: GZ }); ops.push({ typ: 'sub', soll: A[i - 2], ist: B[j - 1].t, kat: GZ }); i -= 2; j--; }
    else if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + cost(A[i - 1].t, B[j - 1].t)) { ops.push({ typ: ok(A[i - 1].t, B[j - 1].t) ? 'ok' : 'sub', soll: A[i - 1], ist: B[j - 1].t }); i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + del(i - 1)) { ops.push({ typ: opt(A[i - 1]) ? 'opt' : 'fehlt', soll: A[i - 1] }); i--; }
    else { ops.push({ typ: sp === 'en' && B[j - 1].t === ',' ? 'egal' : 'extra', ist: B[j - 1].t }); j--; }
  }
  ops.reverse();
  const fehler = [];
  /* Getrennt- und Zusammenschreibung erkennen: ein Wort zu viel oder zu wenig neben einem falschen Wort */
  for (let k = 0; k < ops.length - 1; k++) { const a = ops[k], b = ops[k + 1];
    if (a.typ === 'sub' && b.typ === 'fehlt' && (a.ist.toLowerCase() === (a.soll.t + b.soll.t).toLowerCase())) { a.kat = b.kat = sp === 'en' ? 'Spelling' : 'Getrennt-/Zusammenschreibung'; }
    if (a.typ === 'sub' && b.typ === 'extra' && (a.soll.t.toLowerCase() === (a.ist + b.ist).toLowerCase())) { a.kat = b.kat = sp === 'en' ? 'Spelling' : 'Getrennt-/Zusammenschreibung'; } }
  const W = sp === 'en' ? { fehlt: 'Missing word', extra: 'Extra word' } : { fehlt: 'Wort vergessen', extra: 'Wort zu viel' };
  let max = 0, f = 0;
  for (const o of ops) {
    if (o.typ === 'ok') { if (!opt(o.soll)) max++; continue; }
    if (o.typ === 'opt' || o.typ === 'egal') continue;
    if (o.typ === 'sub') { max++; f++; fehler.push({ kat: o.kat || dkKategorie(o.soll.t, o.ist, sp), soll: o.soll.t, ist: o.ist }); }
    else if (o.typ === 'fehlt') { max++; f++; fehler.push({ kat: o.kat || (DK_PUNKT.test(o.soll.t) ? dkKategorie(o.soll.t, '', sp) : W.fehlt), soll: o.soll.t, ist: '' }); }
    else { f++; fehler.push({ kat: o.kat || (DK_PUNKT.test(o.ist) ? dkKategorie('', o.ist, sp) : W.extra), soll: '', ist: o.ist }); }
  }
  const sp_ = t => DK_PUNKT.test(t) ? '' : ' ';
  const html = ops.map(o => o.typ === 'ok' ? `${sp_(o.soll.t)}<span class="dk-ok">${esc(o.soll.t)}</span>`
    : o.typ === 'opt' ? `${sp_(o.soll.t)}<span class="dk-opt" title="Komma freiwillig">${esc(o.soll.t)}</span>`
    : o.typ === 'egal' ? '' : o.typ === 'sub' ? `${sp_(o.soll.t)}<span class="dk-f" title="${esc(o.kat || dkKategorie(o.soll.t, o.ist, sp))}"><s>${esc(o.ist)}</s> <b>${esc(o.soll.t)}</b></span>`
    : o.typ === 'fehlt' ? `${sp_(o.soll.t)}<span class="dk-fehlt" title="${esc(W.fehlt)}">${esc(o.soll.t)}</span>`
    : `${sp_(o.ist)}<s class="dk-extra" title="${esc(W.extra)}">${esc(o.ist)}</s>`).join('').trim();
  return { punkte: Math.max(0, max - f), max: Math.max(1, max), fehler, html };
}
/* Satz in kleine Teile zerlegen (für langsames Diktieren) */
function dkTeile(s) {
  const out = [];
  satzText(s).split(/(?<=[,;:])\s+/).forEach(teil => { const w = teil.split(/\s+/); for (let k = 0; k < w.length; k += 4) { const st = w.slice(k, k + 4); if (w.length - k - 4 === 1) { st.push(w[k + 4]); k++; } out.push(st.join(' ')); } });
  return out;
}

/* ---------- Gestufte Hilfen (Tipps) ----------
   Jede Frage bekommt zwei Tipps. Stufe 1 = Denkanstoss, Stufe 2 = konkreter Hinweis.
   Eigene Tipps pro Frage: tipp: "Stufe 1" oder tipp: ["Stufe 1", "Stufe 2"]. Pro genutzter Stufe gibt es 25 % weniger Punkte. */
const TIPP_ABZUG = 0.25;
const STOPP = new Set('aber alle allem allen alles also auch auf aus bei beim bin bis dann darum dass dein deine dem den denn der des die dies diese diesem diesen dieser dir doch dort durch ein eine einem einen einer eines etwa euch für gegen hast hat hatte hier ihm ihn ihr ihre im in ist jede jeder jetzt kann kein keine man mehr mein mich mir mit nach nicht noch nur oder ohne schon sehr sein seine sich sie sind so über um und uns unter vom von vor war waren was weil welche welcher welches wenn wer werden wie wieder wird wir wo zu zum zur zwei drei text abschnitt frage antwort richtig falsch stimmt aussage aussagen the and that this with from they have what which there their about would into when your'.split(' '));
const stichw = t => norm(plain(t)).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !STOPP.has(w));
const loesungsText = q => {
  const s = [];
  if (q.optionen) s.push(...q.optionen.filter(richtig).map(ohneStern));
  if (q.aussagen) s.push(...q.aussagen.map(x => x[0]));
  if (q.text && q.typ === 'luecke') q.text.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (_, x, y) => { s.push(x ? x.split('/')[0] : ohneStern(y.split('|').find(richtig) || '')); });
  if (q.muster) s.push(q.muster);
  if (q.paare) s.push(...q.paare.map(p => p.join(' ')));
  if (q.items && q.typ === 'kategorie') s.push(...q.items.map(x => x[0]));
  if (q.items && q.typ === 'reihenfolge') s.push(...q.items);
  if (q.antwort != null && q.typ === 'zahl') s.push(String(q.antwort));
  return s.join(' ');
};
/* Welcher Abschnitt eines Lesetextes passt am besten zur Lösung? */
function passenderAbschnitt(q, lt) {
  const ziel = new Set(stichw(loesungsText(q))), frage = new Set(stichw(q.frage));
  let best = -1, punkte = 0;
  lt.absaetze.forEach((p, k) => { const w = new Set(stichw(p)); let s = 0; ziel.forEach(x => { if (w.has(x)) s += 2; }); frage.forEach(x => { if (w.has(x)) s += 1; }); if (s > punkte) { punkte = s; best = k; } });
  return punkte >= 3 ? best + 1 : null;
}
const anfang = w => { w = plain(String(w)).trim(); return w.length <= 2 ? w : w.slice(0, w.length > 6 ? 2 : 1) + '…'; };
const zitat = t => `«${plain(t)}»`;
function tippStufen(q, a) {
  if (['schreiben', 'rechnen', 'erzaehlung', 'portrait', 'term', 'mauer', 'spiegeln', 'diagramm'].includes(q.typ)) return null;
  const eigen = Array.isArray(q.tipp) ? q.tipp : q.tipp ? [q.tipp] : [];
  let s1 = '', s2 = '';
  const opt = q.optionen || [];
  switch (q.typ) {
    case 'single': { const f = opt.filter(o => !richtig(o)); s1 = 'Lies jede Antwort genau und streiche zuerst die Antworten, die sicher nicht stimmen.';
      s2 = f.length >= 2 ? `Diese ${f.length - 1 === 1 ? 'Antwort ist' : 'Antworten sind'} sicher falsch: ${f.slice(0, f.length - 1).map(zitat).join(', ')}.` : `Die richtige Antwort beginnt mit «${anfang(ohneStern(opt.find(richtig) || ''))}».`; break; }
    case 'multi': { const r = opt.filter(richtig), f = opt.filter(o => !richtig(o)); s1 = 'Prüfe jede Antwort einzeln: Stimmt sie für sich allein?';
      s2 = `Es sind genau ${r.length} Antworten richtig.${f.length ? ` Sicher falsch ist ${zitat(ohneStern(f[0]))}.` : ''}`; break; }
    case 'rf': { const n = q.aussagen.filter(x => x[1]).length; s1 = 'Achte auf kleine Wörter wie «immer», «nie», «alle» oder «nur». Sie machen eine Aussage oft falsch.';
      s2 = `${n} von ${q.aussagen.length} Aussagen ${n === 1 ? 'ist' : 'sind'} richtig. Aussage 1 ist ${q.aussagen[0][1] ? 'richtig' : 'falsch'}.`; break; }
    case 'luecke': { const l = []; q.text.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (_, x, y) => { l.push(x ? x.split('/')[0] : ohneStern(y.split('|').find(richtig) || '')); });
      s1 = 'Lies den ganzen Satz vor und nach der Lücke. Welches Wort passt in Bedeutung und Form?';
      s2 = `So beginnen die Lösungen: ${l.map((w, k) => `${k + 1}) ${anfang(w)}`).join(' · ')}`; break; }
    case 'zahl': { const v = +q.antwort, d = Math.max(Math.abs(v) * 0.2, v % 1 ? 0.5 : 2), r = x => Math.abs(v) >= 100 ? Math.round(x / 10) * 10 : Math.abs(v) >= 10 ? Math.round(x) : Math.round(x * 10) / 10;
      s1 = 'Schreib dir zuerst auf, was gegeben ist und was gesucht ist. Rechne dann Schritt für Schritt.';
      s2 = `Das Ergebnis liegt zwischen ${Z.z(r(v - d))} und ${Z.z(r(v + d))}${q.einheit ? ' ' + q.einheit : ''}.`; break; }
    case 'zuordnen': { const p = q.paare[0]; s1 = 'Beginne mit dem Paar, bei dem du dir am sichersten bist. So bleiben weniger Möglichkeiten übrig.';
      s2 = `Ein Paar zum Start: ${zitat(p[0])} → ${zitat(p[1])}.`; break; }
    case 'kategorie': { const it = q.items[0]; s1 = `Es gibt ${q.kategorien.length} Gruppen: ${q.kategorien.map(zitat).join(', ')}. Überlege bei jeder Aussage, was sie mit der Gruppe zu tun hat.`;
      s2 = `Zum Start: ${zitat(it[0])} gehört zu ${zitat(it[1])}. ${q.kategorien.map(c => `${zitat(c)}: ${q.items.filter(x => x[1] === c).length}×`).join(' · ')}`; break; }
    case 'reihenfolge': s1 = 'Suche zuerst den Anfang und das Ende. Danach ordnest du den Rest dazwischen ein.';
      s2 = `Zuerst kommt ${zitat(q.items[0])}. Am Schluss steht ${zitat(q.items[q.items.length - 1])}.`; break;
    case 'offen': { const g = q.stichworte || [], n = Math.max(1, Math.ceil(g.length / 2));
      s1 = `Antworte in ganzen Sätzen.${g.length > 1 ? ` Eine gute Antwort enthält etwa ${g.length} wichtige Punkte.` : ''}`;
      s2 = g.length ? `Diese Begriffe helfen dir: ${g.slice(0, n).map(x => zitat(x[0])).join(', ')}.` : 'Vergleiche deine Antwort mit der Frage: Hast du alles beantwortet, was gefragt ist?'; break; }
    case 'fehlersuche': { const f = []; q.text.replace(/\[\[(.+?)>(.+?)\]\]/g, (_, x) => { f.push(x); });
      s1 = `Im Text ${f.length === 1 ? 'ist 1 Fehler' : `sind ${f.length} Fehler`} versteckt. Lies Wort für Wort.`; s2 = `Ein Fehler ist das Wort ${zitat(f[0])}.`; break; }
    case 'markieren': { const f = []; q.text.replace(/\[\[(.+?)\]\]/g, (_, x) => { f.push(x); });
      s1 = `Gesucht ${f.length === 1 ? 'ist 1 Wort' : `sind ${f.length} Wörter`}.`; s2 = `Ein gesuchtes Wort ist ${zitat(f[0])}.`; break; }
    case 'tabelle': { const l = []; q.zeilen.forEach(z => z.forEach(c => { const m = String(c).match(/^\[\[(.+)\]\]$/); if (m) l.push(m[1].split('/')[0]); }));
      s1 = 'Schau dir die ausgefüllten Felder in derselben Zeile und Spalte an. Sie zeigen dir das Muster.';
      s2 = `So beginnen die ersten Lösungen: ${l.slice(0, 3).map((w, k) => `${k + 1}) ${anfang(w)}`).join(' · ')}`; break; }
    case 'platzieren': case 'beschriften': s1 = 'Beginne mit dem Begriff, den du sicher kennst. Achte auf Beschriftungen und Formen im Bild.';
      s2 = `Punkt 1 ist ${zitat(q.ziele[0].name.split('/')[0])}.`; break;
    case 'komma': { const w = kommaTeile(q.text), soll = w.filter(x => x.soll && !x.start);
      s1 = 'Lies den Satz halblaut. Wo machst du eine Pause? Suche Konjunktionen wie «weil», «dass», «wenn» oder Aufzählungen.';
      s2 = soll.length ? `Es ${soll.length === 1 ? 'fehlt 1 Komma' : `fehlen ${soll.length} Kommas`}. Eines gehört nach ${zitat(soll[0].t)}.` : 'Prüfe, ob alle bereits gesetzten Kommas wirklich stimmen.'; break; }
    case 'netz': { const L = NETZ_LOESUNG(q);
      s1 = q.modus === 'baum' ? 'Starte bei einem Knoten und nimm immer die günstigste Verbindung zu einem Knoten, der noch nicht angeschlossen ist (Algorithmus von Prim).'
        : q.modus === 'schnitt' ? 'Suche die schmalste Stelle zwischen den beiden Gruppen. Wo gibt es am wenigsten Verbindungen?'
        : 'Verfolge den Weg mit dem Finger vom Start zum Ziel. Gesperrte Punkte musst du umgehen.';
      s2 = q.modus === 'baum' ? `Das günstigste Netz hat ${L.length} Verbindungen und kostet insgesamt ${L.reduce((s, k) => s + (q.kanten[k][2] || 0), 0)}.`
        : q.modus === 'schnitt' ? `Es reichen ${L.length} Verbindungen.` : `Ein möglicher Weg besteht aus ${L.length} Verbindungen.`; break; }
    case 'klimadiagramm': { const m = q.ziel.n.indexOf(Math.max(...q.ziel.n));
      s1 = 'Zeichne zuerst alle Niederschlagsbalken (rechte Achse), danach die Temperaturpunkte (linke Achse).';
      s2 = `Der höchste Balken ist im ${MONATSNAMEN[m]} (${q.ziel.n[m]} mm).`; break; }
    case 'diktat': { const w = satzText(q.satz).match(/[\p{L}\p{N}'’-]+/gu) || [], lang = [...w].sort((x, y) => y.length - x.length)[0] || '';
      s1 = q.sprache === 'en' ? `The sentence has ${w.length} words. Listen again in slow parts and check every word.` : `Der Satz hat ${w.length} Wörter. Hör ihn langsam in Teilen an und prüfe jedes Wort: Nomen schreibt man gross.`;
      s2 = q.sprache === 'en' ? `The longest word is spelt like this: «${lang}».` : `Das längste Wort schreibt man so: «${lang}».`; break; }
    default: s1 = 'Lies die Frage nochmals langsam und unterstreiche im Kopf das wichtigste Wort.'; s2 = 'Schau dir die Erklärung oder den Text oben nochmals an.';
  }
  /* Lesetexte: Stufe 1 zeigt den passenden Abschnitt */
  if (a?.lesetext) { const n = passenderAbschnitt(q, a.lesetext); if (n) s1 = `Die Antwort findest du in Abschnitt ${n}. Lies ihn nochmals genau.`; }
  return [eigen[0] || s1, eigen[1] || s2];
}

/* ---------- Vorlesen (Lesetexte und Aufgabenstellungen) ---------- */
const SPRACHE = a => a.sprache || (a.fach === 'english' ? 'en' : a.fach === 'franzoesisch' ? 'fr' : 'de');
function stimmeFuer(sp) {
  const synth = window.speechSynthesis; if (!synth) return null;
  const alle = synth.getVoices().filter(v => new RegExp('^' + sp, 'i').test(v.lang));
  const bev = sp === 'en' ? [/en-GB/i, /en-(US|AU|IE|CA)/i] : sp === 'fr' ? [/fr-CH/i, /fr-FR/i] : [/de-CH/i, /de-DE/i];
  const rang = v => (bev[0].test(v.lang) ? 0 : bev[1].test(v.lang) ? 1 : 2) + (/google|natural|neural|online|premium|enhanced/i.test(v.name) ? -0.5 : 0);
  return alle.sort((x, y) => rang(x) - rang(y))[0] || null;
}
let vorleseToken = 0;
/* Liest eine Liste von Textstücken nacheinander vor. jeStueck(k) wird vor jedem Stück aufgerufen. */
function vorlesen(stuecke, sp, { jeStueck, fertig, rate = 0.95, pause = 0 } = {}) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) { fertig?.(false); return () => {}; }
  synth.cancel(); const meins = ++vorleseToken; let k = 0;
  const weiter = () => {
    if (meins !== vorleseToken) return;
    if (k >= stuecke.length) { fertig?.(true); return; }
    jeStueck?.(k);
    const u = new SpeechSynthesisUtterance(stuecke[k]), v = stimmeFuer(sp);
    u.lang = v?.lang || (sp === 'en' ? 'en-GB' : sp === 'fr' ? 'fr-FR' : 'de-DE'); if (v) u.voice = v; u.rate = rate;
    u.onend = () => { k++; if (pause && k < stuecke.length) setTimeout(weiter, pause); else weiter(); };
    u.onerror = e => { if (meins === vorleseToken && e.error !== 'interrupted' && e.error !== 'canceled') fertig?.(false); };
    synth.speak(u);
  };
  weiter();
  return () => { vorleseToken++; synth.cancel(); fertig?.(true); };
}
const ICON_LAUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON_MARKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4.5l5 5L10 19H5v-5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 22h18" stroke="#f2c200" stroke-width="3"/></svg>';
const ICON_TIPP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
/* Text einer Frage zum Vorlesen: Aufgabenstellung plus Antwortmöglichkeiten */
function frageZumVorlesen(q, fs) {
  const teile = [plain(q.frage)];
  if (q.typ === 'single' || q.typ === 'multi') fs.querySelectorAll('.opt span').forEach((s, k) => teile.push(`${k + 1}: ${s.textContent}`));
  if (q.typ === 'rf') q.aussagen.forEach(([t], k) => teile.push(`Aussage ${k + 1}: ${plain(t)}`));
  if (q.typ === 'kategorie' || q.typ === 'zuordnen') fs.querySelectorAll('.zu-z > span').forEach(s => teile.push(s.textContent));
  if (q.typ === 'reihenfolge') fs.querySelectorAll('.rh li > span:first-child').forEach(s => teile.push(s.textContent));
  return teile;
}

/* ---------- Druckansicht (Arbeitsblatt) ---------- */
const linien = n => `<div class="dr-linien">${'<span></span>'.repeat(n)}</div>`;
function druckFrage(q, i) {
  const kopf = `<div class="dr-f"><p class="dr-fr"><b>${i + 1}.</b> ${fmt(q.frage)}</p>${q.svg ? `<div class="dr-svg">${q.svg}</div>` : ''}${q.bild && /^https:\/\//.test(q.bild) ? `<img class="dr-bild" src="${esc(q.bild)}" alt="">` : ''}`;
  let k = '';
  switch (q.typ) {
    case 'single': case 'multi': k = `<ul class="dr-opt">${mischen(q.optionen).map(o => `<li><span class="dr-box"></span>${fmt(ohneStern(o))}</li>`).join('')}</ul>`; break;
    case 'rf': k = `<table class="dr-tab"><tr><th>Aussage</th><th>R</th><th>F</th></tr>${q.aussagen.map(([t]) => `<tr><td>${fmt(t)}${q.begruenden ? linien(1) : ''}</td><td class="dr-k"><span class="dr-box"></span></td><td class="dr-k"><span class="dr-box"></span></td></tr>`).join('')}</table>`; break;
    case 'zuordnen': { const r = mischen(q.paare.map(p => p[1])); k = `<div class="dr-zu"><ol>${q.paare.map(([l]) => `<li>${fmt(l)} <span class="dr-luecke kurz"></span></li>`).join('')}</ol><ol type="A">${r.map(x => `<li>${fmt(x)}</li>`).join('')}</ol></div>`; break; }
    case 'reihenfolge': k = `<ul class="dr-opt">${mischen(q.items).map(t => `<li><span class="dr-box breit"></span>${esc(t)}</li>`).join('')}</ul><p class="dr-hinweis">Nummeriere in der richtigen Reihenfolge.</p>`; break;
    case 'luecke': k = `<p class="dr-text">${fmt(q.text).replace(/\[\[(.+?)\]\]/g, '<span class="dr-luecke"></span>').replace(/\{\{(.+?)\}\}/g, (_, s) => `<span class="dr-luecke"></span> <span class="dr-wahl">(${mischen(s.split('|')).map(ohneStern).join(' / ')})</span>`)}</p>`; break;
    case 'zahl': k = `<p>Antwort: <span class="dr-luecke"></span> ${esc(q.einheit || '')}</p>`; break;
    case 'offen': k = linien(q.zeilen || 3); break;
    case 'portrait': k = `<p class="dr-hinweis"><b>Wähle eine Person:</b> ${q.personen.map(p => esc(p.name)).join(' · ')}</p><p class="dr-hinweis"><b>1 Informationen sammeln</b> – ${esc(q.sammeln.split('\n').join(' · '))}</p>${linien(8)}<p class="dr-hinweis"><b>2 Informationen ordnen</b> – ${esc(q.ordnen.split('\n').join(' · '))}</p>${linien(8)}<p class="dr-hinweis"><b>3 Informationstext</b></p>${linien(18)}`; break;
    case 'erzaehlung': k = `${q.material ? `<p class="dr-hinweis">${fmt(q.material)}</p>` : ''}<p class="dr-hinweis"><b>Ideen sammeln</b>${q.ideenFragen ? ': ' + q.ideenFragen.map(plain).map(esc).join(' · ') : ''}</p>${linien(6)}${(q.teile || ERZ_TEILE).map(t => `<p class="dr-hinweis"><b>${esc(t.titel)}</b></p>${linien(t.titel === 'Hauptteil' ? 14 : 5)}`).join('')}`; break;
    case 'schreiben': k = `${q.hilfe ? `<p class="dr-hinweis">Hilfen: ${q.hilfe.map(esc).join(' · ')}</p>` : ''}${linien(Math.min(22, (q.zeilen || 12) + 4))}`; break;
    case 'kategorie': k = `<table class="dr-tab"><tr><th></th>${q.kategorien.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${mischen(q.items).map(([t]) => `<tr><td>${fmt(t)}</td>${q.kategorien.map(() => '<td class="dr-k"><span class="dr-box"></span></td>').join('')}</tr>`).join('')}</table>`; break;
    case 'fehlersuche': k = `<p class="dr-text">${fmt(q.text.replace(/\[\[(.+?)>(.+?)\]\]/g, '$1'))}</p><p class="dr-hinweis">Streiche die falschen Wörter durch und schreibe das richtige Wort darüber.</p>`; break;
    case 'markieren': k = `<p class="dr-text">${fmt(q.text.replace(/\[\[(.+?)\]\]/g, '$1'))}</p><p class="dr-hinweis">${esc(q.hinweis || 'Unterstreiche die gesuchten Wörter.')}</p>`; break;
    case 'komma': k = `<p class="dr-text">${esc(kommaTeile(q.text).map(x => x.t + (x.start ? ',' : '')).join(' '))}</p><p class="dr-hinweis">Setze die fehlenden Kommas.</p>`; break;
    case 'tabelle': k = `<table class="dr-tab"><tr>${q.kopf.map(h => `<th>${fmt(h)}</th>`).join('')}</tr>${q.zeilen.map(z => `<tr>${z.map(c => /^\[\[.+\]\]$/.test(String(c)) ? '<td class="dr-leer"></td>' : `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</table>`; break;
    case 'platzieren': k = `<div class="dr-svg">${q.bild}${q.ziele.map((z, n) => `<span class="dr-pkt" style="left:${z.x}%;top:${z.y}%">${n + 1}</span>`).join('')}</div><p class="dr-hinweis">Begriffe: ${mischen([...q.ziele.map(z => z.name), ...(q.extra || [])]).map(esc).join(' · ')}</p><ol class="dr-zl">${q.ziele.map(() => '<li><span class="dr-luecke"></span></li>').join('')}</ol>`; break;
    case 'beschriften': k = `<div class="dr-svg">${q.bild}${q.ziele.map((z, n) => `<span class="dr-pkt" style="left:${z.x}%;top:${z.y}%">${n + 1}</span>`).join('')}</div><ol class="dr-zl">${q.ziele.map(() => '<li><span class="dr-luecke"></span></li>').join('')}</ol>`; break;
    case 'netz': k = `<div class="dr-svg">${TYPEN.netz.html(q, i)}</div><p class="dr-hinweis">Zeichne die Verbindungen mit Farbe nach.</p>`; break;
    case 'diktat': k = linien(2); break;
    case 'spiegeln': k = `<div class="dr-svg">${zgSvg(q, [])}</div><p class="dr-hinweis">Zeichne die gespiegelte Figur mit Lineal ein.</p>`; break;
    case 'diagramm': k = `<table class="dr-tab klein"><tr><th>${esc(q.kopf?.[0] || '')}</th>${q.kategorien.map(k => `<th>${esc(k)}</th>`).join('')}</tr><tr><th>${esc(q.kopf?.[1] || q.einheit || '')}</th>${q.werte.map(v => `<td>${v}</td>`).join('')}</tr></table><div class="dr-svg">${dgSvg(q, q.kategorien.map(() => null))}</div>`; break;
    case 'term': k = `<table class="dr-tab dr-re">${q.zeilen.map(z => `<tr><td>${z.f} ____________</td></tr>`).join('')}</table>`; break;
    case 'mauer': k = `<table class="dr-tab dr-mauer">${q.mauer.map((reihe, r) => `<tr><td style="text-align:center">${reihe.map((v, c) => q.offen.includes(`${r}-${c}`) ? '[ ______ ]' : `[ ${esc(String(v))} ]`).join(' ')}</td></tr>`).reverse().join('')}</table>`; break;
    case 'rechnen': k = `<table class="dr-tab dr-re">${q.zeilen.map(z => `<tr><td>${String(z.f).replace('▢', '______')}${String(z.f).includes('▢') ? '' : ' ______'}</td></tr>`).join('')}</table>`; break;
    case 'klimadiagramm': k = `<div class="dr-svg">${klimaSvg({ ort: q.ort, hoehe: q.hoehe, t: Array(12).fill(null), n: Array(12).fill(null), nMax: Math.max(...q.ziel.n) + 20, tMin: Math.min(...q.ziel.t) })}</div>
      <table class="dr-tab klein"><tr><th></th>${MONATE.map(m => `<th>${m}</th>`).join('')}</tr><tr><th>°C</th>${q.ziel.t.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>mm</th>${q.ziel.n.map(v => `<td>${v}</td>`).join('')}</tr></table>`; break;
    default: k = linien(3);
  }
  return kopf + k + '</div>';
}
function druckLoesung(q, i) {
  let l = '';
  switch (q.typ) {
    case 'single': case 'multi': l = q.optionen.filter(richtig).map(ohneStern).map(plain).join('; '); break;
    case 'rf': l = q.aussagen.map(([t, w, korr], k) => `${k + 1}) ${w ? 'R' : 'F'}${korr ? ' – ' + korr : ''}`).join(' · '); break;
    case 'zuordnen': l = q.paare.map(([a, b]) => `${plain(a)} → ${plain(b)}`).join(' · '); break;
    case 'reihenfolge': l = q.items.map((t, k) => `${k + 1}. ${t}`).join(' · '); break;
    case 'luecke': { const x = []; q.text.replace(/\[\[(.+?)\]\]|\{\{(.+?)\}\}/g, (_, a, b) => { x.push(a ? a.split('/')[0] : ohneStern(b.split('|').find(richtig) || '')); }); l = x.map((w, k) => `${k + 1}) ${w}`).join(' · '); break; }
    case 'zahl': l = `${Z.z(q.antwort)} ${q.einheit || ''}`; break;
    case 'offen': case 'schreiben': case 'erzaehlung': case 'portrait': l = q.muster ? 'Beispiel: ' + plain(q.muster) : 'Individuelle Antwort'; break;
    case 'kategorie': l = q.kategorien.map(c => `${c}: ${q.items.filter(x => x[1] === c).map(x => plain(x[0])).join(', ')}`).join(' · '); break;
    case 'fehlersuche': { const x = []; q.text.replace(/\[\[(.+?)>(.+?)\]\]/g, (_, f, r) => { x.push(`${f} → ${r}`); }); l = x.join(' · '); break; }
    case 'markieren': { const x = []; q.text.replace(/\[\[(.+?)\]\]/g, (_, w) => { x.push(w); }); l = x.join(' · '); break; }
    case 'komma': l = kommaTeile(q.text).map(x => x.t + (x.soll ? ',' : '')).join(' '); break;
    case 'tabelle': { const x = []; q.zeilen.forEach(z => z.forEach(c => { const m = String(c).match(/^\[\[(.+)\]\]$/); if (m) x.push(m[1].split('/')[0]); })); l = x.join(' · '); break; }
    case 'platzieren': case 'beschriften': l = q.ziele.map((z, k) => `${k + 1}: ${z.name.split('/')[0]}`).join(' · '); break;
    case 'netz': { const L = NETZ_LOESUNG(q), nm = id => q.knoten.find(k => k.id === id)?.name || id; l = L.map(k => `${nm(q.kanten[k][0])}–${nm(q.kanten[k][1])}`).join(', '); break; }
    case 'klimadiagramm': l = 'Werte gemäss Tabelle'; break;
    case 'diktat': l = satzText(q.satz); break;
    case 'rechnen': l = q.zeilen.map(z => reAnz(z)).join(' · '); break;
    case 'term': l = q.zeilen.map(z => z.w).join(' · '); break;
    case 'spiegeln': l = 'Ecken der Bildfigur: ' + zgSpiegel(q).map(([x, y]) => `(${x}|${y})`).join(' '); break;
    case 'diagramm': l = q.kategorien.map((k, i) => `${k}: ${q.werte[i]}`).join(' · '); break;
    case 'mauer': l = q.offen.map(rc => { const [r, c] = rc.split('-'); return String(q.mauer[r][c]); }).join(' · '); break;
  }
  return `<li><b>${i + 1}.</b> ${esc(l)}</li>`;
}
function druckHtml(a, { loesungen = false, mitText = true } = {}) {
  const lt = a.lesetext, fr = a.fragen.map(q => ({ ...q }));
  return `<article class="druck-blatt">
    <header class="dr-kopf"><div><span class="dr-meta">${esc([a.thema, a.art].filter(Boolean).join(' · '))}${a.niveau ? ` · Niveau ${a.niveau} ${'★'.repeat(a.niveau)}` : ''}</span><h1>${esc(a.titel)}</h1></div><div class="dr-name">Name: <span></span><br>Datum: <span></span></div></header>
    ${a.theorie ? `<section class="dr-theorie">${theorieHtml(a.theorie).replace('<details class="theorie" open>', '<div class="theorie">').replace('</details>', '</div>').replace(/<summary>[\s\S]*?<\/summary>/, `<h2>${fmt(a.theorie.titel)}</h2>`)}</section>` : ''}
    ${lt ? `<section class="dr-lesetext"><h2>${esc(lt.titel)}</h2>${lt.untertitel ? `<p class="lt-unter">${esc(lt.untertitel)}</p>` : ''}${lt.absaetze.map((p, k) => `<p><b class="dr-nr">${k + 1}</b> ${esc(p)}</p>`).join('')}${lt.glossar ? `<dl class="glossar">${lt.glossar.map(([w, d]) => `<dt>${esc(w)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>` : ''}</section>` : ''}
    ${a.text ? (mitText ? `<section class="dr-lesetext"><h2>Hörtext (Transkript)</h2>${a.text.map(([sp, t]) => `<p>${a.sprecher && Object.keys(a.sprecher).length > 1 ? `<b>${esc(a.sprecher[sp])}:</b> ` : ''}${esc(t)}</p>`).join('')}</section>` : '<p class="dr-hinweis">Hörtext: Hör dir den Text auf Team 1 AZ an.</p>') : ''}
    <section class="dr-fragen">${fr.map(druckFrage).join('')}</section>
    ${loesungen ? `<section class="dr-loesungen"><h2>Lösungen</h2><ol>${a.fragen.map(druckLoesung).join('')}</ol></section>` : ''}
  </article>`;
}

/* ---------- Aufgabe darstellen ---------- */
/* ---------- Varianten: «Noch einmal üben» mit neuen Zahlen ----------
   Eine Aufgabe kann eine Funktion variante(Z) haben. Sie liefert ein Objekt { frageIndex: { ...Felder } },
   das die Felder der jeweiligen Frage ersetzt (frage, antwort, zeilen, svg …). */
const Z = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: l => l[Math.floor(Math.random() * l.length)],
  mischen: l => { const m = [...l]; for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; } return m; },
  /* Zahl für den Text: Dezimalkomma, echtes Minus, Tausender mit schmalem Leerzeichen ab 10 000 */
  z: (n, st) => { let t = st == null ? String(+(+n).toFixed(10)) : (+n).toFixed(st); const neg = t.startsWith('-'); if (neg) t = t.slice(1);
    let [g, d] = t.split('.'); if (g.length > 4) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (neg ? '−' : '') + g + (d ? ',' + d : ''); },
  r: (n, st = 0) => Math.round(n * 10 ** st) / 10 ** st
};
function neueZahlen(el, a, opt, ohneScroll) {
  const basis = a._basis || a;
  let ov = null;
  for (let v = 0; v < 200 && !ov; v++) { try { ov = basis.variante(Z); } catch (e) { console.error(e); ov = null; } }
  if (!ov) return render(el, basis, opt);
  const b = { ...basis, _basis: basis, fragen: basis.fragen.map((q, i) => ov[i] ? { ...q, ...ov[i] } : q) };
  render(el, b, opt);
  if (window.ZoPAmPAufgaben) window.ZoPAmPAufgaben._letzte = b;
  if (!ohneScroll) el.scrollIntoView({ behavior: 'smooth' });
}
function render(el, a, opt = {}) {
  /* Schon bearbeitete Aufgabe mit Zahlenvarianten: gleich mit neuen Zahlen starten */
  if (opt.neueZahlenStart && a.variante && !a._basis) return neueZahlen(el, a, { ...opt, neueZahlenStart: false, frisch: true }, true);
  const versuch = opt.versuch || 1;
  /* Lösungen: bei Aufgaben mit neuen Zahlen immer, sonst erst ab dem 2. Versuch */
  const zeigeLsg = !!opt.vorschau || !!opt.training || !!opt.immerLoesung || !!a.variante || versuch >= 2;
  /* Für Titel zählen nur Versuche ohne vorher gesehene Lösungen */
  const zaehlt = opt.zaehltImmer || (a.variante ? opt.frisch !== false : versuch <= 2);
  const fragen = a.fragen.map(q => ({ ...q }));
  const lt = a.lesetext;
  el.classList.toggle('lesen', !!lt);
  el.innerHTML = `
    ${lt ? `<article class="lesetext" aria-label="Lesetext"><p class="small lt-kopf"><span>Lesetext · ${lt.absaetze.length} Abschnitte</span><span class="lt-tools"><button type="button" class="btn ghost sm mk-text" aria-pressed="false" title="Wörter im Text farbig markieren">${ICON_MARKER}<span>Markieren</span></button><button type="button" class="btn ghost sm mk-weg hidden" title="Alle Markierungen entfernen">Markierungen löschen</button><button type="button" class="btn ghost sm vl-text" aria-pressed="false">${ICON_LAUT}<span>Text vorlesen</span></button></span></p><h2>${esc(lt.titel)}</h2>${lt.untertitel ? `<p class="lt-unter">${esc(lt.untertitel)}</p>` : ''}
        ${lt.absaetze.map((p, k) => `<p class="abs" data-k="${k}"><span class="abs-nr" aria-label="Abschnitt ${k + 1}">${k + 1}</span>${p.split(/(\s+)/).map((t, i) => /^\s+$/.test(t) || !t ? t : `<span class="w" data-i="${i}">${esc(t)}</span>`).join('')}</p>`).join('')}
        ${lt.glossar ? `<dl class="glossar">${lt.glossar.map(([w, d]) => `<dt>${esc(w)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>` : ''}</article>`
    : (a.text || a.youtube) ? `<section class="quelle"><h2>${a.youtube ? 'Video' : 'Hörtext'}</h2><div class="q-box"></div>
      ${a.quelle ? `<p class="small">Quelle: ${esc(a.quelle)}</p>` : ''}</section>` : ''}
    ${theorieHtml(a.theorie)}
    <div class="spalte">
    <form class="fragen" novalidate>
      ${fragen.map((q, i) => `<fieldset class="frage" data-i="${i}">
        <legend><span class="f-nr">${i + 1}</span><span>${fmt(q.frage)}</span></legend>
        <p class="small f-hint">${esc(q.hinweis || TYP_HINWEIS[q.typ] || '')}${q.exakt ? ' Achte auf Gross- und Kleinschreibung und auf Umlaute.' : ''}</p>
        ${q.kontext ? `<div class="q-kontext">${q.kontext}</div>` : ''}${q.bild && /^https:\/\//.test(q.bild) ? `<figure class="q-bild"><img src="${esc(q.bild)}" alt="${esc(q.bildAlt || 'Bild zur Frage')}" loading="lazy"></figure>` : ''}
        <div class="f-tools">${q.typ === 'diktat' ? '' : `<button type="button" class="f-btn vl-frage" title="Aufgabe vorlesen" aria-label="Aufgabe ${i + 1} vorlesen">${ICON_LAUT}<span>Vorlesen</span></button>`}${(q._tipps = tippStufen(q, a)) ? `<button type="button" class="f-btn tipp-btn" data-i="${i}">${ICON_TIPP}<span>Tipp</span><small>−25 %</small></button>` : ''}</div>
        <div class="tipp-box hidden" aria-live="polite"></div>
        ${q.svg ? `<div class="q-svg ${q.svgBreit ? 'breit' : ''}">${q.svg}</div>` : ''}${q.diagramme ? `<div class="kd-reihe">${q.diagramme.map((d, k) => `<figure class="kd-anzeige">${q.diagramme.length > 1 ? `<figcaption>Diagramm ${String.fromCharCode(65 + k)}</figcaption>` : ''}${klimaSvg(d)}</figure>`).join('')}</div>` : ''}
        <div class="f-body">${TYPEN[q.typ].html(q, i)}</div>
        <div class="f-fb hidden" aria-live="polite"></div>
      </fieldset>`).join('')}
      <div class="abgabe"><div class="msg hidden" id="abgMsg"></div>
        <div class="row"><button class="btn" type="submit">${opt.vorschau ? 'Auswerten (Vorschau)' : 'Abgeben und auswerten'}</button>${a.variante ? '<button class="btn ghost" type="button" data-neu title="Gleiche Aufgabe, andere Zahlen">↻ Neue Zahlen</button>' : ''}</div></div>
    </form>
    <section class="resultat hidden"></section></div>`;
  el.querySelector('.abgabe [data-neu]')?.addEventListener('click', () => neueZahlen(el, a, opt));
  let vorwissen = opt._vorwissen || '';
  const mitVw = lt || (a.fach === 'deutsch' && a.kapitel === 'hoeren');
  if (mitVw && !vorwissen) {
    const thema = a.vorwissen || a.titel;
    const teile = [...el.children];
    teile.forEach(x => x.classList.add('hidden'));
    const vw = document.createElement('section');
    vw.className = 'vorwissen';
    const vb = a.vorwissenBild ? `<figure class="vw-bild"><img src="${esc(a.vorwissenBild.src)}" alt="${esc(a.vorwissenBild.alt)}" loading="lazy"><figcaption>${a.vorwissenBild.hinweis ? `<b class="vw-hinweis">${esc(a.vorwissenBild.hinweis)}</b><br>` : ''}Quelle: ${esc(a.vorwissenBild.quelle || 'Wikimedia Commons')}</figcaption></figure>` : '';
    vw.innerHTML = `<h2>Vorwissen</h2>${vb}<label for="vw-txt">Was weisst du schon über das Thema «${esc(thema)}»?</label>
      <p class="small">Schreib Stichworte oder ein paar Sätze. Wenn du nichts weisst: Was vermutest du? Was möchtest du gerne erfahren?</p>
      <textarea id="vw-txt" rows="4" placeholder="Ich weiss schon, dass …"></textarea>
      <div class="msg hidden" id="vw-msg">Schreib bitte mindestens ein paar Wörter.</div>
      <button class="btn" type="button" id="vw-ok">${lt ? 'Weiter zum Text' : 'Weiter zum Hörtext'}</button>`;
    el.prepend(vw);
    vw.querySelector('#vw-ok').onclick = () => {
      const v = vw.querySelector('textarea').value.trim();
      if (v.length < 10) { vw.querySelector('#vw-msg').classList.remove('hidden'); return; }
      vorwissen = opt._vorwissen = v;
      vw.classList.add('erledigt');
      vw.innerHTML = `<h2>Vorwissen</h2>${vb}<p class="small">Das wusstest du schon:</p><p class="vw-text"></p>`;
      vw.querySelector('.vw-text').textContent = v;
      teile.forEach(x => x.classList.remove('hidden'));
      (el.querySelector('.lesetext') || el.querySelector('.quelle') || el).scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }
  const box = el.querySelector('.q-box');
  let st = { gehoert: 0, stopp() {} };
  if (lt || !box) st = { stopp() {} };
  else if (a.youtube) {
    /* Video direkt auf der Seite – mit Kapiteln als Sprungmarken und Wörterliste */
    const y = a.youtube, mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    box.innerHTML = `<div class="yt-gruppe">${ytEmbed(y.id, { titel: y.titel || a.titel, start: y.start || 0, ende: y.ende || 0 })}
      <p class="small yt-info"><b>${esc(y.titel || a.titel)}</b>${[y.kanal, y.dauer].filter(Boolean).map(x => ' · ' + esc(x)).join('')}</p>
      ${y.hinweis ? `<p class="small yt-hinweis">💡 ${esc(y.hinweis)}</p>` : ''}
      ${y.kapitel ? `<div class="yt-kapitel"><span class="small">Chapters</span>${y.kapitel.map(([t, n]) => YT_EINBETTEN ? `<button type="button" data-yt-sprung="${t}" data-yt-id="${esc(y.id)}"><b>${mmss(t)}</b> ${esc(n)}</button>` : `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(y.id)}&t=${t}s" target="_blank" rel="noopener"><b>${mmss(t)}</b> ${esc(n)}</a>`).join('')}</div>` : ''}
      ${y.glossar ? `<details class="yt-glossar" open><summary>Wichtige Wörter</summary><dl class="glossar">${y.glossar.map(([w, d]) => `<dt>${esc(w)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></details>` : ''}</div>`;
  } else st = vorleser(box, a);

  fragen.forEach((q, i) => TYPEN[q.typ].bind?.(el.querySelector(`.frage[data-i="${i}"]`), q));

  /* Bearbeitungszeit (ab Anzeige der Fragen) */
  let t0 = Date.now();
  el.querySelector('#vw-ok')?.addEventListener('click', () => { t0 = Date.now(); });

  /* Textmarker im Lesetext: Wörter anklicken (mit der Maus auch über mehrere Wörter ziehen) */
  const mkBtn = el.querySelector('.mk-text');
  if (mkBtn) {
    const art = el.querySelector('.lesetext'), weg = el.querySelector('.mk-weg'), mkKey = opt.entwurf ? opt.entwurf + ':markiert' : null;
    const speichernMk = () => { const l = [...art.querySelectorAll('.w.mark')].map(w => w.closest('.abs').dataset.k + ':' + w.dataset.i); weg.classList.toggle('hidden', !l.length); if (mkKey) try { l.length ? localStorage.setItem(mkKey, JSON.stringify(l)) : localStorage.removeItem(mkKey); } catch (e) {} };
    if (mkKey) try { (JSON.parse(localStorage.getItem(mkKey) || '[]')).forEach(x => { const [k, i] = x.split(':'); art.querySelector(`.abs[data-k="${k}"] .w[data-i="${i}"]`)?.classList.add('mark'); }); weg.classList.toggle('hidden', !art.querySelector('.w.mark')); } catch (e) {}
    let zieht = null, anker = 0, vorher = [];
    const woerter = () => [...art.querySelectorAll('.w')];
    mkBtn.onclick = () => { const an = !art.classList.contains('markier'); art.classList.toggle('markier', an); mkBtn.classList.toggle('an', an); mkBtn.setAttribute('aria-pressed', String(an)); mkBtn.querySelector('span').textContent = an ? 'Markieren beenden' : 'Markieren'; };
    art.addEventListener('pointerdown', e => { const w = e.target.closest('.w'); if (!w || !art.classList.contains('markier')) return; e.preventDefault();
      const l = woerter(); anker = l.indexOf(w); vorher = l.map(x => x.classList.contains('mark')); zieht = !vorher[anker]; w.classList.toggle('mark', zieht);
      if (e.pointerType !== 'mouse') { zieht = null; speichernMk(); } });
    art.addEventListener('pointerover', e => { const w = e.target.closest('.w'); if (!w || zieht === null) return; const l = woerter(), j = l.indexOf(w), a = Math.min(anker, j), b = Math.max(anker, j);
      l.forEach((x, k) => x.classList.toggle('mark', k >= a && k <= b ? zieht : vorher[k])); });
    document.addEventListener('pointerup', () => { if (zieht !== null) { zieht = null; speichernMk(); } });
    weg.onclick = () => { art.querySelectorAll('.w.mark').forEach(w => w.classList.remove('mark')); speichernMk(); };
  }

  /* Gestufte Tipps */
  el.querySelectorAll('.tipp-btn').forEach(b => b.onclick = () => {
    const q = fragen[+b.dataset.i], box = b.closest('.frage').querySelector('.tipp-box');
    if (!q._tipps || (q._tippStufe || 0) >= 2) return;
    q._tippStufe = (q._tippStufe || 0) + 1;
    box.innerHTML = q._tipps.slice(0, q._tippStufe).map((t, k) => `<p><b>Tipp ${k + 1}:</b> ${esc(t)}</p>`).join('');
    box.classList.remove('hidden');
    if (q._tippStufe >= 2) { b.disabled = true; b.querySelector('span').textContent = 'Alle Tipps genutzt'; b.querySelector('small').remove(); }
    else b.querySelector('span').textContent = 'Noch ein Tipp';
  });

  /* Vorlesen: einzelne Aufgaben und den ganzen Lesetext */
  const sp = SPRACHE(a);
  let stoppVorlesen = () => {};
  const vlZurueck = () => el.querySelectorAll('.vl-frage.an, .vl-text.an').forEach(x => { x.classList.remove('an'); x.setAttribute('aria-pressed', 'false'); });
  el.querySelectorAll('.vl-frage').forEach(b => b.onclick = () => {
    const an = b.classList.contains('an'); stoppVorlesen(); vlZurueck(); st.stopp?.();
    if (an) return;
    const fs = b.closest('.frage'); b.classList.add('an');
    stoppVorlesen = vorlesen(frageZumVorlesen(fragen[+fs.dataset.i], fs), fragen[+fs.dataset.i].sprache || sp, { fertig: ok => { b.classList.remove('an'); if (ok === false) toastVl(b); } });
  });
  const vlt = el.querySelector('.vl-text');
  if (vlt) vlt.onclick = () => {
    const an = vlt.classList.contains('an'); stoppVorlesen(); vlZurueck();
    el.querySelectorAll('.abs.liest').forEach(x => x.classList.remove('liest'));
    if (an) return;
    vlt.classList.add('an'); vlt.setAttribute('aria-pressed', 'true'); vlt.querySelector('span').textContent = 'Vorlesen stoppen';
    const abs = [...el.querySelectorAll('.lesetext .abs')];
    stoppVorlesen = vorlesen([lt.titel, ...lt.absaetze], sp, {
      jeStueck: k => { abs.forEach(x => x.classList.remove('liest')); if (k > 0) { abs[k - 1].classList.add('liest'); abs[k - 1].scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
      fertig: ok => { abs.forEach(x => x.classList.remove('liest')); vlt.classList.remove('an'); vlt.setAttribute('aria-pressed', 'false'); vlt.querySelector('span').textContent = 'Text vorlesen'; if (ok === false) toastVl(vlt); }
    });
  };
  function toastVl(b) { const m = document.createElement('p'); m.className = 'small vl-fehler'; m.textContent = 'Vorlesen ist auf diesem Gerät nicht möglich. Versuche es mit Chrome, Edge oder Safari.'; b.insertAdjacentElement('afterend', m); setTimeout(() => m.remove(), 6000); }

  /* Entwürfe: Texte automatisch im Browser zwischenspeichern, damit nichts verloren geht */
  const entwurfFelder = [];
  if (opt.entwurf && !opt.vorschau) {
    el.querySelectorAll('.frage').forEach((fs, i) => {
      fs.querySelectorAll('textarea').forEach((ta, j) => {
      const key = j ? `${opt.entwurf}:${i}:${j}` : `${opt.entwurf}:${i}`, st = document.createElement('p');
      st.className = 'small entwurf-st'; ta.insertAdjacentElement('afterend', st);
      try { const alt = localStorage.getItem(key); if (alt) { ta.value = alt; ta.dispatchEvent(new Event('input')); st.textContent = '↺ Dein Entwurf wurde wiederhergestellt.'; } } catch (e) {}
      let t0;
      ta.addEventListener('input', () => { clearTimeout(t0); t0 = setTimeout(() => {
        try { if (ta.value.trim()) localStorage.setItem(key, ta.value); else localStorage.removeItem(key);
          st.textContent = ta.value.trim() ? `Entwurf gespeichert ✓ ${new Date().toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })}` : ''; } catch (e) { st.textContent = 'Entwurf konnte nicht gespeichert werden.'; }
      }, 600); });
      entwurfFelder.push(key);
      });
    });
  }

  el.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const sets = [...el.querySelectorAll('.frage')];
    const leer = sets.filter(fs => !fs.querySelector('input:checked') && ![...fs.querySelectorAll('input:not([type=radio]):not([type=checkbox]):not(.begr), textarea, select')].some(x => x.value.trim()) && !fs.querySelector('.rh') && !fs.querySelector('.fs-w[aria-pressed="true"]') && !fs.querySelector('.kd-zeichnen:not([data-gesetzt="0"])') && !fs.querySelector('.pl-ziel[data-wert]') && !fs.querySelector('.km') && !fs.querySelector('.nz-kante.an') && !fs.querySelector('.zg:not([data-pkt="[]"])') && !(fs.querySelector('.dg') && JSON.parse(fs.querySelector('.dg').dataset.w).some(v => v != null)));
    const msg = el.querySelector('#abgMsg');
    if (leer.length && !msg.dataset.ok) {
      msg.textContent = `Frage ${leer.map(fs => +fs.dataset.i + 1).join(', ')} ${leer.length > 1 ? 'sind' : 'ist'} noch leer. Trotzdem abgeben? Dann nochmals klicken.`;
      msg.classList.remove('hidden'); msg.dataset.ok = '1'; return;
    }
    msg.classList.add('hidden');
    st.stopp?.(); stoppVorlesen();
    const dauer = Math.round((Date.now() - t0) / 1000);
    LSG_ZEIGEN = zeigeLsg;
    const res = fragen.map((q, i) => {
      const fs = sets[i], r = TYPEN[q.typ].check(q, fs), tipp = q._tippStufe || 0; q._r = r;
      if (tipp && !r.frei && r.punkte > 0) r.punkte = Math.floor(r.punkte * (1 - TIPP_ABZUG * tipp) * 2) / 2;
      const tippInfo = tipp ? `<p class="small tipp-info">${tipp === 1 ? '1 Tipp' : '2 Tipps'} genutzt: −${tipp * 25} % der Punkte.</p>` : '';
      fs.querySelectorAll('input, select, textarea, button').forEach(x => x.disabled = true);
      const cls = r.frei ? 'frei' : r.punkte >= r.max ? 'gut' : r.punkte > 0 ? 'teil' : 'falsch';
      fs.classList.add(cls);
      const fb = fs.querySelector('.f-fb');
      if (r.frei) {
        fb.innerHTML = `<b>Abgegeben ✓</b><p class="small">Deine Lehrperson liest deinen Text und gibt dir eine Rückmeldung.</p>${r.loesung ? `<details class="lsg"><summary>Beispiel ansehen</summary><p></p></details>` : ''}`;
        if (r.loesung) fb.querySelector('.lsg p').textContent = plain(r.loesung);
        fb.classList.remove('hidden');
        return { frage: q.frage, antwort: plain(r.antwort), punkte: 0, max: 0, typ: q.typ };
      }
      const kurzHinweis = r.zuKurz ? '<p class="small zu-kurz">Deine Antwort ist sehr kurz. Antworte in ganzen Sätzen – dann gibt es mehr Punkte.</p>' : '';
      if (!zeigeLsg) {
        fb.innerHTML = `<b>${r.punkte} / ${r.max} ${r.max === 1 ? 'Punkt' : 'Punkte'}</b>${kurzHinweis}${tippInfo}<p class="small">${r.punkte >= r.max ? 'Richtig ✓' : r.offen ? 'Deine Antwort ist noch nicht vollständig. Beim 2. Versuch siehst du eine Musterlösung.' : 'Noch nicht ganz – falsche Stellen sind markiert. Die Lösung siehst du beim 2. Versuch.'}</p>`;
        fb.classList.remove('hidden');
        return { frage: q.frage, antwort: plain(r.antwort), punkte: r.punkte, max: r.max, typ: q.typ, ...(tipp ? { tipp } : {}) };
      }
      fb.innerHTML = `<b>${r.punkte} / ${r.max} ${r.max === 1 ? 'Punkt' : 'Punkte'}</b>${kurzHinweis}${tippInfo}<div class="lsg"><span class="small">${r.offen ? 'Musterlösung' : 'Lösung'}</span><p></p></div>${r.offen ? '<p class="small">Offene Antworten bewertet das Programm anhand wichtiger Stichworte. Deine Lehrperson sieht deine Antwort.</p>' : ''}${q.erklaerung ? '<p class="small erk"></p>' : ''}`;
      fb.querySelector('.lsg p').textContent = plain(r.loesung);
      if (r.diffHtml) fb.querySelector('.lsg').insertAdjacentHTML('beforebegin', `<div class="dk-diff"><span class="small">Dein Satz – Fehler markiert</span><p>${r.diffHtml}</p>${r.fehler.length ? `<div class="dk-kats">${[...new Set(r.fehler.map(x => x.kat))].map(k => `<span class="dk-kat">${esc(k)}</span>`).join('')}</div>` : ''}</div>`);
      r.antwort = plain(r.antwort);
      if (q.erklaerung) fb.querySelector('.erk').textContent = q.erklaerung;
      fb.classList.remove('hidden');
      return { frage: q.frage, antwort: r.antwort, punkte: r.punkte, max: r.max, typ: q.typ, ...(tipp ? { tipp } : {}) };
    });
    res.forEach((x, i) => { const q = fragen[i]; if (q.satzId) x.satz = q.satzId; if (q._r?.fehler?.length) x.fehler = q._r.fehler.map(f => f.kat); });
    const dkKat = {}; res.forEach(x => (x.fehler || []).forEach(k => { dkKat[k] = (dkKat[k] || 0) + 1; }));
    const p = res.reduce((s, r) => s + r.punkte, 0), max = res.reduce((s, r) => s + r.max, 0), pc = Math.round(100 * p / max);
    const nurFrei = max === 0;
    el.querySelector('.abgabe').classList.add('hidden');
    const out = el.querySelector('.resultat');
    out.classList.remove('hidden');
    out.innerHTML = `${nurFrei ? `<div class="res-kopf"><div><span class="small">Dein Text</span><b>Abgegeben ✓</b></div></div>
      <p>Deine Lehrperson liest deinen Text und gibt dir eine Rückmeldung. Vergleiche in der Zwischenzeit mit dem Beispiel unter deinem Text.</p>` : `<div class="res-kopf"><div><span class="small">Dein Ergebnis</span><b>${p} / ${max} Punkte</b></div><span class="res-pct ${pc >= 80 ? 'good' : pc >= 50 ? 'mid' : 'low'}">${pc} %</span></div>
      <p>${(() => { const hoer = !lt && (a.text || a.youtube); return pc >= 90 ? (lt ? 'Hervorragend gelesen!' : hoer ? 'Hervorragend zugehört!' : 'Hervorragend gelöst!') : pc >= 70 ? 'Gut gemacht – schau dir die Fehler kurz an.' : pc >= 50 ? (lt ? 'Ein solider Anfang. Lies die passenden Abschnitte nochmals und vergleiche mit den Lösungen.' : hoer ? 'Ein solider Anfang. Hör den Text nochmals und vergleiche mit den Lösungen.' : 'Ein solider Anfang. Schau dir die Lösungen an und versuche es nochmals.') : (lt ? 'Lies den Text nochmals in Ruhe und versuche es erneut.' : hoer ? 'Hör den Text nochmals in Ruhe an und versuche es erneut.' : (a.raum ? 'Geh nochmals durch den Ausstellungsraum und versuche es erneut.' : 'Lies die Erklärung nochmals in Ruhe und versuche es erneut.')); })()}</p>`}
      ${Object.keys(dkKat).length ? `<div class="dk-summe"><span class="small">${SPRACHE(a) === 'en' ? 'Your mistakes by type' : 'Deine Fehlerarten'}</span><div class="dk-kats">${Object.entries(dkKat).sort((x, y) => y[1] - x[1]).map(([k, n]) => `<span class="dk-kat">${esc(k)} <b>${n}×</b></span>`).join('')}</div></div>` : ''}
      ${opt.naechster && !opt.vorschau ? opt.naechster(nurFrei ? 100 : pc, nurFrei) : ''}
      ${(() => { if (nurFrei || opt.vorschau || opt.training) return '';
        if (!zeigeLsg) return pc >= 100 ? '' : '<p class="msg versuch">Das war dein <b>1. Versuch</b>. Die falschen Antworten sind markiert. Versuche es nochmals – beim 2. Versuch siehst du die Lösungen.</p>';
        if (!a.variante && versuch === 2) return '<p class="small versuch-info">Das war dein letzter Versuch, der für deinen Titel zählt. Üben kannst du trotzdem jederzeit weiter.</p>';
        if (!zaehlt) return `<p class="small versuch-info">Übungsversuch: zählt nicht für deinen Titel, weil du die Lösungen schon gesehen hast.${a.variante ? ' Mit «neue Zahlen» zählt dein nächster Versuch wieder.' : ''}</p>`;
        return ''; })()}
      <p class="small speicher">${opt.vorschau ? 'Vorschau – das Ergebnis wird nicht gespeichert.' : 'Ergebnis wird gespeichert …'}</p>
      ${a.text ? `<details class="transkript"><summary>Hörtext zum Nachlesen</summary>${a.text.map(([sp, t]) => `<p>${a.sprecher && Object.keys(a.sprecher).length > 1 ? `<b>${esc(a.sprecher[sp])}:</b> ` : ''}${esc(t)}</p>`).join('')}</details>` : ''}
      ${opt.training ? `<div class="row"><button class="btn" type="button" data-weiter>Weiter trainieren</button><a class="btn ghost" href="#start">Zur Übersicht</a></div>` : `<div class="row">${a.variante ? '<button class="btn" type="button" data-neu>↻ Noch einmal üben – neue Zahlen</button><button class="btn ghost" type="button" data-nochmal>Gleiche Zahlen nochmals</button>' : `<button class="btn" type="button" data-nochmal>${opt.nochmalText || (nurFrei ? 'Text überarbeiten' : 'Nochmals versuchen')}</button>`}${opt.zurueck ? `<a class="btn ghost" href="${esc(opt.zurueck)}">Zurück zur Übersicht</a>` : ''}</div>`}`;
    out.querySelector('[data-weiter]')?.addEventListener('click', () => opt.weiter?.());
    if (opt.nochmal) out.querySelector('[data-nochmal]').onclick = () => opt.nochmal();
    else if (!opt.training) out.querySelector('[data-nochmal]').onclick = () => { render(el, a, { ...opt, versuch: versuch + 1, frisch: false, neueZahlenStart: false }); el.scrollIntoView({ behavior: 'smooth' }); };
    out.querySelector('[data-neu]')?.addEventListener('click', () => neueZahlen(el, a, { ...opt, versuch: versuch + 1, frisch: true }));
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!opt.vorschau && opt.speichern) {
      try { await opt.speichern({ score: p, max_score: max, details: { ...(vorwissen ? { vorwissen } : {}), ...(lt || opt.training ? {} : { gehoert: st.gehoert }), antworten: res, versuch, zaehlt, dauer, tipps: fragen.reduce((n, q) => n + (q._tippStufe || 0), 0), ...(opt.training ? { training: opt.training } : {}) } }); out.querySelector('.speicher').textContent = 'Gespeichert ✓ Deine Lehrperson sieht dein Ergebnis.';
        /* Entwürfe löschen – bei freien Texten bleiben sie zum Überarbeiten erhalten */
        if (!nurFrei) entwurfFelder.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); }
      catch (err) { const s = out.querySelector('.speicher'); s.textContent = 'Speichern fehlgeschlagen: ' + err.message; s.classList.add('low'); }
    }
  };
}

window.ZoPAmPAufgaben = { TYP_HINWEIS, ytEmbed, YT_ID, render, Z, NIVEAU, satzText, dkVergleich, dkTeile, vorlesen, stopp: () => { vorleseToken++; window.speechSynthesis?.cancel(); }, klimaSvg, fmt, esc, druckHtml, tippStufen, plain,
  bloecke: arr => theorieHtml({ titel: '', bloecke: arr }).replace(/^[\s\S]*?<div class="th-inhalt">/, '').replace(/<\/div><\/details>$/, '') };
}
