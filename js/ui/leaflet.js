// Lädt Leaflet (vendor/leaflet/, BSD-2-Clause, siehe LIZENZEN.md) erst, wenn eine Karte geöffnet wird.
// Leaflet ist ein klassisches Skript und legt window.L an.

let laden = null;

export function ladeLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (!laden) {
        laden = new Promise((ok, fehler) => {
            const skript = document.createElement('script');
            skript.src = 'vendor/leaflet/leaflet.js';
            skript.onload = () => (window.L ? ok(window.L) : fehler(new Error('Leaflet fehlt')));
            skript.onerror = () => { laden = null; fehler(new Error('Die Kartenbibliothek konnte nicht geladen werden.')); };
            document.head.append(skript);
        });
    }
    return laden;
}
