# STAND – Masterprojekt Johanniskreuz

**Diese Datei ist die einzige Doku-Datei für den Agenten:** Arbeitsregeln, Aufbau, aktueller Stand, Festlegungen und Pläne.
Lies sie zuerst, bei jeder Aufgabe. `CLAUDE.md` im Hauptordner zeigt nur hierher.
Für eine neue Etappe kommt ein eigener Plan dazu (`docs/PLAN-ETAPPE-<n>.md`); am Ende der Etappe wird er hier eingearbeitet und gelöscht.

- Version der App: **0.3.8** (gleich in `js/config.js` und `sw.js`: beide Dateien prüfen)
- Repo: https://github.com/TimMelchert/Masterprojekt-Johanniskreuz (öffentlich)
- Seite (App): https://timmelchert.github.io/Masterprojekt-Johanniskreuz/ (sobald GitHub Pages eingeschaltet ist)
- Laufende Etappe: **„Präsentation“ (0.3.x)**, Wunsch der Person vom 09.12.2026: Die Seite wird nicht mehr zum Arbeiten genutzt, sondern präsentiert Bestand, Konzepte und Planungsentwurf (Abschnitt 4 „Präsentation“). Etappe 1 ist damit beendet; Zeitplan, Arbeitsschritte und ToDos sind ausgeblendet, nicht gelöscht. Nächster Schritt: Geschichten der Gebäude im Sheet (Person), weitere Ebenen für Konzepte und Planungsentwurf.

Inhalt: 1 Arbeitsregeln · 2 Aufbau · 3 Aktueller Stand und Offen · 4 Festlegungen je Bereich · 5 Technik-Merkzettel ·
6 Dateiübersicht · 7 Pläne · 8 Geschichte

Abgeleitet aus den Arbeitsregeln von Thetadex (1.3.18) und AktionsDeck Landau (1.2.2), Stand 13.11.2026.

---

## 1. Arbeitsregeln

### 1.1 Worum es geht und mit wem du arbeitest

Eine Web-App (PWA) „Masterprojekt Johanniskreuz“ für die Projektgruppe des Masterprojekts zum Pfalzturm am Johanniskreuz (RPTU, WiSe 2026/27, Abgabe 24.03.2027).
Seit 0.3.0 ist sie eine **Präsentation** des Projekts auf interaktiven Karten (Bestand, Konzepte, Planungsentwurf), nur mit Gruppenpasswort. Vorher diente sie der Arbeit der Gruppe: interaktive Karten und Pläne mit Ebenen, Zeitplan (Gantt), Zeitstrahl der Arbeitsschritte
mit Unterpunkten, Akteursnetz. Später vielleicht mehr.

**Alle Dokumente bleiben in Seafile** (Projekt-Cockpit, Interviews, Protokolle, Literatur). Die App ersetzt Seafile nicht und
schreibt nicht dorthin. Sie darf auf Seafile-Ordner verlinken.

Die Person, die mit dir arbeitet, ist keine Programmiererin und kein Programmierer. Sie arbeitet im Browser
(GitHub-Webseite, Google Sheet, Apps-Script-Editor) und in QGIS. Die Browser-Konsole ist bei ihr gesperrt: Fehler müssen in der App selbst sichtbar sein.
Sie prüft jede Änderung auf Handy und PC und übernimmt Änderungen am Google-Skript von Hand.
Die anderen Gruppenmitglieder nutzen die App nur und pflegen Daten im Google Sheet. Sie arbeiten nicht am Code.

### 1.2 Grundsätze (gelten bei jeder Entscheidung)

1. **Datenschutz zuerst.** Das Repo ist öffentlich: Darin steht nichts Persönliches und keine Projektdaten.
   Namen von Gesprächspartner:innen, Interviewtermine und Einschätzungen zu Akteuren stehen nur im Google Sheet und kommen nur mit Passwort in die App.
   Organisationen (BUND, Pfalz.Touristik, Biosphärenreservat …) dürfen genannt werden, Privatpersonen nicht.
   Keine Tracker, keine Cookies, keine fremden Dienste ohne Grund.
2. **Sicherheit immer mitdenken.** Jede neue Funktion: Wer darf das sehen? Wer darf das ändern? Was passiert mit bösen Eingaben?
3. **Effektiv statt kompliziert.** Die einfachste Lösung, die das Ziel erreicht. Bewährte Bausteine aus Thetadex und AktionsDeck
   wiederverwenden (zum Beispiel Zeitplan und Zeitachse aus AktionsDeck), bevor du neue baust.
   Wenn zwei Wege gleich gut sind: der mit weniger Code und weniger Arbeit für die Gruppe.
4. **Nichts geht verloren.** Blätter und Spalten im Sheet werden nicht umbenannt, verschoben oder gelöscht,
   solange der Plan es nicht ausdrücklich verlangt.
5. **Ausnahmen** gibt es nur, wenn die Person sie entschieden hat. Jede Ausnahme steht in Abschnitt 4 mit Grund.
   Siehst du einen Konflikt zwischen den Grundsätzen und einem Wunsch, schreibe ihn unter „Rückfragen“ und baue den sicheren Weg.

### 1.3 Sprache und Ton

- Schreibe alles auf Deutsch in einfachen Worten: Antworten, Commit-Nachrichten, Pull-Request-Texte, Kommentare im Code.
- Kurze Sätze. Keine Fachwörter ohne Erklärung (gilt auch für GIS-Begriffe wie Koordinatensystem oder WMS).
- Nenne immer Dateipfade und die Schrittnummer (zum Beispiel „1.2a“).
- Sage kurz, wo die Person klicken muss (zum Beispiel „GitHub → Settings → Pages“ oder „QGIS → Rechtsklick auf Ebene → Exportieren“).
- Stelle alle Rückfragen gesammelt am Ende deiner Antwort, nicht zwischendurch.
- Am Ende jedes Schritts steht eine Prüfliste für die Person.
- Anmerkungen zur Anzeige (Aussehen, Texte) sammelt die Person selbst und meldet sie gesammelt. Frage dazu nicht nach.

### 1.4 So arbeitest du an einer Aufgabe

1. Lies diese Datei, dann (solange es ihn gibt) den Plan der laufenden Etappe, dann genau die Dateien, die du für den Schritt brauchst.
2. Rate nie. Fehlt eine Datei, widersprechen sich Stand und Code, oder wirkt der Stand veraltet: Schreibe es klar in den
   Pull-Request-Text und arbeite nur an dem weiter, was sicher ist.
3. Prüfe zuerst `js/config.js` (VERSION) gegen den Kopf dieser Datei. Weichen sie ab, melde es.
4. Arbeite auf einem eigenen Zweig. **Ein Schritt = ein Zweig = ein Pull Request.** Nie direkt auf `main`.
5. Ändere nur, was der Schritt verlangt. Keine Aufräumaktionen nebenbei, keine Umbenennungen, kein Umformatieren.
6. Bestehende Dateien bearbeitest du gezielt, du schreibst sie nicht komplett neu.
   Ganze Dateien nur, wenn sie neu sind oder mehr als etwa die Hälfte neu ist.
