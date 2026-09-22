# geophyrahul.github.io

Rahul Sharma's academic portfolio, built with React + Vite and deployed to
GitHub Pages via GitHub Actions.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages. In the repo settings, under
**Settings → Pages → Build and deployment**, set the source to
**GitHub Actions** (one-time setup).
