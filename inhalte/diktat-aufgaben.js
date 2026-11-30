/* Team 1 AZ – Diktat: je vier Niveaus in Deutsch und English.
   Die Sätze stehen in diktat-de-1.js … diktat-en-4.js. Bei jedem Diktat werden zufällig Sätze gezogen. */
(() => {
const INFO = {
  de: { fach: 'deutsch', kapitel: 'diktat', titel: ['Kurze Sätze', 'Längere Sätze', 'Nebensätze und Kommas', 'Profi-Diktat'],
    text: ['Grundwortschatz, Nomen gross, Doppelkonsonanten, sp/st – ohne Kommas.', 'ie/ih, ck/tz, d/t, Dehnungs-h, Präteritum, Fragen und Aufzählungen.', 'das/dass, Nominalisierungen, Zeitangaben, Kommas bei Nebensätzen und Relativsätzen.', 'Fremdwörter, schwierige Gross- und Kleinschreibung, Getrennt- und Zusammenschreibung, Kommas bei Infinitivgruppen.'] },
  en: { fach: 'english', kapitel: 'dictation', titel: ['Short sentences', 'Past and present', 'Homophones and clauses', 'Expert dictation'],
    text: ['Basic words, capital letters, present simple.', 'Past simple, irregular verbs, there/their/they’re, short forms.', 'Present perfect, conditionals, your/you’re, its/it’s, relative clauses.', 'Tricky spellings (necessary, separate …), silent letters, passive voice, complex sentences.'] }
};
for (const sp of ['de', 'en']) for (const n of [1, 2, 3, 4]) {
  const I = INFO[sp];
  window.ZOPAMP_AUFGABE({ id: `${sp}-diktat-${n}`, fach: I.fach, kapitel: I.kapitel, niveau: n, thema: sp === 'en' ? 'Dictation' : 'Diktat',
    titel: `${sp === 'en' ? 'Dictation' : 'Diktat'} · ${I.titel[n - 1]}`, art: sp === 'en' ? 'Dictation' : 'Diktat', beschreibung: I.text[n - 1],
    diktat: { sprache: sp, niveau: n }, sprache: sp, fragen: [] });
}
})();
