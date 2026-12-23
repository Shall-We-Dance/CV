#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT_DIR="$ROOT/files"
PROTO_OUT="$OUT_DIR/protocols"

mkdir -p "$OUT_DIR" "$PROTO_OUT"

render_pdf() {
  local url="$1"
  local out="$2"
  "$CHROME" \
    --headless=new \
    --disable-gpu \
    --no-pdf-header-footer \
    --print-to-pdf="$out" \
    "$url"
  echo "Generated $out"
}

render_pdf "file://$ROOT/cv-pdf.html" "$OUT_DIR/Hongjiang_Liu_CV.pdf"
render_pdf "file://$ROOT/protocols/buffers.html" "$PROTO_OUT/Buffers_Stock_Recipes.pdf"
render_pdf "file://$ROOT/protocols/dna-loading-buffer.html" "$PROTO_OUT/6x_DNA_Loading_Buffer.pdf"
render_pdf "file://$ROOT/protocols/phenol-chloroform.html" "$PROTO_OUT/Phenol_Chloroform_DNA_Extraction.pdf"
render_pdf "file://$ROOT/protocols/immunofluorescence.html" "$PROTO_OUT/Immunofluorescence.pdf"
render_pdf "file://$ROOT/protocols/western-blot.html" "$PROTO_OUT/Western_Blot.pdf"
render_pdf "file://$ROOT/protocols/gibson-assembly.html" "$PROTO_OUT/Enhanced_Gibson_Assembly.pdf"
