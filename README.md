# Eoin&apos;s Presents

A tiny Vite + React + TypeScript site for sharing “experience” gifts. Each recipient has a personalised URL that opens on a wrapped present; tapping it plays one short opening animation and shows their gift poster. Reduced-motion users get the poster straight away.

## Getting started

```bash
npm install
npm run dev
```

The dev server will print the local URL (typically `http://localhost:5173`). Routes:

- `/` — landing page (recipient links are listed only in `npm run dev`, never in production builds)
- `/:slug` — personalised gift (e.g. `/brother`)

## Adding a new gift

1. Add an entry to `src/data/gifts.ts` with a unique `slug`, a `theme` (`evergreen` or `cafe`) and the gift content.
2. Optionally drop a hero image into `public/` and reference it via `heroImage`.
3. Keep prices and voucher codes off the card, and only say something is paid for or booked if it is.
4. Start the dev server and open `/:slug` to test the reveal.

## Deploying

This app is static and requires no backend or environment variables. Pushing to `main` deploys to Vercel. Use `npm run build` to produce a production bundle locally.
