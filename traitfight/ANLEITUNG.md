# TraitFight: Anleitung
Englischer Kanal, 2D-Comic. Vier Eigenschaften in einer schlimmen, absurden Alltagssituation. Jede Folge ist eine abgeschlossene Story, 61–80 s.

## Figuren (immer gleich, nie umgestalten)
- PANIC (orange): laut, übertreibt, schlechte Ideen. LOGIC (lila, Brille): trocken, tut etwas scheinbar Verrücktes und hat recht. GREED (grün, Zylinder): will aus allem Geld machen. LAZY (blau, Schlafmütze): schläft, ein trockener Satz zur falschen Zeit.
- Kein Schimpfen, keine echte Gewalt, keine Marken, keine bekannten Figuren, keine realen Personen, nichts Politisches.

## Muster jeder Folge (Vorlage: folgen/2027-01-02-1-boot)
1. Erstes Bild seltsam: jemand tut etwas, das keinen Sinn ergibt (LOGIC bohrt ein Loch in ein sinkendes Boot).
2. In den ersten 3 s fragt PANIC genau das, was der Zuschauer denkt («Why are you …?!»). LOGIC: kurze, ruhige Antwort ohne Erklärung.
3. Alle 2–3 s etwas Neues: neues Problem, Requisit, Witz, Kamerawechsel. 30–36 kurze Zeilen (höchstens 9 Wörter).
4. In der Mitte ein Hinweis, den man erst im Rückblick versteht. Dazu ein falscher Alarm.
5. Auflösung bei ca. 60–65 %: das Umfeld wird enthüllt und alles ergibt Sinn. Stempel WINNER.
6. Danach noch ein Dreh: eine frühere Kleinigkeit rächt sich (GREED hat den Stein unter dem Rad genommen). Stempel WINNER: NOBODY oder jemand Unerwartetes.
7. Letzte Zeile hat die id `cta`: «Which one are you? Comment, and follow for the next fight!»
- Thema: etwas, das jeder kennt (Lift, Backofen, Zelt, Achterbahn, Schulbus, Waschmaschine, Flugzeug, Supermarkt, Schneemann, Aufzug …). Titel einfach: «WHO …?». Nicht wiederholen: Themenliste in IDEEN.md.
- Die drei Folgen eines Tages haben drei verschiedene Orte und Auflösungen. Die Kulisse wechselt auch optisch (Farben, Tageszeit, Aufbau).

## Ablauf
1. `bash werkzeug/setup.sh`
2. Ordner `folgen/<Datum>-<Nr>-<name>/` mit `skript.json` (Aufbau wie Vorlage) und `szene.js`.
3. `werkzeug/bau.sh <ordner> stimmen` (Länge muss 61–80 s sein; lange Läufe im Hintergrund)
4. `werkzeug/bau.sh <ordner> bilder` → `bau/bogen.png` IMMER ansehen und Fehler beheben (verdeckte Gesichter, abgeschnittene Requisiten, Figuren ausserhalb, Blasen ausserhalb). Danach einzelne Zeitpunkte: `bilder 12.5,30.1`.
5. `werkzeug/bau.sh <ordner> video` → `video.mp4`, `cover.jpg`. Stichprobe aus dem fertigen Video ansehen.
6. `angaben.json` (titel, youtube, instagram, tags) auf Englisch, wie Vorlage.

## skript.json
`zeilen`: [id, figur, Text in der Blase (| = neue Zeile, max. 2), gesprochener Text, Pause davor in s, Kamera]. Kamera: w = alle, c = nah auf Sprecher, r = fern (Enthüllung).
`musik`: [Stimmung, Start]; Stimmungen: tension, mystery, happy, chase. `stempel`: [Zeit, Dauer, Text, Farbe].
`sfx`: [name, Zeit] oder [name, Start, Ende, Stärke]. Zeit: «id», «id+0.2», «id.end-0.1», Sekunden oder ENDE.
Kurz: crack boom thunder splash whoosh pop ding coins sparkle boing fail hit stamp slam knock. beep shutter. Mit Dauer: growl zip printer drill rain wind drain roll creak alarm engine tick.

## szene.js
Setzt `window.EP = { weit, fern, nah, stempelY, ort(n,t), ruckeln(t), himmel(t), welt(t), vorne?(t), kamera?(t,c) }`. Leinwand 1080×1920, Ursprung oben links.
- `ort(figur,t)` → {x, y (Füsse), h (Höhe bis über das Namensschild)}; davon hängen Kamera und Sprechblase ab.
- Figuren zeichnen: `g.save();g.translate(x,y);FACE.PANIC(t, laut('PANIC',t), blick);g.restore()`. FACE.LOGIC(t,mund,blickX,blickY,lid), FACE.GREED(t,mund,blickX), FACE.LAZY(t,mund,wach 0..1). Arme mit `limb(x1,y1,cx,cy,x2,y2,COL.X[1])` und `hand(x,y,COL.X[0])`. Namensschild `tag(name,x,y)`.
- Zeit: `an(id)`, `en(id)`, `wer(t)`, `keys(t,[[t,v],…])`, `ss(a,b,t)`, `puls(t,t0,d)`, `wurf(...)`. Formen: `P(pfad,farbe,linie)`, `ell`, `rr`, `txt`, `drop`, `cloud`, `sky`, `eye`, `mouth`.
- Figuren nebeneinander bei x ca. 195, 405, 665, 895. Füsse ca. y 1615. Oben (y < 480) bleibt für Titel frei, unten (y > 1650) für die Bedienung der App möglichst nichts Wichtiges.
