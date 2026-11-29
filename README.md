# PocketNook Website

Official product website and signed Android APK distribution portal for **PocketNook** (`com.pocketnook.app`).

## Architecture & Responsibilities

- **`PocketNook`** (`alwaysrajshinde/PocketNook`): Android + Capacitor app codebase, APK build pipeline, signed GitHub Releases, and OTA update infrastructure.
- **`PocketNook-Website`** (`alwaysrajshinde/PocketNook-Website`): Lightweight static frontend hosted on **Cloudflare Pages** for product overview, verified APK downloads, privacy policy, and user support.

No APK binaries are stored in this repository. The `/download` page fetches signed release metadata from:

`https://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest/apk-manifest.json`

Metadata is cryptographically verified client-side (`ECDSA-P256-SHA256-P1363` + SHA-256 format and GitHub Releases origin checks) before rendering the `.apk` download link. Test tags and OTA `.zip` URLs are rejected automatically.

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `lucide-react` icons

## Local Development & Verification

```bash
npm install
npm run dev
npm run test:unit
npm run build
npm run test:e2e
```

## Cloudflare Pages Git Integration

Configure the Cloudflare Pages project with:

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22` (also pinned in `.node-version`)

Cloudflare Pages serves `dist/_headers` for HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) and falls back automatically to `/index.html` for clean SPA routes (`/download`, `/features`, `/privacy`, `/support`).
