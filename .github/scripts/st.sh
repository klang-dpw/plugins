# A trial, on this branch alone: what pluginval and auval say of two makers' files. Only on a Mac of GitHub's.
set -uo pipefail
[ -n "${GITHUB_ACTIONS:-}" ] || exit 1
P="$RUNNER_TEMP/programs"; S="$RUNNER_TEMP/said"; C=~/Library/Audio/Plug-Ins/Components; mkdir -p "$P" "$S" "$C"; cd "$RUNNER_TEMP"
curl -fsSL -o p.zip https://github.com/Tracktion/pluginval/releases/download/v1.0.4/pluginval_macOS.zip && ditto -xk p.zip "$P" || exit 1
echo auval > "$P/disabled.txt"
for one in "st-sat|ST-Sat|0.3.10|ad780a2436065e2a19639f459e45d00ff814f77d6f3eaaf70dc6b39d5cdca37b|ST Sat|aufx Stst STau|61756678:53747374:53744175" \
           "st-eq|ST-EQ|0.2.10|ee09688707cf5c20ce641d11d815e1f4c8924f59044a143b295d6561b88dfd79|ST EQ|aufx Steq STau|61756678:53746571:53744175"; do
  IFS='|' read -r id file version sha name _ code <<< "$one"
  curl -fsSL -o "$id.zip" "https://github.com/davidstokarski/$id/releases/download/v$version/$file-$version-macOS.zip" || exit 1
  echo "$sha  $id.zip" | shasum -a 256 -c - || exit 1
  mkdir -p "$id" && ditto -xk "$id.zip" "$id"
  vst3=$(find "$id" -name "$name.vst3" -maxdepth 4 | head -1); au=$(find "$id" -name "$name.component" -maxdepth 4 | head -1)
  codesign -dvv "$au" 2>&1 | grep -E "Authority|Signature|Team" | sed "s/^/$id /"
  cp -R "$au" "$C/"; killall -9 AudioComponentRegistrar 2>/dev/null; sleep 5
  IFS=: read -r a b c <<< "$code"
  hex() { printf '%s' "$1" | xxd -r -p; }
  ask() { local log="$S/$id-$1.log"; shift; perl -e 'alarm shift; exec @ARGV' 300 "$@" > "$log" 2>&1; echo "RESULT $id $(basename "$log" .log) $?"; }
  auval -a > /dev/null 2>&1
  for n in 1 2; do ask "auval-$n" auval -strict -qp -v "$(hex $a)" "$(hex $b)" "$(hex $c)"; done
  how=(--strictness-level 5 --random-seed 1 --timeout-ms 60000 --disabled-tests "$P/disabled.txt")
  for n in 1 2 3; do
    ask "au-$n" "$P/pluginval.app/Contents/MacOS/pluginval" "${how[@]}" --validate "$C/$name.component"
    ask "au-windowless-$n" "$P/pluginval.app/Contents/MacOS/pluginval" "${how[@]}" --skip-gui-tests --validate "$C/$name.component"
    ask "vst3-$n" "$P/pluginval.app/Contents/MacOS/pluginval" "${how[@]}" --validate "$PWD/$vst3"
  done
done | tee "$S/results.txt"
