#!/bin/bash
# bau.sh <kanal> <folge> stimmen | bilder [t1,t2] | ton | video     (im Hauptordner des Repos ausführen)
set -e
G="$(cd "$(dirname "$0")" && pwd)"; K="$G/../$1/werkzeug"; D="$2"
case "$3" in
 stimmen) if [ -f "$K/skript.py" ]; then python3 "$K/skript.py" "$D"; fi; [ -f "$K/ohne-stimme" ] || python3 "$G/stimmen.py" "$D" 2> >(grep -vE "resampler|sample_rate|^$" >&2);;
 bilder) python3 "$G/film.py" "$K" "$D" bilder $4;;
 ton) PYTHONPATH="$G" python3 "$K/ton.py" "$D";;
 video) PYTHONPATH="$G" python3 "$K/ton.py" "$D" && python3 "$G/film.py" "$K" "$D" video;;
esac
