# habinaut-web

The landing page for [Habinaut](https://habinaut.app), the habit tracker game and AI day planner for iPhone.

Next.js (App Router), exported as plain static HTML so every page is fully readable by search engines and AI assistants without JavaScript.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```
npm run build
```

The finished site is in `out/`. Upload that folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Once the app is live

Set these when you build or in your host's environment settings:

- `NEXT_PUBLIC_APP_STORE_URL`: the App Store link. The buttons change from "Coming soon" to "Download on the App Store".
- `NEXT_PUBLIC_APP_STORE_ID`: the number after `id` in that link. Adds Safari's Smart App Banner on iPhone.

## What's where

- `lib/site.ts`: every fact the site states (features, Free vs Pro, prices, FAQ). The page, the structured data and `/llms.txt` all read from it.
- `content/privacy-policy.md`, `content/terms.md`: copied from the app (`app/docs/`, made by `tool/legal_source.py`). Copy them again whenever the app's legal text changes.
- `app/page.tsx`: the landing page. `app/privacy`, `app/terms`, `app/support`: the other pages.

## Search and AI assistants

- Page titles, descriptions, canonical links, Open Graph and Twitter cards.
- Structured data (JSON-LD): MobileApplication with offers, FAQPage, HowTo and WebSite.
- `/sitemap.xml` and `/robots.txt`, open to search engines and AI crawlers.
- `/llms.txt`: a plain-text summary for AI assistants.
