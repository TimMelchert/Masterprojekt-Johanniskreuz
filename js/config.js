// Masterprojekt Johanniskreuz – Einstellungen im Code
// Hier steht KEIN Passwort. Das Passwort steht nur in den Skripteigenschaften (APP_PIN) und im Gerät nach der Anmeldung.

// Muss exakt gleich sein wie VERSION in sw.js.
export const VERSION = '0.3.0';

// Adresse des Google Apps Scripts (Web-App, endet auf /exec). Kein Geheimnis: Ohne Passwort gibt das Skript nichts heraus.
export const API_URL = 'https://script.google.com/macros/s/AKfycbypg3uMEsMjK_yhhCZwgSvTV94te0wIxIc6khdte5k0hl0UAWNL3bCR8RG1RexZlyGj/exec';

// Welche Arbeitsbereiche sichtbar sind. false = Bereich wird ausgeblendet.
// Seit 0.3.0 ist die Seite eine Präsentation (KAPITEL unten). Die Arbeitsbereiche sind nur ausgeblendet, nicht gelöscht:
// true setzen, dann erscheinen sie nach der Anmeldung wieder (docs/STAND.md 4 „Präsentation“).
export const features = {
    karten: false,
    zeitplan: false,
    arbeitsschritte: false,
    todos: false,
    akteure: false
};

// Kapitel der Präsentation (ab 0.3.0), in dieser Reihenfolge in der Leiste und beim Blättern.
// Texte: inhalte/<kapitel>.md und inhalte/<kapitel>/<seite>.md. Öffentlich, ohne Anmeldung.
// feld = Themenfarbe (A bis G). Neue Seite: hier eintragen und die .md-Datei anlegen.
export const KAPITEL = [
    { id: 'bestand', titel: 'Bestand', kurz: 'Bestand', feld: 'a', seiten: [
        { id: 'lage',          titel: 'Lage und Erreichbarkeit' },
        { id: 'schutzgebiete', titel: 'Biosphärenreservat und Schutzgebiete' },
        { id: 'gebaeude',      titel: 'Gebäude und Nutzungen' },
        { id: 'tourismus',     titel: 'Tourismus und Freizeit', feld: 'd' }
    ] },
    { id: 'analysen', titel: 'Analysen', kurz: 'Analysen', feld: 'c', seiten: [
        { id: 'gespraeche',  titel: 'Gespräche vor Ort' },
        { id: 'recht',       titel: 'Rechtliche Beurteilung', feld: 'b' },
        { id: 'machbarkeit', titel: 'Machbarkeit Pfalzturm', feld: 'e' },
        { id: 'akteure',     titel: 'Akteure' }
    ] },
    { id: 'fazit',   titel: 'Fazit',            kurz: 'Fazit',   feld: 'e', seiten: [] },
    { id: 'projekt', titel: 'Über das Projekt', kurz: 'Projekt', feld: 'g', seiten: [] }
];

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
