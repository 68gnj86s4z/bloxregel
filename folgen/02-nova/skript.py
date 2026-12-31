# (Szene, Sprecher, Untertitel, gesprochener Text, Anker[(Anteil der Zeile, Animationszeit)], Pause davor)
S=[
(0,'Z','In dieser Welt wurde ein Baby mit minus eins geboren.',None,[(0,.1),(1,2.9)],.1),
(0,'Z','So eine Zahl hatte noch nie jemand gesehen.',None,[(0,3.2),(1,5.3)],.25),
(0,'Z','Alle rannten weg. Nur ich nicht.',None,[(0,5.6),(1,7.9)],.3),
(1,'Z','Ich nannte sie Nova.',None,[(0,.1),(1,1.5)],.3),
(1,'Z','Eines Tages berührte sie die Hand von Mia.',None,[(0,1.9),(1,4.4)],.3),
(1,'Z','Und aus 57 wurde 56!','Und aus siebenundfünfzig wurde sechsundfünfzig!',[(0,4.8),(.7,6.2),(1,7.2)],.3),
(1,'M','„Zero! Jemand erinnert sich wieder an mich!“','Zero! Jemand erinnert sich wieder an mich!',[(0,7.8),(1,10.2)],.3),
(2,'Z','Am nächsten Morgen stand die ganze Stadt vor unserer Tür.',None,[(0,.1),(1,2.9)],.35),
(2,'Z','Jeder wollte, dass Nova ihn berührt.',None,[(0,3.2),(1,5.2)],.25),
(2,'Z','Und jede Zahl fiel.',None,[(0,5.6),(1,7.2)],.3),
(3,'Z','Dann kam er zurück. Der Bürgermeister.',None,[(0,.1),(1,2.9)],.5),
(3,'B','„Neuntausend! Nimm sie alle weg! Alle!“','Neuntausend! Nimm sie alle weg! Alle!',[(0,3.3),(1,6.0)],.3),
(3,'Z','Nova berührte ihn. Und seine Zahl fiel auf null.',None,[(0,6.5),(.4,7.6),(1,9.6)],.35),
(4,'Z','Alle haben gejubelt. Nur Nova hat geweint.',None,[(0,.1),(1,3.1)],.35),
(4,'Z','Sie zeigte auf meinen Kopf.',None,[(0,3.4),(1,5.2)],.4),
(4,'Z','Meine Null war weg!',None,[(0,5.6),(1,7.2)],.45),
(4,'Z','Die Zahlen verschwinden nicht. Sie wandern.',None,[(0,7.6),(1,10.5)],.45),
(4,'Z','Und zwar alle zu mir.',None,[(0,10.8),(1,12.5)],.3),
(5,'Z','Auf einmal erkannte mich keiner mehr.',None,[(0,.1),(1,2.6)],.35),
(5,'Z','Sogar meine Statue hatte kein Gesicht mehr.',None,[(0,2.95),(1,5.6)],.35),
(5,'Z','Also rannte ich zu der Einzigen, die mich nie vergisst.',None,[(0,5.9),(1,8.8)],.35),
(6,'Z','Mia! Ich bin es! Zero!',None,[(0,.2),(1,2.5)],.5),
(6,'M','„Entschuldigung. Kennen wir uns?“','Entschuldigung. Kennen wir uns?',[(0,3.2),(1,5.6)],.8),
(6,'Z','Wie erinnert sich Mia? Schreib es in die Kommentare!',None,[(0,8.2),(1,10.9)],1.6),
(6,'Z','Like und folge für Teil 3!','Like das Video und folge für Teil drei!',[(0,11.1),(1,12.9)],.15)]
ALT_ENDE=[8.6,10.7,8.0,10.4,13.2,9.3,13.4];AUSKLANG=[.45,.4,.55,.6,.6,.35,.6]
# Musik je Szene: normal, still, spannend, hell
MUSIK=['still','normal','normal','spannend','spannend','spannend','still']
# Geräusche: (Szene, Animationszeit, Art[, Endzeit])
SFX=[(0,.15,'boom'),(0,3.15,'whoosh'),(0,5.8,'schritte',7.6),(1,1.8,'whoosh'),(1,4.7,'whoosh'),(1,6.2,'glocken'),(1,7.7,'whoosh'),(2,.1,'jubel',3),(2,3.1,'whoosh'),(2,3.8,'zaehlen',7.4),(2,5.5,'whoosh'),
(3,.1,'schritte',2.8),(3,.1,'boom'),(3,3.1,'whoosh'),(3,6.3,'whoosh'),(3,7.6,'zaehlen',9.5),(3,9.6,'boom'),(4,.1,'jubel',3.2),(4,3.3,'whoosh'),(4,5.5,'boom'),(4,7.5,'whoosh'),(4,7.8,'zaehlen',12.4),(4,10.7,'whoosh'),(4,12.4,'boom'),
(5,.1,'wind',9.2),(5,2.8,'whoosh'),(5,5.8,'whoosh'),(5,5.9,'schritte',9),(6,.1,'regen',13.2),(6,.25,'klopfen'),(6,3.0,'whoosh'),(6,5.65,'boom'),(6,8.1,'glocken')]
