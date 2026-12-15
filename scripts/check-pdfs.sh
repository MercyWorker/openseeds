#!/usr/bin/env bash
# Checks the built PDFs with poppler-utils (pdffonts, pdfinfo, pdftotext).
# Run after `npm run build`. Used by .github/workflows/build-check.yml; works locally too.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/dist"
fail=0

# The PDFs the build is expected to produce, from its own manifest (exact list, no extras).
mapfile -t expected < <(node -e '
  const m = require(process.argv[1]);
  for (const p of [m.downloads.proposal, m.downloads.brief, ...m.seeds.map(s => s.pdf)]) console.log(p);
' "$ROOT/build/print/manifest.json" | sort)
mapfile -t actual < <(find assets/downloads -name '*.pdf' | sort)
if [ "${expected[*]}" != "${actual[*]}" ]; then
  echo "FAIL: PDFs differ from the manifest"; echo "  expected: ${expected[*]}"; echo "  found:    ${actual[*]}"; fail=1
fi

for f in "${expected[@]}"; do
  [ -f "$f" ] || { echo "FAIL: missing $f"; fail=1; continue; }
  info=$(pdfinfo "$f")
  pages=$(awk '/^Pages:/{print $2}' <<< "$info")
  tagged=$(awk '/^Tagged:/{print $2}' <<< "$info")
  # pdffonts has fixed-width columns; read their positions from the dashed header line.
  fonts=$(pdffonts "$f" | awk '
    NR==2 { n=split($0, d, " "); p=1; for (i=1;i<=n;i++) { start[i]=p; len[i]=length(d[i]); p+=len[i]+1 } next }
    NR>2  { name=substr($0,start[1],len[1]); type=substr($0,start[2],len[2]); emb=substr($0,start[4],len[4]);
            gsub(/ +$/,"",name); gsub(/ +$/,"",type); sub(/^[A-Z][A-Z][A-Z][A-Z][A-Z][A-Z]\+/,"",name);
            print name "|" type "|" emb }' | sort -u)
  text=$(pdftotext "$f" -)
  words=$(wc -w <<< "$text")
  echo "$f: $pages pages, tagged=$tagged, $words words"
  sed 's/^/    /' <<< "$fonts"
  [ "$tagged" = "yes" ] || { echo "  FAIL: not tagged"; fail=1; }
  [ "${pages:-0}" -ge 1 ] || { echo "  FAIL: no pages"; fail=1; }
  [ "$words" -ge 200 ] || { echo "  FAIL: too little extractable text"; fail=1; }
  if grep -q $'\xEF\xBF\xBD' <<< "$text"; then echo "  FAIL: unreadable characters in extracted text"; fail=1; fi
  while IFS='|' read -r name type emb; do
    [ -n "$name" ] || continue
    case "$name" in SourceSerif4*|Figtree*) ;; *) echo "  FAIL: unexpected font $name"; fail=1;; esac
    [ "$emb" = "yes" ] || { echo "  FAIL: $name is not embedded"; fail=1; }
    # Type 3 fonts (Chromium's output for variable fonts) render poorly in some readers and trouble accessibility checkers.
    [ "$type" != "Type 3" ] || { echo "  FAIL: $name is a Type 3 font (use static font files)"; fail=1; }
  done <<< "$fonts"
  grep -q '^SourceSerif4' <<< "$fonts" || { echo "  FAIL: Source Serif 4 not embedded"; fail=1; }
  grep -q '^Figtree' <<< "$fonts" || { echo "  FAIL: Figtree not embedded"; fail=1; }
done

closing=$(pdftotext assets/downloads/openseeds-master-concept-proposal.pdf - | tr -s '[:space:]' ' ')
grep -q "You don.t have to own the garden to plant a seed" <<< "$closing" || { echo "FAIL: master proposal is missing the closing line"; fail=1; }
[ $fail -eq 0 ] && echo "All PDF checks passed."
exit $fail
