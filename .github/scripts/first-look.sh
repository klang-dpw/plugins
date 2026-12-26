#!/usr/bin/env bash
# What a plugin nobody packaged yet is: a draft of its package, measured from its maker's files, with a picture of its window,
# and what the test host saw when it played. It runs what those files hold, so only on a Mac that is thrown away.
#   first-look.sh <folder for what was found> <publisher>/<plugin> <address of a file of its GitHub release>…
set -euo pipefail
found=$1 id=$2
shift 2
host=${KLANG_TEST_HOST:?the test host, with its “picture”}
[[ $id =~ ^[a-z0-9-]+/[a-z0-9-]+$ ]] || { echo "“$id” is no plugin's name, as klang/gate is." >&2; exit 2; }
work=$(mktemp -d)
mkdir -p "$found/tried" "$found/scripts" "$found/pictures"
arguments=()
number=0
for address in "$@"; do
  [[ $address =~ ^https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/releases/download/[^/]+/[^/]+$ ]] ||
    { echo "Not a file of a GitHub release: $address" >&2; exit 2; }
  number=$((number + 1))
  mkdir -p "$work/files/$number" "$work/open/$number"
  file="$work/files/$number/$(basename "$address")"
  curl --fail --silent --show-error --location --proto '=https' --output "$file" "$address"
  arguments+=(--file "$file" --url "$address")
  case "$file" in
    *.zip) ditto -x -k "$file" "$work/open/$number" ;;
    *.pkg) pkgutil --expand-full "$file" "$work/open/$number/package" ;;
    *.dmg)
      mkdir "$work/image"
      # One with terms to agree to asks on its input.
      yes | PAGER=cat hdiutil attach -nobrowse -readonly -noautoopen -mountpoint "$work/image" "$file" > /dev/null || true
      ditto "$work/image" "$work/open/$number" || true
      hdiutil detach -quiet "$work/image"
      rmdir "$work/image"
      ;;
    *) echo "No archive the feed opens: $address" >&2; exit 2 ;;
  esac
done
while IFS= read -r -d '' package; do pkgutil --expand-full "$package" "$package.open"; done \
  < <(find "$work/open" -name '*.pkg' -type f -print0)
# What an installer would run besides placing files, for somebody to read.
while IFS= read -r -d '' scripts; do
  ditto "$scripts" "$found/scripts/$(basename "$(dirname "$scripts")")"
done < <(find "$work/open" -name Scripts -type d -print0)

# Each plug-in it holds, played; and the window of each VST3, as the other formats' look the same.
processor=$(uname -m) # which this Mac has to be able to load
seen=" "
while IFS= read -r -d '' bundle; do
  name=$(basename "$bundle")
  # Its own list says which file is its program: some makers leave out the mark that it can be run, and macOS loads it.
  program="$bundle/Contents/MacOS/$(plutil -extract CFBundleExecutable raw "$bundle/Contents/Info.plist" 2> /dev/null || true)"
  if [[ " $(lipo -archs "$program" 2> /dev/null || true) " != *" $processor "* ]]; then
    echo "$bundle: nothing in it for $processor" | sed "s|^$work/open/||" >> "$found/skipped.txt"
    continue
  fi
  [[ $seen != *" ${name// /_} "* ]] || continue
  seen+="${name// /_} "
  "$host" describe "$bundle" < /dev/null > "$found/tried/$name.json" 2> /dev/null || true
  while IFS= read -r native; do
    as="$found/tried/$name-$(printf %s "$native" | tr -c 'A-Za-z0-9.\n-' _)"
    code=0
    "$host" play "$bundle" "$native" < /dev/null > "$as.play.json" 2> "$as.play.txt" || code=$?
    # A crash or a hang leaves no answer: how it ended is one.
    [ -s "$as.play.json" ] || echo "{\"problem\":\"It ended with $code and said nothing.\"}" > "$as.play.json"
    [[ $bundle == *.vst3 ]] || continue
    mkdir -p "$work/picture"
    if "$host" picture --sharp "$bundle" "$native" "$work/picture" < /dev/null > "$as.picture.json" 2> "$as.picture.txt"; then
      picture="$found/pictures/$(basename "$name" .vst3 | tr 'A-Z ' 'a-z-').png"
      mv "$work/picture/picture.png" "$picture"
      # As wide as the others in the catalog, at most.
      [ "$(sips -g pixelWidth "$picture" | awk '/pixelWidth/ { print $2 }')" -le 1840 ] || sips --resampleWidth 1840 "$picture" > /dev/null
      arguments+=(--picture "$picture")
    fi
  done < <(jq -r '.components[]?.nativeId' "$found/tried/$name.json" 2> /dev/null)
done < <(find "$work/open" \( -name '*.app' -prune \) -o \( -name '*.vst3' -o -name '*.component' -o -name '*.clap' \) -prune -print0)

klang-feed new "$id" "${arguments[@]}"
ditto "drafts/$id" "$found/draft"

# Whoever only sees that it ended well has to be right about that.
played=$(find "$found/tried" -name '*.play.json' -exec jq -r 'select(.problem == null) | "1"' {} + | wc -l | tr -d ' ')
pictures=$(find "$found/pictures" -name '*.png' | wc -l | tr -d ' ')
echo "$played played, $pictures pictured, $(cat "$found/skipped.txt" 2> /dev/null | wc -l | tr -d ' ') skipped"
[ "$played" -gt 0 ] || { echo "::error::Nothing of it played. See tried/ and skipped.txt."; exit 1; }
[ "$pictures" -gt 0 ] || echo "::warning::There is no picture of its window: it has no VST3 that shows one here."
