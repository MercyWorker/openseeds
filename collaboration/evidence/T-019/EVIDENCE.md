# T-019 — Draft PR #10 accessibility fixes: nondeployment evidence (Root)

**Exact head tested:** `8cc36bf27665412b2fe939a77d86f50c72761e64` ([PR #10](https://github.com/MercyWorker/openseeds/pull/10), draft, from `master`).
**Baseline:** `master` at the time of testing, rebuilt the same way.
**Method:**
- Fresh detached worktrees, then `npm ci` and `npm run build`. Each built `dist/` was served on localhost only.
- Playwright Chromium with reduced motion, plus axe-core 4 (WCAG 2.0/2.1/2.2 A+AA).
- No preview, deployment or service was used, and PR #9 was not touched.

## Results
| Check | master | PR #10 |
|---|---|---|
| Build exit / reproducible (non-binary diff) | 0 / yes | 0 / yes ([log](build-pr10.log)) |
| axe `svg-img-alt` failing runs (of 40) | 40 | **0** |
| axe `scrollable-region-focusable` failing runs | 4 | **0** |
| Any axe violation | 44 runs | **0** |
| Horizontal overflow / console errors | 0 / 0 | 0 / 0 |
| Internal links returning 200 | 20/20 | 20/20 |
| Mobile menu Enter/Escape + focus return | pass | pass |

**Targeted checks** ([t019-checks.json](t019-checks.json)):
- **Skip link:** Tab, then Enter moves focus to `MAIN#main` with outline `none`. The next Tab lands on "Explore the Seeds" inside `main`.
- **Header brand link:**
  - Accessibility tree: `link "OpenSeeds home"` with the text "OpenSeeds". The SVG is `aria-hidden`.
  - The footer logo is still `img "OpenSeeds logo"`.
- **Principles table at 375px:**
  - It is a focusable `region` labelled "Comparison table (scrolls sideways)", and ArrowRight scrolls it (scrollLeft 0 → 84).
  - Screenshot: [screens/principles-mobile-table-focus.jpg](screens/principles-mobile-table-focus.jpg).
- **How-it-works `<pre>`:** `white-space: pre-wrap`, no longer scrolls. Screenshot: [screens/how-it-works-mobile-pre-wrap.jpg](screens/how-it-works-mobile-pre-wrap.jpg).

Raw data: [PR #10](test-results-pr10.json) and [master baseline](test-results-master-baseline.json). Scripts: [verify-script.js](verify-script.js) and [t019-checks-script.js](t019-checks-script.js); change the port and output paths to rerun them.

## Known limits
- The how-it-works table is now a focus stop even though it doesn't scroll at 375px. That's one extra Tab, and harmless.
- Table focus outline: master's gold `#b08a3e` measures 3.21:1. PR #9 separately changes this token.
- Chromium only; no Safari/Firefox or real screen-reader run. These are Root's own tests; Aletheia's review is the independent one.
