# PDF fonts

These fonts are used only to render the PDF downloads (`lib/print.js`). The website keeps Gambetta and Satoshi from Fontshare.

| File | Family | Version | License |
|---|---|---|---|
| `SourceSerif4[opsz,wght].ttf` | Source Serif 4 (roman, variable) | 4.004 | SIL OFL 1.1, see `SourceSerif4-OFL.txt` |
| `SourceSerif4-Italic[opsz,wght].ttf` | Source Serif 4 (italic, variable) | 4.004 | SIL OFL 1.1, see `SourceSerif4-OFL.txt` |
| `Figtree[wght].ttf` | Figtree (roman, variable) | 2.002 | SIL OFL 1.1, see `Figtree-OFL.txt` |
| `Figtree-Italic[wght].ttf` | Figtree (italic, variable) | 2.002 | SIL OFL 1.1, see `Figtree-OFL.txt` |

- Source: https://github.com/google/fonts, commit `99c71a05dd6b9e1224bd42d3ecef52ad91f72f65`, folders `ofl/sourceserif4` and `ofl/figtree`. The files are unmodified (the build copies them under shorter names, with the same bytes).
- No Reserved Font Names. OS/2 `fsType` is 0 (installable embedding) in all four files.
- Keep each license text next to its fonts.

SHA-256 checksums are in `SHA256SUMS` (check with `sha256sum -c SHA256SUMS`). The build fails if any file is missing or changed, if a PDF font doesn't load, or if a PDF embeds any font other than Source Serif 4 and Figtree. GitHub Actions repeats these checks on every pull request (`.github/workflows/build-check.yml`).
