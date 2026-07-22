# Ang Bisita

Cinematic promotional microsite for the short film **Ang Bisita** by Lourd Stan Sevilla / House of Lourd.

## Stack

- [Vite](https://vitejs.dev/) — build &amp; dev server
- Vanilla HTML / CSS / JS modules
- Facebook / Messenger for inquiries

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Output lands in `dist/`.

## Live site (GitHub Pages)

- URL: https://maxsev214.github.io/ang_bisita/
- Deploys automatically on push to `main` via `.github/workflows/deploy.yml`
- Production builds set `base` to `/ang_bisita/` (see `vite.config.js`)

After the first push, confirm **Settings → Pages → Source = GitHub Actions**.

## Assets

| Path | Purpose |
|------|---------|
| `public/video/trailer_ang_bisita.mp4` | Hero loop + trailer |
| `public/images/angbisitaposter.jpg` | Poster / OG |
| `public/images/synopsis1.jpg` | Story still |
| `src/assets/bts/` | BTS photos (single source — auto-included) |
| `public/fonts/SteelworksVintageDemo.*` | Title display face |

## Notes

- Accolades reflect SineOmni 2025 + KISAPMATA 2026.
- Inquiries go through Facebook Messenger (`m.me` link in the Contact section).
- Open Graph / Twitter images use absolute production URLs (`https://maxsev214.github.io/ang_bisita/...`).
- Language toggle: English / Filipino (persisted in `localStorage`).
