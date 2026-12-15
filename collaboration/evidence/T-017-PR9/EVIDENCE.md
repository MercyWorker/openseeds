# T-017 — Draft PR #9 nondeployment verification evidence (Root)

## Update — retest after authorized focus-contrast fix (current head)
**Exact head tested:** `8c7d145fa9f8047f8337ad46ffca75ef748400b4` (PR #9: open, draft, unmerged). The change is limited to `src/assets/style.css` and the generated `dist/assets/style.css` (+6/−4 lines in total).
- **Fix:**
  - `:focus-visible` and the `aria-current` nav underline now use `--color-gold-text`: `#0f766e` in light mode, `#5eead4` in dark mode.
  - On the deep-teal footer, forest bands and core statement, the focus outline is `#5eead4`, because `#0f766e` would be only 2.19:1 there.
- **Measured** ([focus-contrast.json](focus-contrast.json), [focus-script.js](focus-script.js)): Tab was pressed through home, stewardship and how-it-works in both themes (156 focus stops). Each outline colour was measured against the nearest opaque background.
  - Light-mode main-content minimum 5.11:1 (was 2.49:1); forest bands 8.12:1; footer 10.48:1.
  - Dark-mode minimum 7.95:1.
  - Active-nav underline: `#0f766e` light (5.47:1), `#5eead4` dark.
  - The skip link is a filled `#0f766e` pill (5.47:1 against the page).
  - Screenshots: [screens/keyboard-focus-light-nav.jpg](screens/keyboard-focus-light-nav.jpg) and [screens/keyboard-focus-light-footer.jpg](screens/keyboard-focus-light-footer.jpg).
- **Full regression rerun at the new head** (same method as below):
  - Build exit 0 and reproducible; only the PDF binaries differ. [build.log](build.log) is from the new head.
  - 40 page runs: 0 overflow, 0 console errors, 20/20 links return 200.
  - Mobile menu Enter/Escape and focus return still work.
  - The `screens/` folder and [test-results.json](test-results.json) are now from `8c7d145`. The original `5fe1253` set remains in git history at commit `6a88275`.
- **axe at the new head:** same results as before. There are still serious findings, so this is **not a clean accessibility pass**:
  - `svg-img-alt` on all 10 pages (logo `aria-label=""`, already on master).
  - `scrollable-region-focusable` on the mobile how-it-works and principles pages (already on master).
  - These were left alone: Brian's authorization covered the focus/underline fix only.
- **Still open (unchanged):** the off-palette cream button on Stewardship, the brittle `seedCard().replace()`, the skip-link focus target, and Chromium-only coverage.

---
## Original evidence at `5fe1253`

**Exact head tested:** `5fe125353143bc01aa6af6a6baa3d468f4247a75` (PR #9: open, draft, unmerged).
**Method:**
- Fresh detached worktree at that SHA, then `npm ci` and `npm run build`.
- Served `dist/` on localhost only, with Playwright Chromium and axe-core 4 (WCAG 2.0/2.1/2.2 A+AA rules).
- Reduced motion on; `.reveal` elements forced visible before screenshots.
- No preview deployment, public URL or service was created. PR #9 was not changed.

## Results
- **Build:**
  - Exit 0 ([build.log](build.log)).
  - The rebuild matches the committed `dist/` exactly. The only differences are the 4 PDF/PNG binaries (metadata only), which CI excludes.
  - The GitHub Actions `build` check on PR #9 passed.
- **Pages:** all 10 pages were tested (home, explore, how-it-works, about, principles, stewardship, share, both seeds, 404) at 1280px and 375px, in light and dark mode. That makes 40 full-page screenshots in [screens/](screens/).
- **Horizontal overflow:** none (0/40).
- **Console/page errors:** none.
- **Links:** all 20 unique internal URLs return 200.
- **Contrast:** axe found 0 `color-contrast` violations in all 40 runs.
  - Hand-measured: light text 14.76:1, muted text 7.18:1, teal `#0f766e` 5.47:1, dark accent `#5eead4` with dark text 12.31:1.
- **Keyboard:**
  - Tab order: Skip to content → Learn more → logo → Home → Explore Ideas → How It Works → About → theme toggle → hero actions → seed card.
  - Every stop shows a 2px solid outline. Screenshot: [screens/keyboard-focus-light.jpg](screens/keyboard-focus-light.jpg).
- **Mobile menu:** Enter opens it (`aria-expanded` false→true, nav visible); Escape closes it and returns focus to the button. Screenshot: [screens/mobile-menu-open-light.jpg](screens/mobile-menu-open-light.jpg).
- **Theme toggle:** light → dark works.
- Raw data is in [test-results.json](test-results.json). The script is [verify-script.js](verify-script.js); to rerun it, serve `dist/` on :8099 with axe-core at `/tmp/tools`.

## Known issues (not fixed; PR #9 left unchanged per Brian)
1. **Focus ring contrast regression, light mode.**
   - `:focus-visible` and the current-page nav underline use `--color-gold` `#14b8a6`. That measures 2.49:1 on white and 2.33:1 on `#f4f8f7`, below the WCAG 1.4.11 minimum of 3:1. On master, the old gold `#b08a3e` measured 3.21:1.
   - Dark mode `#2dd4bf` measures 9.79:1 (fine).
   - Suggested fix: use `--color-gold-text` (`#0f766e`, 5.47:1) for the focus outline and the aria-current underline. Root missed this in its first self-check.
2. **Leftover warm literal.** The Stewardship page's brief button has an inline `style="background:#f3ead2;color:#1f3b2d"` in build.js. It passes contrast but is off-palette.
3. **Pre-existing (also on master, not introduced by PR #9):**
   - axe `svg-img-alt`: the logo `<svg role="img" aria-label="">` appears on every page.
   - `scrollable-region-focusable`: `<pre>` on how-it-works and principles, mobile only.
   - The skip link moves to `#main` but focus stays on `body` (no `tabindex="-1"`).
4. **Brittle code**, as Aletheia noted: `seedCard(...).replace(' reveal"', '"')` in build.js.
5. **Limits:**
   - Chromium only; no Safari/Firefox or real devices.
   - axe can't judge everything (e.g. meaning, focus order quality).
   - These are Root's own tests, so independent assessment remains Aletheia's.

**Private preview URL:** not provided. Any Vercel preview is a deployment, which Brian has not authorized. The screenshots and logs here stand in for it.
