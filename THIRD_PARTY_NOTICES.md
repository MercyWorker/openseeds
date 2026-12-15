# Third-party notices

The CC0 1.0 dedication in `LICENSE` covers only the original OpenSeeds work that Brian Allen Gano has the rights to dedicate: the site's own code, text, design, illustrations and the seed texts. It does **not** cover the third-party material below, which stays under its own license and keeps its notices.

These notices are published with the site at `/licenses/` (copied there by `build.js`). The full license texts are also in the repository's `licenses/` folder, taken from the exact versions used.

## Included in the published site

### Lucide icons (`lucide-static` 1.91.0): ISC, plus MIT for icons derived from Feather
Individual SVG icons are inlined into the HTML pages. The icons used (as of 2026-12-14, found by logging which icon files the build reads) are arrow-right, bean, check, download, droplets, file-text, link, mail, menu, moon, search, share-2, shield-check, sprout, sun, users and wheat. Of these, arrow-right, check, download, link, moon and search are on Lucide's list of Feather-derived icons, so the MIT notice for Feather (Cole Bemis) applies to them as well as the ISC notice.

Full license, copied unchanged from `node_modules/lucide-static/LICENSE` (version 1.91.0); also in `licenses/lucide-static-1.91.0-LICENSE.txt`:

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### QR Code Generator for JavaScript (`qrcode-generator` 2.0.4): MIT
Copied unchanged to `/assets/qrcode.js`, keeping its original header. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.

The npm package doesn't include a license file, so this full text was taken from the upstream repository at tag `js2.0.4` (https://github.com/kazuhikoarase/qrcode-generator/blob/js2.0.4/LICENSE); also in `licenses/qrcode-generator-2.0.4-LICENSE.txt`:

```
MIT License

Copyright (c) 2009 Kazuhiko Arase

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Gambetta and Satoshi typefaces (Indian Type Foundry, via Fontshare): ITF Free Font License 2.0, website only
- Fontshare's API lists both as `license_type: itf_ffl` (checked 2026-12-14 at https://api.fontshare.com/v2/fonts). License: https://www.fontshare.com/licenses/itf-ffl (version 2.0, 17 Aug 2026).
- **Web pages and sharing images:** the fonts are loaded from Fontshare's own servers through its CSS API. The font files are not stored in this repository or on the site. Section 01 of the license permits use on websites and in digital images (the sharing PNGs contain pictures of text, not fonts).
- **PDF downloads:** the PDFs no longer use these fonts (see below). That settles the subsetting question that was left open for the PDFs.
- No credit is required by the license. It's given here for transparency.

### Source Serif 4 and Figtree typefaces: SIL Open Font License 1.1, PDF downloads only
- **Source Serif 4** (PDF headings and letter text), version 4.005, from Adobe's official release `4.005R` (https://github.com/adobe-fonts/source-serif/releases/tag/4.005R), files `SourceSerif4-Regular.ttf` and `SourceSerif4-It.ttf`. Copyright 2014 - 2023 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. Source is a trademark of Adobe in the United States and/or other countries. The full license is in `fonts/SourceSerif4-OFL.txt`.
- **Figtree** (PDF body text and footers), version 2.001, from the official repository https://github.com/erikdkennedy/figtree (commit `032dfa7fe219ef3a02890d6d3add84eacc9aebfe`), files Regular, Italic, SemiBold and Bold. Copyright 2022 The Figtree Project Authors. No Reserved Font Names. The full license is in `fonts/Figtree-OFL.txt`.
- Both are licensed under the SIL Open Font License, Version 1.1 (https://openfontlicense.org). The license texts are also published under `licenses/` on the site.
- The unmodified font files are in `fonts/` with their license texts, as the OFL requires when redistributing them. Checksums are in `fonts/SHA256SUMS`.
- **Reserved Font Name:** OpenSeeds uses Adobe's files unmodified, so the 'Source' reservation doesn't restrict us. It only applies to modified versions. Anyone who modifies these files must rename them.
- The PDFs embed subsets of these fonts. OFL-FAQ 1.12 says embedding OFL fonts in a document is allowed "either in full or a subset", and 1.10 says the license text doesn't need to accompany such documents.

## Used only to build (not included in the published site)

| Package | License |
|---|---|
| `marked` (Markdown to HTML) | MIT |
| `qrcode` (QR images for the PDFs) | MIT |
| `playwright` (renders the PDFs and sharing images) | Apache-2.0 |

Their license texts are installed with them under `node_modules/` by `npm ci`. Their code isn't copied into the published site.

## Other people's names and marks

The names of unrelated projects mentioned on the About page (for example OpenSourceSeeds, Open Source Seed Initiative, OLS Open Seeds, OpenSeed, openseeds.net) belong to their owners. They're mentioned only to say OpenSeeds is not affiliated with them. XRP Ledger, GitHub, Creative Commons and other names mentioned on the site also belong to their owners.