7. Aktualisiere am Ende diese Datei: Version im Kopf, nächster Schritt, Abschnitt 3, bei Bedarf 4, 5, 6 und eine kurze Zeile in 8.
   Keine langen Berichte je Schritt: Einzelheiten stehen im Pull Request.
8. Prüfe deine Arbeit (1.7), dann öffne den Pull Request mit dem Text aus 1.8.

### 1.5 Harte Regeln

- **Version:** Bei jeder Änderung `VERSION` in `js/config.js` UND in `sw.js` gemeinsam hochzählen. Beide müssen am Ende exakt gleich sein.
  Vor 1.0: Etappe = mittlere Zahl (0.1.0, 0.2.0 …), Schritte und Nachbesserungen den letzten Teil (0.1.0 → 0.1.1).
  Die erste Zahl ändert sich nur, wenn die Person es sagt. Jede Nachbesserung zählt hoch, auch in einem noch offenen Pull Request.
- **Keine Projektdaten im Repo.** Aufgaben, Zeitplan, Akteure, Beziehungen, Interviews und Termine liegen nur im Google Sheet.
  Keine CSV- oder JSON-Dateien mit Projektdaten im Repo, auch nicht als Beispiel mit echten Inhalten.
- **Kartendaten im Repo** nur, wenn sie ohnehin öffentlich sind (amtliche Grenzen, Wege aus OpenStreetMap, Planungsentwürfe, die die Gruppe zeigen will).
  Ebenen mit Bezug zu Personen (zum Beispiel Orte von Gesprächen, Wohnorte, Fotos mit Personen) kommen nie ins Repo.
  Im Zweifel fragen (Rückfragen).
- **Keine Geheimnisse im Repo:** kein Passwort, keine Hashes, keine Sheet-Links, keine Seafile-Links mit Freigabe-Schlüssel.
  Das Passwort steht nur in den Skripteigenschaften (`APP_PIN`). Alles im Repo gilt als veröffentlicht.
- **Skript-Adresse:** Die Adresse des Apps Scripts steht in `js/config.js` (`API_URL`, wie bei AktionsDeck), damit die Gruppe nichts einrichten muss.
  Sie ist kein Geheimnis, weil ohne Passwort keine Daten herauskommen. `js/config.js` nie komplett neu schreiben.
- **Neue Dateien** (JS, CSS, Bilder), die zur App-Hülle gehören, trägst du in `sw.js` in die Liste `HUELLE` ein.
  Kartenebenen (GeoJSON, Kacheln) stehen **nicht** in `HUELLE`; sie werden beim Öffnen der Karte geladen.
- **Texte aus Daten nur mit `textContent`** (oder einem `el()`-Helfer mit `text:`) anzeigen. Nie `innerHTML` mit Daten.
  Das gilt auch für Pop-ups in der Karte und Beschriftungen im Netzwerk.
- **Links aus Daten** nur öffnen, wenn sie mit `https://` beginnen (`sichereUrl`).
- **Kein Build, keine Pakete, kein Framework.** Reines HTML, CSS und JavaScript mit ES-Modulen. Relative Pfade.
  Bibliotheken nur als lokale Datei in `vendor/` mit Lizenz in `LIZENZEN.md`, und nur nach Abschnitt 4. Keine externen Skripte oder Schriften.
- **Content-Security-Policy** als `<meta>` in `index.html` von Anfang an. Kein Inline-Skript, kein `style="…"` im HTML.
  Adressen nach außen nur nach Abschnitt 2.2 (Skript, Kartenkacheln, Kartendienste).
- **Farben** nur über Variablen in `css/base.css`, hell und dunkel. Die Themenfarben A bis G aus dem Projekt-Cockpit
  (Abschnitt 4 „Erscheinungsbild“) sind die einzigen Bereichsfarben und gelten überall gleich (Wand, Cockpit, App).
- **Keine Offline-Schreibzugriffe.** Schreiben geht nur mit Verbindung. Erfolg wird nur angezeigt, wenn das Skript ihn bestätigt hat.
- **Offline-Zwischenspeicher** nur für die App-Hülle und öffentliche Kartendaten. Daten aus dem Sheet nie im Service Worker
  und nicht dauerhaft im Gerät speichern (höchstens im Arbeitsspeicher, solange die Seite offen ist).
- Tippflächen am Handy mindestens 44 px hoch. Am Handy Karten statt Tabellen. Karten und Zeitplan müssen am Handy mit Fingern bedienbar sein
  (wischen, zoomen, Ebenen umschalten).

### 1.6 Google-Skript (`apps-script/*.gs`)

Ein Skript, an ein Sheet gebunden (Abschnitt 2.2). Du kannst es nicht ausführen und das Sheet nicht ändern. Das macht die Person von Hand. Darum gilt:

- Ändere `.gs`-Dateien im Repo nur, wenn der Schritt es verlangt.
- Das Skript sucht Spalten über ihre Namen in Zeile 1. Neue Spalten im Sheet müssen **vor** dem Skript da sein.
- Beim Schreiben ins Sheet läuft jeder Text durch `bereinigeText_` (Zeilenumbrüche weg, Länge begrenzt,
  führendes `=`, `+`, `-`, `@` mit Hochkomma). Jeder Schreibzugriff läuft mit `LockService`.
- **Wenn sich eine `.gs`-Datei oder das Sheet ändert, schreibst du in den Pull-Request-Text einen Abschnitt
  „Von Hand zu erledigen“** mit genau diesen Punkten, in dieser Reihenfolge:
  1. Welche Spalten oder Tabs neu angelegt werden (Namen zum Abtippen, Zeile 1, Reihenfolge).
  2. Welche `.gs`-Dateien sich geändert haben. Die Person kopiert die **ganze Datei** aus dem Repo in den
     Apps-Script-Editor (Datei im Repo öffnen → „Raw“ → alles kopieren → im Editor ersetzen).
  3. Welche Funktion im Editor einmal ausgeführt wird und was im Protokoll stehen soll.
  4. Danach: Bereitstellen → Bereitstellungen verwalten → Stift → „Neue Version“ → Bereitstellen.
     (Eine **neue Bereitstellung** mit neuer Adresse nur, wenn der Plan es verlangt; dann ändert sich `API_URL`.)
- Gibt es keine Änderung an Sheet oder Skript, schreibe ausdrücklich: „Sheet und Skript bleiben unverändert.“
- Erfahrung aus Thetadex und AktionsDeck: Kennt die App eine neue Aktion nicht („Unbekannte Aktion“), ist meist eine alte Fassung von
  `Code.gs` bereitgestellt. Dann `Code.gs` ersetzen und eine neue Version bereitstellen.

