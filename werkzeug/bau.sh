#!/bin/bash
# bau.sh <Folgenordner> vorschau | rendern | fertig
set -e
W="$(cd "$(dirname "$0")" && pwd)"; F="$(cd "$1" && pwd)"; B="$W/bau_$(basename "$F")"; export NO_PROXY=localhost
mkdir -p "$B"; cp "$W"/*.py "$W"/kopf.html "$W"/ende.html "$F"/skript.py "$F"/szenen.js "$B"/; [ -f "$F/kulisse.js" ] && cat "$F/kulisse.js" "$F/szenen.js" > "$B/szenen.js"; ln -sfn "$W/tts" "$B/tts"; ln -sfn "$W/node_modules" "$B/node_modules"; cd "$B"
pkill -f "http.server 8123" || true; sleep .5; (setsid python3 -m http.server 8123 >/dev/null 2>&1 &); sleep 1
case "$2" in
vorschau) python3 stimmen.py 2>/dev/null; python3 zeit.py; python3 audio.py; python3 baue_html.py; rm -rf t
 python3 film.py test $(python3 -c "
from zeit import SZ
for k,z in enumerate(SZ):
 for c in z['c']:print(f\"{k}:{(c['a']+c['b'])/2:.2f}\")
print(f\"{len(SZ)-1}:{SZ[-1]['d']-.1:.2f}\")") | grep ERR || true
 ffmpeg -y -loglevel error -pattern_type glob -i 't/*.jpg' -vf "scale=216:384,tile=9x4" -frames:v 1 vorschau.png; python3 thumb.py; echo "$B/vorschau.png $B/thumbnail.jpg";;
rendern) rm -f n[0-9]*.mp4; N=$(python3 -c "from zeit import SZ;print(len(SZ))"); A=""; C=""
 for i in $(seq 0 $((N-1))); do [ $((i%2)) = 0 ] && A="$A $i" || C="$C $i"; done
 setsid nohup python3 film.py render $A > r1.log 2>&1 & 
 setsid nohup python3 film.py render $C > r2.log 2>&1 &
 echo "laeuft, etwa 10 Minuten; warten bis $N Dateien n*.mp4 da sind";;
fertig) N=$(python3 -c "from zeit import SZ;print(len(SZ))"); : > l.txt; for i in $(seq 0 $((N-1))); do test -f n$i.mp4; echo "file n$i.mp4" >> l.txt; done
 ffmpeg -y -loglevel error -f concat -i l.txt -c copy all2.mp4; python3 mix.py
 python3 - <<'P'
from zeit import SZ,O
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t*1000)%1000)
n=0;o=''
for k,z in enumerate(SZ):
 for c in z['c']:n+=1;o+=f"{n}\n{f(O[k]+c['a'])} --> {f(O[k]+c['b'])}\n{c['x']}\n\n"
open('untertitel.srt','w').write(o)
P
 ffprobe -v error -show_entries stream=codec_name,width,height,duration -of compact folge.mp4; cp thumbnail.jpg untertitel.srt zeit.json "$F"/; echo "$B/folge.mp4";;
esac
