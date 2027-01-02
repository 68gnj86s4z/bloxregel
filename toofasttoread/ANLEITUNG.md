# TooFastToRead: Anleitung
Lesetest mit Rätsel. Pro Tag drei VERSCHIEDENE kleine Rätsel in drei Stufen: Nr. 1 EASY (wpm 160–360, denkzeit 2.4, farbe #1fb47a), Nr. 2 HARD (260–520, 3.15, #ff8a1f), Nr. 3 IMPOSSIBLE (400–900, 3.65, #c43bff).
Nur `folge.json` und `angaben.json` schreiben; Vorlagen: folgen/2027-01-03-1-cake, -2-roof, -3-bed. Figur, Farben und Aufbau nie ändern.
- `titel`: [Rätsel als einfache Frage, max. 24 Zeichen, «READ FAST. …»]. `hakenbild`: seltsames erstes Bild aus Emojis ([Emoji, x, y, Grösse, Drehung], Mitte 0/0, Bereich ±380), `beine:1` lässt es rennen, `augen` gibt ihm Augen.
- `verdacht`: 3 Möglichkeiten mit Emoji; zwei fallen durch `raus` (0, 1 oder 2) in Runde 2 bis 5 weg, `sieger` leuchtet in Runde 6.
- 6 `runden`: `satz` 11–13 einfache Wörter, die zusammen die Geschichte ergeben. `frage` kurz, Antwort steht wörtlich im Satz (`key` klein geschrieben), `antwort` max. 14 Zeichen, `blase` max. 24 Zeichen, `laut` gesprochene Reaktion (Zahlen als Wort). Runde 6 bringt eine überraschende, aber logische Auflösung.
- `hook`: zwei kurze Zeilen [Untertitel, gesprochen]. `schluss`: Frage und Aufruf zum Folgen. `folgen`: Text auf dem Knopf. `ton`: -4 bis 4.
- Länge muss 61–75 s sein, sonst `denkzeit` anpassen. Bei ACHTUNG die Zeile umformulieren.
- Nicht wiederholen: cake (Fisch ass Torte), roof (Lehrer vergass Test), bed (Betten feiern Geburtstag).
