# ChoiceGoneBad: Anleitung
Englischer Kanal. Flache Comicfiguren in einer 3D-Kulisse, Erzähler. Jede Folge: eine Wahl mit zwei Möglichkeiten, die beide einen Haken haben. Abgeschlossene Story, 61–75 s.

## Figuren (nie umgestalten)
- Der Held (`milo`, blaue Haare, rote Jacke): spricht nicht, reagiert nur. Der Showmaster (`host`, Schnurrbart, violettes Jackett): höflich, immer etwas unheimlich, stellt die Wahl. Beide kommen in JEDER Folge vor.
- Nebenfiguren mit demselben Körper: `milo(t,'n',{jacke:[hell,dunkel,muster,streifen,tasche],haar:'#..',haut:'#..',old:1})`.
- Keine Marken, bekannten Figuren oder realen Personen, keine echte Gewalt oder Verletzungen, nichts mit Selbstverletzung, Sexuellem, Politik oder Glücksspiel um echtes Geld.

## Muster jeder Folge (Vorlage: folgen/2027-01-02-1-tuer)
1. Zeile 1 (bis 4 s): die Wahl in einem Satz, schon mit etwas Seltsamem («… or open the door that won't stop knocking»). Erstes Bild seltsam, nicht nur schön. Titel oben in zwei Zeilen.
2. Die offene Frage («who is behind that door?») wird gestellt und erst bei 65–75 % beantwortet.
3. Alle 2–3 s etwas Neues: Hinweis, Problem, Witz, anderer Kamerawinkel. 20–26 kurze Zeilen. Kein Füllmaterial, lieber ein neues Ereignis.
4. Mindestens drei Hinweise, die erst im Rückblick Sinn ergeben. Einer davon führt auf die falsche Fährte.
5. Auflösung: überraschend, aber logisch aus den Hinweisen. Dann ein zweiter kleiner Dreh.
6. Letzte Zeile: Der Showmaster stellt dem ZUSCHAUER die Wahl. Dazu zwei Karten (`wahl`).
- Themen, die jeder kennt (Schule, Lift, Kühlschrank, Handy, Koffer, Kino, Supermarkt, Geburtstag, Spiegel, Bus, Hotel, Zoo …). Einfacher Titel («$1,000,000 or the door?»). Nicht wiederholen: IDEEN.md.
- Die drei Folgen eines Tages spielen an drei verschiedenen Orten mit anderen Farben und anderen Gegenständen. Nicht immer Geld und nicht immer eine Tür.

## Ablauf
1. `bash werkzeug/setup.sh`
2. Ordner `folgen/<Datum>-<Nr>-<name>/` mit `skript.json` und `szene.js` (Vorlage kopieren und umschreiben)
3. `bash werkzeug/bau.sh <ordner> stimmen` (im Hintergrund starten, 2–6 Minuten; Länge 61–75 s; bei ACHTUNG Zeile umformulieren)
4. `bash werkzeug/bau.sh <ordner> bilder` → `bau/bogen.png` IMMER ansehen. Prüfen: Köpfe im Bild, nichts verdeckt das Gesicht, Hände und Gegenstände vollständig, Text lesbar. Einzelne Zeitpunkte: `bilder 12.5,30.1` (danach Bogen wieder ansehen).
5. `bash werkzeug/bau.sh <ordner> video` (im Hintergrund, 6–10 Minuten) → `video.mp4`, `cover.jpg`. Stichprobe ansehen.
6. `angaben.json` (titel, youtube, instagram, tags) auf Englisch wie Vorlage. YouTube-Text ohne Uhrzeit.

## skript.json
`titel`: [Zeile 1, Zeile 2], `pille`: "", `nachlauf`: ca. 1.7.
`zeilen`: [id, Stimme, Untertitel, gesprochener Text, Pause davor in s, "w"]. Stimmen: ERZ (Erzähler), HOST, OLD (alter Mann), FRAU, KIND. Gesprochener Text ohne GROSSBUCHSTABEN, «...» für Pausen; im Untertitel dürfen wichtige Wörter gross sein. Satzzeichen trennen die Untertitel.
`musik`: [Stimmung, Start]: schleichen, eile, jagd, froh, lustig, stille, dunkel.
`sfx`: [Name, Zeit] oder [Name, Start, Ende]. Zeit: «id», «id+0.2», «id.end-0.1» oder Sekunden.
- einzeln: klopf klopfnah wusch pop glanz wumm schlag glocke telefon schrei schnapp papier quietsch tuerauf tuerzu platsch muenzen klirr summer richtig
- mit Ende: tick tickschnell spannung lauf wind regen motor herz
Bei jedem Schnitt kommt von selbst ein leises Wusch.

## szene.js
Zuerst die Kulisse bauen, dann `const EP={…}`.
- Kulisse: `raum({wand:tapete(grund,streifen1,streifen2,muster), boden:dielen(hell,dunkel,anzahl), sockel:dielen(..)|true (kein Sockel), balken:false, decke:'#', leiste:'#', teppich:teppich(grund,rand,hell,dunkel)|false, haupt:'#Lichtfarbe', himmel:'#', erde:'#', hell:0.75, stark:75})` oder `draussen({oben,unten,boden|bodenbild,kacheln,…})`. Rückwand bei z=-3, Figuren meist z -2 bis 0.6, Kamera bei z 2 bis 4.
- Teile: `tuer(x,{bild:tuerbild(..),rahmen,glanz})` mit .offen(0..1), .ruckeln(stärke,t); `podest(x,z,{geld:false,farbe,rand})`; `lampe(x,z,farbe)`; `bild(x,y,zeichne,w,h)`; `hostbild`; `box(w,h,d,M({color}),x,y,z)`, `zyl(r1,r2,h,…)`, `kugel(r,…)`, `gruppe(x,y,z)`; eigene Texturen `mk(w,h,()=>…)` mit `M({map:tex(..)})`; `strahler(farbe,stärke,von,nach,winkel)`.
- Gemalte Dinge: `ding(w,h,H,x,y,z,()=>…)` (Ursprung unten Mitte, H Meter hoch, bleibt stehen und ist immer sichtbar). Eigene Figur: `const x=figur(760,1180,2.5)` und in `spiel` mit `zeig(x,posX,posZ,()=>…)` zeichnen.
- `EP.shots`: [Zeit, Name], nach Zeit sortiert, alle 1.2–3 s ein neuer. Jeder Name steht in `kameras` ([Ort, Blickpunkt, Ort am Ende, Blickpunkt am Ende]) oder in `flach` (Zeichnung über die ganze Leinwand 1080×1920). Gleichzeitig darf kein Name doppelt definiert sein.
- `EP.spiel(f,u,k,t)`: f = Shot, u = Sekunden im Shot, k = 0..1, t = Gesamtzeit. Figuren sind in jedem Bild zuerst unsichtbar: `zeig(mi,x,z,()=>milo(t,stimmung,optionen))`, `zeig(ho,x,z,()=>host(t,mund('id1','id2'),blinzeln))`. Rückgabe `{wackeln:0..1, licht:0..1}`.
  milo: stimmung 'n' oder 'panic'; optionen lx (Blick -1..1), pt:1 (zeigt nach rechts), lauf:1, arme:[[x,y],[x,y]] (Hände links/rechts, Füsse bei 0, Kopf ca. -690), talk:0..1. Der Figur etwas in die Hand geben: nach `milo(..)` an der Handposition zeichnen.
- `EP.ueber(f,u,t)`: Schriften über dem Bild. `knall(text, sekundenSeitBeginn, x, y, px, farbe)` bleibt leer, solange die Sekunden negativ sind.
- `EP.uhr` (optional): {von:60, ab, zehn, null, aus, nicht:[shots]}. `EP.wahl`: {a,b,ab}. `EP.titel`, `EP.titelBis`.
- Hilfen: `an(id)`, `en(id)`, `zeiten('klopf')` (Zeitpunkte aus sfx), `ss(a,b,t)` weicher Übergang, `back`, `rnd(i)`, `S`=sin, `P(pfad,farbe,linie)`, `ell`, `rr`, `txt(text,x,y,px,farbe,rand)`, `strahlen(farbe)`, `zettel(w,h)`, `augen(u)` (alles dunkel, nur Augen).
- Gute Kamera: Kopf des Helden bei y 1.6–1.9. Nah: Abstand ca. 2.5, halbnah 3.5. Der Showmaster steht bei x -1.12, z -1.9 gut. Oben (y<480) ist Platz für Titel und Uhr, Untertitel bei y 1335, Karten bei y 1520.
