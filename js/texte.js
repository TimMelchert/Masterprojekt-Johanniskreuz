// Texte der Präsentation aus dem Google Sheet (ab 0.3.0), nur mit Passwort.
// Blatt „seitenleisten“: seite (z. B. „start“, „bestand“), text → Text in der Seitenleiste. Leer = keine Seitenleiste.
// Blatt „objekte“: karte, objekt (= Eigenschaft „id“ im GeoJSON), titel, text → Geschichte beim Antippen eines Gebäudes.
// Nur im Arbeitsspeicher, solange die Seite offen ist (docs/STAND.md 1.5).

import { api } from './api.js';

let stand = null;
let laeuft = null;

export async function ladeTexte() {
    if (stand) return stand;
    if (!laeuft) {
        laeuft = api('liste')
            .then((d) => {
                stand = {
                    seitenleisten: Array.isArray(d.seitenleisten) ? d.seitenleisten : [],
                    objekte: Array.isArray(d.objekte) ? d.objekte : []
                };
                return stand;
            })
            .finally(() => { laeuft = null; });
    }
    return laeuft;
}

// Text der Seitenleiste für eine Seite, oder '' (dann wird keine Seitenleiste gezeigt).
export function seitenleiste(texte, seite) {
    const eintrag = texte.seitenleisten.find((s) => String(s.seite).trim().toLowerCase() === seite);
    return eintrag ? String(eintrag.text || '').trim() : '';
}

// Geschichte zu einem Objekt einer Karte, oder null.
export function objekt(texte, karte, id) {
    return texte.objekte.find((o) => String(o.karte).trim().toLowerCase() === karte && String(o.objekt).trim() === String(id)) || null;
}

export function texteVergessen() {
    stand = null;
}
