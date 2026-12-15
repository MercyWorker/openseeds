# OpenSeeds — static concept website

A lightweight, static website for the OpenSeeds open concept proposal. No database, no accounts, no analytics, no payments, no server code. Live site: https://openseeds.vercel.app · Source: https://github.com/MercyWorker/openseeds. The original OpenSeeds work in this repository, including the site's code and the seed texts, is dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (see `LICENSE`). Third-party components keep their own licenses; see `THIRD_PARTY_NOTICES.md`.

Everything in `dist/` can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any web server).

## Project layout

```
site.config.json          Site name, tagline, statuses, and the public address (siteUrl)
content/seeds/            One .json record + one .md proposal per seed
lib/content.js            Shared copy (principles, roles, letter, safeguards) used by pages and PDFs
lib/ui.js                 Logo, tree illustration, ecosystem diagram, icons
lib/print.js              PDF and sharing-image templates
build.js                  Generates dist/ (HTML, feed, robots, sitemap)
scripts/render.js         Renders the PDFs and 1200x630 sharing images with headless Chromium
src/assets/               style.css and site.js
dist/                     The finished website (upload this folder)
```

## Build

```
npm install
npx playwright install chromium   # first time only, for PDFs and sharing images
npm run build                     # pages + PDFs + sharing images
npm run pages                     # pages only (fast)
npm run serve                     # preview at http://localhost:8080
```

## Publishing (do this once you have a real address)

1. Choose where the site will live and get its final address, for example `https://openseeds.example.org`.
2. Put that address in `site.config.json` → `"siteUrl"` (no trailing slash).
3. Run `npm run build`. This adds canonical URLs, Open Graph URLs, `sitemap.xml`, the Sitemap line in `robots.txt`, absolute links in `feed.xml`, and prints the real web address inside every PDF.
4. Upload the contents of `dist/` to your static host.
5. Optional: submit `https://your-address/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

Until `siteUrl` is set, the site still works: share buttons and QR codes use the address the page is actually being viewed at, and PDFs say plainly that no web address was set yet. No address is ever invented.

## Adding a new seed

1. Copy `content/seeds/002-openseeds.json` to a new file such as `content/seeds/003-your-idea.json`.
2. Edit the fields: `id` ("003"), `slug` ("003-your-idea"), `title`, `shortDescription`, `proposalFile`, `contributor`, `datePublished`, `categories`, `keywords`, `beneficiaries`, `proposedImpact`, `status`, `related`.
3. Write the full concept in Markdown at the `proposalFile` path (use `##` for section headings).
4. Run `npm run build`. The seed gets its own permanent page at `seeds/<slug>.html`, a PDF, a sharing image, a QR code, a feed entry, library search, and a sitemap entry.

Rules the build enforces or relies on:

- `status` must be one of: `open-concept`, `seeking-exploration`, `independently-adopted`, `in-development`, `operational`. Only change it when public information supports the change.
- Never change a published `slug`; it is the permanent URL.
- Only publish concepts whose contributor has explicitly authorized release. CC0 applies only to the concept text, never to anyone else's software or protected work.
- `independentFounder`, `projectWebsite` and `repository` stay `null` until they really exist.

## Optional gratitude address (XRP Ledger)

Every seed has a `gratitude` block. Nothing is displayed until all four are filled in: `xrpAddress` (a public classic address starting with `r`), `beneficiary` (the legitimate recipient), `verified: true`, and `verificationEvidenceUrl` (a public page where the beneficiary confirms the address). Even then, the site only shows the address as text. There are no payment buttons, wallet connections, tokens, or processing. Never put private keys or recovery phrases anywhere in this project.

## Privacy

No cookies, local storage, analytics, forms or third-party trackers. The only external requests are web fonts from Fontshare. Share buttons are plain links that open only when someone clicks them.

## Automatic build check
Every pull request and every push to `master` runs `.github/workflows/build-check.yml` on GitHub Actions. It's free for public repositories, it never deploys, and it uses no secrets. It runs `npm ci` and `npm run build` (license guards, font checksums, font-load and embedded-font checks), then `scripts/check-pdfs.sh` (fonts, tags and text extraction, using poppler-utils). It also confirms that the committed `dist/` matches the source. The built PDFs are attached to each run as an artifact for 14 days. To run the PDF checks locally: `npm run build && scripts/check-pdfs.sh`.
