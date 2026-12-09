// Kleiner, sicherer Leser für Texte aus dem Sheet (Seitenleisten und Gebäude-Geschichten, ab 0.3.0).
// Er baut die Seite nur mit el() und textContent, nie mit innerHTML (docs/STAND.md 1.5).
//
// Was er kennt (Kurzanleitung in docs/STAND.md 4 „Präsentation“):
//   # Überschrift / ## Unterüberschrift / ### kleine Überschrift
//   Leerzeile = neuer Absatz
//   - Punkt   (eingerückt mit 2 Leerzeichen = Unterpunkt)
//   1. Punkt  (nummeriert)
//   > Zitat oder Kernaussage
//   !! Hinweis (graue Box, z. B. „Entwurf, wird noch ergänzt“)
//   | Kopf | Kopf |  dann  | --- | --- |  dann Zeilen = Tabelle
//   ![Bildtext](bilder/datei.jpg "Bildunterschrift")  allein in einer Zeile = Bild aus dem Ordner bilder/ im Repo
//   **fett**, *kursiv*, [Linktext](https://…) oder [Linktext](#/analysen/recht)

import { el, sichereUrl } from './ui/dom.js';

// Nur Bilder aus bilder/ im Repo, ohne „..“.
const BILD_PFAD = /^bilder\/[A-Za-z0-9_\-./]+\.(jpg|jpeg|png|webp|svg)$/i;

export function markdownZuKnoten(text) {
    const zeilen = String(text).replace(/\r\n?/g, '\n').split('\n');
    const teile = [];
    let i = 0;

    while (i < zeilen.length) {
        const zeile = zeilen[i];
        const roh = zeile.trim();

        if (!roh) { i++; continue; }

        // Überschrift: # → h2, ## → h3, ### → h4 (h1 ist der Seitentitel)
        const ueb = /^(#{1,3})\s+(.*)$/.exec(roh);
        if (ueb) {
            teile.push(el('h' + (ueb[1].length + 1), {}, inline(ueb[2])));
            i++;
            continue;
        }

        // Bild allein in einer Zeile
        const bild = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(roh);
        if (bild) {
            teile.push(bildKnoten(bild[1], bild[2], bild[3]));
            i++;
            continue;
        }

        // Hinweis-Box
        if (roh.startsWith('!!')) {
            const block = [];
            while (i < zeilen.length && zeilen[i].trim().startsWith('!!')) {
                block.push(zeilen[i].trim().replace(/^!!\s?/, ''));
                i++;
            }
            teile.push(el('p', { class: 'hinweis' }, inline(block.join(' '))));
            continue;
        }

        // Zitat / Kernaussage
        if (roh.startsWith('>')) {
            const block = [];
            while (i < zeilen.length && zeilen[i].trim().startsWith('>')) {
                block.push(zeilen[i].trim().replace(/^>\s?/, ''));
                i++;
            }
            teile.push(el('blockquote', { class: 'kernaussage' }, [el('p', {}, inline(block.join(' ')))]));
            continue;
        }

        // Tabelle
        if (roh.startsWith('|')) {
            const block = [];
            while (i < zeilen.length && zeilen[i].trim().startsWith('|')) {
                block.push(zeilen[i].trim());
                i++;
            }
            teile.push(tabelle(block));
            continue;
        }

        // Liste (auch nummeriert, mit einer Ebene Unterpunkte)
        if (/^([-*]|\d+\.)\s+/.test(roh)) {
            const block = [];
            while (i < zeilen.length && /^\s*([-*]|\d+\.)\s+/.test(zeilen[i])) {
                block.push(zeilen[i]);
                i++;
            }
            teile.push(liste(block));
            continue;
        }

        // Absatz: alle folgenden Zeilen bis zur Leerzeile oder einem anderen Baustein
        const block = [];
        while (i < zeilen.length) {
            const z = zeilen[i].trim();
            if (!z || /^(#{1,3}\s|!!|>|\||([-*]|\d+\.)\s|!\[)/.test(z)) break;
            block.push(z);
            i++;
        }
        teile.push(el('p', {}, inline(block.join(' '))));
    }
    return teile;
}

function liste(block) {
    const nummeriert = /^\s*\d+\./.test(block[0]);
    const oben = el(nummeriert ? 'ol' : 'ul');
    let letzter = null;
    let unter = null;
    block.forEach((z) => {
        const einzug = z.match(/^\s*/)[0].length;
        const text = z.trim().replace(/^([-*]|\d+\.)\s+/, '');
        if (einzug >= 2 && letzter) {
            if (!unter) {
                unter = el(/^\s*\d+\./.test(z) ? 'ol' : 'ul');
                letzter.append(unter);
            }
            unter.append(el('li', {}, inline(text)));
        } else {
            letzter = el('li', {}, inline(text));
            unter = null;
            oben.append(letzter);
        }
    });
    return oben;
}

function zellen(zeile) {
    return zeile.replace(/^\|/, '').replace(/\|$/, '').split('|').map((z) => z.trim());
}

function tabelle(block) {
    const zeilen = block.filter((z) => !/^\|[\s|:-]+\|?$/.test(z));
    const hatKopf = block.length > 1 && /^\|[\s|:-]+\|?$/.test(block[1]);
    const tab = el('table', { class: 'text-tabelle' });
    let start = 0;
    if (hatKopf) {
        tab.append(el('thead', {}, [el('tr', {}, zellen(zeilen[0]).map((z) => el('th', { attrs: { scope: 'col' } }, inline(z))))]));
        start = 1;
    }
    const koerper = el('tbody');
    zeilen.slice(start).forEach((z) => koerper.append(el('tr', {}, zellen(z).map((c) => el('td', {}, inline(c))))));
    tab.append(koerper);
    // Am Handy seitlich wischen statt Seite zu verbreitern
    return el('div', { class: 'tabelle-rahmen', attrs: { tabindex: '0', role: 'region', 'aria-label': 'Tabelle' } }, [tab]);
}

function bildKnoten(alt, pfad, unterschrift) {
    if (!BILD_PFAD.test(pfad) || pfad.includes('..')) {
        return el('p', { class: 'hinweis', text: 'Bild nicht erlaubt: ' + pfad + ' (nur Dateien aus dem Ordner bilder/).' });
    }
    return el('figure', { class: 'text-bild' }, [
        el('img', { attrs: { src: pfad, alt, loading: 'lazy' } }),
        unterschrift ? el('figcaption', { text: unterschrift }) : null
    ]);
}

// Fett, kursiv und Links. Gibt eine Liste von Knoten zurück.
function inline(text) {
    const knoten = [];
    const muster = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let pos = 0;
    let m;
    while ((m = muster.exec(text)) !== null) {
        if (m.index > pos) knoten.push(document.createTextNode(text.slice(pos, m.index)));
        if (m[1] != null) knoten.push(el('strong', {}, inline(m[1])));
        else if (m[2] != null) knoten.push(el('em', {}, inline(m[2])));
        else knoten.push(link(m[3], m[4]));
        pos = muster.lastIndex;
    }
    if (pos < text.length) knoten.push(document.createTextNode(text.slice(pos)));
    return knoten;
}

function link(text, ziel) {
    // Eigene Seiten (#/…) oder https://-Adressen. Alles andere bleibt einfacher Text.
    if (/^#\/[a-z0-9/-]*$/.test(ziel)) return el('a', { text, attrs: { href: ziel } });
    const url = sichereUrl(ziel);
    if (!url) return document.createTextNode(text);
    return el('a', { text, attrs: { href: url, target: '_blank', rel: 'noopener noreferrer' } });
}
