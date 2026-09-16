# Concept-landingspagina — ONAF, niet gebruiken zoals het is

Statische landingspagina (HTML/CSS/JS, geen build-stap) die is gebouwd vóór het
concept scherper werd. **Het uitgangspunt klopt niet meer** en de pagina is niet
afgemaakt.

## Waarom dit niet klopt

Deze pagina verkoopt een white-label gastenmedia-module aan bruiloftsfotografen,
gemodelleerd naar crowdreel.com. Het werkelijke concept is breder:

- een gedeelde, live zichtbare feed voor alle gasten (niet alleen een galerij
  die de fotograaf oplevert);
- een wedstrijdelement (beste foto/video wint een prijs aan het eind van de avond);
- doelgroep is breder: weddingplanners, bruidsparen, fotografen, videografen en
  fotobooth-verhuurders.

## Wat er nog inhoudelijk mis is

- **Alle cijfers zijn verzonnen.** De balk met kerncijfers (430 fotografen,
  186k beelden, enz.) is placeholder-materiaal.
- **Alle quotes zijn verzonnen.** De sectie `#verhalen` bevat voorbeeldteksten
  met "Voorbeeldnaam" als auteur. Vervang of verwijder ze.
- **Alle prijzen zijn aannames** (€29/€59/€99), niet doorgerekend.
- Merknaam, KvK- en btw-nummer in de footer zijn placeholders.

Zet dit niet online voordat bovenstaande door echte gegevens is vervangen.

## Wat wel af en getest is

- Responsief van 320px tot 1920px, zonder horizontale overflow.
- Licht en donker thema via `prefers-color-scheme`.
- Werkt zonder JavaScript: de reveal-animatie verbergt alleen inhoud als JS draait.
- `prefers-reduced-motion` wordt gerespecteerd.
- Getest met Playwright/Chromium: mobiel menu, FAQ-accordeon, prijstoggle en
  de rekentool doen wat ze moeten doen.

## Bestanden

| Bestand | Inhoud |
|---|---|
| `index.html` | De volledige pagina |
| `styles.css` | Alle styling; kleuren en maten staan als tokens in `:root` |
| `app.js` | Menu, FAQ, prijstoggle, rekentool, scroll-animaties |
| `assets/` | Favicon, logo en OG-afbeelding als SVG |

## Lokaal bekijken

```bash
python3 -m http.server 8000 --directory website
# open http://localhost:8000
```
