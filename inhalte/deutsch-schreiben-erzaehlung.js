/* Team 1 AZ – Deutsch › Schreiben › Erzählung
   Drei Schreibaufgaben in drei Niveaus. Ablauf: 1) Ideen sammeln, 2) Einleitung – Hauptteil – Schluss.
   Die Texte werden nicht automatisch bewertet: Die Lehrperson liest sie unter «Korrigieren». */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const erz = de.themen.find(t => t.id === 'schreiben').unterkapitel.find(u => u.id === 'erzaehlung');
erz.niveaus = ['Einstieg', 'Mittel', 'Anspruchsvoll'];

const T = (x, y, t, st = '', a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-family:Inter,Arial,sans-serif;${st}">${t}</text>`;
/* Spannungskurve: steigt im Hauptteil bis zum Höhepunkt, fällt im Schluss ab */
const KURVE = `<svg viewBox="0 0 640 300" role="img" aria-label="Spannungskurve: Die Spannung steigt im Hauptteil bis zum Höhepunkt und fällt im Schluss ab.">
  <rect width="640" height="300" rx="12" fill="#fbfaf6"/>
  <path d="M60 240H610M60 240V30" stroke="#111" stroke-width="2"/><path d="M610 234l12 6-12 6z M54 30l6-12 6 12z" fill="#111"/>
  ${T(26, 140, 'Spannung', 'font-size:13px;font-weight:700;fill:#555', 'middle').replace('<text', '<text transform="rotate(-90 26 140)"')}
  <rect x="62" y="40" width="128" height="198" fill="#f2c200" opacity=".10"/><rect x="190" y="40" width="300" height="198" fill="#d42a1f" opacity=".07"/><rect x="490" y="40" width="118" height="198" fill="#2f8a46" opacity=".08"/>
  <path d="M60 205 C120 200 160 195 190 185 C260 160 320 120 380 90 C410 74 425 60 440 55 C460 70 480 140 520 185 C550 205 580 210 610 212" fill="none" stroke="#d42a1f" stroke-width="4" stroke-linecap="round"/>
  <circle cx="440" cy="55" r="7" fill="#d42a1f"/>${T(440, 40, 'Höhepunkt', 'font-size:14px;font-weight:800;fill:#d42a1f', 'middle')}
  ${T(126, 268, 'Einleitung', 'font-size:14px;font-weight:800;fill:#111', 'middle')}${T(340, 268, 'Hauptteil', 'font-size:14px;font-weight:800;fill:#111', 'middle')}${T(549, 268, 'Schluss', 'font-size:14px;font-weight:800;fill:#111', 'middle')}
  ${T(126, 286, 'Wer? Wo? Wann?', 'font-size:12px;fill:#555', 'middle')}${T(340, 286, 'Ereignis, Spannung steigt', 'font-size:12px;fill:#555', 'middle')}${T(549, 286, 'Auflösung', 'font-size:12px;fill:#555', 'middle')}
</svg>`;

erz.einleitung = { titel: 'Die Erzählung', text: 'Eine Erzählung unterhält: Sie erzählt ein besonderes Erlebnis so, dass die Leserinnen und Leser mitfiebern. Du darfst erfinden, übertreiben und Gefühle zeigen. Gute Erzählungen entstehen in drei Schritten.', tabs: [
  { titel: '1 Ideen sammeln', exponate: [{ typ: 'bloecke', bloecke: [
    'Bevor du schreibst, sammelst du Ideen in Stichworten. So weisst du, wohin deine Geschichte führt.',
    { liste: ['**Wer** spielt mit? (Hauptfigur, weitere Figuren)', '**Wo** und **wann** spielt die Geschichte?', '**Was** ist das besondere Ereignis oder das Problem?', '**Wie** spitzt sich die Lage zu? Was ist der **Höhepunkt**?', '**Wie** geht die Geschichte aus?'] },
    { merke: 'Stichworte genügen. Beim Sammeln darf alles aufs Blatt – aussortieren kannst du später.' }] }] },
  { titel: '2 Aufbau', exponate: [{ typ: 'bloecke', bloecke: [
    { tabelle: { kopf: ['Teil', 'Was steht drin?', 'Umfang'], zeilen: [
      ['**Einleitung**', 'Figuren, Ort und Zeit vorstellen. Die Leserin weiss, worum es geht.', 'kurz (etwa 1/5)'],
      ['**Hauptteil**', 'Das Ereignis entwickelt sich Schritt für Schritt. Die Spannung steigt bis zum Höhepunkt.', 'am längsten (etwa 3/5)'],
      ['**Schluss**', 'Die Spannung löst sich: Wie geht es aus? Wie fühlen sich die Figuren? Eventuell eine Pointe.', 'kurz (etwa 1/5)']] } },
    { merke: 'Eine Zeitform: Erzählungen schreibt man meistens im **Präteritum** (ging, sah, rief).' }] }] },
  { titel: '3 Spannungskurve', exponate: [
    { typ: 'bild', svg: KURVE, text: 'Die **Spannung** steigt im Hauptteil langsam an und erreicht kurz vor dem Schluss den **Höhepunkt**. Danach fällt sie schnell ab.' },
    { typ: 'bloecke', bloecke: [{ liste: ['**Gefühle und Gedanken** zeigen: Mein Herz klopfte bis zum Hals.', '**Sinne** nutzen: Was hört, sieht, riecht die Figur?', '**Wörtliche Rede**: «Ist da jemand?», flüsterte ich.', '**Kurze Sätze** am Höhepunkt: Ein Knall. Dann Stille.', '**Spannungswörter**: plötzlich, auf einmal, in diesem Moment …', 'Am Höhepunkt **langsam erzählen**: Jede Sekunde zählt.'] }] }
  ] }
]};

const THEORIE = (woerter) => ({ titel: 'Erzählung: so gehst du vor', bloecke: [
  { liste: ['**1. Ideen sammeln** in Stichworten: Wer? Wo? Wann? Was passiert? Höhepunkt? Ende?', '**2. Aufbauen**: Einleitung – Hauptteil – Schluss', '**3. Spannungskurve**: Die Spannung steigt im Hauptteil bis zum Höhepunkt und löst sich im Schluss.', `Länge: insgesamt ca. **${woerter} Wörter**, im **Präteritum**`] }] });
const CHECK = extra => ['In der **Einleitung** erfährt man, wer, wo und wann.', 'Im **Hauptteil** steigt die Spannung bis zu einem **Höhepunkt**.', 'Der **Schluss** löst die Spannung auf.', 'Ich zeige **Gefühle** und verwende **wörtliche Rede**.', 'Ich schreibe durchgehend im **Präteritum**.', ...extra];
const E = (id, niveau, titel, thema, woerter, q) => window.ZOPAMP_AUFGABE({ id: `de-erzaehlung-${id}`, fach: 'deutsch', kapitel: 'schreiben/erzaehlung', niveau, thema, titel,
  art: `Erzählung schreiben · ca. ${woerter} Wörter`, theorie: THEORIE(woerter), fragen: [{ typ: 'erzaehlung', woerter, ...q }] });

/* ---------- Niveau 1: Geschichte nach Stichworten ---------- */
E('hund', 1, 'Wo ist Luna?', 'Nach Stichworten erzählen', 150, {
  frage: 'Erzähle die Geschichte vom verschwundenen Hund Luna. Verwende die Stichworte.',
  material: '**Stichworte:** Samstagnachmittag · Park · Hund Luna reisst sich von der Leine los · Suche · dunkle Wolken, es beginnt zu regnen · ein Bellen beim Kiosk · Happy End',
  ideenFragen: ['**Wer** bist du in der Geschichte? Wer ist noch dabei?', '**Wo** und **wann** passiert es?', 'Was **passiert**, als Luna wegrennt? Wo suchst du überall?', 'Was ist der **spannendste Moment**?', '**Wie** findest du Luna wieder? Wie fühlst du dich danach?'],
  ideenPlatzhalter: 'Wer: …\nWo/wann: …\nWas passiert: …\nHöhepunkt: …\nEnde: …',
  checkliste: CHECK(['Ich habe **alle Stichworte** verwendet.']),
  muster: 'EINLEITUNG\nAm Samstagnachmittag ging ich mit unserem Hund Luna in den Park. Die Sonne schien, und Luna schnupperte fröhlich an jedem Baum.\n\nHAUPTTEIL\nPlötzlich sah Luna ein Eichhörnchen. Sie riss so fest an der Leine, dass sie mir aus der Hand rutschte. «Luna, bleib!», rief ich. Doch sie war schon zwischen den Büschen verschwunden. Mein Herz klopfte wie wild. Ich rannte über die Wiese, schaute hinter jede Bank und rief immer wieder ihren Namen. Auf einmal wurde es dunkel. Schwere Wolken zogen auf, und die ersten Tropfen fielen. Was, wenn Luna auf die Strasse gelaufen war? Ich hatte Tränen in den Augen. Da hörte ich ein Bellen. Es kam vom Kiosk am Parkeingang.\n\nSCHLUSS\nUnter dem Vordach sass Luna und wedelte mit dem Schwanz. Die Verkäuferin lachte: «Sie wollte wohl nicht nass werden.» Ich drückte Luna ganz fest. Von jetzt an halte ich die Leine immer gut fest.'
});

/* ---------- Niveau 2: Erzählanfang weiterschreiben ---------- */
E('keller', 2, 'Das Geräusch im Keller', 'Erzählanfang weiterschreiben', 240, {
  frage: 'Schreibe die Geschichte weiter. Der erste Satz ist vorgegeben – er gehört in deine Einleitung.',
  material: '**Erzählanfang:** «Als ich die Kellertür öffnete, hörte ich ein leises Kratzen.»',
  ideenFragen: ['**Wer** bist du, und **warum** gehst du in den Keller? Wann ist es?', 'Woher kommt das **Kratzen**? Was vermutest du zuerst?', 'Wie **steigt die Spannung**? Was siehst, hörst, fühlst du?', 'Was ist der **Höhepunkt** – der Moment, in dem sich alles zeigt?', 'Wie **endet** die Geschichte? Gibt es eine Überraschung?'],
  ideenPlatzhalter: 'Wer/warum: …\nDas Kratzen ist in Wirklichkeit: …\nSpannung steigt: …\nHöhepunkt: …\nEnde: …',
  checkliste: CHECK(['Meine Einleitung beginnt mit dem **vorgegebenen Satz**.', 'Ich nutze **Sinne** (hören, sehen, fühlen), um Spannung zu erzeugen.']),
  muster: 'EINLEITUNG\nAls ich die Kellertür öffnete, hörte ich ein leises Kratzen. Es war Freitagabend, meine Eltern waren im Kino, und ich sollte nur schnell eine Flasche Apfelsaft holen.\n\nHAUPTTEIL\nIch blieb auf der obersten Stufe stehen. Kratz. Kratz. Das Geräusch kam aus der hintersten Ecke, dort, wo die alten Kisten standen. «Hallo?», fragte ich. Meine Stimme klang dünn. Niemand antwortete. Ich tastete nach dem Lichtschalter, doch die Glühbirne flackerte nur kurz und ging dann aus. Jetzt war es stockdunkel. Mit zitternden Fingern schaltete ich die Taschenlampe meines Handys ein. Der Lichtkegel tanzte über Regale, Skier und Spinnweben. Das Kratzen wurde lauter. Dann raschelte etwas. Eine Kiste wackelte. Ich hielt den Atem an. Langsam, Schritt für Schritt, ging ich näher. Mein Herz hämmerte. Plötzlich sprang etwas aus der Kiste. Zwei leuchtende Augen. Ich schrie auf und liess beinahe das Handy fallen.\n\nSCHLUSS\nVor mir sass ein kleines graues Kätzchen und miaute kläglich. Es musste durch das offene Kellerfenster hereingeklettert sein. Ich lachte erleichtert und nahm es auf den Arm. Als meine Eltern nach Hause kamen, lag das Kätzchen schnurrend auf meinem Bett. Den Apfelsaft hatte ich vergessen.'
});

/* ---------- Niveau 3: Reizwörter, Spannungskurve selbst planen ---------- */
E('gewitter', 3, 'Gewitter, Schlüssel, alte Hütte', 'Reizwörtergeschichte', 320, {
  frage: 'Schreibe eine spannende Erzählung, in der die drei Reizwörter vorkommen. Plane die Spannungskurve selbst.',
  material: '**Reizwörter:** Gewitter · Schlüssel · alte Hütte — alle drei müssen in deiner Geschichte eine wichtige Rolle spielen.',
  ideenFragen: ['**Figuren, Ort, Zeit**: Wer ist unterwegs, wo und wann?', 'Welche **Rolle** spielen Gewitter, Schlüssel und alte Hütte?', '**Spannungskurve planen**: Notiere 3–4 Stationen, an denen die Spannung steigt.', '**Höhepunkt**: Was passiert im spannendsten Moment? Erzähle ihn später langsam und genau.', '**Schluss**: Wie löst sich die Spannung? Gibt es eine Wendung oder Pointe?'],
  ideenPlatzhalter: 'Figuren/Ort/Zeit: …\nGewitter: …  Schlüssel: …  alte Hütte: …\nSpannung 1: …\nSpannung 2: …\nSpannung 3: …\nHöhepunkt: …\nSchluss/Pointe: …',
  checkliste: CHECK(['Alle drei **Reizwörter** spielen eine wichtige Rolle.', 'Am **Höhepunkt** erzähle ich langsam und genau, mit kurzen Sätzen.', 'Meine Geschichte hat eine **Wendung** oder eine **Pointe**.']),
  muster: 'EINLEITUNG\nIm letzten Sommer wanderten mein Bruder Nico und ich auf die Alp unseres Onkels. Er hatte uns einen rostigen Schlüssel mitgegeben. «Für die alte Hütte am Waldrand, falls ihr eine Pause braucht», hatte er gesagt und dabei seltsam gelächelt.\n\nHAUPTTEIL\nAm Nachmittag färbte sich der Himmel schwefelgelb. In der Ferne grollte es. Nico zählte die Sekunden zwischen Blitz und Donner. «Sechs … fünf … vier.» Das Gewitter kam näher, viel schneller, als wir gedacht hatten. Dann prasselte der Regen los, so dicht, dass wir den Weg kaum noch sahen. Endlich tauchte die alte Hütte zwischen den Tannen auf. Die Fensterläden klapperten im Wind. Ich zog den Schlüssel aus der Tasche, doch meine Finger waren nass und kalt, und er rutschte mir zweimal aus der Hand. Ein Blitz zuckte ganz in der Nähe. Endlich drehte sich das Schloss. Drinnen roch es nach altem Holz und Rauch. Rauch? Im Ofen glühte noch Glut. Jemand war vor kurzem hier gewesen. Da knarrte über uns eine Diele. Nico packte meinen Arm. Schritte. Langsam. Sie kamen die Leitertreppe herunter. Ich hielt den Atem an. Ein Stiefel. Ein zweiter. Eine dunkle Gestalt mit Kapuze.\n\nSCHLUSS\n«Da seid ihr ja endlich!», sagte die Gestalt und zog die Kapuze herunter. Es war unser Onkel. Er hatte geahnt, dass das Gewitter kommen würde, und war vorausgegangen, um einzuheizen. Wir lachten, bis uns die Bäuche wehtaten. Den rostigen Schlüssel habe ich bis heute aufbewahrt.'
});
})();
