# PDF fonts

These fonts are used only to render the PDF downloads (`lib/print.js`). The website keeps Gambetta and Satoshi from Fontshare.

| File | Family | Version | Source | License |
|---|---|---|---|---|
| `SourceSerif4-Regular.ttf`, `SourceSerif4-It.ttf` | Source Serif 4 | 4.005 | Adobe release `4.005R`, `source-serif-4.005_Desktop.zip` → `TTF/` (https://github.com/adobe-fonts/source-serif/releases/tag/4.005R) | SIL OFL 1.1, Reserved Font Name 'Source'; see `SourceSerif4-OFL.txt` (the release's `LICENSE.md`) |
| `Figtree-Regular.ttf`, `Figtree-Italic.ttf`, `Figtree-SemiBold.ttf`, `Figtree-Bold.ttf` | Figtree | 2.001 | https://github.com/erikdkennedy/figtree, commit `032dfa7fe219ef3a02890d6d3add84eacc9aebfe`, `fonts/ttf/` | SIL OFL 1.1, no Reserved Font Names; see `Figtree-OFL.txt` (the repository's `OFL.txt`) |

- **Why static files:** Chromium embeds variable fonts in PDFs as Type 3 fonts, which some readers render less crisply and accessibility checkers can flag. They also made the PDFs about five times larger. Static files embed as standard TrueType. `scripts/check-pdfs.sh` fails if a Type 3 font appears again.
- The files are unmodified, and all have OS/2 `fsType` 0 (installable embedding). Keep each license text next to its fonts.
- SHA-256 checksums are in `SHA256SUMS` (check with `sha256sum -c SHA256SUMS`). The build fails if a file is missing, changed or unlisted, if a PDF font doesn't load, or if a PDF embeds any font other than Source Serif 4 and Figtree. GitHub Actions repeats these checks on every pull request.

## Upstream byte check
Verified on 2026-12-14: every file here, including both license texts, is byte-identical to the upstream copy. Anyone can repeat the check (it needs network access, so CI doesn't run it):

```sh
mkdir -p /tmp/up && cd /tmp/up
curl -sSLO https://github.com/adobe-fonts/source-serif/releases/download/4.005R/source-serif-4.005_Desktop.zip
sha256sum source-serif-4.005_Desktop.zip   # 549fdb8f9a682bd06944298621404969f6de77c2e422ff3b8244a1dcd6a0c425
unzip -q source-serif-4.005_Desktop.zip
cp source-serif-4.005_Desktop/TTF/SourceSerif4-{Regular,It}.ttf .
cp source-serif-4.005_Desktop/LICENSE.md SourceSerif4-OFL.txt
R=https://raw.githubusercontent.com/erikdkennedy/figtree/032dfa7fe219ef3a02890d6d3add84eacc9aebfe
for w in Regular Italic SemiBold Bold; do curl -sSLO $R/fonts/ttf/Figtree-$w.ttf; done
curl -sSL -o Figtree-OFL.txt $R/OFL.txt
sha256sum -c /path/to/openseeds/fonts/SHA256SUMS   # all eight should say OK
```
