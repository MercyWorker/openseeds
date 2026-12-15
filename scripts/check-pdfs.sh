#!/usr/bin/env bash
# Checks the built PDFs with poppler-utils (pdffonts, pdfinfo, pdftotext).
# Run after `npm run build`. Used by .github/workflows/build-check.yml; works locally too.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/dist"
fail=0

# The PDFs the build is expected to produce, from its own manifest (exact list, no extras).
# Command substitutions (not process substitution) so a node or find failure stops the script under set -e.
manifest_list=$(node -e '
  const m = require(process.argv[1]);
  for (const p of [m.downloads.proposal, m.downloads.brief, ...m.seeds.map(s => s.pdf)]) {
    if (typeof p !== "string" || !p.endsWith(".pdf")) throw new Error("bad PDF path in manifest: " + p);
    console.log(p);
  }
' "$ROOT/build/print/manifest.json")
found_list=$(find assets/downloads -name '*.pdf')
mapfile -t expected < <(sort <<< "$manifest_list")
mapfile -t actual < <(sort <<< "$found_list")
[ -n "$manifest_list" ] && [ "${#expected[@]}" -ge 1 ] || { echo "FAIL: manifest lists no PDFs"; exit 1; }
if [ "$(printf '%s\n' "${expected[@]}" | sort -u | wc -l)" -ne "${#expected[@]}" ]; then
  echo "FAIL: manifest lists a PDF more than once"; exit 1
fi
if [ "${expected[*]}" != "${actual[*]}" ]; then
  echo "FAIL: PDFs differ from the manifest"; echo "  expected: ${expected[*]}"; echo "  found:    ${actual[*]}"; fail=1
fi

# Expected page counts. Update these when content changes the length of a PDF on purpose.
declare -A want_pages=(
  [assets/downloads/openseeds-master-concept-proposal.pdf]=12
  [assets/downloads/openseeds-philanthropic-concept-brief.pdf]=5
  [assets/downloads/openseeds-seed-001.pdf]=6
  [assets/downloads/openseeds-seed-002.pdf]=4
)
for f in "${expected[@]}"; do
  [ -n "${want_pages[$f]:-}" ] || { echo "FAIL: no expected page count for $f (add it to want_pages)"; fail=1; }
done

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
  [ "${pages:-0}" = "${want_pages[$f]:-?}" ] || { echo "  FAIL: $pages pages, expected ${want_pages[$f]:-?}"; fail=1; }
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
