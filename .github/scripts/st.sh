# A trial, on this branch alone: what the public validators say of two makers' files. Only on a Mac of GitHub's.
set -uo pipefail
[ -n "${GITHUB_ACTIONS:-}" ] || exit 1
P="$RUNNER_TEMP/programs"; S="$RUNNER_TEMP/said"; C=~/Library/Audio/Plug-Ins/Components; mkdir -p "$P" "$S" "$C"; cd "$RUNNER_TEMP"
curl -fsSL -o p.zip https://github.com/Tracktion/pluginval/releases/download/v1.0.4/pluginval_macOS.zip && ditto -xk p.zip "$P" || exit 1
gh release download 0.4.1 -R free-audio/clap-validator -p '*macos-universal.zip' -D c && (cd c && ditto -xk ./*.zip . && tar xzf ./*.tar.gz) || exit 1
clapval="$PWD/c/binaries/clap-validator"; [ -x "$clapval" ] || { echo 'No clap-validator.'; exit 1; }
echo auval > "$P/disabled.txt"
case $WHICH in
  dripsynth) url=https://github.com/jondot/dripsynth/releases/download/v1.3.0/drip-mac.zip; sha=8e9a12b1d4a53370a87ec7cbf0c7197c4acc0c09aa535c920b128e9d011888b3; codes="61756d75:64726970:44726970 61756d75:64727064:44726970";;
  easyaudio-lite) url=https://github.com/lichess12345/EasyAudio/releases/download/easyaudio-lite-v1.2.0/EasyAudio-Lite-v1.2.0-macOS.zip; sha=8348f81178d97c62d112c37764f5b628b8aa7f9abc2d56d9b765342d7b108297; codes=;;
esac
curl -fsSL -o one.zip "$url" && echo "$sha  one.zip" | shasum -a 256 -c - || exit 1
mkdir one && ditto -xk one.zip one
{
  vst3=$(find one -name '*.vst3' -not -path '*__MACOSX*' | head -1); clap=$(find one -name '*.clap' -not -path '*__MACOSX*' | head -1); au=$(find one -name '*.component' -not -path '*__MACOSX*' | head -1)
  ask() { local log="$S/$1.log"; shift; perl -e 'alarm shift; exec @ARGV or exit 127' 300 "$@" > "$log" 2>&1; echo "RESULT $WHICH $(basename "$log" .log) $?"; }
  hex() { printf '%s' "$1" | xxd -r -p; }
  if [ -n "$au" ]; then
    cp -R "$au" "$C/"; killall -9 AudioComponentRegistrar 2>/dev/null; sleep 5; auval -a > /dev/null 2>&1
    i=0; for code in $codes; do i=$((i+1)); IFS=: read -r a b c <<< "$code"
      for n in 1 2; do ask "auval-$i-$n" auval -strict -qp -v "$(hex $a)" "$(hex $b)" "$(hex $c)"; done; done
  fi
  how=(--strictness-level 5 --random-seed 1 --timeout-ms 60000 --disabled-tests "$P/disabled.txt")
  for n in 1 2 3; do
    [ -z "$au" ] || ask "au-$n" "$P/pluginval.app/Contents/MacOS/pluginval" "${how[@]}" --validate "$C/$(basename "$au")"
    ask "vst3-$n" "$P/pluginval.app/Contents/MacOS/pluginval" "${how[@]}" --validate "$PWD/$vst3"
    ask "clap-$n" "$clapval" validate "$PWD/$clap"
  done
} | tee "$S/results.txt"
