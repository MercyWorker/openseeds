# PDF fonts

These fonts are used only to render the PDF downloads (`lib/print.js`). The website keeps Gambetta and Satoshi from Fontshare.

| File | Family | Version | Source | License |
|---|---|---|---|---|
| `SourceSerif4-Regular.ttf`, `SourceSerif4-It.ttf` | Source Serif 4 | 4.005 | Adobe release `4.005R`, `source-serif-4.005_Desktop.zip` → `TTF/` (https://github.com/adobe-fonts/source-serif/releases/tag/4.005R) | SIL OFL 1.1, Reserved Font Name 'Source'; see `SourceSerif4-OFL.txt` (the release's `LICENSE.md`) |
| `Figtree-Regular.ttf`, `Figtree-Italic.ttf`, `Figtree-SemiBold.ttf`, `Figtree-Bold.ttf` | Figtree | 2.001 | https://github.com/erikdkennedy/figtree, commit `032dfa7fe219ef3a02890d6d3add84eacc9aebfe`, `fonts/ttf/` | SIL OFL 1.1, no Reserved Font Names; see `Figtree-OFL.txt` (the repository's `OFL.txt`) |

- **Why static files:** Chromium embeds variable fonts in PDFs as Type 3 fonts, which some readers render less crisply and accessibility checkers can flag. They also made the PDFs about five times larger. Static files embed as standard TrueType. `scripts/check-pdfs.sh` fails if a Type 3 font appears again.
- The files are unmodified, and all have OS/2 `fsType` 0 (installable embedding). Keep each license text next to its fonts.
- SHA-256 checksums are in `SHA256SUMS` (check with `sha256sum -c SHA256SUMS`). The build fails if a file is missing, changed or unlisted, if a PDF font doesn't load, or if a PDF embeds any font other than Source Serif 4 and Figtree. GitHub Actions repeats these checks on every pull request.
