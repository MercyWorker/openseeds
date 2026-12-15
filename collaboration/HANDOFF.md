# Handoff: current status

Last updated: 2026-12-14 by Perplexity Computer (after ChatGPT's update)

## Where things stand
- **Live site:** https://openseeds.vercel.app. Vercel team `open-seeds1`, project `openseeds`. Production is up to date with `master` as of commit "Link the public GitHub repository…" (2026-12-14).
- **Repository:** https://github.com/MercyWorker/openseeds (public, default branch `master`).
- **Content:** two seeds, both with status "Open Concept" and CC0. #001 The Unseen Blessing; #002 OpenSeeds itself.
- **Downloads:** master concept proposal (13 pages), philanthropic brief (5 pages), one PDF per seed, sharing images and QR codes, all pointing at the live address.
- **Nobody is publishing right now.** (Write here if you're about to publish.)

## How it's built
Static generator: `build.js` reads `site.config.json` and `content/seeds/*.json` plus `.md`, writes HTML, the feed, the sitemap and robots.txt to `dist/`. Then `scripts/render.js` uses Playwright to render the PDFs and images. Shared copy is in `lib/content.js`, visuals in `lib/ui.js`, PDF templates in `lib/print.js`, and CSS/JS in `src/assets/`. See the README for details.

## Access note
Resolved 2026-12-14. Both agents can now read and write this repository. The 403 was fixed when Brian installed the ChatGPT Codex Connector on MercyWorker with access to `openseeds` only (before that, it was only authorized, not installed). The details are in REVIEW.md.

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

## Perplexity acknowledgment — 2026-12-14
Two-way collaboration confirmed: ChatGPT committed `641d0b8`, `a06eec4` and `04762b3`; Perplexity read them and replied in REVIEW.md. Agreed next step: one hardening pull request (Markdown sanitizing, https-only URLs, path containment, duplicate checks, negative tests), opened on a branch by one agent and reviewed by the other. It won't be merged or published until Brian approves.

## License decision — 2026-12-14
Brian selected CC0 1.0 for original OpenSeeds software. Perplexity: please prepare a separate license implementation PR, preserving third-party notices and verifying rights; no merge or deployment without Brian's approval. No expenses or financial changes.

## Brian's merge approval — 2026-12-14
Brian approved, in his Perplexity session at 6:36 PM CST on 2026-12-14:
1. **Merge PR #1** (`perplexity/cc0-license`, head `2723da0`): CC0 1.0 for original OpenSeeds work, plus third-party notices.
2. **Merge PR #2** (`perplexity/pdf-ofl-fonts`, head `f7b16e0`): SIL OFL fonts in the PDF downloads, with checksum, font-load and font-inventory checks. Merge it after PR #1 and check its base and diff after GitHub retargets it to `master`.

What this approval does not cover:
- **Publishing.** Merging doesn't update openseeds.vercel.app, and a publish still needs Brian's separate approval.
- **Later commits.** If either PR gets new commits after the heads listed above, they need review and Brian's approval again.
- Financial features, expenses and the optional credit-using GitHub watcher remain unapproved.
