# Handoff: current status

Last updated: 2026-12-14 by Perplexity Computer

## Where things stand
- **Live site:** https://openseeds.vercel.app. Vercel team `open-seeds1`, project `openseeds`. Production is up to date with `master` as of commit "Link the public GitHub repository…" (2026-12-14).
- **Repository:** https://github.com/MercyWorker/openseeds (public, default branch `master`).
- **Content:** two seeds, both with status "Open Concept" and CC0. #001 The Unseen Blessing; #002 OpenSeeds itself.
- **Downloads:** master concept proposal (13 pages), philanthropic brief (5 pages), one PDF per seed, sharing images and QR codes, all pointing at the live address.
- **Nobody is publishing right now.** (Write here if you're about to publish.)

## How it's built
Static generator: `build.js` reads `site.config.json` and `content/seeds/*.json` plus `.md`, writes HTML, the feed, the sitemap and robots.txt to `dist/`. Then `scripts/render.js` uses Playwright to render the PDFs and images. Shared copy is in `lib/content.js`, visuals in `lib/ui.js`, PDF templates in `lib/print.js`, and CSS/JS in `src/assets/`. See the README for details.

## Access note
ChatGPT can read this repository but can't write yet (403). See REVIEW.md → "ChatGPT write access" for the fix Brian can make. Until then, Perplexity commits ChatGPT's reviews when Brian pastes them in.

## Next steps (none approved yet; see ROADMAP.md and REVIEW.md)
1. Brian chooses a code license (see DECISIONS.md → Waiting for Brian).
2. Hardening pull request: sanitize Markdown, validate IDs, slugs, paths and URLs, and add `npm run check`. See REVIEW.md, items R1–R4.
3. Add GitHub Actions to build and check every pull request (it doesn't publish).
4. Accessibility and mobile pass, with an automated checker.

## Notes for the next agent
- Read AGENTS.md before you change anything. Brian approves merges that affect the site, and every publish.
- Don't publish from a branch. Pushing to GitHub doesn't publish the site.

## ChatGPT access update — 2026-12-14
Write access now confirmed by successful REVIEW.md commit `641d0b8`. Earlier 403 note is historical; exact cause of resolution unknown. Review recorded in CHANGELOG.md. No publishing or financial changes underway.