### 1.7 Prüfen vor dem Pull Request

Du hast keinen Browser auf dem Gerät der Person. Prüfe darum, was du kannst, und sage, was du nicht prüfen konntest.

1. Syntax: Für jede geänderte oder neue `.js`-Datei eine temporäre Kopie mit Endung `.mjs` anlegen und
   `node --check <datei>.mjs` ausführen. Für `.gs`-Dateien eine Kopie mit Endung `.js` prüfen. Die Kopien nicht einchecken.
2. Importe: Jeder `import`-Pfad zeigt auf eine vorhandene Datei, und jeder importierte Name wird dort auch exportiert.
3. `sw.js`: Jede Datei in `HUELLE` existiert. Jede neue JS- oder CSS-Datei steht in `HUELLE`.
4. Version: `js/config.js` und `sw.js` haben dieselbe VERSION.
5. Keine Reste: Suche nach `innerHTML`, `console.log`, `debugger`, `TODO` in deinen Änderungen.
6. Keine Geheimnisse und nichts Persönliches: Suche in deinen Änderungen nach Personennamen, Passwörtern, Sheet- und Seafile-Links.
7. GeoJSON: Jede neue Kartendatei ist gültiges JSON, liegt in WGS 84 (EPSG:4326, Längengrad zuerst) und ist kleiner als etwa 5 MB.
   Ihre Eigenschaften enthalten keine Personennamen.
8. Datenschutz und Sicherheit: Neue Daten, neue Aktionen, neue Adressen nach außen? Dann kurz im Pull Request begründen (1.2).
9. Diese Datei ist aktualisiert.
10. Bei sichtbaren Änderungen: im Testbrowser die betroffenen Seiten bei Handy- (390 px) und PC-Breite (1280 px), hell und dunkel.

### 1.8 Pull-Request-Text (immer so aufbauen)

```
## Schritt <Nummer>: <Titel>
Version: <alt> → <neu>

### Was ist neu
- (einfache Sätze)

### Geänderte Dateien
- Pfad: kurz, was sich ändert

### Datenschutz und Sicherheit
- (neue Daten, neue Rechte, neue Adressen nach außen; oder: „Keine Änderung.“)

### Sheet und Skript
Sheet und Skript bleiben unverändert.   (oder: Abschnitt „Von Hand zu erledigen“, siehe 1.6)

### Prüfen (Liste für die Person, am Handy und am PC)
1. ...

### Nicht geprüft / unsicher
- (ehrlich auflisten)

### Rückfragen
1. ...
```

Hinweis für die Person in jeder Prüfliste: Nach dem Merge etwa eine Minute warten, bis GitHub Pages fertig ist
(GitHub → Actions: grüner Haken), die Seite neu laden (bei „Neue Version da“ auf „Jetzt neu laden“ tippen),
unter „Info“ die Version prüfen.

### 1.9 Was du nicht tust

- Nicht auf `main` pushen, keinen Pull Request selbst mergen.
- Keine Dateien löschen, die der Plan nicht ausdrücklich nennt.
- Keine Daten, Passwörter oder Geheimnisse erfinden, abfragen oder einchecken.
- Keine neuen Bibliotheken ohne Festlegung in Abschnitt 4, keinen Build, keine Tracker, keine Cookies.
- Keine Funktionen bauen, die nicht im Plan stehen. Ideen schreibst du unter „Rückfragen“.
- Keine echten Personennamen oder Fotos mit Personen in Beispieldaten.
- Nicht in Seafile schreiben und keine Seafile-Zugangsdaten verlangen.

### 1.10 Prüfungen

- **Erst Bericht, dann bauen.** Eine Prüfung (Sicherheit, Datenschutz, Geschwindigkeit, Barrierefreiheit) ändert die App nicht.
  Der Bericht kommt als Datei in die Projektdateien im Chat (`webseite/pruefung/<thema>-bericht.md`), nie ins Repo. Je Fund: Ort, wie schlimm,
  wer betroffen ist, Vorschlag, Aufwand. Die Person gibt frei, was gebaut wird.
- **Maßstäbe:** Barrierefreiheit nach WCAG 2.2, Stufe AA. Die Content-Security-Policy darf keine Funktion blockieren.
- **Tests gegen das echte Skript** nur nach Absprache: wenige Anfragen, nie nach dem Passwort fragen, nichts löschen oder überschreiben.
- **Nicht vom Agenten prüfbar:** echte Ladezeiten am Handy, Freigaben in Google und GitHub, Icon auf dem echten Startbildschirm,
  Darstellung der eigenen QGIS-Stile. Das prüft die Person.

---

## 2. Aufbau

### 2.1 Oberfläche

- Statische PWA auf GitHub Pages (öffentliches Repo, kostenlos; Quelle: Zweig `main`, Ordner `/`).
  Repo-Bereiche: `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `docs/`, `icons/`, `css/` (base, layout, components),
  `js/` (app, config, api, store, ui/, views/), `vendor/` (lokale Bibliotheken), `karten/` (öffentliche Kartendaten), `apps-script/`.
- Hash-Routing: `#/` (gleich `#/start`), ab 0.3.0 die Kapitel-Karten `#/bestand`, `#/analysen`, `#/fazit` aus `KARTEN` (nur angemeldet), `#/karten`, `#/karten/<karte>`, `#/zeitplan`, `#/arbeitsschritte`, `#/todos` (ab 1.1), `#/akteure`, `#/info`. Unbekannte Adressen zeigen „Seite nicht gefunden“.
- Ansicht = `js/views/<name>.js` mit `render(container, ctx)`.
- Handy: Leiste unten. PC (ab 768 px): Seitenleiste links. Hell, Dunkel, Wie Gerät.
- **Anmeldung:** Ein gemeinsames Gruppenpasswort für alle Unterseiten. Nach dem ersten Anmelden merkt sich das Gerät das Passwort
  (localStorage), danach sind alle Unterseiten ohne neue Eingabe offen. Ein Knopf „Abmelden“ unter „Info“ löscht es wieder.
  **Ohne Passwort sieht man nur eine Startseite** (Projekttitel, kurzer Satz, Anmeldefeld) und „Info“ (Entscheidung 13.11.2026).
  Alles andere, auch die Karten, nur mit Passwort. Darum liefert auch die Kartendaten das Skript oder sie sind nur nach Anmeldung erreichbar (Festlegung in Etappe 2).

### 2.2 Schnittstelle, Zugang und Sicherheit

- Ein Google Apps Script als Web-App (Ausführen als Besitzer, Zugriff: Jeder), gebunden an ein neues Sheet „Pfalzturm“ im Konto der Person.
  Aufruf per POST mit JSON als `text/plain`, Feld `action`. Antwort immer JSON: bei Erfolg die Daten, bei Fehler `{error, message}`.
