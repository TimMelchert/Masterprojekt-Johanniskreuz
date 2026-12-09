// Startseite.
// Ab 0.3.0 öffentlich: Titel, Text aus inhalte/start.md (Forschungsfrage), Kacheln der Kapitel, „Weiter“.
// Sind Arbeitsbereiche eingeschaltet (features in js/config.js), kommt darunter die Anmeldung bzw. deren Kacheln.

import { el } from '../ui/dom.js';
import { schreiben } from '../store.js';
import { pruefePasswort } from '../api.js';
import { KAPITEL } from '../config.js';
import { markdownZuKnoten } from '../markdown.js';
import { blaettern } from './kapitel.js';

export function render(container, ctx) {
    container.append(el('section', { class: 'start-kopf' }, [
        el('img', { class: 'start-logo', attrs: { src: 'icons/icon.svg', alt: '', width: 96, height: 96 } }),
        el('h1', { text: 'Masterprojekt Johanniskreuz' }),
        el('p', { class: 'leise', text: 'Pfalzturm · RPTU Kaiserslautern-Landau · WiSe 2026/27' })
    ]));

    const text = el('div', { class: 'text start-text' });
    container.append(text);
    fetch('inhalte/start.md', { cache: 'no-cache' })
        .then((a) => (a.ok ? a.text() : ''))
        .then((t) => { if (t && text.isConnected) text.replaceChildren(...markdownZuKnoten(t)); })
        .catch(() => {});

    const kacheln = el('div', { class: 'kacheln' });
    KAPITEL.forEach((k) => {
        kacheln.append(el('a', { class: 'kachel', attrs: { href: '#/' + k.id, 'data-feld': k.feld } }, [
            el('h2', { text: k.titel })
        ]));
    });
    container.append(kacheln, blaettern('#/'));

    // Arbeitsbereiche nur, wenn mindestens einer eingeschaltet ist
    if (!ctx.bereiche.length) return;
    if (!ctx.angemeldet) {
        container.append(anmeldung(ctx));
        return;
    }
    const arbeit = el('div', { class: 'kacheln' });
    ctx.bereiche.forEach((b) => {
        arbeit.append(el('a', { class: 'kachel', attrs: { href: '#/' + b.id, 'data-feld': b.feld } }, [
            el('h2', { text: b.titel })
        ]));
    });
    container.append(el('section', { class: 'abschnitt' }, [el('h2', { text: 'Arbeitsbereiche der Gruppe' }), arbeit]));
}

function anmeldung(ctx) {
    const feld = el('input', {
        class: 'eingabe',
        attrs: { id: 'passwort', type: 'password', autocomplete: 'current-password', required: true }
    });
    const meldung = el('p', { class: 'meldung', attrs: { role: 'alert', hidden: true } });
    const knopf = el('button', { class: 'knopf', text: 'Anmelden', attrs: { type: 'submit' } });

    const formular = el('form', { class: 'anmeldung', attrs: { novalidate: true } }, [
        el('label', { text: 'Gruppenpasswort', attrs: { for: 'passwort' } }),
        feld,
        knopf,
        meldung,
        el('p', { class: 'leise klein', text: 'Das Gerät merkt sich das Passwort. Abmelden geht unter „Info“.' })
    ]);

    formular.addEventListener('submit', async (e) => {
        e.preventDefault();
        const passwort = feld.value.trim();
        if (!passwort) {
            zeigeMeldung(meldung, 'Bitte das Passwort eingeben.');
            return;
        }
        knopf.disabled = true;
        knopf.textContent = 'Prüfe …';
        meldung.hidden = true;
        try {
            await pruefePasswort(passwort);
            if (!schreiben('passwort', passwort)) {
                zeigeMeldung(meldung, 'Das Gerät kann das Passwort nicht speichern (privates Fenster?).');
                return;
            }
            ctx.neuZeichnen();
        } catch (fehler) {
            zeigeMeldung(meldung, fehler.code === 'pin' ? 'Das Passwort stimmt nicht.' : fehler.message);
        } finally {
            knopf.disabled = false;
            knopf.textContent = 'Anmelden';
        }
    });

    return el('section', { class: 'abschnitt schmal' }, [formular]);
}

function zeigeMeldung(meldung, text) {
    meldung.textContent = text;
    meldung.hidden = false;
}
