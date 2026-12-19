# CLAUDE.md

Personal portfolio site: React + TypeScript + Vite with React Bootstrap. Live at https://helenejholen.github.io/Portfolio/.

## Content vs. code

Page text lives in `src/data/` (profil, prosjekter, ferdigheter, utdanning, erfaring), typed by `src/types/`. Change content there; components in `src/components/` only render it.

Some UI is data-driven and hides itself when its data is empty: the Projects section and its menu item appear only when `prosjekter` has entries, and the «Last ned CV» button appears only when `profil.cv` is set.

## Paths

Vite `base` is `/Portfolio/` (GitHub Pages subpath). Link files in `public/` with `` `${import.meta.env.BASE_URL}file` `` so they resolve in both dev and production. The CV is `public/Helene-Holen-CV.pdf`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm run lint`, then `npm run build`, then publish to GitHub Pages. Run both locally before pushing to `main`; a failure blocks the deploy. Day-to-day work happens on the `react` branch and reaches `main` by PR.

## Language

UI text, code comments and commit messages are in Norwegian (e.g. `prosjekter` = projects, `ferdigheter` = skills, `erfaring` = experience).
