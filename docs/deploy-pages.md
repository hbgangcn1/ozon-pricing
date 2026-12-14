# Deploy the static demo to GitHub Pages

This repository's public demo is a **static frontend only**:

https://hbgangcn1.github.io/ozon-pricing/

It uses an in-browser demo login and mock data. The FastAPI backend, PostgreSQL, payment and WeChat callbacks are **not hosted on GitHub Pages**. The production-style backend setup is in [../deploy/README.md](../deploy/README.md).

## Build

```bash
cd frontend
npm install
npm run build:demo
```

`build:demo` runs Vite with:

- `VITE_DEMO=true`: installs the demo adapter and shows the demo login button plus the demo notice.
- `VITE_BASE=/ozon-pricing/`: writes asset URLs for the GitHub Pages project subpath.
- a postbuild copy: `dist/index.html` becomes `dist/404.html` for SPA deep links.

The output is `frontend/dist/` with `index.html`, `404.html` and `assets/`.

## Publish to the gh-pages branch

The repository uses a `gh-pages` branch at the root. Copy the contents of `frontend/dist/` to that branch root:

```text
index.html
404.html
assets/
```

Add an empty `.nojekyll` file at the branch root. Commit and push the branch. GitHub Pages rebuilds automatically.

If git HTTPS is unavailable, the same files can be committed through the GitHub Contents/Git Data API.

## Enable Pages

1. Open the repository Settings → Pages.
2. Build and deployment → Source: **Deploy from a branch**.
3. Branch: **gh-pages**, folder: **/ (root)**.
4. Save and wait for the Pages build.

## Verify

- https://hbgangcn1.github.io/ozon-pricing/
- https://hbgangcn1.github.io/ozon-pricing/login
- https://hbgangcn1.github.io/ozon-pricing/pricing
- https://hbgangcn1.github.io/ozon-pricing/logistics
- https://hbgangcn1.github.io/ozon-pricing/subscription

Deep links return the SPA shell through `404.html`; the browser renders the route. Click **进入演示模式** on the login page to enter with mock data.

## Why the backend is not on Pages

GitHub Pages serves static files only. FastAPI, PostgreSQL, JWT sessions, payment callbacks and WeChat APIs need a server. The demo intentionally uses mock data so the public URL is useful without exposing a production backend.

The normal `npm run build` and the backend API path are unchanged; only `build:demo` sets the demo flags.
