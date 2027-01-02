# Eine Folge bauen

Ordner `folgen/<nr>-<name>/` mit `skript.py`, `szenen.js`, `angaben.json`. Vorlage: `folgen/02-nova/`. Immer zuerst dort nachsehen.

    werkzeug/setup.sh                                  # einmal pro Umgebung
    werkzeug/bau.sh folgen/02-nova vorschau            # Stimmen, Timing, Ton, Testbilder, Thumbnail (im Hintergrund starten, dauert Minuten)
    werkzeug/bau.sh folgen/02-nova rendern             # startet zwei Prozesse, etwa 10 Minuten
    werkzeug/bau.sh folgen/02-nova fertig              # Schnitt, Mischung, Untertitel -> bau_<ordner>/folge.mp4

## skript.py
- `S`: (Szene, Sprecher, Untertitel, Sprechtext oder None, Anker, Pause davor). Anker = [(Anteil der Zeile, Animationszeit)], streng steigend innerhalb der Szene. Dadurch folgt das Bild der Stimme.
- Zahlen im Sprechtext ausschreiben. Zitate im Untertitel mit „ “, im Sprechtext ohne.
- `ALT_ENDE` = Animationszeit am Szenenende, `AUSKLANG` = Pause nach der letzten Zeile in Sekunden.
- `MUSIK` je Szene: normal, still, spannend, hell. `SFX`: whoosh, boom, glocken, schritte, zaehlen, klopfen, tuer, donner, regen, wind, jubel.
- Sprecher: Z (junger Erzähler), M (junge Frau), B (tiefer Bösewicht), N (Kind, hell). Weitere Stimmen in `stimmen.py` unter `R` (Supertonic 0–4 weiblich, 5–9 männlich).
- Gesamtlänge über 60 Sekunden (`zeit.py` gibt sie als letzten Wert aus), etwa 23–27 kurze Zeilen.

- Einfacher Weg (ab 2.1.2027, Vorlage `folgen/2027-01-02-schlange-1/`): `ALT_ENDE=None` und leere Anker `[]`. Dann ist Animationszeit = echte Zeit, und `SFX` darf statt einer Zeit `(Zeile, Versatz)` verwenden; `(-1,0)` ist das Szenenende. In `szenen.js` liefert `L(szene,zeile,versatz)` den Zeilenanfang und `TK(szene,zeile,t)`, ob die Zeile gerade gesprochen wird.
- Weitere Stimmen: O (Oma), X (Mann), A (alter Mann). 32 bis 34 Zeilen ergeben etwa 62 bis 65 Sekunden.

## kulisse.js (freiwillig)
Liegt im Ordner eine `kulisse.js`, wird sie vor `szenen.js` gesetzt. Für Teil 2 und 3 einen Link auf die Datei von Teil 1 anlegen. Gute Bausteine zum Wiederverwenden: `volk` (viele einfache Figuren auf einmal), `zeichen`/`puls` (Zeichen springt auf), `traene`, `nebel`.

## szenen.js
- `SC` = Liste: `{s:[Kameras],parts:[[ab,()=>{Aufbau;return t=>{Animation}}]],fx:[[Zeit,Stärke]],cta:Zeit}`; Kamera: [ab, Position, Blickpunkt, Position2, Blickpunkt2, Winkel].
- `hero({x,y,z,r,s,f,shirt,pants,hair,skin,long,hat,sash,n,ns,L,R,sit,hold})`, `live(figur,t,{walk,f,talk,laugh,jump,arms,nod,turn,y})`. Gesichter: smile, sad, shock, laugh, smug, flat.
- Kulissen: `world, ground, city, house, tree, ward, sign, box, plight, lantern`. `n` ist das Schild über dem Kopf, geht auch mit Wörtern oder Symbolen.
- Hochformat ist schmal: bei Winkel 45 ist die Breite etwa 0,46 × Abstand. Figuren sind 4 breit und 5,3 hoch, das Schild sitzt bei 6,2. Untertitel liegen bei 72 % der Höhe, Gesichter darüber halten.
- `cta` nur in der letzten Szene jedes Teils: zeigt «ZeroRulo», Liken, Kommentar, Folgen.
- `THUMB={oben,unten,bau(big)}`; Text unten «Teil 1», «Teil 2», «Teil 3».

## Qualitätsprüfung (Pflicht)
Vorschaubild ansehen: Köpfe und Schilder nicht abgeschnitten, nichts überstrahlt, Untertitel nicht über Gesichtern. Spracherkennung in der Ausgabe von `stimmen.py`: alles unter 0,9 umformulieren.

## Regeln
Eigene Figuren und Geschichten, keine Marken, keine realen Personen, keine kopierten Storys. Keine Gewalt, Selbstverletzung, sexuellen Inhalte oder Beleidigungen. Jede Story mit eigener Regel, eigener Kulisse und eigener Farbe, damit sich die Videos nicht gleichen. Nur Gratis-Werkzeuge. Bereits benutzte Regeln stehen in `folgen/IDEEN.md`.
