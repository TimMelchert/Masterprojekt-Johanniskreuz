// Kapitel der Präsentation als interaktive Karte (ab 0.3.0). Nur mit Anmeldung.
// #/<kapitel> → Karte mit Blick auf Johanniskreuz, Zoom mit Knöpfen, Mausrad oder zwei Fingern.
// Seitenleiste: Text aus dem Sheet (Blatt „seitenleisten“, Seite = Kapitel). Ohne Text keine Seitenleiste.
// Antippen eines Gebäudes zeigt seine Geschichte (Blatt „objekte“) in der Seitenleiste.
// Kachel links neben der Karte (am Handy darunter): Grundkarte wählen (Umschalter), Ebenen ein- und ausschalten,
// Ebenen nach „gruppe“ (js/config.js) in aufklappbaren Gruppen, platzsparend für viele Ebenen (ab 0.3.4).
// Keine Liste der Objekte (0.3.3). Zurück zur Übersicht nur mit dem Knopf oben rechts in der Karte (0.3.4).
// Am PC reicht die Karte fast bis zum rechten Rand (ab 0.3.2).
// Ab 0.3.5: Ebenen mit an: true sind beim Öffnen eingeschaltet, alle anderen aus. Eine Datei wird erst geladen,
// wenn ihre Ebene zum ersten Mal eingeschaltet wird. Ab 0.3.6: Namen von Flächen (beschriften) ab einer Zoomstufe, Linien (Wege). Große Flächen liegen unter den Gebäuden, Punkte darüber.

import { KARTEN, JOHANNISKREUZ } from '../config.js';
import { el } from '../ui/dom.js';
import { ladeLeaflet } from '../ui/leaflet.js';
import { ladeTexte, seitenleiste, objekt } from '../texte.js';
import { markdownZuKnoten } from '../markdown.js';
import * as nichtgefunden from './nichtgefunden.js';

// Grundkarten. Adressen auch in der Content-Security-Policy (index.html, img-src) und in docs/STAND.md 2.2.
const GRUNDKARTEN = [
    {
        id: 'karte',
        titel: 'Karte',
        neu: (L) => L.tileLayer('https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png', {
            maxZoom: 20, maxNativeZoom: 18,
            attribution: '© GeoBasis-DE / BKG (2026), CC BY 4.0'
        })
    },
    {
        id: 'luftbild',
        titel: 'Luftbild',
        neu: (L) => L.tileLayer.wms('https://geo4.service24.rlp.de/wms/rp_dop20.fcgi', {
            layers: 'rp_dop20', format: 'image/jpeg', maxZoom: 20,
            attribution: '© GeoBasis-DE / LVermGeoRP (2026), dl-de/by-2-0'
        })
    }
];

let karte = null;   // aktuelle Leaflet-Karte, wird beim Seitenwechsel entfernt

export function render(container, ctx) {
    if (karte) { karte.remove(); karte = null; }
    hervorgehoben = [];

    const kapitel = KARTEN.find((k) => k.id === ctx.route);
    if (!kapitel) { nichtgefunden.render(container); return; }
    container.setAttribute('data-feld', kapitel.feld);

    const flaeche = el('div', { class: 'karte', attrs: { role: 'region', 'aria-label': 'Karte ' + kapitel.titel } });
    const leiste = el('aside', { class: 'seitenleiste', attrs: { 'aria-live': 'polite', hidden: true } });
    const steuerung = el('aside', { class: 'karte-steuerung', attrs: { 'aria-label': 'Ebenen und Ansicht' } });
    const seite = el('div', { class: 'karte-seite' }, [steuerung, el('div', { class: 'karte-rahmen' }, [flaeche]), leiste]);
    const meldung = el('p', { class: 'meldung', attrs: { role: 'alert', hidden: true } });

    container.append(el('h1', { class: 'karte-titel', text: kapitel.titel }), meldung, seite);

    const zustand = { kapitel, leiste, texte: null, uebersicht: '' };

    ladeLeaflet()
        .then((L) => {
            if (!flaeche.isConnected) return;
            baueKarte(L, zustand, flaeche, steuerung, meldung);
        })
        .catch((e) => zeigeFehler(meldung, e.message));

    ladeTexte()
        .then((texte) => {
            zustand.texte = texte;
            zustand.uebersicht = seitenleiste(texte, kapitel.id);
            if (leiste.isConnected) zeigeUebersicht(zustand);
        })
        .catch((e) => zeigeFehler(meldung, 'Texte aus dem Sheet: ' + e.message));
}

