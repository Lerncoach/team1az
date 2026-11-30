/*
  ZoPAmP – Einstellungen
  ----------------------
  Solange SUPABASE_URL leer ist, läuft die Plattform im DEMO-MODUS:
  Alles wird nur im eigenen Browser gespeichert (zum Ausprobieren).

  Für den echten Betrieb die drei Werte aus deinem Supabase-Projekt eintragen
  (siehe ANLEITUNG.md, Schritt 5).
*/
window.ZOPAMP_CONFIG = {
  // z. B. "https://abcdefghijkl.supabase.co"
  SUPABASE_URL: "https://bprlnbjgrzbvvnpyulfi.supabase.co",

  // Der "Publishable key" (in älteren Projekten "anon public key").
  // Dieser Schlüssel darf öffentlich sein – die Daten sind durch die Sicherheitsregeln geschützt.
  SUPABASE_KEY: "sb_publishable_YKaN9y9x6d_dbLCM7hXwpQ_26a2GauF",

  // Deine eigene E-Mail-Adresse, z. B. "vorname.nachname@gmail.com".
  // Schüler melden sich nur mit Benutzernamen an. Intern wird daraus
  // "vorname.nachname+benutzername@gmail.com". Es werden KEINE E-Mails verschickt.
  EMAIL_BASIS: "lerncoach1@outlook.com"
};
