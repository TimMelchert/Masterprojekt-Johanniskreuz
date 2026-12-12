// Masterprojekt Johanniskreuz – Einstellungen im Code
// Hier steht KEIN Passwort. Das Passwort steht nur in den Skripteigenschaften (APP_PIN) und im Gerät nach der Anmeldung.

// Muss exakt gleich sein wie VERSION in sw.js.
export const VERSION = '0.3.8';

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

// Kapitel der Präsentation (ab 0.3.0). Ab 0.3.8 heißen sie Bestand, Konzepte, Planungsentwurf; die Kennungen „analysen“ und „fazit“ bleiben, weil das Sheet sie nutzt.
// Jedes Kapitel ist eine interaktive Karte mit Seitenleiste.
// Alles nur nach Anmeldung (Gruppenpasswort). Texte für Seitenleisten und Gebäude stehen im Google Sheet
// (Blätter „seitenleisten“ und „objekte“), die Kartenebenen als GeoJSON in karten/ (nur öffentliche Geometrien, keine Texte).
// ebenen: datei = GeoJSON in WGS 84, art = Darstellung (css/components.css Abschnitt 10), klickbar = Objekte mit „id“ öffnen ihre Geschichte,
// quelle = Quellenangabe unten in der Karte, gruppe = Überschrift in der Ebenen-Kachel (aufklappbar, ab 0.3.4; ohne gruppe: „Weitere“).
// beschriften = ab dieser Zoomstufe steht der Name jeder Fläche in der Karte (Eigenschaft „beschriftung“ = [lat, lon]), ab 0.3.6.
// an = beim Öffnen eingeschaltet (Standard: aus; Datei wird erst beim Einschalten geladen, ab 0.3.5).
// Flächen mit derselben id gehören zu einem Objekt. Eigenschaft „klasse“ einer Fläche ergibt die CSS-Klasse karte-<art>-<klasse>.
// Die GeoJSON-Dateien entstehen aus den GIS-Dateien der Gruppe (zugeschnitten, vereinfacht, EPSG:4326), siehe docs/STAND.md.
export const KARTEN = [
    { id: 'bestand', titel: 'Bestand', kurz: 'Bestand', feld: 'a', ebenen: [
        { id: 'gebaeude', titel: 'Gebäude', gruppe: 'Ort und Gebäude', datei: 'karten/bestand/gebaeude.geojson', art: 'gebaeude', klickbar: true, an: true,
          quelle: 'Gebäude: © OpenStreetMap-Mitwirkende (ODbL), über Overture Maps' },
        { id: 'besitz', titel: 'Besitzverhältnisse', gruppe: 'Ort und Gebäude', datei: 'karten/bestand/besitz.geojson', art: 'besitz',
          quelle: 'Besitzverhältnisse: eigene Erhebung der Projektgruppe' },
        { id: 'kreise', titel: 'Landkreise und kreisfreie Städte', gruppe: 'Grenzen', datei: 'karten/grenzen/kreise.geojson', art: 'grenze-kreis', beschriften: 9,
          quelle: 'Grenzen: © OpenStreetMap-Mitwirkende (ODbL), über Geofabrik' },
        { id: 'verbandsgemeinden', titel: 'Verbandsgemeinden', gruppe: 'Grenzen', datei: 'karten/grenzen/verbandsgemeinden.geojson', art: 'grenze-vg', beschriften: 11,
          quelle: 'Grenzen: © OpenStreetMap-Mitwirkende (ODbL), über Geofabrik' },
        { id: 'gemeinden', titel: 'Gemeinden', gruppe: 'Grenzen', datei: 'karten/grenzen/gemeinden.geojson', art: 'grenze-gemeinde', beschriften: 12,
          quelle: 'Grenzen: © OpenStreetMap-Mitwirkende (ODbL), über Geofabrik' },
        { id: 'leader', titel: 'LEADER-Region Pfälzerwald plus', gruppe: 'Grenzen', datei: 'karten/grenzen/leader.geojson', art: 'leader', beschriften: 8,
          quelle: 'LEADER-Region: aus Verbandsgemeinden nach Satzung der LAG, Grenzen © OpenStreetMap-Mitwirkende (ODbL), über Geofabrik' },
        { id: 'kernzonen', titel: 'Kernzonen Biosphärenreservat', gruppe: 'Natur und Schutz', datei: 'karten/schutz/kernzonen.geojson', art: 'kernzone',
          quelle: 'Schutzgebiete: © LANIS Rheinland-Pfalz, dl-de/by-2-0' },
        { id: 'nsg', titel: 'Naturschutzgebiete', gruppe: 'Natur und Schutz', datei: 'karten/schutz/naturschutzgebiete.geojson', art: 'nsg',
          quelle: 'Schutzgebiete: © LANIS Rheinland-Pfalz, dl-de/by-2-0' },
        { id: 'lsg', titel: 'Landschaftsschutzgebiete', gruppe: 'Natur und Schutz', datei: 'karten/schutz/landschaftsschutzgebiete.geojson', art: 'lsg',
          quelle: 'Schutzgebiete: © LANIS Rheinland-Pfalz, dl-de/by-2-0' },
        { id: 'vsg', titel: 'Vogelschutzgebiete', gruppe: 'Natur und Schutz', datei: 'karten/schutz/vogelschutzgebiete.geojson', art: 'vsg',
          quelle: 'Schutzgebiete: © LANIS Rheinland-Pfalz, dl-de/by-2-0' },
        { id: 'fnp', titel: 'Flächennutzungsplan (2013)', gruppe: 'Planung', datei: 'karten/planung/fnp.geojson', art: 'fnp',
          quelle: 'FNP: VG Kaiserslautern-Süd, Fortschreibung Stand 12/2013 (WSW & Partner), Flächen aus dem Plan übernommen' },
        { id: 'haltestellen', titel: 'Bushaltestelle', gruppe: 'Erreichbarkeit', datei: 'karten/bestand/haltestellen.geojson', art: 'haltestelle',
          quelle: 'Haltestelle: eigene Erhebung der Projektgruppe' },
        { id: 'wandern', titel: 'Wandern und Pilgern', gruppe: 'Freizeit und Tourismus', datei: 'karten/wege/wandern.geojson', art: 'weg',
          quelle: 'Touren: Zentrum Pfälzerwald Touristik, über outdooractive' },
        { id: 'rad', titel: 'Rad und Mountainbike', gruppe: 'Freizeit und Tourismus', datei: 'karten/wege/rad.geojson', art: 'weg',
          quelle: 'Touren: Zentrum Pfälzerwald Touristik, über outdooractive' },
        { id: 'aussichtstuerme', titel: 'Aussichtstürme', gruppe: 'Freizeit und Tourismus', datei: 'karten/bestand/aussichtstuerme.geojson', art: 'aussichtsturm',
          quelle: 'Aussichtstürme: Zusammenstellung der Projektgruppe' }
    ] },
    { id: 'analysen', titel: 'Konzepte', kurz: 'Konzepte', feld: 'c', ebenen: [] },
    { id: 'fazit',    titel: 'Planungsentwurf', kurz: 'Entwurf',    feld: 'e', ebenen: [] }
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
