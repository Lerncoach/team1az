# Team 1 AZ online stellen – Schritt für Schritt

Zeitbedarf: etwa 30 Minuten. Du brauchst keine Programmierkenntnisse.

Team 1 AZ besteht aus zwei Teilen:

| Teil | Wozu | Kosten |
|---|---|---|
| **GitHub Pages** | Die Webseite mit deiner Adresse, z. B. `https://deinname.github.io/zopamp` | gratis |
| **Supabase** | Logins und gespeicherter Fortschritt | gratis (Free Plan) |

> **Ausprobieren ohne Einrichtung:** Öffne `index.html` im Browser. Solange in `config.js` nichts eingetragen ist, läuft Team 1 AZ im **Demo-Modus** (Daten nur im eigenen Browser).
> Demo-Logins: Schüler `az-7a-ble` oder `cz-7a-aha` / `12345` · Lehrperson `lehrer` (AZ) oder `lehrer-cz` (CZ) / `lehrer123`

---

## Teil A – Datenbank (Supabase)

### Schritt 1: Projekt erstellen
1. Auf **supabase.com** ein Konto eröffnen (z. B. mit deinem GitHub-Konto).
2. **New project** → Name `zopamp`, ein sicheres Datenbank-Passwort wählen (gut aufbewahren).
3. **Region:** eine Region in Europa wählen (z. B. *Central EU (Frankfurt)* oder, falls angeboten, *Zurich*).
4. Warten, bis das Projekt bereit ist (1–2 Minuten).

### Schritt 2: Login-Einstellungen
1. Links **Authentication** → **Sign In / Providers** → **Email**.
2. **Confirm email** ausschalten → speichern.
   (Schüler haben keine echten E-Mail-Adressen, deshalb darf keine Bestätigung verlangt werden.)
3. **Allow new users to sign up** muss eingeschaltet bleiben (damit du Konten erstellen kannst).
4. Links **Authentication** → **Rate Limits**: «Sign-ups and sign-ins» auf z. B. **150** pro 5 Minuten erhöhen.
   Wichtig: Alle Kinder im Schulhaus surfen über dieselbe Internetadresse. Mit dem Standardwert könnten sich sonst nicht alle gleichzeitig anmelden.

### Schritt 3: Tabellen anlegen
1. Links **SQL Editor** → **New query**.
2. Den ganzen Inhalt der Datei `supabase/1-einrichtung.sql` hineinkopieren → **Run**.
3. Es sollte «Success. No rows returned» erscheinen.

### Schritt 4: Dein Lehrer-Konto
1. Links **Authentication** → **Users** → **Add user** → **Create new user**.
2. Deine E-Mail-Adresse und ein Passwort eingeben, **Auto Confirm User** anhaken → erstellen.
3. Im **SQL Editor** eine neue Abfrage öffnen, den Inhalt von `supabase/2-lehrperson-freischalten.sql` einfügen, die E-Mail-Adressen **beim richtigen Team** eintragen (oben Team 1 AZ, unten Team 2 CZ) → **Run**.

> **Weitere Lehrpersonen und zwei Teams:** Für jede Lehrperson in Schritt 4 einen Benutzer mit ihrer E-Mail-Adresse erstellen und ihre Adresse im Skript beim richtigen Team eintragen. Jede Lehrperson sieht nur die Klassen, Ergebnisse, Aufträge, Reflexionen und eigenen Aufgaben **ihres** Teams. Die Benutzernamen der Kinder beginnen mit dem Team: `az-` bzw. `cz-` (z. B. `az-7a-ble`, `cz-7a-aha`), weil es 7a und 7b in beiden Teams gibt. Beim Anlegen ergänzt die Plattform das automatisch. `EMAIL_BASIS` in `config.js` bleibt deine Adresse.

> **Update (Rückmeldungen und Aufträge):** Hast du die Datenbank schon *vor* diesem Update eingerichtet, führe einmal zusätzlich `supabase/3-update-rueckmeldungen-auftraege.sql` im SQL Editor aus. Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Korrigieren, Reflexion, Inhalte ein-/ausblenden, Aufträge an einzelne Kinder, Abmelden und Black Out):** Hast du die Datenbank schon *vor* diesem Update eingerichtet, führe einmal zusätzlich `supabase/4-update-training-reflexion.sql` im SQL Editor aus (falls noch nicht geschehen, vorher auch Skript 3). Bei einer neuen Einrichtung ist alles bereits in `1-einrichtung.sql` enthalten.

