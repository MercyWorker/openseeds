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
- Keep each license text next to its fonts. The build fails if any file here is missing.

SHA-256:
```
94dec1f18b9275d69e8b4a91b6514bdc18199048347e1c36e1285b11b0b87653  Figtree-Italic[wght].ttf
140d37233e7f3ce7313798befa9600893bcceaf41a55fa0fa5ad52f7f657a268  Figtree-OFL.txt
26ad3db9b31ff7dde67a91ff515d022d2f495cd506590699cf264f0bfe6fb714  Figtree[wght].ttf
15fbc7e4679489a501998c3669272637a6646388ef7e4bd77eebb5bf967a1f42  SourceSerif4-Italic[opsz,wght].ttf
5f94c3fd3a23131a417ab5a0c8452de57e70c3cfb9f604d88241f7065ebf9fd9  SourceSerif4-OFL.txt
97b2d4da6e3cb494b5a1e66ae176914d852ccabef49e0c02c0df25f3e39aca0b  SourceSerif4[opsz,wght].ttf
```
