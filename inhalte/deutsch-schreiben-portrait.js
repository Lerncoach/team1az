/* Team 1 AZ – Deutsch › Schreiben › Portrait
   Drei Schreibaufgaben in drei Niveaus: In einem Informationstext eine bekannte Persönlichkeit vorstellen.
   Ablauf: 1) Person wählen und Informationen sammeln, 2) ordnen, 3) Fliesstext schreiben.
   Die Texte werden nicht automatisch bewertet: Die Lehrperson liest sie unter «Korrigieren». */
(() => {
const de = window.ZOPAMP_FAECHER.find(f => f.id === 'deutsch');
const por = de.themen.find(t => t.id === 'schreiben').unterkapitel.find(u => u.id === 'portrait');
por.niveaus = ['Einstieg', 'Mittel', 'Anspruchsvoll'];

por.einleitung = { titel: 'Das Portrait', text: 'Ein Portrait ist ein Informationstext über eine Person. Es informiert die Leserinnen und Leser sachlich und interessant: Wer ist diese Person, was hat sie erlebt und warum ist sie bekannt? Ein gutes Portrait entsteht in drei Schritten.', tabs: [
  { titel: '1 Sammeln', exponate: [{ typ: 'bloecke', bloecke: [
    'Zuerst sammelst du Informationen in Stichworten. Diese W-Fragen helfen dir:',
    { liste: ['**Wer** ist die Person? Was macht sie?', '**Wann** und **wo** wurde sie geboren?', '**Wie** verlief ihr Leben? (Kindheit, Ausbildung, Werdegang)', '**Was** hat sie erreicht? Wofür ist sie bekannt?', '**Wie** ist sie als Mensch? (Familie, Engagement, Eigenschaften)', '**Besonderes**: Was ist überraschend oder einmalig an ihr?'] },
    { merke: 'Nutze verlässliche Quellen (Lexikon, Sachbuch) und schreibe nur Stichworte – nicht ganze Sätze abschreiben.' }] }] },
  { titel: '2 Ordnen', exponate: [{ typ: 'bloecke', bloecke: [
    'Danach ordnest du die Stichworte. Was gehört an den Anfang, was in die Mitte, was an den Schluss? Was ist unwichtig und fällt weg?',
    { tabelle: { kopf: ['Teil', 'Inhalt'], zeilen: [
      ['**Titel**', 'Kurz und neugierig machend, z. B. «Die Frau, die zweimal den Nobelpreis gewann»'],
      ['**Einleitung**', 'Wer ist die Person, und warum ist sie bekannt? Ein interessanter Einstieg weckt Neugier.'],
      ['**Hauptteil**', 'Herkunft und Kindheit, Werdegang, Erfolge, Privates – in einer sinnvollen Reihenfolge, meist zeitlich.'],
      ['**Schluss**', 'Was macht die Person heute? Was bleibt von ihr? Eine kurze Zusammenfassung oder ein Ausblick.']] } }] }] },
  { titel: '3 Schreiben', exponate: [{ typ: 'bloecke', bloecke: [
    { liste: ['**Sachlich informieren**: Tatsachen statt Meinung. Keine Übertreibungen wie «der allerbeste Mensch der Welt».', '**In eigenen Worten** schreiben – nicht aus dem Internet abschreiben.', '**Fliesstext mit Absätzen**: pro Teil ein Absatz, keine Stichwortliste.', '**Zeitformen**: Vergangenes im Präteritum (Sie wurde 1867 geboren.), Gegenwärtiges im Präsens (Er lebt heute in Basel.).', '**Abwechslung**: Nicht jeder Satz beginnt mit «Sie» oder «Er». Verwende auch den Namen, den Beruf oder «die Sportlerin».', '**Zahlen und Daten** machen den Text genau.'] },
    { merke: 'Ein Portrait ist kein Fan-Brief: Es informiert. Deine Begeisterung darf man spüren – aber die Tatsachen stehen im Vordergrund.' }] }] }
]};

/* ---------- Die sechs Persönlichkeiten (Stand 2026) ---------- */
const W = n => `https://de.wikipedia.org/wiki/${n}`;
const P = {
  federer: { name: 'Roger Federer', kurz: 'Tennisspieler, Schweiz', link: W('Roger_Federer'), fakten: [
    'geboren am 8. August 1981 in Basel', 'war als Junge Balljunge am Tennisturnier Swiss Indoors in Basel', 'gewann 20 Grand-Slam-Turniere im Einzel, davon 8-mal Wimbledon', 'war insgesamt 310 Wochen die Nummer 1 der Weltrangliste',
    'beendete seine Karriere im September 2022 am Laver Cup in London', 'verheiratet mit Mirka, vier Kinder (zwei Zwillingspaare)', 'seine Stiftung unterstützt die Bildung von Kindern im südlichen Afrika und in der Schweiz', 'gilt als besonders fair und elegant'] },
  curie: { name: 'Marie Curie', kurz: 'Forscherin, Polen und Frankreich', link: W('Marie_Curie'), fakten: [
    'geboren am 7. November 1867 in Warschau (Polen)', 'durfte als Frau in Polen nicht studieren und zog darum nach Paris', 'entdeckte 1898 mit ihrem Mann Pierre die chemischen Elemente Polonium und Radium', 'erhielt 1903 als erste Frau einen Nobelpreis (Physik)',
    'erhielt 1911 einen zweiten Nobelpreis (Chemie) – als erster Mensch in zwei verschiedenen Naturwissenschaften', 'wurde die erste Professorin an der Universität Sorbonne in Paris', 'baute im Ersten Weltkrieg Röntgenwagen für verwundete Soldaten', 'starb am 4. Juli 1934 an den Folgen der radioaktiven Strahlung'] },
  einstein: { name: 'Albert Einstein', kurz: 'Physiker, Deutschland, Schweiz und USA', link: W('Albert_Einstein'), fakten: [
    'geboren am 14. März 1879 in Ulm (Deutschland)', 'studierte am Polytechnikum in Zürich (heute ETH Zürich)', 'wurde 1901 Schweizer Bürger', 'arbeitete von 1902 bis 1909 am Patentamt in Bern',
    'veröffentlichte 1905 mehrere bahnbrechende Arbeiten, unter anderem zur Relativitätstheorie (E = mc²)', 'erhielt 1921 den Nobelpreis für Physik', 'zog 1933 vor den Nationalsozialisten in die USA', 'starb am 18. April 1955 in Princeton (USA)'] },
  malala: { name: 'Malala Yousafzai', kurz: 'Kämpferin für Bildung, Pakistan', link: W('Malala_Yousafzai'), fakten: [
    'geboren am 12. Juli 1997 in Mingora (Pakistan)', 'setzte sich schon als Kind dafür ein, dass Mädchen zur Schule gehen dürfen', 'wurde 2012 auf dem Schulweg von den Taliban angeschossen', 'überlebte schwer verletzt und wurde in England behandelt',
    'gründete 2013 den «Malala Fund» für die Bildung von Mädchen', 'erhielt 2014 mit 17 Jahren den Friedensnobelpreis – als jüngste Preisträgerin', 'schrieb das Buch «Ich bin Malala»', 'schloss 2020 ihr Studium an der Universität Oxford ab'] },
  messi: { name: 'Lionel Messi', kurz: 'Fussballspieler, Argentinien', link: W('Lionel_Messi'), fakten: [
    'geboren am 24. Juni 1987 in Rosario (Argentinien)', 'war als Kind zu klein – er brauchte eine teure Behandlung mit Wachstumshormonen', 'der FC Barcelona bezahlte die Behandlung; mit 13 Jahren zog er nach Spanien', 'ist der Rekordtorschütze des FC Barcelona',
    'gewann achtmal den Ballon d’Or für den besten Fussballer der Welt (Rekord)', 'wurde 2022 mit Argentinien Weltmeister', 'spielt seit 2023 in den USA bei Inter Miami', 'verheiratet mit Antonela Roccuzzo, drei Söhne'] },
  frank: { name: 'Anne Frank', kurz: 'Tagebuchschreiberin, Deutschland und Niederlande', link: W('Anne_Frank'), fakten: [
    'geboren am 12. Juni 1929 in Frankfurt am Main (Deutschland)', 'die jüdische Familie floh 1933/34 vor den Nationalsozialisten nach Amsterdam', 'bekam zum 13. Geburtstag ein Tagebuch geschenkt', 'versteckte sich ab Juli 1942 mit ihrer Familie über zwei Jahre im «Hinterhaus»',
    'schrieb ihr Tagebuch in Briefen an eine erfundene Freundin «Kitty»', 'das Versteck wurde im August 1944 entdeckt', 'starb Anfang 1945 im Konzentrationslager Bergen-Belsen', 'ihr Vater Otto veröffentlichte das Tagebuch 1947 – der Anne Frank Fonds hat seinen Sitz in Basel'] }
};
const ALLE = ['federer', 'curie', 'einstein', 'malala', 'messi', 'frank'];
const personen = anzahlFakten => ALLE.map(k => ({ ...P[k], fakten: anzahlFakten ? P[k].fakten.slice(0, anzahlFakten) : [] }));

const SAMMELN = 'Wer ist die Person? Was macht sie?\nWann und wo wurde sie geboren?\nWie verlief ihr Leben? (Kindheit, Ausbildung, Werdegang)\nWas hat sie erreicht? Wofür ist sie bekannt?\nWie ist sie als Mensch? (Familie, Engagement)\nBesonderes:';
const ORDNEN = 'Titel:\nEinleitung – Wer ist es? Warum bekannt?\nHauptteil 1 – Herkunft und Kindheit:\nHauptteil 2 – Werdegang und Erfolge:\nHauptteil 3 – Privates und Engagement:\nBesonderes:\nSchluss – heute / was bleibt:';
const THEORIE = woerter => ({ titel: 'Portrait: so gehst du vor', bloecke: [{ liste: ['**1. Sammeln**: Person wählen, Informationen mit den W-Fragen in Stichworten notieren – auch **Besonderes**.', '**2. Ordnen**: Titel – Einleitung – Hauptteil – Schluss. Unwichtiges streichen.', '**3. Schreiben**: sachlicher Fliesstext in eigenen Worten, mit Absätzen.', `Länge: ca. **${woerter} Wörter**`] }] });
const CHECK = extra => ['Mein Text hat einen **Titel**.', 'Die **Einleitung** sagt, wer die Person ist und warum sie bekannt ist.', 'Im **Hauptteil** stehen die wichtigsten Informationen in einer sinnvollen Reihenfolge.', 'Der **Schluss** rundet den Text ab.', 'Ich schreibe **sachlich** und in **eigenen Worten**, mit **Absätzen**.', ...extra];
const PT = (id, niveau, titel, woerter, q) => window.ZOPAMP_AUFGABE({ id: `de-portrait-${id}`, fach: 'deutsch', kapitel: 'schreiben/portrait', niveau, thema: 'Eine Persönlichkeit vorstellen', titel,
  art: `Portrait schreiben · ca. ${woerter} Wörter`, theorie: THEORIE(woerter), fragen: [{ typ: 'portrait', woerter, sammeln: SAMMELN, ordnen: ORDNEN, ...q }] });

/* ---------- Niveau 1: Faktenkarte mit 8 Informationen ---------- */
PT('n1', 1, 'Eine berühmte Person vorstellen', 150, {
  frage: 'Stelle eine bekannte Persönlichkeit in einem Portrait vor. Wähle eine Person aus – du erhältst eine Faktenkarte.',
  personen: personen(8),
  recherche: 'Wähle aus der Faktenkarte die Informationen aus, die dir wichtig sind, und notiere sie in Stichworten.',
  hilfe: '**So beginnst du:** Titel, dann ein Satz, der neugierig macht, z. B. «Er hat 20 Grand-Slam-Turniere gewonnen – und war früher selbst Balljunge.» Schreibe danach je einen Absatz zu Leben, Erfolgen und Besonderem. Am Schluss: Was macht die Person heute?',
  checkliste: CHECK(['Ich verwende **mindestens fünf Informationen** von der Faktenkarte.']),
  muster: 'Der Balljunge, der Wimbledon achtmal gewann\n\nRoger Federer ist einer der erfolgreichsten Tennisspieler aller Zeiten. Viele Menschen auf der ganzen Welt bewundern ihn für sein elegantes Spiel.\n\nFederer wurde am 8. August 1981 in Basel geboren. Schon als Junge war er beim Tennisturnier Swiss Indoors dabei – allerdings als Balljunge. Später stand er selbst auf dem Platz. Er gewann 20 Grand-Slam-Turniere, davon achtmal Wimbledon. Insgesamt war er 310 Wochen die Nummer 1 der Welt.\n\nRoger Federer ist mit Mirka verheiratet und hat vier Kinder. Mit seiner Stiftung hilft er Kindern im südlichen Afrika und in der Schweiz, zur Schule zu gehen.\n\nIm September 2022 beendete er seine Karriere am Laver Cup in London. Viele Fans weinten mit ihm. Er bleibt ein Vorbild für Fairness auf und neben dem Platz.'
});

/* ---------- Niveau 2: vier Fakten, den Rest selbst recherchieren ---------- */
PT('n2', 2, 'Portrait: über eine Persönlichkeit informieren', 240, {
  frage: 'Informiere in einem Portrait über eine bekannte Persönlichkeit. Du erhältst vier Fakten – weitere Informationen suchst du selbst.',
  personen: personen(4),
  recherche: 'Das sind die ersten Fakten. Suche **mindestens vier weitere Informationen** im Lexikon, z. B. zu Werdegang, Erfolgen und Besonderem. Notiere nur Stichworte.',
  hilfe: '**Tipp:** Beginne mit einem Einstieg, der neugierig macht (eine überraschende Tatsache oder eine Frage). Ordne den Hauptteil zeitlich: Kindheit – Werdegang – Erfolge. Wechsle zwischen Name, Beruf und «sie/er» ab.',
  checkliste: CHECK(['Ich habe **mindestens vier zusätzliche Informationen** selbst recherchiert.', 'Vergangenes steht im **Präteritum**, Gegenwärtiges im **Präsens**.']),
  muster: 'Die Frau, die zweimal den Nobelpreis gewann\n\nIn Polen durfte sie als Frau nicht studieren. Trotzdem wurde Marie Curie eine der berühmtesten Forscherinnen der Geschichte.\n\nMarie Curie wurde am 7. November 1867 in Warschau geboren. Weil Frauen dort nicht an die Universität durften, zog sie nach Paris. An der Sorbonne studierte sie Physik und Mathematik und lernte den Physiker Pierre Curie kennen, den sie heiratete.\n\nGemeinsam erforschten die beiden die Strahlung bestimmter Stoffe. 1898 entdeckten sie zwei neue chemische Elemente: Polonium und Radium. Für ihre Forschung erhielt Marie Curie 1903 als erste Frau einen Nobelpreis. 1911 folgte ein zweiter Nobelpreis, diesmal in Chemie. Bis heute ist sie der einzige Mensch, der Nobelpreise in zwei verschiedenen Naturwissenschaften gewonnen hat. Zudem wurde sie die erste Professorin an der Sorbonne.\n\nIm Ersten Weltkrieg baute die Forscherin Röntgenwagen. Damit konnten Ärzte verwundete Soldaten direkt an der Front untersuchen.\n\nDie Gefahren der Strahlung kannte man damals noch kaum. Marie Curie starb 1934 an den Folgen. Ihre Notizbücher sind bis heute radioaktiv. Ihre Entdeckungen helfen aber noch heute, zum Beispiel in der Krebsbehandlung.'
});

/* ---------- Niveau 3: selbst recherchieren, Quellen angeben ---------- */
PT('n3', 3, 'Ein Portrait recherchieren und schreiben', 320, {
  frage: 'Recherchiere selbst und verfasse ein informatives Portrait über eine bekannte Persönlichkeit.',
  personen: personen(0),
  recherche: 'Recherchiere in **mindestens zwei Quellen** (z. B. Lexikon, Sachbuch, Zeitungsartikel). Notiere bei jeder Information kurz, woher sie stammt. Prüfe Zahlen und Daten in einer zweiten Quelle.',
  hilfe: '**Anspruchsvoll:** Wähle einen Titel und einen Einstieg, die neugierig machen. Gewichte: Nicht alles ist gleich wichtig – erkläre, **warum** die Person bedeutend ist. Gib am Schluss deine **Quellen** an (z. B. «Quellen: Wikipedia, Artikel …, abgerufen am …»).',
  checkliste: CHECK(['Ich erkläre, **warum** die Person bedeutend ist – nicht nur, was sie gemacht hat.', 'Ich habe Daten und Zahlen in **zwei Quellen** geprüft.', 'Am Schluss stehen meine **Quellenangaben**.']),
  muster: 'Ich bin Malala – das Mädchen, das für die Schule kämpfte\n\nAm 9. Oktober 2012 stoppten bewaffnete Männer einen Schulbus im Swat-Tal in Pakistan. «Wer ist Malala?», fragte einer – dann fielen Schüsse. Die 15-jährige Malala Yousafzai überlebte schwer verletzt. Heute ist sie eine der bekanntesten Stimmen für die Bildung von Mädchen weltweit.\n\nMalala wurde am 12. Juli 1997 in Mingora geboren. Ihr Vater leitete eine Schule und ermutigte sie, ihre Meinung zu sagen. Als die Taliban Mädchen den Schulbesuch verbieten wollten, schrieb Malala unter einem Decknamen ein Online-Tagebuch für die BBC. Sie berichtete, wie es ist, in Angst zu leben und trotzdem lernen zu wollen. Dadurch wurde sie bekannt – und zur Zielscheibe.\n\nNach dem Anschlag wurde sie in England behandelt, wo sie mit ihrer Familie blieb. Statt zu schweigen, sprach sie nun noch lauter: 2013 hielt sie eine Rede vor den Vereinten Nationen und gründete den Malala Fund, der Mädchen den Schulbesuch ermöglicht. 2014 erhielt sie mit 17 Jahren den Friedensnobelpreis. Sie ist bis heute die jüngste Preisträgerin. Ihre Geschichte erzählte sie im Buch «Ich bin Malala».\n\nMalala ist bedeutend, weil sie zeigt, dass eine einzelne junge Person etwas verändern kann. 2020 schloss sie ihr Studium in Oxford ab. Noch immer können weltweit Millionen Mädchen nicht zur Schule gehen. Malala setzt sich weiter dafür ein, dass sich das ändert.\n\nQuellen: Wikipedia «Malala Yousafzai»; malala.org; Nobelpreis-Website nobelprize.org'
});
})();