- **Zugang:** ein Passwort für die ganze Gruppe (mindestens 12 Zeichen) in der Skripteigenschaft `APP_PIN`.
  Jeder Aufruf schickt es mit, das Skript prüft es (`pruefePin_`). Nach 5 Fehlversuchen 15 Minuten Sperre (`CacheService`).
  Ohne Passwort liefert das Skript keine Daten; `doGet` antwortet nur mit dem Namen der Schnittstelle.
  Wechselt die Gruppe das Passwort (zum Beispiel, wenn jemand die Gruppe verlässt), müssen sich alle neu anmelden.
- **Freigabe des Sheets:** Wer das Sheet bearbeiten darf, sieht auch das Skript und das Passwort in den Skripteigenschaften.
  Das ist in der Gruppe in Ordnung (alle kennen das Passwort ohnehin). Mit niemandem außerhalb der Gruppe teilen.
- **Schutz vor Formeln und bösen Eingaben:** `bereinigeText_` und Prüfung von Art, Länge und erlaubten Werten jedes Felds.
- **Content-Security-Policy:** Skripte und Stile nur von der eigenen Seite. Verbindungen zu `https://script.google.com` und
  `https://script.googleusercontent.com`. Bilder zusätzlich von den Kartenkachel-Diensten (ab 0.3.0: `https://sgx.geodatenzentrum.de` basemap.de, `https://geo4.service24.rlp.de` Luftbild RLP; früher geplant: zum Beispiel
  OpenStreetMap und WMS von LANIS / Geoportal RLP). Neue Adressen hier eintragen und begründen.
- Löschen ist weich (`geloescht = TRUE`).

### 2.3 Google Sheet (Tabs)

Kopfzeile in Zeile 1 (klein, ohne Umlaute). Alle Daten-Blätter haben vorne `id, erstellt_am, geaendert_am, geloescht`.
Die Spalten stehen im Skript in `FELDER_` (Etappe 1, mit Terminen) und `SPAETER_` (Etappe 3). `einrichten` legt fehlende Blätter und Spalten an und formatiert Text- und Datumsspalten als reinen Text.

| Blatt | Spalten (nach den Standardspalten) |
| --- | --- |
| `arbeitsschritte` | `titel, farbe, start, ende, status, reihenfolge, beschreibung` (ab 1.1) |
| `unterpunkte` | `arbeitsschritt_id, titel, start, ende, status, reihenfolge, beschreibung` (ab 1.1) |
| `todos` | `unterpunkt_id, titel, wer, faellig, erledigt, erledigt_am, notiz` (ab 1.1; `unterpunkt_id` leer = allgemeines ToDo) |
| `meilensteine` | `titel, datum, beschreibung` (ab 1.1) |
| `termine` | `titel, organisation, datum, uhrzeit, ort, personen, art, ende, wiederholung, bis, notiz` (ab 0.2.5; die ersten sechs gab es schon in 0.1; Namen nur hier im Sheet) |
| `seitenleisten` | `seite, text` (ab 0.3.0, von Hand, ohne `id`) |
| `objekte` | `karte, objekt, titel, text` (ab 0.3.0, von Hand, ohne `id`) |
| `akteure` | `name, typ, feld, einfluss, interesse, notiz` (Etappe 3) |
| `beziehungen` | `von, nach, art, staerke, quelle` (Etappe 3) |
| `einstellungen` | nur `schluessel, wert` (ohne Standardspalten) |

- `status`: `offen`, `in_arbeit`, `erledigt`. `farbe`: `gruen, blau, orange, gelb, rosa, lila, tuerkis, grau` (Werte in `css/base.css`, `--schritt-<farbe>`).
- Datumsfelder als Text `JJJJ-MM-TT`. `erledigt_am` setzt nur das Skript.
- Termine: `art` = `termin, treffen, interview, frei`; `wiederholung` = `einmalig, woechentlich`; `ende` = letzter Tag bei mehreren Tagen; `bis` = letzte Woche bei wöchentlichen. `uhrzeit` ist Text (z. B. „18:00“), eine Uhrzeit, die das Sheet als Zeit speichert, liest das Skript als `HH:mm`.
- Das Blatt `aufgaben` aus 0.1 ist überholt; `einrichten` legt es nicht mehr an, die Person darf es löschen.
- **Aktionen** (alle mit Passwort): `ping`, `liste` (alle Blätter aus `FELDER_`, ohne gelöschte), `speichern` (`blatt`, `daten`; ohne `id` = neu, sonst mit `geaendert_am` als Schutz vor Überschreiben, Fehler `geaendert`),
  `abhaken` (`id`, `wert`), `loeschen` (`blatt`, `id`; weich, Arbeitsschritt nimmt Unterpunkte und ToDos mit, Unterpunkt seine ToDos; Antwort `geloescht` je Blatt).
  Schreiben nur mit `LockService`. Jede Eingabe geht durch `pruefeEingabe_` (Art, Länge, erlaubte Werte, Bezug existiert, Ende nicht vor Start; bei Terminen Ende und „bis“ nicht vor dem Datum).


---

## 3. Aktueller Stand und Offen

### 3.1 Stand

- 0.1.0 (13.11.2026): Grundgerüst als PWA. Startseite mit Anmeldung (ein Gruppenpasswort, im Gerät gespeichert), Leiste mit Start, Karten,
  Zeitplan, Arbeitsschritte, Akteure (bis zu ihrer Etappe Platzhalter), Info mit Aussehen und Abmelden. Skript `apps-script/Code.gs`
  mit `einrichten` (legt die Blätter aus 2.3 an) und Aktion `ping`.
- 0.1.1 (13.11.2026): Skript ist bereitgestellt, `API_URL` eingetragen. Themenfelder von der Startseite entfernt (Wunsch der Person).
  Icon nach der Visualisierung des T-Lab RPTU neu gezeichnet. Link zum T-Lab unter „Info“ (in 0.1.2 wieder entfernt).
- 0.1.2: Name „Masterprojekt Johanniskreuz“.
- 0.2.0 (Schritt 1.1): Skript kennt Arbeitsschritte, Unterpunkte, ToDos, Meilensteine (lesen, speichern, abhaken, löschen). Leiste hat „ToDos“.
  Die Seiten Arbeitsschritte, ToDos und Zeitplan sind noch Platzhalter (1.2 bis 1.4).
- 0.2.1 (Schritt 1.2): Seite Arbeitsschritte: horizontaler Zeitstrahl mit Meilensteinen, Pfeile „Plan“ und „Stand“, Satz „im Plan / hinter / vor dem Plan“,
  Details des gewählten Schritts mit aufklappbaren Unterpunkten und ToDos zum Abhaken, Formulare für alles, allgemeine ToDos darunter.
