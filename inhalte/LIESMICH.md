# Texte der Präsentation

Jede Seite der Präsentation ist eine Datei in diesem Ordner. Ändern geht direkt auf GitHub:
Datei öffnen → Stift („Edit this file“) → ändern → „Commit changes“. Nach etwa einer Minute ist es online.

- `start.md`: Text auf der Startseite (Forschungsfrage)
- `<kapitel>.md`: Einleitung eines Kapitels, zum Beispiel `bestand.md`
- `<kapitel>/<seite>.md`: Unterseite, zum Beispiel `analysen/recht.md`
- `bilder/`: Bilder für die Texte (jpg, png, webp, svg; bitte kleiner als 1 MB)

Neue Seiten und Kapitel trägt Claude in `js/config.js` (`KAPITEL`) ein.

## Was in den Texten geht

```
# Überschrift
## kleinere Überschrift

Ein Absatz. Leerzeile = neuer Absatz.
**fett**, *kursiv*, [Link](https://example.org) oder [andere Seite](#/analysen/recht)

- Punkt
  - Unterpunkt (2 Leerzeichen davor)
1. nummerierter Punkt

> Kernaussage (farbiger Kasten)
!! Hinweis (grauer Kasten, z. B. „Entwurf“)

| Spalte | Spalte |
| --- | --- |
| Wert | Wert |

![Beschreibung für Blinde](bilder/datei.jpg "Bildunterschrift mit Quelle")
```

## Regeln

- Das Repo ist öffentlich. **Keine Namen von Privatpersonen** (auch nicht von Gesprächspartner:innen), keine Kontaktdaten.
  Organisationen dürfen genannt werden.
- Bilder nur, wenn die Gruppe sie selbst gemacht hat oder die Nutzung erlaubt ist. Quelle in die Bildunterschrift.
- Keine Fotos, auf denen Personen erkennbar sind.
