// Kapitel und Unterseiten der Präsentation (ab 0.3.0). Öffentlich, ohne Anmeldung.
// #/<kapitel>          → inhalte/<kapitel>.md, darunter Kacheln der Unterseiten
// #/<kapitel>/<seite>  → inhalte/<kapitel>/<seite>.md
// Unten „Zurück“ und „Weiter“ in der Reihenfolge aus KAPITEL (js/config.js), damit man wie durch Folien blättern kann.

import { KAPITEL } from '../config.js';
import { el } from '../ui/dom.js';
import { markdownZuKnoten } from '../markdown.js';
import * as nichtgefunden from './nichtgefunden.js';

// Alle Seiten in Lesereihenfolge: Start, Kapitel 1, seine Unterseiten, Kapitel 2 …
export function reihenfolge() {
    const liste = [{ href: '#/', titel: 'Start' }];
    KAPITEL.forEach((k) => {
        liste.push({ href: '#/' + k.id, titel: k.titel });
        k.seiten.forEach((s) => liste.push({ href: '#/' + k.id + '/' + s.id, titel: s.titel }));
    });
    return liste;
}

let zaehler = 0;

export function render(container, ctx) {
    const kapitel = KAPITEL.find((k) => k.id === ctx.route);
    const seiteId = ctx.teile[0];
    const seite = kapitel && seiteId ? kapitel.seiten.find((s) => s.id === seiteId) : null;
    if (!kapitel || (seiteId && !seite)) {
        nichtgefunden.render(container);
        return;
    }

    const feld = (seite && seite.feld) || kapitel.feld;
    container.setAttribute('data-feld', feld);

    if (seite) {
        container.append(el('p', { class: 'pfad' }, [el('a', { text: kapitel.titel, attrs: { href: '#/' + kapitel.id } })]));
    }
    container.append(el('h1', { text: seite ? seite.titel : kapitel.titel }));

    const text = el('div', { class: 'text', attrs: { 'aria-busy': 'true' } }, [el('p', { class: 'leise', text: 'Lädt …' })]);
    container.append(text);

    if (!seite && kapitel.seiten.length) {
        const kacheln = el('div', { class: 'kacheln' });
        kapitel.seiten.forEach((s) => {
            kacheln.append(el('a', { class: 'kachel', attrs: { href: '#/' + kapitel.id + '/' + s.id, 'data-feld': s.feld || kapitel.feld } }, [
                el('h2', { text: s.titel })
            ]));
        });
        container.append(kacheln);
    }

    container.append(blaettern('#/' + kapitel.id + (seite ? '/' + seite.id : '')));

    const pfad = 'inhalte/' + kapitel.id + (seite ? '/' + seite.id : '') + '.md';
    ladeText(pfad, text);
}

// Text laden und einsetzen. Wechselt die Seite vorher, wird nichts mehr eingesetzt.
async function ladeText(pfad, ziel) {
    const nummer = ++zaehler;
    let knoten;
    try {
        const antwort = await fetch(pfad, { cache: 'no-cache' });
        if (!antwort.ok) throw new Error(String(antwort.status));
        knoten = markdownZuKnoten(await antwort.text());
    } catch (e) {
        knoten = [el('p', { class: 'meldung', text: 'Der Text konnte nicht geladen werden. Bitte Verbindung prüfen und die Seite neu laden.' })];
    }
    if (nummer !== zaehler || !ziel.isConnected) return;
    ziel.replaceChildren(...knoten);
    ziel.removeAttribute('aria-busy');
}

// Zurück und Weiter
export function blaettern(aktuell) {
    const liste = reihenfolge();
    const i = liste.findIndex((s) => s.href === aktuell);
    const vor = i > 0 ? liste[i - 1] : null;
    const nach = i >= 0 && i < liste.length - 1 ? liste[i + 1] : null;
    return el('nav', { class: 'blaettern', attrs: { 'aria-label': 'Blättern' } }, [
        vor ? el('a', { class: 'blaettern-zurueck', attrs: { href: vor.href } }, [
            el('span', { class: 'leise klein', text: '← Zurück' }), el('span', { text: vor.titel })
        ]) : el('span'),
        nach ? el('a', { class: 'blaettern-weiter', attrs: { href: nach.href } }, [
            el('span', { class: 'leise klein', text: 'Weiter →' }), el('span', { text: nach.titel })
        ]) : el('span')
    ]);
}
