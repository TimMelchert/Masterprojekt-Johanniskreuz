// Kapitel der Präsentation als interaktive Karte (ab 0.3.0). Nur mit Anmeldung.
// #/<kapitel> → Karte mit Blick auf Johanniskreuz, Zoom mit Knöpfen, Mausrad oder zwei Fingern.
// Seitenleiste: Text aus dem Sheet (Blatt „seitenleisten“, Seite = Kapitel). Ohne Text keine Seitenleiste.
// Antippen eines Gebäudes zeigt seine Geschichte (Blatt „objekte“) in der Seitenleiste.
// Kachel links neben der Karte (am Handy darunter): Knopf zur Übersicht, Grundkarte wählen, Ebenen ein- und ausschalten,
// Liste der Objekte (auch ohne Maus und Finger bedienbar). Am PC reicht die Karte fast bis zum rechten Rand (ab 0.3.2).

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

    // Zurück zur Standardansicht (Übersicht Johanniskreuz): Knopf in der Karte und in der Kachel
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
    steuerung.append(el('button', { class: 'knopf karte-uebersicht', text: '⌂ Übersicht Johanniskreuz', attrs: { type: 'button' }, on: { click: zurStart } }));
    zustand.groesse = () => setTimeout(() => { if (karte === diese) diese.invalidateSize(); }, 50);

    // Grundkarte wählen
    const grund = {};
    GRUNDKARTEN.forEach((g) => { grund[g.id] = g.neu(L); });
    grund.karte.addTo(karte);
    const wahl = el('fieldset', { class: 'wahl karte-wahl' }, [el('legend', { text: 'Grundkarte' })]);
    GRUNDKARTEN.forEach((g, i) => {
        const knopf = el('input', { attrs: { type: 'radio', name: 'grundkarte', id: 'grund-' + g.id, value: g.id, checked: i === 0 } });
        knopf.addEventListener('change', () => {
            GRUNDKARTEN.forEach((h) => diese.removeLayer(grund[h.id]));
            grund[g.id].addTo(diese);
            grund[g.id].bringToBack();
        });
        wahl.append(el('label', { class: 'wahl-feld', attrs: { for: 'grund-' + g.id } }, [knopf, el('span', { text: g.titel })]));
    });
    steuerung.append(wahl);

    // Ebenen der Gruppe
    if (!zustand.kapitel.ebenen.length) {
        steuerung.append(el('p', { class: 'hinweis', text: 'Für dieses Kapitel gibt es noch keine Kartenebenen.' }));
        return;
    }
    const ebenenWahl = el('fieldset', { class: 'wahl karte-wahl' }, [el('legend', { text: 'Ebenen' })]);
    const liste = el('div', { class: 'objekt-liste' });
    steuerung.append(ebenenWahl, liste);

    zustand.kapitel.ebenen.forEach((ebene) => {
        const haken = el('input', { attrs: { type: 'checkbox', id: 'ebene-' + ebene.id, checked: true } });
        ebenenWahl.append(el('label', { class: 'wahl-feld', attrs: { for: 'ebene-' + ebene.id } }, [haken, el('span', { text: ebene.titel })]));

        fetch(ebene.datei, { cache: 'no-cache' })
            .then((a) => {
                if (a.status === 404) throw new Error('Die Ebene „' + ebene.titel + '“ ist noch nicht da.');
                if (!a.ok) throw new Error('Die Ebene „' + ebene.titel + '“ konnte nicht geladen werden.');
                return a.json();
            })
            .then((geo) => {
                if (karte !== diese) return;
                const schicht = zeichneEbene(L, zustand, ebene, geo, liste);
                schicht.addTo(diese);
                haken.addEventListener('change', () => (haken.checked ? schicht.addTo(diese) : diese.removeLayer(schicht)));
            })
            .catch((e) => {
                haken.disabled = true;
                zeigeFehler(meldung, e.message);
            });
    });
}

function zeichneEbene(L, zustand, ebene, geo, liste) {
    // Mehrere Flächen mit derselben id (z. B. Haupt- und Nebengebäude) gehören zu einem Objekt mit einer Geschichte.
    const gruppen = new Map();   // id → { name, teile: [] }
    const schicht = L.geoJSON(geo, {
        attribution: ebene.quelle || '',
        style: (f) => ({ className: 'karte-flaeche karte-' + ebene.art + (ebene.klickbar && f.properties && f.properties.id ? ' karte-klickbar' : '') }),
        pointToLayer: (f, lage) => L.circleMarker(lage, { radius: 8, className: 'karte-punkt karte-' + ebene.art }),
        onEachFeature: (f, teil) => {
            const p = f.properties || {};
            const name = String(p.name || p.titel || '').trim();
            // Beschriftung als Element (nie als HTML-Text, docs/STAND.md 1.5)
            if (name) teil.bindTooltip(el('span', { text: name }), { sticky: true });
            if (!ebene.klickbar || p.id == null || String(p.id).trim() === '') return;
            const id = String(p.id).trim();
            if (!gruppen.has(id)) gruppen.set(id, { name, teile: [] });
            const gruppe = gruppen.get(id);
            gruppe.teile.push(teil);
            teil.on('click', () => oeffne(zustand, ebene, id, gruppe));
        }
    });
    if (gruppen.size) {
        const knoepfe = [...gruppen.entries()].map(([id, g]) => ({ id, g, name: g.name || id }));
        knoepfe.sort((a, b) => a.name.localeCompare(b.name, 'de'));
        liste.append(el('h2', { text: ebene.titel }), el('div', { class: 'objekt-knoepfe' },
            knoepfe.map((k) => el('button', { class: 'knopf knopf-leise', text: k.name, attrs: { type: 'button' }, on: { click: () => oeffne(zustand, ebene, k.id, k.g) } }))));
    }
    return schicht;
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
