/*
  ZoPAmP – Fächer, Kapitel und Lerninhalte
  ----------------------------------------
  Jedes Fach hat eine Liste "themen" (Kapitel). Jedes Kapitel hat eine Liste "aufgaben"
  und kann "unterkapitel" haben (beliebig tief). Aufgaben in Unterkapiteln melden sich mit
  einem Pfad an, z. B. kapitel: "grammatik/rechtschreibung/dasdass".
  Jede Aufgabe braucht eine eindeutige "id" – unter dieser id wird der Fortschritt
  der Schüler gespeichert. Eine id später nicht mehr ändern!

  Beispiel für eine Aufgabe (noch nicht aktiv):
    { id: "de-grammatik-wortarten-1", titel: "Nomen erkennen", niveau: "Grundansprüche" }
*/
window.ZOPAMP_FAECHER = [
  { id: "deutsch", name: "Deutsch", icon: "deutsch", themen: [
    { id: "hoeren",     titel: "Hören",     niveaus: ["Einstieg", "Mittel", "Anspruchsvoll", "Profi"], aufgaben: [] },
    { id: "lesen",      titel: "Lesen",     niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] },
    { id: "schreiben",  titel: "Schreiben", aufgaben: [], unterkapitel: [
      { id: "bericht",          titel: "Bericht",          aufgaben: [] },
      { id: "erzaehlung",       titel: "Erzählung",        aufgaben: [] },
      { id: "portrait",         titel: "Portrait",         aufgaben: [] },
      { id: "bildbeschreibung", titel: "Bildbeschreibung", aufgaben: [] }
    ]},
    { id: "diktat",     titel: "Diktat",    niveaus: ["Einsteigen", "Verstehen", "Anwenden", "Profi"], diktat: "de", aufgaben: [] },
    { id: "grammatik",  titel: "Grammatik", aufgaben: [], unterkapitel: [
      { id: "morpheme",        titel: "Morpheme",        aufgaben: [] },
      { id: "wortarten",       titel: "Wortarten",       aufgaben: [], unterkapitel: [
        { id: "nomen",      titel: "Nomen",      niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] },
        { id: "verben",     titel: "Verben",     niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] },
        { id: "adjektive",  titel: "Adjektive",  niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] },
        { id: "pronomen",   titel: "Pronomen",   niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] },
        { id: "partikeln",  titel: "Partikeln",  niveaus: ["Einstieg", "Mittel", "Fortgeschritten", "Anspruchsvoll"], aufgaben: [] }
      ]},
      { id: "rechtschreibung", titel: "Rechtschreibung", aufgaben: [], unterkapitel: [
        { id: "grossklein", titel: "Gross- und Kleinschreibung", aufgaben: [] },
        { id: "dasdass",    titel: "das oder dass?",             aufgaben: [] }
      ]},
      { id: "kommasetzung",    titel: "Kommasetzung",    aufgaben: [] }
    ]},
    { id: "sprint",     titel: "Ghost Race", sprint: "deutsch", aufgaben: [] }
  ]},
  { id: "english", name: "English", icon: "english", themen: [
    { id: "u3", titel: "U3 Across the water",   aufgaben: [] },
    { id: "u4", titel: "U4 Around the world",   aufgaben: [] },
    { id: "u5", titel: "U5 Forces of nature",   aufgaben: [] },
    { id: "u6", titel: "U6 Enjoy your meal",    aufgaben: [] },
    { id: "u7", titel: "U7 Living with screens", aufgaben: [] },
    { id: "dictation", titel: "Dictation (Diktat)", niveaus: ["Einsteigen", "Verstehen", "Anwenden", "Profi"], diktat: "en", aufgaben: [] },
    { id: "sprint", titel: "Ghost Race", sprint: "english", aufgaben: [] }
  ]},
  { id: "franzoesisch", name: "Französisch", icon: "franzoesisch", themen: [
    { id: "u2", titel: "Unité 2 · Amitiés pour la vie", aufgaben: [], unterkapitel: [
      { id: "comprehension-ecrite", titel: "Compréhension écrite (Lesen)", niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "grammaire",            titel: "Grammaire",                    niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "vocabulaire",          titel: "Vocabulaire",                  niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] }
    ]},
    { id: "u3", titel: "Unité 3 · 3, 2, 1… feu!", aufgaben: [], unterkapitel: [
      { id: "comprehension-ecrite", titel: "Compréhension écrite (Lesen)", niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "grammaire",            titel: "Grammaire",                    niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "vocabulaire",          titel: "Vocabulaire",                  niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] }
    ]},
    { id: "u4", titel: "Unité 4 · Faits divers", aufgaben: [], unterkapitel: [
      { id: "comprehension-ecrite", titel: "Compréhension écrite (Lesen)", niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "grammaire",            titel: "Grammaire",                    niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "vocabulaire",          titel: "Vocabulaire",                  niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] }
    ]},
    { id: "u5", titel: "Unité 5 · Coup de théâtre", aufgaben: [], unterkapitel: [
      { id: "comprehension-ecrite", titel: "Compréhension écrite (Lesen)", niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "grammaire",            titel: "Grammaire",                    niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "vocabulaire",          titel: "Vocabulaire",                  niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] }
    ]},
    { id: "u6", titel: "Unité 6 · Nous faisons notre pub", aufgaben: [], unterkapitel: [
      { id: "comprehension-ecrite", titel: "Compréhension écrite (Lesen)", niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "grammaire",            titel: "Grammaire",                    niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] },
      { id: "vocabulaire",          titel: "Vocabulaire",                  niveaus: ["Einstieg", "Mittel", "Anspruchsvoll"], aufgaben: [] }
    ]}
  ]},
  { id: "mathe", name: "Mathe", icon: "mathe", themen: [] },
  { id: "nt", name: "Natur und Technik", icon: "nt", themen: [
    { id: "biologie", titel: "Biologie", aufgaben: [] },
    { id: "chemie",   titel: "Chemie",   aufgaben: [] },
    { id: "physik",   titel: "Physik",   aufgaben: [], unterkapitel: [
      { id: "bewegung", titel: "Bewegung", aufgaben: [] },
      { id: "energie",  titel: "Energie",  aufgaben: [] }
    ]}
  ]},
  { id: "geographie", name: "Geographie", icon: "geographie", themen: [
    { id: "planet-erde-wetter", titel: "Planet, Erde, Wetter", aufgaben: [] }
  ]},
  { id: "geschichte", name: "Geschichte", icon: "geschichte", themen: [
    { id: "absolutismus", titel: "Absolutismus", aufgaben: [] }
  ]},
  { id: "informatik", name: "Medien und Informatik", icon: "informatik", themen: [
    { id: "internet", titel: "Das Internet", aufgaben: [] }
  ]}
];

/* Aufgaben anmelden: Die Dateien im Ordner "inhalte" rufen diese Funktion auf. */
window.ZOPAMP_AUFGABE = a => {
  const f = window.ZOPAMP_FAECHER.find(x => x.id === a.fach);
  let liste = f ? f.themen : [], t = null;
  for (const teil of String(a.kapitel).split('/')) { t = liste.find(x => x.id === teil); if (!t) break; liste = t.unterkapitel || []; }
  if (!t) { console.error('ZoPAmP: Kapitel nicht gefunden für Aufgabe', a.id); return; }
  const alle = k => [...(k.aufgaben || []), ...(k.unterkapitel || []).flatMap(alle)];
  if (window.ZOPAMP_FAECHER.some(x => x.themen.some(k => alle(k).some(y => y.id === a.id)))) { console.error('ZoPAmP: doppelte Aufgaben-id', a.id); return; }
  t.aufgaben.push(a);
};
