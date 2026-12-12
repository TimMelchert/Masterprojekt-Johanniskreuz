// Masterprojekt Johanniskreuz – Einstellungen im Code
// Hier steht KEIN Passwort. Das Passwort steht nur in den Skripteigenschaften (APP_PIN) und im Gerät nach der Anmeldung.

// Muss exakt gleich sein wie VERSION in sw.js.
export const VERSION = '0.3.4';

// Adresse des Google Apps Scripts (Web-App, endet auf /exec). Kein Geheimnis: Ohne Passwort gibt das Skript nichts heraus.
export const API_URL = 'https://script.google.com/macros/s/AKfycbypg3uMEsMjK_yhhCZwgSvTV94te0wIxIc6khdte5k0hl0UAWNL3bCR8RG1RexZlyGj/exec';

// Welche Arbeitsbereiche sichtbar sind. false = Bereich wird ausgeblendet.
// Seit 0.3.0 ist die Seite eine Präsentation (KARTEN unten). Die Arbeitsbereiche sind nur ausgeblendet, nicht gelöscht:
// true setzen, dann erscheinen sie nach der Anmeldung wieder (docs/STAND.md 4 „Präsentation“).
export const features = {
    karten: false,
    zeitplan: false,
    arbeitsschritte: false,
    todos: false,
    akteure: false
};

// Kapitel der Präsentation (ab 0.3.0). Jedes Kapitel ist eine interaktive Karte mit Seitenleiste.
// Alles nur nach Anmeldung (Gruppenpasswort). Texte für Seitenleisten und Gebäude stehen im Google Sheet
// (Blätter „seitenleisten“ und „objekte“), die Kartenebenen als GeoJSON in karten/ (nur öffentliche Geometrien, keine Texte).
// ebenen: datei = GeoJSON in WGS 84, art = Darstellung (css/components.css Abschnitt 10), klickbar = Objekte mit „id“ öffnen ihre Geschichte,
// quelle = Quellenangabe unten in der Karte, gruppe = Überschrift in der Ebenen-Kachel (aufklappbar, ab 0.3.4; ohne gruppe: „Weitere“).
// Flächen mit derselben id gehören zu einem Objekt.
export const KARTEN = [
    { id: 'bestand', titel: 'Bestand', kurz: 'Bestand', feld: 'a', ebenen: [
        { id: 'gebaeude', titel: 'Gebäude', gruppe: 'Ort und Gebäude', datei: 'karten/bestand/gebaeude.geojson', art: 'gebaeude', klickbar: true,
          quelle: 'Gebäude: © OpenStreetMap-Mitwirkende (ODbL), über Overture Maps' }
    ] },
    { id: 'analysen', titel: 'Analysen', kurz: 'Analysen', feld: 'c', ebenen: [] },
    { id: 'fazit',    titel: 'Fazit',    kurz: 'Fazit',    feld: 'e', ebenen: [] }
];

// Beim Öffnen und Neuladen jeder Karte: Blick auf Johanniskreuz (Mitte nach Wikipedia, 49°20′13″N 7°49′32″E).
export const JOHANNISKREUZ = { mitte: [49.336916, 7.82547], zoom: 17 };

// Bereiche in der Reihenfolge der Leiste. etappe = in welcher Etappe der Inhalt kommt (bis dahin Platzhalter).
// feld = Themenfarbe aus dem Projekt-Cockpit (A bis G), siehe css/base.css.
export const BEREICHE = [
    { id: 'karten',          titel: 'Karten',          kurz: 'Karten',  feld: 'a', etappe: 2 },
    { id: 'zeitplan',        titel: 'Zeitplan',        kurz: 'Zeitplan', feld: 'g', etappe: 1 },
    { id: 'arbeitsschritte', titel: 'Arbeitsschritte', kurz: 'Schritte', feld: 'd', etappe: 1 },
    { id: 'todos',           titel: 'ToDos',           kurz: 'ToDos',   feld: 'b', etappe: 1 },
    { id: 'akteure',         titel: 'Akteursnetz',     kurz: 'Akteure', feld: 'c', etappe: 3 }
];

// Themenfelder aus dem Projekt-Cockpit. Gleiche Farben wie an der Wand und im Cockpit.
export const FELDER = [
    { id: 'a', titel: 'Raum & Ökologie' },
    { id: 'b', titel: 'Recht & Planung' },
    { id: 'c', titel: 'Akteure & Governance' },
    { id: 'd', titel: 'Tourismus & Regionalentwicklung' },
    { id: 'e', titel: 'Turm & Alternativen' },
    { id: 'f', titel: 'Theorie / kritische Landforschung' },
    { id: 'g', titel: 'Organisation' }
];