function zeigeFehler(meldung, text) {
    if (!meldung.isConnected) return;
    meldung.textContent = text;
    meldung.hidden = false;
}

function baueKarte(L, zustand, flaeche, steuerung, meldung) {
    karte = L.map(flaeche, {
        center: JOHANNISKREUZ.mitte,
        zoom: JOHANNISKREUZ.zoom,
        minZoom: 8,
        maxZoom: 20,
        zoomControl: true
    });
    const diese = karte;
    // Reihenfolge: Flächen (Schutzgebiete, Grenzen) unten, Gebäude darüber, Punkte oben
    karte.createPane('flaechen').style.zIndex = 350;
    karte.createPane('punkte').style.zIndex = 450;
    karte.createPane('namen').style.zIndex = 460;
    karte.getPane('namen').style.pointerEvents = 'none';

    // Zurück zur Standardansicht (Übersicht Johanniskreuz): Knopf oben rechts in der Karte
    const zurStart = () => {
        diese.setView(JOHANNISKREUZ.mitte, JOHANNISKREUZ.zoom);
        zeigeUebersicht(zustand);
    };
    const Heim = L.Control.extend({
        options: { position: 'topright' },
        onAdd() {
            const knopf = el('button', { class: 'karte-heim', text: '⌂ Übersicht', attrs: { type: 'button', title: 'Zurück zur Übersicht Johanniskreuz' } });
            L.DomEvent.disableClickPropagation(knopf);
            knopf.addEventListener('click', zurStart);
            return knopf;
        }
    });
    new Heim().addTo(karte);
    zustand.groesse = () => setTimeout(() => { if (karte === diese) diese.invalidateSize(); }, 50);

    // Grundkarte wählen: Umschalter in einer Zeile
    const grund = {};
    GRUNDKARTEN.forEach((g) => { grund[g.id] = g.neu(L); });
    grund.karte.addTo(karte);
    const wahl = el('fieldset', { class: 'karte-umschalter' }, [el('legend', { text: 'Grundkarte' })]);
    GRUNDKARTEN.forEach((g, i) => {
        const knopf = el('input', { attrs: { type: 'radio', name: 'grundkarte', id: 'grund-' + g.id, value: g.id, checked: i === 0 } });
        knopf.addEventListener('change', () => {
            GRUNDKARTEN.forEach((h) => diese.removeLayer(grund[h.id]));
            grund[g.id].addTo(diese);
            grund[g.id].bringToBack();
        });
        wahl.append(knopf, el('label', { attrs: { for: 'grund-' + g.id }, text: g.titel }));
    });
    steuerung.append(wahl);

    // Ebenen der Gruppe
    if (!zustand.kapitel.ebenen.length) {
        steuerung.append(el('p', { class: 'hinweis', text: 'Für dieses Kapitel gibt es noch keine Kartenebenen.' }));
        return;
    }
    // Ebenen nach Gruppen. Die erste Gruppe ist aufgeklappt, die anderen zu.
    // Neben dem Gruppennamen steht, wie viele Ebenen eingeschaltet sind.
    const ebenenWahl = el('div', { class: 'karte-ebenen' }, [el('h2', { class: 'karte-steuerung-titel', text: 'Ebenen' })]);
    steuerung.append(ebenenWahl);
    const gruppen = new Map();   // Name → { liste, zaehler, haken: [] }
    const zaehle = (g) => { g.zaehler.textContent = g.haken.filter((h) => h.checked).length + '/' + g.haken.length; };
    const gruppeFuer = (name) => {
        if (gruppen.has(name)) return gruppen.get(name);
        const zaehler = el('span', { class: 'karte-gruppe-zahl' });
        const liste = el('div', { class: 'karte-gruppe-liste' });
        const kasten = el('details', { class: 'karte-gruppe', attrs: { open: gruppen.size === 0 } },
            [el('summary', {}, [el('span', { text: name }), zaehler]), liste]);
        ebenenWahl.append(kasten);
        const g = { liste, zaehler, haken: [] };
        gruppen.set(name, g);
        return g;
    };

    zustand.kapitel.ebenen.forEach((ebene) => {
        const g = gruppeFuer(String(ebene.gruppe || 'Weitere'));
        const haken = el('input', { attrs: { type: 'checkbox', id: 'ebene-' + ebene.id, checked: ebene.an === true } });
        g.haken.push(haken);
        zaehle(g);
        g.liste.append(el('label', { class: 'karte-ebene', attrs: { for: 'ebene-' + ebene.id } }, [
            haken, el('span', { text: ebene.titel }), el('span', { class: 'karte-ebene-farbe karte-' + ebene.art + ' karte-ebene-' + ebene.id, attrs: { 'aria-hidden': 'true' } })
        ]));

        // Datei erst beim ersten Einschalten laden
        let schicht = null;
        let laedt = null;
        const lade = () => {
            if (!laedt) {
                laedt = fetch(ebene.datei, { cache: 'no-cache' })
                    .then((a) => {
                        if (a.status === 404) throw new Error('Die Ebene „' + ebene.titel + '“ ist noch nicht da.');
                        if (!a.ok) throw new Error('Die Ebene „' + ebene.titel + '“ konnte nicht geladen werden.');
                        return a.json();
                    })
                    .then((geo) => { schicht = zeichneEbene(L, zustand, ebene, geo); });
            }
            return laedt;
        };
        // Namen der Flächen (nur bei Ebenen mit „beschriften“): sichtbar, wenn eingeschaltet und nah genug
        let namen = null;
        const zeigeNamen = () => {
            if (!namen) return;
            const sichtbar = haken.checked && diese.getZoom() >= ebene.beschriften;
            if (sichtbar && !diese.hasLayer(namen)) namen.addTo(diese);
            if (!sichtbar && diese.hasLayer(namen)) diese.removeLayer(namen);
        };
        if (ebene.beschriften) diese.on('zoomend', zeigeNamen);
        const zeige = () => {
            zaehle(g);
            if (!haken.checked) { if (schicht) diese.removeLayer(schicht); zeigeNamen(); return; }
            lade()
                .then(() => {
                    if (karte !== diese || !haken.checked) return;
                    schicht.addTo(diese);
                    if (ebene.beschriften && !namen) namen = beschriftungen(L, schicht, ebene);
                    zeigeNamen();
                })
                .catch((e) => {
                    haken.checked = false;
                    haken.disabled = true;
                    zaehle(g);
                    zeigeFehler(meldung, e.message);
                });
        };
        haken.addEventListener('change', zeige);
        if (haken.checked) zeige();
    });
}

