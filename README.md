# Portefølje – Helene Johansen Holen

Personlig porteføljeside bygget med React, TypeScript og Vite.

**Se siden:** https://helenejholen.github.io/Portfolio/

Siden har seksjoner for om meg, ferdigheter, prosjekter og kontakt, og en knapp for å laste ned CV-en min.

## Teknologi

- React 19 og TypeScript
- Vite
- React Bootstrap / Bootstrap 5
- ESLint
- GitHub Actions og GitHub Pages for publisering

## Kjør lokalt

Krever Node.js 22 eller nyere.

```bash
npm install
npm run dev
```

Åpne adressen som vises i terminalen (vanligvis http://localhost:5173/Portfolio/).

| Kommando          | Hva den gjør                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Starter utviklingsserver med hot reload        |
| `npm run build`   | Typesjekker og bygger siden til `dist/`        |
| `npm run preview` | Viser den bygde siden lokalt                   |
| `npm run lint`    | Kjører ESLint                                  |

## Struktur

```
public/            Statiske filer (favicon, delingsbilde, CV)
src/
  components/      Én komponent per seksjon (Hero, About, Skills, Projects, Contact …)
  data/            Innholdet på siden: profil, prosjekter, ferdigheter, utdanning, erfaring
  hooks/           useFadeIn – animasjon når seksjoner kommer inn i bildet
  types/           TypeScript-typer for innholdet
```

Det meste av teksten på siden ligger i `src/data/`. Du kan endre innholdet der uten å røre komponentene.

## Publisering

Hver push til `main` bygger siden og publiserer den på GitHub Pages
(se `.github/workflows/deploy.yml`). Lint og bygg må gå gjennom før siden publiseres.
