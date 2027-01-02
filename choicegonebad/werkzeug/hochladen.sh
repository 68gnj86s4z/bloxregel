#!/bin/bash
# hochladen.sh <datum> <ordner1> <ordner2> <ordner3>
# Legt die Videos als <datum>-1.mp4/.jpg usw. in EINEM frischen Commit auf den Branch videos-choicegonebad.
# Vorhandene Dateien der letzten 2 Tage bleiben erhalten. Beruehrt main und den Branch videos (ZeroRulo) nie.
set -e
DAT="$1"; shift; R="$(git rev-parse --show-toplevel)"; T=$(mktemp -d); U=$(git -C "$R" remote get-url origin)
git init -q "$T"; git -C "$T" remote add origin "$U"
ALT=$(date -d "$DAT -2 day" +%F)
if git -C "$T" fetch -q --depth 1 origin videos-choicegonebad 2>/dev/null; then git -C "$T" checkout -q FETCH_HEAD -- . ; fi
for f in "$T"/20*; do [ -e "$f" ] || continue; b=$(basename "$f"); [[ "${b:0:10}" < "$ALT" ]] && rm -f "$f"; done
i=${START:-1}; for d in "$@"; do cp "$d/video.mp4" "$T/$DAT-$i.mp4"; cp "$d/cover.jpg" "$T/$DAT-$i.jpg"; i=$((i+1)); done
cd "$T"; git checkout -q --orphan neu; git add -A; git -c user.name="$(git -C "$R" log -1 --format=%an)" -c user.email="$(git -C "$R" log -1 --format=%ae)" commit -qm "ChoiceGoneBad Videos bis $DAT"
git push -q --force origin neu:videos-choicegonebad; ls -la; rm -rf "$T"