> **Update (Editor für eigene Aufgaben):** Hast du die Datenbank schon *vor* diesem Update eingerichtet, führe einmal zusätzlich `supabase/5-update-editor.sql` im SQL Editor aus. Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Reflexion mit Vorsatz für nächste Woche):** Hast du die Datenbank schon *vor* diesem Update eingerichtet, führe einmal zusätzlich `supabase/6-update-reflexion-ziele.sql` im SQL Editor aus. Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Zwei Teams AZ und CZ):** Hast du die Datenbank schon *vor* diesem Update eingerichtet, führe einmal zusätzlich `supabase/7-update-teams.sql` aus, und zwar **als letztes** Update-Skript. Bestehende Konten gehören danach zu Team AZ. Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Combat-Mode):** Für den Reiter «⚔️ Combat» führe einmal `supabase/8-update-combat.sql` aus (nach `7-update-teams.sql`). Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Taktikraum):** Für den Reiter «♟️ Taktikraum» führe einmal `supabase/9-update-taktikraum.sql` aus (nach `8-update-combat.sql`). Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.

> **Update (Size It Up und Spielauswahl):** Führe einmal `supabase/11-update-size-it-up.sql` aus (nach `9-update-taktikraum.sql`). Danach gibt es im Taktikraum das Spiel «Size It Up» (zu zweit und allein), und die Lehrperson kann beim Öffnen ein einzelnes Spiel freigeben. Bei einer neuen Einrichtung ist das bereits in `1-einrichtung.sql` enthalten.
   Unten muss eine Zeile mit `teacher` erscheinen.

### Schritt 5: Schlüssel in `config.js` eintragen
1. Im Supabase-Projekt oben auf **Connect** klicken (oder **Project Settings** → **Data API** und **API Keys**).
2. Kopieren:
   - **Project URL** (sieht aus wie `https://abcd1234.supabase.co`)
   - **Publishable key** (in älteren Projekten: *anon public key*)
3. Die Datei `config.js` mit einem Texteditor öffnen und eintragen:

```js
window.ZOPAMP_CONFIG = {
  SUPABASE_URL: "https://abcd1234.supabase.co",
  SUPABASE_KEY: "sb_publishable_...",
  EMAIL_BASIS: "deine.adresse@gmail.com"
};
```

`EMAIL_BASIS` ist deine eigene E-Mail-Adresse. Aus dem Schüler `az-7a-ble` wird intern `deine.adresse+az-7a-ble@gmail.com`. Es werden **keine** E-Mails verschickt. Diese Einstellung später nicht mehr ändern, sonst passen die bestehenden Logins nicht mehr.

> Der Publishable key darf öffentlich auf GitHub stehen. Die Daten sind durch die Sicherheitsregeln aus Schritt 3 geschützt: Jedes Kind sieht nur seine eigenen Ergebnisse, nur du siehst alle. **Niemals** den *secret key* bzw. *service_role key* in `config.js` eintragen.

---

## Teil B – Webseite (GitHub Pages)

### Schritt 6: Repository erstellen
1. Auf **github.com** ein Konto eröffnen. Der Benutzername wird Teil der Adresse.
2. Oben rechts **+** → **New repository** → Name `zopamp` → **Public** → **Create repository**.

### Schritt 7: Dateien hochladen
1. Im neuen Repository auf **uploading an existing file** klicken.
2. Den **Inhalt** des entpackten Ordners `zopamp` hineinziehen: alle Dateien (`index.html`, `app.js`, `aufgaben.js`, `museum.js`, `styles.css`, `config.js`, `inhalte.js`, `ANLEITUNG.md`, `ANLEITUNG.html`) und die Ordner `inhalte` und `supabase`.
   Wichtig: `index.html` muss direkt im Repository liegen, nicht in einem Unterordner.
3. Unten **Commit changes** klicken.

### Schritt 8: Webseite einschalten
1. Im Repository **Settings** → **Pages**.
2. **Source:** *Deploy from a branch* → Branch **main**, Ordner **/ (root)** → **Save**.
3. Nach 1–2 Minuten erscheint oben die Adresse, z. B. `https://deinname.github.io/zopamp`.

---

## Teil C – Loslegen

1. Die Adresse öffnen und dich mit **deiner E-Mail-Adresse** und deinem Passwort anmelden.
2. **Schüler verwalten** → **Klassenliste einfügen**. Öffne die Zugangsdaten-Datei deines Teams (`Team1-AZ-Zugangsdaten.html` bzw. `Team2-CZ-Zugangsdaten.html`), klicke bei Klasse 7a auf **Liste kopieren**, füge die Liste ein und klicke **Konten aus Liste erstellen**. Danach dasselbe für 7b.
3. Die Zugangskarten aus dieser Datei ausdrucken und verteilen. Die Datei enthält alle Passwörter: **nicht auf GitHub hochladen**.
4. Die Kinder melden sich mit Benutzername (z. B. `az-7a-ble` oder `cz-7a-aha`, Gross- oder Kleinschreibung egal) und ihrem Passwort an (2 Buchstaben + 4 Ziffern, z. B. kb4827; Gross- und Kleinschreibung egal).