- 0.2.2 (Schritt 1.3): Seite ToDos: allgemeine ToDos, dann je Arbeitsschritt und Unterpunkt zum Zuklappen, Filter Person (inkl. „Ohne Person“) und Status, Zähler offen/erledigt.
- 0.2.3 (Schritt 1.4): Seite Zeitplan: Gantt mit Monaten und Wochen, Meilensteine, Balken je Arbeitsschritt mit Fortschritt, Unterpunkte mit Datum zum Aufklappen, Heute-Linie.
- 0.2.4: Kacheln auf der Startseite nur mit Titel.
- 0.2.6 (Schritt 1.5b): „Info“ → „Daten einlesen“: eine vorbereitete JSON-Datei legt viele Einträge auf einmal an (`js/einlesen.js`). Damit kommt das Gantt der Gruppe ins Sheet.
- 0.3.0 (Schritt P.1): Umbau zur Präsentation. Kapitel Bestand, Analysen, Fazit als Leaflet-Karten mit Blick auf Johanniskreuz, Seitenleiste und anklickbaren Gebäuden. Texte aus den neuen Blättern `seitenleisten` und `objekte`. Arbeitsbereiche über `features` ausgeschaltet.
- 0.3.1 (Schritt P.2): Gebäudeebene für „Bestand“ (38 Umrisse, 9 anklickbare Objekte), gleiche id = ein Objekt, gewähltes Objekt hervorgehoben, Quellenangabe OSM.
- 0.3.2 (Schritt P.3): Karten-Seiten volle Breite. PC: Kachel links (Knopf „Übersicht Johanniskreuz“, Grundkarte Karte/Luftbild, Ebenen, Objekte), Karte, Seitenleiste rechts nur mit Text. Handy: Karte, Seitenleiste, Kachel. Knopf „⌂ Übersicht“ auch oben rechts in der Karte. Gebäude 19, 20 ergänzt (ohne id), Umriss Haus der Nachhaltigkeit ohne Terrasse (Wunsch der Person).
- 0.3.8 (Schritt P.7): Wander- und Radwege stehen in der Ebenen-Gruppe „Freizeit und Tourismus“ (Gruppe „Wege“ entfällt). Reiter heißen Bestand, Konzepte, Planungsentwurf (am Handy kurz „Entwurf“); die Kennungen `analysen` und `fazit` bleiben wegen des Sheets. „Daten einlesen“ ist nicht mehr unter „Info“ (`js/einlesen.js` bleibt im Repo, wird aber nicht mehr geladen).
- 0.3.7 (Schritt P.6): Ebene FNP Johanniskreuz (Gruppe Planung).
- 0.3.6 (Schritt P.6): Namen der Kreise, Verbandsgemeinden und Gemeinden stehen in den Flächen (Feld `beschriften` = ab Zoomstufe), Grenzen ohne Tooltip und nicht anklickbar. Neue Ebenen LEADER-Region Pfälzerwald plus, Wege (Wandern und Pilgern, Rad und Mountainbike). Grenzen jetzt alle aus Pfalz_Kommunen (Ebenen 6/7/8 getrennt), VG Kaiserslautern-Süd aus ihren Ortsgemeinden zusammengesetzt.
- 0.3.5 (Schritt P.5): Neue Ebenen in „Bestand“ aus den GIS-Dateien der Gruppe: Besitzverhältnisse, Grenzen (Kreise, Verbandsgemeinden, Gemeinden), Schutzgebiete (Kernzonen, NSG, LSG, Vogelschutz), Bushaltestelle, Aussichtstürme. Feld `an`, Laden erst beim Einschalten, Farbpunkt je Ebene.
- 0.3.4 (Schritt P.4): Knopf „Übersicht“ nur noch oben rechts in der Karte. Ebenen-Kachel platzsparend: Grundkarte als Umschalter, Ebenen in aufklappbaren Gruppen (Feld `gruppe`) mit Zähler.
- 0.2.5 (Schritt 1.5a): Termine (Gruppentreffen wöchentlich, Interviews, einzelne Termine, freie Zeiten) im Skript, im Zeitstrahl (wöchentliche oben, einmalige unter ihrem Abschnitt, „Nächste Termine“, „Alle Termine“) und im Gantt (Zeile „Termine“).

### 3.2 Offen

- Die Person liest die Datei `startdaten-gantt.json` (aus dem Gantt der Gruppe vom 12.11.2026, liegt nur in den Projektdateien, nicht im Repo) unter „Info“ → „Daten einlesen“ ein.
- Die Person schickt die einzelnen Arbeitsschritte später noch genauer (Unterpunkte, ToDos). Dafür wieder eine Datei zum Einlesen bauen.
- Danach `docs/PLAN-ETAPPE-1.md` hier einarbeiten und löschen (Ende Etappe 1).

---

## 4. Festlegungen je Bereich

### Erscheinungsbild

Themenfarben genau wie die Zellfarben im Projekt-Cockpit (Tabelle „Themenfarben“), in hell und dunkel gleich, Schrift darauf `--schrift-auf-feld`:
A Raum & Ökologie `#C8E6C9` · B Recht & Planung `#BBDEFB` · C Akteure & Governance `#FFE0B2` · D Tourismus & Regionalentwicklung `#FFF59D` ·
E Turm & Alternativen `#F8BBD0` · F Theorie / kritische Landforschung `#D1C4E9` · G Organisation `#E0E0E0`.
Kopfzeile Dunkelblau `#1F3A4D` (Tabellenköpfe im Cockpit). Bereiche in der Leiste: Karten A, Zeitplan G, Arbeitsschritte D, Akteure C.
Icon: schlanke Gitterschale aus Holz mit Rautenmuster (wie der Entwurf des T-Lab RPTU) über grüner Wiese auf Dunkelblau (`icons/icon.svg`, PNGs daraus erzeugt).
Die Startseite zeigt keine Themenfelder (Entscheidung 13.11.2026); die Farben bleiben für Bereiche und spätere Inhalte.
Die Kacheln auf der Startseite zeigen nur den Titel, keine Beschreibung (Wunsch der Person, 0.2.4).
Bilder des T-Lab (Visualisierungen) kommen nicht ins Repo, solange keine Erlaubnis da ist. Kein Link zum T-Lab in der App (Wunsch der Person, 0.1.2).
**Name:** „Masterprojekt Johanniskreuz“ (seit 0.1.2, Wunsch der Person), kurz „Johanniskreuz“ auf dem Startbildschirm. „Pfalzturm“ steht nur noch im Untertitel.

### Präsentation (ab 0.3.0)

