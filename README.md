# Xander Salamat — Portfolio v2

Single-page React + Vite portfolio. The full spec is in [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Pushing to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`
(in the repo settings, set Pages → Source to "GitHub Actions").

## Editing content

All content lives in `src/data/`:

- `site.js`: name, links, email, Formspree ID, CV filename, diploma
- `projects.js`: project cards (featured + grid; `placeholder: true` for "Coming soon")
- `skills.js`, `experience.js`, `credits.js`

Anything still missing shows on the page as a dashed **TODO** marker. Search the code for `TODO (Xander)`.
