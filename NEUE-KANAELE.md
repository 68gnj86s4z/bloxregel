# Neue Kanäle: Regeln und Vorrat (vor jedem Lauf lesen)
Entscheid Tymon 2.1.2027: jeder Kanal täglich 3 Videos, auf Instagram um 12, 16 und 19 Uhr, auf YouTube vor 12 Uhr. Alles selbständig, nur Gratis-Werkzeuge, sparsam mit dem Kontingent, nichts darf ausfallen. Darum auf VORRAT bauen (Ziel: 3 Tage voraus, OneCutToDust 7). Nicht speziell für Kinder. Englisch.

## Pflichtkriterien für JEDES Video
1. Das erste Bild ist seltsam, man fragt sich sofort «Was ist das?». Titel gross und einfach.
2. Der Anfang löst eine offene Frage aus («Warum?», «Wer war es?»), die Antwort kommt erst spät.
3. Alle 2 bis 3 Sekunden etwas Neues, kein Füllmaterial.
4. Ein Thema, das jeder kennt.
5. Am Schluss IMMER ein klarer Grund zum Folgen und eine Frage für die Kommentare, im Bild und im Text.
6. 61 bis 75 s (OneCutToDust: höchstens 30 s).
7. Alles selbst erfunden: keine Marken, bekannten Figuren oder realen Personen, keine Verletzungen, nichts Sexuelles, keine Selbstverletzung, keine Politik.

## Ablauf (im Hauptordner)
`bash gemeinsam/setup.sh && (cd gemeinsam && npm i)`, dann je Folge in `<kanal>/folgen/<datum>-<nr>-<name>/`:
`bash gemeinsam/bau.sh <kanal> <ordner> stimmen` → `bilder` (bau/bogen.png IMMER ansehen) → `video`, dazu `angaben.json` (titel, youtube, instagram, tags).
Danach `bash gemeinsam/hochladen.sh <kanal> <datum> <ordner1> <ordner2> <ordner3>` (je Tag einzeln; frühere und spätere Tage bleiben auf dem Branch), `python3 gemeinsam/eintragen.py <kanal> <ordner…>`, committen, `git pull --rebase`, auf main pushen (nie force).
Vorrat ansehen: `python3 gemeinsam/eintragen.py stand`.

| Kanal | Stand | Anleitung |
|---|---|---|
| TooFastToRead | läuft ab 3.1.2027 | toofasttoread/ANLEITUNG.md |
| OneCutToDust | läuft ab 3.1.2027 | onecuttodust/ANLEITUNG.md |
| BothMindset | läuft ab 3.1.2027 | bothmindset/ANLEITUNG.md |
| DoomPercent | läuft ab 3.1.2027 | doompercent/ANLEITUNG.md |
| BrainWhatWhy | läuft ab 3.1.2027 | brainwhatwhy/ANLEITUNG.md |
| ClimbOrCave | läuft ab 3.1.2027 | climborcave/ANLEITUNG.md |
