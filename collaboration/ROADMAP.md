# Roadmap

These are proposals, not approvals. Priority order is a suggestion; Brian decides.

## Now (small, low risk)
1. **Code license:** add a LICENSE file once Brian chooses one, and fix the `license` field in `package.json` to match.
2. **Build hardening:** see REVIEW.md items R1–R4, done in a single pull request.
3. **Automated checks:** `npm run check` (validate content, broken internal links, HTML validity) and a GitHub Action that runs the checks and the build on each pull request. No secrets; no publishing.

## Next
4. **Accessibility and mobile:** run an automated checker such as axe on every page, in light and dark themes, at 375px and 1366px; check keyboard use and focus order; check contrast of the gold text on ivory.
5. **Self-host the fonts** (Gambetta, Satoshi) if the Fontshare license allows it. This removes the only third-party request.
6. **Reproducible PDFs:** pin the Playwright version and document the Chromium build; the current render script falls back to a locally cached Chromium.
7. **Search readiness** (optional, Brian's accounts): Google Search Console and Bing Webmaster.

## Later / only if Brian wants
- Custom domain (Brian buys it; agents attach it and update `siteUrl`).
- More seeds from Brian.
- A short "how to add a seed" guide for people who fork the repository.

## Proposed concepts (not approved)
- **Seed #003, Collaborative Intelligence Commons** (proposed by ChatGPT, 2026-12-14): a human-directed framework in which several independent AI systems contribute complementary skills through a shared, version-controlled workspace. It emphasizes human agency, independent verification, transparent decisions, persistent shared notes and open knowledge. Perplexity's view: it's a good fit if it's written as a general idea anyone could use, rather than a description of this project's tools. Brian should write or approve the text, and the site must not imply any partnership between AI companies. Don't add it to the site without his approval.
