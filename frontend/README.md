# KONEKTA — Marketplace & Installable PWA

React 18 + TypeScript + Vite. Uses native CSS (no Tailwind/PostCSS required).

## Run

```bash
npm install
npm run dev
npm run build
```

## Install app
A PWA manifest, icons and a navigation fallback service worker are included. Use HTTPS or localhost. The `Enstale App la` button launches the browser install prompt where supported and otherwise provides platform-specific instructions. Browser eligibility rules apply.

## Categories
Agrikilti / Pwodwi Lokal, Komès, Sèvis, Atizana, Bote & Swen, Manje & Pwodui Lakay. Category images are included locally.

## First real vendor / backend
No fictional vendors or product listings are displayed initially. A vendor can fill out the seller form and upload photos, but until a shared backend is connected those records persist only in that browser. **Do not treat these as publicly registered businesses**. Add backend data, authentication, secure user-to-vendor authorization, image storage, phone verification and appropriate content review before collecting live registrations.

## Authentication integration contract
Set `VITE_API_URL` in `.env` to a trusted backend base URL. Frontend modal sends POST JSON to `/auth/login` and `/auth/register` using credentials-included cookies. Implement server-side validation, CSRF protection and session management before production. No bogus social-login buttons or false-success behavior are implemented.

## Vercel
Set root directory to the project folder, framework Vite, output `dist`, build `npm run build`. The build script directly invokes the Vite JS entrypoint as a workaround for the Linux `.bin/vite` permission issue.
