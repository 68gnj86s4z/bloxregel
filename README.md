# BloxRegel

Animierte Block-Storys: eine Welt, eine seltsame Regel.

- `folgen/` – Skript, Timing, Untertitel, Thumbnail und Upload-Angaben je Folge
- `werkzeug/` – erzeugt Stimmen, 3D-Animation, Musik und Schnitt
- Branch `videos` – fertige Videodateien (wird überschrieben)

## Ablauf einer Folge
1. `werkzeug/setup.sh` einmal ausführen
2. Szenen in `film2.html` und Zeilen in `skript.py` schreiben
3. `python3 stimmen.py` – jede Zeile wird mehrfach erzeugt, per Spracherkennung geprüft, die klarste gewinnt
4. `python3 zeit.py` – Timing aus den Stimmen; die Animation passt sich an
5. `python3 audio2.py` – Musik und Effekte
6. `python3 -m http.server 8123 &`, dann `python3 film2.py test 0:1.5 ...` (Bilder prüfen), dann `python3 film2.py render 0 1 2 3 4 5 6`
7. Szenen `n*.mp4` mit ffmpeg zu `all2.mp4` verbinden, `python3 mix2.py`

## Regeln für die Serie
- Deutsch, junge und natürliche Stimmen, über 60 Sekunden, offenes Ende
- Nur Gratis-Werkzeuge
- Eigene Blockfiguren, keine Marken oder bekannten Figuren
- Stimmen: Zero = 5, Mia = 1, Bürgermeister = 6 (Supertonic 3)