function zeichneEbene(L, zustand, ebene, geo) {
    // Mehrere Flächen mit derselben id (z. B. Haupt- und Nebengebäude) gehören zu einem Objekt mit einer Geschichte.
    const gruppen = new Map();   // id → { name, teile: [] }
    const schicht = L.geoJSON(geo, {
        attribution: ebene.quelle || '',
        pane: ebene.klickbar ? 'overlayPane' : 'flaechen',
        // Die Klasse kommt nur aus style (Leaflet überschreibt sonst die Klasse aus pointToLayer)
        style: (f) => ({ className: (istPunkt(f) ? 'karte-punkt' : istLinie(f) ? 'karte-linie' : 'karte-flaeche') + ' karte-' + ebene.art + klasse(ebene, f) + (ebene.klickbar && f.properties && f.properties.id ? ' karte-klickbar' : '') }),
        pointToLayer: (f, lage) => L.circleMarker(lage, { radius: 8, pane: 'punkte' }),
        onEachFeature: (f, teil) => {
            const p = f.properties || {};
            const name = String(p.name || p.titel || '').trim();
            // Beschriftung als Element (nie als HTML-Text, docs/STAND.md 1.5)
            // Ebenen mit festen Namen in der Fläche brauchen keinen Tooltip an der Grenze
            if (name && !ebene.beschriften) teil.bindTooltip(el('span', { text: name }), { sticky: true });
            if (!ebene.klickbar || p.id == null || String(p.id).trim() === '') return;
            const id = String(p.id).trim();
            if (!gruppen.has(id)) gruppen.set(id, { name, teile: [] });
            const gruppe = gruppen.get(id);
            gruppe.teile.push(teil);
            teil.on('click', () => oeffne(zustand, ebene, id, gruppe));
        }
    });
    return schicht;
}