- Wünsche der Person (09.12.2026): Die Seite wird nicht mehr zum Arbeiten genutzt, sondern präsentiert Bestand, Analysen und Fazit.
  **Öffentlich erreichbar, aber alle Inhalte nur mit dem Gruppenpasswort.** Möglichst viel auf **interaktiven Karten**: beim Öffnen und Neuladen immer Blick auf Johanniskreuz, Zoom rein und raus.
  Im Bestandsplan lässt sich **jedes Gebäude antippen** und zeigt seine Hintergrundgeschichte. Eine **Seitenleiste** mit Text, die nur erscheint, wenn es Text gibt.
  Was nicht auf Karten dargestellt wird (zum Beispiel die rechtliche Beurteilung), wird vorerst nicht gezeigt. Nach Abschluss kommt vielleicht der Bericht dazu.
- Kapitel = Karte: `KARTEN` in `js/config.js` (Bestand, Konzepte, Planungsentwurf; Kennungen `bestand`, `analysen`, `fazit`, Namen seit 0.3.8 auf Wunsch der Person vom 12.12.2026), Ansicht `js/views/karte.js`, Startansicht `JOHANNISKREUZ` (Mitte 49.336916, 7.82547, Zoom 17). Knopf ⌂ führt zurück.
- **Texte im Sheet, nicht im Repo:** Blatt `seitenleisten` (`seite`, `text`; Seite = `start` oder Kapitel-Kennung) und Blatt `objekte` (`karte`, `objekt`, `titel`, `text`; `objekt` = Eigenschaft `id` im GeoJSON).
  Die Gruppe schreibt direkt ins Sheet, ohne `id`-Spalte (`HANDGEPFLEGT_` im Skript). Texte dürfen einfaches Markdown enthalten (`js/markdown.js`: Überschriften `#`, Absätze, Listen `-`, `> ` Kernaussage, `!! ` Hinweis, Tabellen, `**fett**`, Links nur `https://` oder `#/…`).
- **Geometrien im Repo** (`karten/<kapitel>/<ebene>.geojson`, WGS 84, Eigenschaften `id` und `name`, keine Texte und keine Personen). Gebäudeumrisse sind ohnehin öffentlich (Liegenschaftskataster, OpenStreetMap). Was die Gruppe nicht öffentlich zeigen will, kommt nicht als Datei ins Repo.
- Gebäude (ab 0.3.1): `karten/bestand/gebaeude.geojson`, 38 Umrisse aus Overture Maps (OpenStreetMap, ODbL; Quellenangabe in der Karte), zugeordnet von der Person am 12.12.2026. Eigenschaften `nr` (Nummer der Vorschau), `id` (leer = nicht anklickbar, z. B. Wohnhäuser), `name`. Mehrere Flächen mit derselben id = ein Objekt. Privatpersonen (Bewohner) stehen nirgends.
- Grundkarten: basemap.de (BKG, CC BY 4.0) und Luftbild DOP20 Rheinland-Pfalz (WMS LVermGeo, dl-de/by-2-0), umschaltbar unter der Karte. Adressen in der CSP (`img-src`).
- Weitere Ebenen (ab 0.3.5): nur „Gebäude“ ist beim Öffnen an (`an: true`), alle anderen sind aus und werden erst beim Einschalten geladen. Flächen-Ebenen liegen unter den Gebäuden (Leaflet-Pane `flaechen`), Punkte darüber (`punkte`). Eigenschaft `klasse` einer Fläche ergibt die CSS-Klasse `karte-<art>-<klasse>` (z. B. Besitz: landesforsten, kommunal, privat, unbekannt). Kartenfarben als Variablen `--karte-*` in `css/base.css`.
- Herkunft der Ebenen (12.12.2026, von der Gruppe als gpkg/shp geliefert): Grenzen aus OpenStreetMap (Geofabrik, ODbL); Schutzgebiete aus LANIS Rheinland-Pfalz (dl-de/by-2-0); Besitzverhältnisse und Haltestelle eigene Erhebung (nur Kategorien wie „Privat“, keine Eigentümernamen); Aussichtstürme Zusammenstellung der Gruppe. Die Originaldateien und das Bau-Skript liegen außerhalb des Repos in den Projektdateien der Gruppe. Das Skript vereinfacht (Grenzen 30 bis 40 m, Schutzgebiete 10 m), rechnet nach WGS 84 um und behält nur `name` (und `klasse`).
- LEADER-Region (ab 0.3.6): Gebiet aus Verbandsgemeinden nach der Satzung der LAG Pfälzerwald plus im Kreishandbuch des Landkreises Kaiserslautern (alle VG des Landkreises Südwestpfalz, VG Kaiserslautern-Süd, Annweiler am Trifels, Bad Bergzabern, Lambrecht (Pfalz)); keine amtliche Geometrie. Wege (ab 0.3.6): GPX-Touren von outdooractive (Zentrum Pfälzerwald Touristik), nur Name und Art (`klasse` wandern, pilgern, rad, mtb), keine Autorennamen.
- FNP (ab 0.3.7): `karten/planung/fnp.geojson`, Flächen (Wohnbau, Sonderbau Hotel, Gemeinbedarf, Hauptverkehrsstraße, Landwirtschaft, Wald) direkt aus dem Vektor-PDF des FNP VG Kaiserslautern-Süd (Stand 12/2013, Ausschnitt Johanniskreuz) gelesen und verortet (7 Passpunkte an Gebäuden + Abgleich mit den Gebäudeumrissen; PDF-Maßstab etwa 1:3550, Straßen deckungsgleich). Symbole (BD, ND, A, P, W), Schraffuren und Umgrenzungslinien sind noch nicht übernommen. Johanniskreuz gehört zur VG Kaiserslautern-Süd (nicht Landstuhl).
- Kachel links neben der Karte (Handy: unter der Seitenleiste), platzsparend: Grundkarte als Umschalter Karte/Luftbild, Ebenen an/aus in aufklappbaren Gruppen (Feld `gruppe` in `KARTEN`, erste Gruppe offen, Zähler „eingeschaltet/alle“). Zurück zur Übersicht nur über den Knopf „⌂ Übersicht“ oben rechts in der Karte (Wunsch der Person, 12.12.2026, 0.3.4). **Ausnahme Barrierefreiheit:** keine Liste der Gebäude als Knöpfe (Wunsch der Person, 12.12.2026, 0.3.3); Gebäude öffnen sich nur über die Karte. Karten-Seiten nutzen die volle Breite (Wunsch der Person, 12.12.2026).
- Arbeitsbereiche (Zeitplan, Arbeitsschritte, ToDos, Karten-Platzhalter, Akteure) sind über `features` ausgeschaltet, nicht gelöscht. `true` setzen = nach Anmeldung wieder da.
- Das Fazit und Schlussfolgerungen schreibt die Gruppe. Claude formuliert nur aus, was die Person liefert.

### Bibliotheken (Ausnahmen von „keine Fremdteile“)

