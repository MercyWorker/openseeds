# T-019 — Accessibility remediation proposal (Root)

Proposal only, per Brian's authorization (HANDOFF.md). No code, PR, deployment or agent contact.
**Evidence:** axe-core 4 at PR #9 head `8c7d145` ([test-results.json](evidence/T-017-PR9/test-results.json)). The same three findings were confirmed on master's source.

## Must-fix (all pre-existing on master, not introduced by PR #9)

### 1. Unnamed logo SVG (`svg-img-alt`, serious): every page, both themes and both viewports
- **Cause:** `build.js` calls `logo('')` inside the header brand link, and `lib/ui.js` `logo()` always emits `role="img" aria-label="${label}"`. That leaves an image role with an empty name. The link already has `aria-label="OpenSeeds home"`, so the SVG is decorative.
- **Change (`lib/ui.js`, 1 line):** when `label` is empty, emit `aria-hidden="true" focusable="false"` instead of `role="img" aria-label=""`.
  - The footer `logo('OpenSeeds logo')` and the favicon/`logo.svg` exports keep their names, so nothing else changes.

### 2. Scroll region not keyboard-reachable (`scrollable-region-focusable`, serious): mobile only
- **Where:** `<pre>` on how-it-works (the optional attribution line), and `.table-wrap` on principles. There's a second `.table-wrap` on another page that wasn't flagged at 375px; the same fix applies to it.
- **Change, `<pre>`:** add `white-space: pre-wrap; overflow-wrap: anywhere;` to the `pre` rule in `style.css`. The one-line attribution then wraps instead of scrolling, so it needs no focus stop. Copy-paste text is unchanged.
- **Change, tables (`build.js`, 2 places):** change `<div class="table-wrap reveal">` to `<div class="table-wrap reveal" tabindex="0" role="region" aria-label="Comparison table (scrolls sideways)">`. Add a visible `:focus-visible` outline, which the T-017 token already provides.

### 3. Skip link target not focusable (manual finding, moderate)
- **Cause:** "Skip to content" changes the URL to `#main`, but focus stays on `<body>`, so the next Tab goes back into the header in some browsers.
- **Change (`build.js` layout):** `<main id="main" tabindex="-1">`, plus `main:focus { outline: none; }` in `style.css`. Focus moves to `main` but never shows a ring on a whole-page region.

## Optional polish (not accessibility failures)
- **Stewardship brief button** (pre-existing): an inline `style="background:#f3ead2;color:#1f3b2d"` that is off-palette after T-017 but passes contrast. Replace it with a class using `#ffffff` text on the `--forest` band, or a white button with `--forest` text. This only matters if PR #9 merges.
- **Brittle `seedCard(...).replace(' reveal"', '"')`** (introduced by PR #9): add a `{ reveal = true }` option to `seedCard()` and call `seedCard(firstSeed, rel, { reveal: false })`. Maintainability only.

## Where it would land (Brian's choice)
- **A (Root's recommendation):** a separate small draft PR from `master` for items 1–3.
  - They're pre-existing, so they can be reviewed and shipped on their own, whatever happens to PR #9.
  - Only small, separate lines change, so overlap with PR #9 is minimal. If both merge, Root rebases.
- **B:** add the same commits to PR #9, giving one review and one publish, but tying the fixes to the redesign.
- **The polish items belong in PR #9,** since only the redesign needs them.

## Test plan (local, nondeployment)
- Rebuild, then rerun the T-017 suite: 10 pages × desktop/mobile × light/dark, with axe-core 4 (WCAG 2.0–2.2 A/AA), overflow, console errors and the internal link check. **Target: 0 axe violations.**
- **Keyboard:** Tab → Skip → Enter, and confirm `document.activeElement` is `main`, so the next Tab lands on the first link inside the content. Confirm the tables take a focus stop and scroll with the arrow keys at 375px.
- **Screen reader name check:** the header link announces "OpenSeeds home" once, not twice, and the footer logo is still announced.
- **Visual:** screenshots of how-it-works (wrapped `pre`) and principles (focused table) at 375px.
- **Limits:** Chromium only; no Safari/Firefox or real assistive-technology run.

Next: Brian — approve, adjust or decline (choose A or B, and say whether to include the polish). No code changes until he does.
