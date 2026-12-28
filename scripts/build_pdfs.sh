#!/usr/bin/env bash
set -euo pipefail

# Only protocol pages are build inputs. The author's compiled CV is maintained separately.
exec python3 "$(dirname "$0")/build_pdfs.py" "$@"