- **Leaflet** (lokal in `vendor/`, ab Etappe 2): Karten mit Ebenenschalter. Grund: Eigene Kartendarstellung wäre viel mehr Code.
- **Zeitplan und Zeitstrahl:** keine Bibliothek. Aufbau nach `projekt-zeitplan.js` und `mobi-zeitstrahl.js` aus AktionsDeck Landau.
- **Akteursnetz:** `vis-network` (lokal in `vendor/`, ab Etappe 3), interaktiv (Knoten ziehen, zoomen, antippen). Entscheidung 13.11.2026.
- **Lizenzen:** Nur Bibliotheken mit freier Lizenz, die kostenlose Nutzung, Veränderung und Weitergabe erlaubt (MIT, BSD, Apache 2.0).
  Leaflet: BSD-2-Clause. vis-network: Apache 2.0 oder MIT (frei wählbar). Pflicht ist nur, den Lizenztext mitzuliefern:
  Er steht in `LIZENZEN.md` und bleibt im Kopf der Datei in `vendor/`. Kartenkacheln und Fachdaten brauchen eine Quellenangabe
  in der Karte (zum Beispiel „© OpenStreetMap-Mitwirkende“, Quelle LANIS / Geoportal RLP).

### Seafile

Die App schreibt nicht in Seafile (Entscheidung 13.11.2026). Seafile hätte eine Programmierschnittstelle, aber ein Zugangsschlüssel im Skript
dürfte die ganze Bibliothek lesen und ändern. Das Risiko ist für eine Übersichtsseite zu groß. Die App verlinkt nur auf Seafile-Ordner;
wer den Link öffnet, meldet sich dort wie gewohnt an.

### Arbeitsschritte (ab 1.2)

- Reihenfolge der Arbeitsschritte: nach Start, dann `reihenfolge`, dann Titel. Unterpunkte: nach `reihenfolge` (neue bekommen die nächste Zahl), dann Start.
- Pfeil **„Plan“**: zuletzt begonnener Arbeitsschritt (Start ≤ heute). Pfeil **„Stand“**: erster Arbeitsschritt, der nicht erledigt ist.
  Erledigt = Status „erledigt“ oder alle ToDos seiner Unterpunkte abgehakt (mindestens eines). Entscheidung von Claude, 13.11.2026, der Person mitgeteilt.
- Meilensteine stehen im Zeitstrahl hinter dem letzten Arbeitsschritt, der vor oder an ihrem Datum beginnt.
- Neue Arbeitsschritte bekommen die erste noch nicht benutzte Farbe.
- Erledigte ToDos bleiben stehen (ausgegraut, durchgestrichen), offene zuerst, dann nach Fälligkeit.
- ToDo-Seite: Filter (Person, Status) und zugeklappte Gruppen gelten nur, solange die Seite offen ist; nichts davon im Gerät (keine Namen im Gerät).
  Personen sind freiwillig: Feld `wer`, mehrere mit Komma; der Filter liest die Namen aus allen ToDos.
- Gantt: 14 px je Tag am PC, 10 px am Handy; Zeitraum vom frühesten bis spätesten Datum (mit Rand); Positionen über `element.style` (CSP-konform).
  Unterpunkte erscheinen nur mit Datum. Arbeitsschritte ohne Datum zeigen „ohne Datum“.

### Daten einlesen (ab 0.2.6)

- Seit 0.3.8 nicht mehr auf der Seite (Wunsch der Person, 12.12.2026). Vorher: unter „Info“ (nur angemeldet). Datei im Format `johanniskreuz-einlesen-1` (Aufbau im Kopf von `js/einlesen.js`).
- Jeder Eintrag geht einzeln über `speichern` (gleiche Prüfung wie im Formular). Gleicher Titel an gleicher Stelle wird übersprungen, darum ist zweimal Einlesen harmlos.
- **Dateien zum Einlesen kommen nie ins Repo** (Projektdaten, Namen). Sie liegen in den Projektdateien oder bei der Person.

### Termine (ab 0.2.5)

- Wunsch der Person: Im Zeitstrahl stehen auch Termine, zum Beispiel montags abends das Treffen zu ToDos und Arbeitsschritten, und Interviewtermine.
- Wöchentliche Termine stehen über dem Strahl („↻ Jeden Mo · 18:00“). Einmalige stehen unter dem Arbeitsschritt, zu dem sie gehören
  (wie Meilensteine: letzter Schritt, der an oder vor ihrem Datum beginnt). Darunter „Nächste Termine“ (die nächsten fünf) und „Alle Termine“ zum Aufklappen.
- Wöchentliche Termine fallen in freien Zeiten (Art „frei“, zum Beispiel Weihnachtsferien) aus. Ohne „bis“ laufen sie bis zum Ende des Zeitplans.
- Gantt: Zeile „Termine“ mit Punkten, freie Zeiten schraffiert. Farben: Termin blau (B), Treffen grau (G), Interview rosa (E).
- Interviewpartner:innen nur in `personen` bzw. `organisation`, nur im Sheet, nur mit Passwort sichtbar.

### Karten (Ablauf für QGIS)

1. In QGIS arbeiten wie gewohnt (vermutlich ETRS89 / UTM 32N, EPSG:25832).
2. Jede Ebene als GeoJSON in **EPSG:4326** exportieren (Rechtsklick → Exportieren → Objekte speichern als), Koordinatengenauigkeit 6 Stellen,
   unnötige Spalten abwählen.
3. Dateien an den Agenten geben (Projektdateien im Chat). Er legt sie in `karten/<karte>/` ab und trägt sie in die Kartenbeschreibung ein.
4. Pläne als Bild: in QGIS georeferenzieren und als PNG mit Eckkoordinaten exportieren.

---

## 5. Technik-Merkzettel

- **Hilfsmodule** vor dem Neubauen suchen und wiederverwenden: `el`, `leeren`, `sichereUrl` (wie in Thetadex `js/ui/dom.js`),
  `api(action, daten)` in `js/api.js`, Zeitachse wie `mobi-zeitstrahl.js` (AktionsDeck).
- **GitHub Pages hängt** (Erfahrung aus Thetadex): Bleibt „pages build and deployment“ auf „Queued“, liegt es an GitHub. Erst „Re-run all jobs“.
- **Service Worker:** App-Dateien zwischenspeichern (`<name>-<VERSION>`, beim Installieren mit `cache: 'reload'`), Anfragen an das Skript nie aus dem Zwischenspeicher.
  Neu laden nach einem Update nur über „Jetzt neu laden“.
- **Im Gerät (localStorage):** nur Passwort (`johanniskreuz_passwort`) und Wahl beim Aussehen (`johanniskreuz_aussehen`). Bis 0.1.1 hieß die Vorsilbe `pfalzturm_`; `js/store.js` löscht alte Schlüssel beim Start.  Abmelden löscht alles.
- **Barrierefreiheit:** genau eine `h1` je Seite, jedes Feld mit Beschriftung, Fenster mit `role="dialog"`. Karten bekommen eine Textliste der Ebenen.

---

## 6. Dateiübersicht

