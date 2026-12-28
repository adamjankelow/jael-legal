# Jael Tahan

A single-page site for Jael Tahan, an Israeli commercial lawyer. Static files only: no backend, no database, no stored form.

The public URL is [https://tahanlegal.com/](https://tahanlegal.com/).

## Run locally

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321/](http://localhost:4321/). Optional overrides for a legacy project-page preview:

```bash
SITE_URL=https://adamjankelow.github.io BASE_PATH=/jael-legal npm run dev
```

```bash
npm run check
npm run build
npm run preview
```

## Edit content

| File | What to edit |
| --- | --- |
| `content/copy.ts` | All public sentences. |
| `content/contact.ts` | Email and WhatsApp. |
| `content/facts.ts` | Timeline, education, Bar admission year, portrait path. |

The portrait is `public/portrait.jpg`. Replace that file and keep `portraitSrc` pointed at it. Do not use a generated face.

Employer names are only in the experience list. Remove an entry in `content/facts.ts` and the matching role in `content/copy.ts` if clearance requires it.

Old `/en/`, `/he/`, and `/nl/` addresses redirect to the front page.

## GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds on pull requests and deploys on a push to `main`.

**Settings → Pages → Build and deployment → Source: GitHub Actions.**

Set **Custom domain** to `tahanlegal.com` (DNS: apex A records `185.199.108.153`–`185.199.111.153`, `www` CNAME to `adamjankelow.github.io`). The workflow sets `SITE_URL=https://tahanlegal.com` and `BASE_PATH=/`. `public/CNAME` ships with each deploy so GitHub keeps the domain mapping.

## What the site does not say

No prices, discounts, or amounts. No superlatives, no guarantees, no testimonials, no client logos. The footer states that Jael advises on Israeli law and that the site is general information rather than legal advice. Do not describe her as admitted in the Netherlands, and do not use “specialist” or “expert”. `npm run check` rejects a short list of those phrases under `content/` and `src/`.