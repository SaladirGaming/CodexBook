# UI-Leitfaden

## Farbpalette
- Primär: `#4FA3FF`
- Akzent: `#A7D8FF`
- Hintergrund: `#F5FBFF`
- Text: `#0F172A`
- Gefahr/Achtung: `#EF4444`

## Komponentenrichtlinien
- **Buttons**: Klare Beschriftung, große Touch-Ziele, Primärfarbe für Hauptaktionen (z.B. „Freund hinzufügen“), Akzent für Sekundäraktionen.
- **Cards/Listen**: Leichte Schatten und abgerundete Ecken; nutzen hellblauen Header-Balken für Kontext (z.B. Freundschaftsanfragen, Geschenkideen).
- **Forms/Onboarding**: Schrittweiser Wizard mit Fortschrittsanzeige; Autocomplete für Interessen-Tags; Inline-Validierung.
- **Navigation**: Mobile-freundliche Bottom-Navigation für Startseite, Freunde, Empfehlungen, Profil; Admin/Moderator erhalten zusätzliches Menü im Header.

## Layout
- Mobile-first, max. Breite 1200px auf Desktop.
- Sticky CTA unten rechts für „Vorschlag generieren“ auf Empfehlungsscreens.
- Konsistente Spacing-Scale (4/8/12/16px) und responsive Grid für Karten.

## States & Feedback
- Ladeindikatoren (Spinner oder Skeletons) für KI-Abfragen.
- Toasts/Inline-Badges für Erfolg/Fehler bei Freundschaftsanfragen.
- Empty States mit Call-to-Action (z.B. „Füge deine ersten Freunde hinzu“).

## Barrierefreiheit
- Kontrastverhältnis ≥ 4.5:1 für Text/Icons.
- Tastaturfokus sichtbar, ARIA-Labels für Haupt-Buttons.
- Animationsdauer kurz (<200ms) und abschaltbar über `prefers-reduced-motion`.
