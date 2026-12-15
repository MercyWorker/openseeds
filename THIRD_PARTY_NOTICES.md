# Third-party notices

The CC0 1.0 dedication in `LICENSE` covers only the original OpenSeeds work that Brian Allen Gano has the rights to dedicate: the site's own code, text, design, illustrations and the seed texts. It does **not** cover the third-party material below, which stays under its own license.

## Included in the published site (`dist/`)

| Component | Where it appears | License | Notice |
|---|---|---|---|
| QR Code Generator for JavaScript (`qrcode-generator`) by Kazuhiko Arase | Copied unchanged to `dist/assets/qrcode.js` by `build.js` | MIT | Copyright (c) 2009 Kazuhiko Arase. The original copyright and license header is kept at the top of the file. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED. |
| Lucide icons (`lucide-static`) | Individual SVG icons inlined into the HTML pages | ISC | Copyright (c) Lucide Icons and Contributors. The full license is in `node_modules/lucide-static/LICENSE` after `npm ci`, and at https://github.com/lucide-icons/lucide/blob/main/LICENSE |
| Gambetta and Satoshi typefaces (Indian Type Foundry, via Fontshare) | Loaded from api.fontshare.com on the web pages; embedded as subsets in the PDF downloads | ITF Free Font License | The fonts aren't stored in this repository. See https://www.fontshare.com/licenses/itf-ffl |

## Used only to build (not included in the published site)

| Package | License |
|---|---|
| `marked` (Markdown to HTML) | MIT |
| `qrcode` (QR images for the PDFs) | MIT |
| `playwright` (renders the PDFs and sharing images) | Apache-2.0 |

Their license texts are installed with them under `node_modules/` by `npm ci`.

## Other people's names and marks

The names of unrelated projects mentioned on the About page (for example OpenSourceSeeds, Open Source Seed Initiative, OLS Open Seeds, OpenSeed, openseeds.net) belong to their owners. They're mentioned only to say OpenSeeds is not affiliated with them. XRP Ledger, GitHub, Creative Commons and other names mentioned on the site also belong to their owners.
