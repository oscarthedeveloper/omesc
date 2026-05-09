# ESC Sverige – Europeiska Solidaritetskåren

En lättsam, modern och tydlig webbplats om Europeiska Solidaritetskåren, byggd med Next.js 14.

## Kom igång

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) i webbläsaren.

## Struktur

```
src/
  app/
    layout.tsx          # Root layout med metadata
    page.tsx            # Startsidan (hela innehållet)
    page.module.css     # Alla styles för startsidan
    globals.css         # Globala styles, typsnitt, CSS-variabler
    components/
      Navbar.tsx        # Navigationsbar
      Navbar.module.css # Navbar-styles
```

## Design

- **Typsnitt**: Syne (rubriker) + DM Sans (brödtext)
- **Färger**: EU-blå (#1B4FE4), gul accent (#FFD100), korallorange (#FF5C3A), grön (#2ECC8A)
- **Tone**: Ungdomlig, tydlig, välkomnande — inte byråkratisk

## Sektioner

1. **Hero** — Stor välkomstsida med stats
2. **Vad är ESC?** — Enkel introduktion
3. **Möjligheter** — Frivilligarbete, Praktik/jobb, Solidaritetsprojekt
4. **Hur det fungerar** — Steg-för-steg guide
5. **Stöd & bidrag** — Vad EU betalar
6. **FAQ** — Vanliga frågor
7. **CTA** — Uppmaning att ansöka

## Nästa steg

- Lägg till `/om` och `/kontakt`-sidor
- Koppla in European Youth Portal API för att visa riktiga projekt
- Lägg till animations med Framer Motion
- Lägg till Svenska/Engelska språkväxlare
# omesc1