const istPunkt = (f) => !!f.geometry && /Point$/.test(f.geometry.type);
const istLinie = (f) => !!f.geometry && /LineString$/.test(f.geometry.type);

// Namen der Flächen als Beschriftung an ihrem Punkt „beschriftung“ ([lat, lon]), als Element (nie HTML-Text)
function beschriftungen(L, schicht, ebene) {
    const gruppe = L.layerGroup();
    schicht.eachLayer((teil) => {
        const p = (teil.feature && teil.feature.properties) || {};
        const lage = p.beschriftung;
        const name = String(p.name || '').trim();
        if (!name || !Array.isArray(lage) || lage.length !== 2) return;
        const icon = L.divIcon({ className: 'karte-name karte-name-' + ebene.art, html: el('span', { text: name }), iconSize: null });
        gruppe.addLayer(L.marker(lage, { icon, interactive: false, keyboard: false, pane: 'namen' }));
    });
    return gruppe;
}

// Zusätzliche CSS-Klasse aus der Eigenschaft „klasse“ (nur Kleinbuchstaben und Bindestrich)
function klasse(ebene, f) {
    const k = String((f.properties && f.properties.klasse) || '').toLowerCase().replace(/[^a-z-]/g, '');
    return k ? ' karte-' + ebene.art + '-' + k : '';
}

// Objekt öffnen: Geschichte zeigen, alle zugehörigen Flächen hervorheben und in den Blick nehmen.
let hervorgehoben = [];
function hervorheben(teile) {
    hervorgehoben.forEach((t) => t.getElement && t.getElement() && t.getElement().classList.remove('karte-gewaehlt'));
    hervorgehoben = teile;
    hervorgehoben.forEach((t) => t.getElement && t.getElement() && t.getElement().classList.add('karte-gewaehlt'));
}

function oeffne(zustand, ebene, id, gruppe) {
    zeigeObjekt(zustand, ebene, id, gruppe.name);
    hervorheben(gruppe.teile);
    const L = window.L;
    const grenzen = L.featureGroup(gruppe.teile).getBounds();
    if (grenzen.isValid()) karte.fitBounds(grenzen, { maxZoom: 18, padding: [40, 40] });
}

// Seitenleiste mit dem Text des Kapitels, oder ausgeblendet, wenn es keinen gibt.
function zeigeUebersicht(zustand) {
    const { leiste, uebersicht } = zustand;
    hervorheben([]);
    if (!uebersicht) {
        leiste.hidden = true;
        leiste.replaceChildren();
        if (zustand.groesse) zustand.groesse();
        return;
    }
    leiste.replaceChildren(el('div', { class: 'text' }, markdownZuKnoten(uebersicht)));
    leiste.hidden = false;
    if (zustand.groesse) zustand.groesse();
}

// Seitenleiste mit der Geschichte eines Objekts
function zeigeObjekt(zustand, ebene, id, name) {
    const { leiste, texte, kapitel } = zustand;
    const eintrag = texte ? objekt(texte, kapitel.id, id) : null;
    const titel = (eintrag && String(eintrag.titel || '').trim()) || name || 'Ohne Namen';
    const text = eintrag ? String(eintrag.text || '').trim() : '';
    const zurueck = el('button', {
        class: 'knopf knopf-leise seitenleiste-zurueck',
        text: zustand.uebersicht ? '← Zur Übersicht' : '× Schließen',
        attrs: { type: 'button' },
        on: { click: () => zeigeUebersicht(zustand) }
    });
    leiste.replaceChildren(
        zurueck,
        el('h2', { text: titel }),
        el('div', { class: 'text' }, text ? markdownZuKnoten(text) : [el('p', { class: 'leise', text: texte ? 'Zu diesem Gebäude gibt es noch keine Geschichte.' : 'Die Texte werden noch geladen …' })])
    );
    leiste.hidden = false;
    leiste.scrollTop = 0;
    if (zustand.groesse) zustand.groesse();
    // Am Handy steht die Seitenleiste unter der Karte: dorthin scrollen
    if (window.matchMedia('(max-width: 767px)').matches) leiste.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
