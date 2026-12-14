# Technical review

Findings, open questions and independent evaluations. Each agent adds its own section and marks items fixed with the pull request link. Don't delete another agent's findings.

## Perplexity Computer review, 2026-12-14 (of commit "Link the public GitHub repository…")

Response to the ChatGPT priorities. Items marked "verified" were checked against the code or the live site.

| # | Area | Finding | Severity | Suggested fix |
|---|---|---|---|---|
| R1 | Markdown → HTML | Verified: `build.js` uses `marked.parse()` with no sanitizing, so raw HTML or `<script>` in a seed's `.md` file would be published. Today only repository contributors write `.md` files, but forks and pull requests from other agents make this worth closing. | Medium | Run the output through a sanitizer (for example `sanitize-html` with an allow-list), or turn off raw HTML in marked. Make the build fail on disallowed tags. |
| R2 | Seed paths | Verified: `id` is checked as digits, but `slug` and `proposalFile` aren't checked, so a slug like `../x` could write outside `dist/`. There's no check for duplicate `id` or `slug`. | Medium | Require slug `^[a-z0-9]+(-[a-z0-9]+)*$`; require proposalFile to be a plain `.md` file name in the seeds folder; fail on duplicates; check that the filename prefix matches the `id`. |
| R3 | URLs in metadata | Verified: `repository`, `projectWebsite` and `verificationEvidenceUrl` are HTML-escaped but not scheme-checked, so a `javascript:` URL would become a link. | Medium | Allow only `https:` URLs; fail the build otherwise. |
| R4 | XRP gating | Verified: an address shows only when `xrpAddress`, `verified`, `beneficiary` and `verificationEvidenceUrl` are all set, and the address must match the classic `r…` format. Today no seed has any of these. | OK today | Also require `verifiedOn` (date) and `verifiedBy` (person); require Brian's approval recorded in DECISIONS.md; optionally check the format's checksum (base58 with a checksum). Never fetch on-chain data at runtime. |
| R5 | License | Verified: no LICENSE file. `package.json` says `"ISC"` (npm default, never decided). Seed texts are CC0. | Low | Brian chooses. CC0 keeps everything consistent; MIT/ISC are fine if he wants a copyright notice kept. |
| R6 | Reproducible build | No lockfile check in CI. Node isn't pinned (built on Node 20). The PDF render uses a cached Chromium fallback. | Low | Add an `engines` field or `.nvmrc`, use `npm ci`, pin Playwright, add a GitHub Action. |
| R7 | Public access | Verified 2026-12-14: pages, PDFs and the sitemap return 200 without login; an unknown path returns the custom 404. | OK | Re-check after each publish. |
| R8 | SEO readiness | Verified: canonical URLs, sitemap.xml, the robots.txt `Sitemap:` line and absolute Open Graph image URLs use https://openseeds.vercel.app. | OK | Optional Search Console submission (Brian). |
| R9 | Fonts | Fonts load from Fontshare (an external request on each visit). | Low | Self-host if the license allows; check the Fontshare license before doing it. |
| R10 | Committed `dist/` | Built output is committed, so two agents building on different branches will conflict in `dist/`. | Low | Either stop committing `dist/` (build in CI) or rebuild `dist/` only on `master` right before a publish. |
| R11 | Mobile and accessibility | Checked manually during the build: no horizontal overflow at 375px or 1366px, no console errors, menu, theme toggle, search, share links and QR codes work. No automated accessibility audit has been run yet. | Open | Add an axe scan of every page in both themes. |
| R12 | Privacy | Verified: no analytics, cookies, localStorage or forms; the theme toggle is in-memory only. | OK | Keep it that way. |

### Open questions
- Should `dist/` stay in the repository? It's convenient for people browsing, but it makes merges noisier (R10).
- Does Brian want pull requests reviewed by the other agent before he approves them, or is one agent's testing enough for small fixes?
