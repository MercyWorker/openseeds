#!/usr/bin/env bash
# Checks the built PDFs with poppler-utils (pdffonts, pdfinfo, pdftotext).
# Run after `npm run build`. Used by .github/workflows/build-check.yml; works locally too.
set -euo pipefail
cd "$(dirname "$0")/../dist/assets/downloads"
fail=0
shopt -s nullglob
pdfs=(*.pdf)
[ ${#pdfs[@]} -ge 4 ] || { echo "Expected at least 4 PDFs, found ${#pdfs[@]}"; exit 1; }
for f in "${pdfs[@]}"; do
  pages=$(pdfinfo "$f" | awk '/^Pages:/{print $2}')
  tagged=$(pdfinfo "$f" | awk '/^Tagged:/{print $2}')
  fonts=$(pdffonts "$f" | tail -n +3 | awk '{print $1}' | sed 's/^[A-Z]\{6\}+//' | sort -u | tr '\n' ' ')
  text=$(pdftotext "$f" -)
  words=$(printf '%s' "$text" | wc -w)
  echo "$f: $pages pages, tagged=$tagged, $words words, fonts: $fonts"
  [ "$tagged" = "yes" ] || { echo "  FAIL: not tagged"; fail=1; }
  [ "${pages:-0}" -ge 1 ] || { echo "  FAIL: no pages"; fail=1; }
  [ "$words" -ge 200 ] || { echo "  FAIL: too little extractable text"; fail=1; }
  if printf '%s' "$text" | grep -q $'\xEF\xBF\xBD'; then echo "  FAIL: unreadable characters in extracted text"; fail=1; fi
  for n in $fonts; do
    case "$n" in SourceSerif4*|Figtree*) ;; *) echo "  FAIL: unexpected font $n"; fail=1;; esac
  done
  case "$fonts" in *SourceSerif4*) ;; *) echo "  FAIL: Source Serif 4 not embedded"; fail=1;; esac
  case "$fonts" in *Figtree*) ;; *) echo "  FAIL: Figtree not embedded"; fail=1;; esac
done
if ! pdftotext openseeds-master-concept-proposal.pdf - | tr -s '[:space:]' ' ' | grep -q "You don.t have to own the garden to plant a seed"; then
  echo "FAIL: master proposal is missing the closing line"; fail=1
fi
exit $fail
