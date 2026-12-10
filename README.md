# Jael Tahan

A single-page site for Jael Tahan, an Israeli commercial lawyer. Static files only: no backend, no database, no stored form.

The public URL is [https://adamjankelow.github.io/jael-legal/](https://adamjankelow.github.io/jael-legal/).

## Run locally

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321/jael-legal/](http://localhost:4321/jael-legal/). The dev server uses the same project-page base path as production.

```bash
npm run check
npm run build
npm run preview
```

## Edit content

| File | What to edit |
| --- | --- |
| `content/copy.ts` | All public sentences. |
| `content/contact.ts` | Email, WhatsApp, scheduler. Empty strings are intentional TODOs. |
| `content/facts.ts` | Timeline, education, Bar admission year, portrait path. |

To publish a real portrait, add `public/portrait.jpg` and set `portraitSrc` in `content/facts.ts` to `"/portrait.jpg"`. Leave it `null` until then. Do not use a generated face.

Employer names are only in the experience list. Remove an entry in `content/facts.ts` and the matching role in `content/copy.ts` if clearance requires it.

Old `/en/`, `/he/`, and `/nl/` addresses redirect to the front page.

## GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds on pull requests and deploys on a push to `main`.

**Settings → Pages → Build and deployment → Source: GitHub Actions.**

That setting is already on for this repository. The live site is the previous version until this branch is merged.

## Custom domain later

In the workflow build step, set `SITE_URL` to `https://your-domain` and `BASE_PATH` to `/`. Add `public/CNAME` with the domain, then set the custom domain under Settings → Pages. `astro.config.mjs` reads both variables. The defaults match the project page above.

## What the site does not say

No prices, discounts, or amounts. No superlatives, no guarantees, no testimonials, no client logos. The footer states that Jael advises on Israeli law, is not a Dutch advocaat, and that the site is general information rather than legal advice. `npm run check` rejects a short list of those phrases under `content/` and `src/`.
