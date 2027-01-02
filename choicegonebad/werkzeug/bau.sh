#!/bin/bash
# bau.sh <ordner> stimmen | bilder [t1,t2] | ton | video
set -e
W="$(cd "$(dirname "$0")" && pwd)"; D="$1"
case "$2" in
 stimmen) python3 "$W/stimmen.py" "$D";;
 bilder) python3 "$W/film.py" "$D" bilder $3;;
 ton) python3 "$W/film.py" "$D" schnitte && python3 "$W/ton.py" "$D";;
 video) python3 "$W/film.py" "$D" schnitte && python3 "$W/ton.py" "$D" && python3 "$W/film.py" "$D" video;;
esac
