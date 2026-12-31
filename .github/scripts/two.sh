set -euo pipefail
[ -n "${GITHUB_ACTIONS:-}" ] || exit 1
cd "$RUNNER_TEMP"
for v in "1.3.0 8e9a12b1d4a53370a87ec7cbf0c7197c4acc0c09aa535c920b128e9d011888b3" "1.4.0 4c3a103e38f2338048bd8e083770aea242fcc8e235ec4a0d6ce78fa07ac1925f"; do set -- $v
  curl -fsSL -o "$1.zip" "https://github.com/jondot/dripsynth/releases/download/v$1/drip-mac.zip"; echo "$2  $1.zip" | shasum -a 256 -c -; mkdir "d$1"; ditto -xk "$1.zip" "d$1"; done
python3 -m venv v && v/bin/pip -q install pedalboard==0.9.* numpy
v/bin/python "$GITHUB_WORKSPACE/.github/scripts/two.py" "$(find "$PWD/d1.3.0" -name '*.vst3' -not -path '*__MACOSX*' | head -1)" "$(find "$PWD/d1.4.0" -name '*.vst3' -not -path '*__MACOSX*' | head -1)"