- Hauptordner: `CLAUDE.md` (zeigt nur hierher), `README.md`, `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`.
  `LIZENZEN.md` (ab 0.3.0, Leaflet und Kartengrundlagen).
- `css/`: `base.css` (Farben, hell und dunkel), `layout.css` (Kopf, Leiste unten am Handy, links am PC), `components.css` (Abschnitte 1 Grundbausteine, 2 Start, 3 Info, 4 Fenster und Formulare, 5 ToDos, 6 Arbeitsschritte, 7 ToDo-Seite, 8 Zeitplan).
- `karten/` (ab 0.3.0): Kartenebenen als GeoJSON. `vendor/leaflet/` (Leaflet 1.9.4), `LIZENZEN.md`.
- `js/`: `markdown.js` (ab 0.3.0, Texte lesen), `texte.js` (ab 0.3.0, Seitenleisten und Objekte aus dem Sheet), `ui/leaflet.js` (lädt Leaflet bei Bedarf), `einlesen.js` (ab 0.2.6, Datei einlesen), `daten.js` (ab 1.1: `ladeDaten`, `speichere`, `hake`, `loesche`, `vergessen`, Listen `STATUS`, `FARBEN`; Daten nur im Arbeitsspeicher), `app.js` (Routing, Leiste, Update-Hinweis, Schutz vor fremden Rahmen), `config.js` (VERSION, `API_URL`, `features`, `BEREICHE`, `FELDER`),
  `api.js` (`api(action, daten)`, `pruefePasswort`, `ApiFehler`), `store.js` (`lesen`, `schreiben`, `abmelden`, `istAngemeldet`),
  `ui/dom.js` (`el`, `leeren`, `sichereUrl`), `ui/aussehen.js`, `ui/fenster.js` (ab 1.1: `zeigeFenster` mit `<dialog>`, `frage`), `ui/formular.js` (ab 1.1: `formularFenster` mit Feldarten text, lang, datum, wahl, farbe, haken).
- `js/rechnen.js` (ab 1.2): Sortieren, Fortschritt, `planIndex`, `standIndex`, `vergleichText`, `zeitstrahlReihe`, `personen`, Datumstexte.
- `js/ui/meldung.js` (ab 1.2): `zeigeMeldung` (kurze Meldung unten).
- `js/views/`: `karte.js` (ab 0.3.0, Kapitel als Karte mit Seitenleiste), `arbeitsschritte.js` (ab 1.2, Zeitstrahl), `todos.js` (ab 1.3, ToDo-Seite), `zeitplan.js` (ab 1.4, Gantt), `formulare.js` (ab 1.2, Formulare für Arbeitsschritte, Unterpunkte, ToDos, Meilensteine, ab 0.2.5 Termine), `todo-zeile.js` (ab 1.2, ToDo mit Haken), `start.js` (Anmeldung bzw. Kacheln), `info.js`, `platzhalter.js`, `nichtgefunden.js`.
- `icons/`: `icon.svg`, `icon-180.png` (Apple), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
- `apps-script/Code.gs`: das Google-Skript (Kopie; die echte Fassung liegt im Apps-Script-Editor des Sheets).
- `docs/STAND.md`: diese Datei. `docs/PLAN-ETAPPE-1.md`: Plan der laufenden Etappe.

---

## 7. Pläne

- **Etappe 0 „Start“ (0.1.x):** Grundgerüst als PWA, Navigation, Themenfarben, Anmeldung mit Gruppenpasswort, Apps Script mit `ping`, `einrichten` (legt die Blätter an).
- **Etappe 1 „Arbeitsschritte, ToDos und Gantt“ (0.2.x):** siehe `docs/PLAN-ETAPPE-1.md` (läuft).
- **Etappe „Präsentation“ (0.3.x):** läuft, siehe Abschnitt 4 „Präsentation“.
- **Später:** weitere Ebenen je Kapitel (Schutzgebiete, Wege, Analysen, Konzept), Bericht nach Abschluss lesbar machen. Leaflet, erste Karte „Standort Johanniskreuz“ mit Grundkarte, Schutzgebieten (WMS) und QGIS-Ebenen der Gruppe.
- **Etappe 3 „Akteursnetz“ (0.4.x):** Netzwerk und Einfluss-Interesse-Matrix.
- **Danach:** Startseite mit Übersicht, Präsentationsansicht für die Abgabe, weitere Ideen nach Bedarf.

---

## 8. Geschichte (kurz)

- 13.11.2026: Arbeitsregeln aus Thetadex und AktionsDeck übernommen und angepasst.
- 0.1.0 (13.11.2026): Schritt 0.1 Grundgerüst.
- 0.1.1 (13.11.2026): Skript-Adresse, Startseite ohne Themenfelder, neues Icon.
- 0.1.2 (13.11.2026): Umbenannt in „Masterprojekt Johanniskreuz“, T-Lab-Link raus.
- 0.2.0 (13.11.2026): Schritt 1.1 Daten: Blätter und Aktionen im Skript, `js/daten.js`, Fenster und Formulare, Leiste mit „ToDos“.
- 0.2.1 (13.11.2026): Schritt 1.2 Zeitstrahl der Arbeitsschritte.
- 0.2.2 (13.11.2026): Schritt 1.3 ToDo-Seite.
- 0.2.3 (13.11.2026): Schritt 1.4 Gantt.
- 0.2.4 (13.11.2026): Startseiten-Kacheln ohne Beschreibung.
- 0.2.5 (13.11.2026): Termine im Skript, Zeitstrahl und Gantt.
- 0.2.6 (13.11.2026): Daten einlesen (Gantt der Gruppe).
- 0.3.8 (12.12.2026): Wege unter Freizeit und Tourismus, Reiter Konzepte und Planungsentwurf, Daten einlesen entfernt.
- 0.3.7 (12.12.2026): FNP-Ebene.
- 0.3.6 (12.12.2026): Namen in Flächen, LEADER-Region, Wander- und Radwege.
- 0.3.5 (12.12.2026): Neue Ebenen Besitz, Grenzen, Schutzgebiete, Haltestelle, Aussichtstürme.
- 0.3.4 (12.12.2026): Übersicht-Knopf nur noch in der Karte, Ebenen-Kachel platzsparend mit Gruppen.
- 0.3.3 (12.12.2026): Gebäude 19 und 20 gehören zum Forstamt, Gebäudeliste entfernt.
- 0.3.2 (12.12.2026): Schritt P.3 Kartenlayout breit, Ebenen-Kachel links, Knopf Übersicht; Gebäude 19 und 20 dazu, Terrasse am HdN entfernt.
- 0.3.1 (12.12.2026): Schritt P.2 Gebäude von Johanniskreuz in der Karte.
- 0.3.0 (09.12.2026): Schritt P.1 Umbau zur Präsentation auf Karten (Bestand, Analysen, Fazit), alles mit Passwort.