> Supabase verlangt Passwörter mit mindestens 6 Zeichen. Die Schülerpasswörter (2 Buchstaben + 4 Ziffern) erfüllen das. Ältere, kürzere Passwörter ergänzt die Plattform intern automatisch. Konten darum immer über Team 1 AZ anlegen, nicht direkt in Supabase.

Alternativ: **Ganze Klasse anlegen** erstellt nummerierte Konten (z. B. `az-7c-01`, `az-7c-02` …) mit zufälligen Passwörtern (2 Buchstaben + 4 Ziffern).

Unter **Übersicht** siehst du pro Kind und Fach, wie viele Aufgaben gelöst wurden, die durchschnittliche Punktzahl und die letzte Aktivität. Mit einem Klick auf eine Zeile erscheinen alle Einzelergebnisse. Mit **Als CSV herunterladen** kannst du die Daten in Excel öffnen.

---

## Änderungen später

- **Dateien ändern:** Im Repository auf die Datei klicken → Stift-Symbol → ändern → **Commit changes**. Die Webseite ist nach 1–2 Minuten aktualisiert.
- **Eigene Aufgaben** erstellst du direkt auf der Plattform im Reiter **Editor** (oben rechts). Eine neue Aufgabe ist zuerst ein Entwurf und nur für dich sichtbar. Erst mit **Freigeben** sehen sie die Schülerinnen und Schüler. Bestehende Aufgaben kannst du als Vorlage nehmen: Aufgabe unter «Inhalte» öffnen → **In den Editor kopieren**.
- **Grössere Inhalte** (ganze Kapitel) werden in den Dateien im Ordner `inhalte` eingetragen.
- **Neues Schuljahr:** Alte Konten unter «Schüler verwalten» löschen oder eine neue Klasse anlegen.

## Aufgaben mit YouTube-Videos

Die Hörverständnisse liegen im Ordner `inhalte` (z. B. `deutsch-hoeren-1.js` für Niveau 1). Eine Aufgabe mit Video sieht so aus – statt `text` steht `youtube`:

```js
H({
  id: 'de-hoeren-1-video-sport-1', thema: 'Sport', titel: 'Titel des Videos', art: 'Video',
  youtube: { id: 'dQw4w9WgXcQ', start: 0, ende: 300 },
  quelle: 'Kanalname auf YouTube',
  fragen: [ ... ]
});
```

- Die `id` des Videos ist der Teil nach `watch?v=` in der YouTube-Adresse.
- `start` und `ende` (in Sekunden) sind freiwillig, damit nur ein Ausschnitt läuft.
- Am einfachsten: Schick Claude den Link und das Transkript (YouTube → «…mehr» → «Transkript anzeigen»). Claude schreibt die Fragen und die fertige Aufgabe.

**Vorlesefunktion:** Die Hörtexte liest der Browser vor. Am besten klingt es in Chrome, Edge oder Safari. Fehlt auf einem Gerät eine deutsche Stimme, zeigt Team 1 AZ einen Hinweis.

## Datenschutz

- Verwende **Kürzel** als Benutzernamen und lass den Anzeigenamen leer oder trage nur Vornamen ein. Die Zuordnung Kürzel ↔ Kind behältst du für dich.
- Kläre mit der Schulleitung bzw. der ICT-Verantwortlichen ab, ob eine externe Plattform eingesetzt werden darf.
- Im Supabase Free Plan wird ein Projekt nach rund einer Woche ohne Nutzung pausiert. Du kannst es im Dashboard mit einem Klick wieder starten. Die Daten bleiben erhalten.

## Probleme?

| Meldung | Lösung |
|---|---|
| «Konto erstellt, aber noch nicht aktiv» | Schritt 2: «Confirm email» ausschalten. |
| «Zu viele Anmeldeversuche» / «Zu viele neue Konten» | Schritt 2, Punkt 4: Rate Limit erhöhen oder kurz warten. |
| «Das Profil konnte nicht geladen werden» | Schritt 3 nochmals ausführen. |
| Lehrer-Login zeigt den Schülerbereich | Schritt 4, Punkt 3 nochmals ausführen (richtige E-Mail eintragen). |
| «Email address … is invalid» beim Erstellen | In `config.js` bei `EMAIL_BASIS` eine echte Adresse eintragen (z. B. Gmail). |
| Seite bleibt weiss | `config.js` prüfen: Anführungszeichen und Kommas wie im Beispiel? |
