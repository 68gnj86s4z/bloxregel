# (Szene, Sprecher, Untertitel, gesprochener Text, Anker[(Anteil der Zeile, Animationszeit)], Pause davor)
S=[
(0,'Z','In dieser Welt haben mich alle vergessen.',None,[(0,.1),(1,2.5)],.05),
(0,'Z','12.846 Menschen.','Zwölftausend achthundert sechsundvierzig Menschen.',[(0,2.8),(1,5.2)],.25),
(0,'Z','Sogar Mia, meine beste Freundin.',None,[(0,5.6),(1,7.9)],.35),
(1,'Z','Da nahm jemand meine Hand. Nova.',None,[(0,.1),(1,2.7)],.5),
(1,'Z','Und ich verstand endlich ihre Zahl.',None,[(0,3.1),(1,5.3)],.3),
(1,'N','„Minus eins heisst: Ich vergesse dich nicht. Auch wenn es alle tun.“','Minus eins heisst: Ich vergesse dich nicht. Auch wenn es alle tun.',[(0,5.7),(1,9.6)],.35),
(2,'Z','Sie nahm meine alte Laterne und klopfte an jede Tür.',None,[(0,.1),(1,3.4)],.35),
(2,'N','„Wisst ihr noch? Die Nacht ohne Strom?“','Wisst ihr noch? Die Nacht ohne Strom?',[(0,3.8),(1,6.6)],.3),
(2,'N','„Da kam einer mit Licht. Zu jedem von euch!“','Da kam einer mit Licht. Zu jedem von euch!',[(0,7.0),(1,10.0)],.3),
(3,'Z','Und plötzlich erinnerten sie sich.',None,[(0,.1),(1,1.3)],.35),
(3,'Z','Erst einer. Dann zehn. Dann alle.',None,[(0,1.45),(1,2.5)],.25),
(3,'Z','Wer sich erinnert, nimmt seine Zahl zurück.',None,[(0,2.7),(1,5.5)],.3),
(3,'Z','Sogar der Bürgermeister.',None,[(0,5.9),(1,7.4)],.3),
(3,'B','„Die 9.999 gehören mir. Danke, Junge.“','Die neuntausendneunhundertneunundneunzig gehören mir. Danke, Junge.',[(0,7.8),(1,11.0)],.3),
(3,'Z','Am Ende blieb nur eine Zahl übrig. 57.','Am Ende blieb nur eine Zahl übrig. Siebenundfünfzig.',[(0,11.4),(.62,13.2),(1,14.3)],.35),
(3,'Z','Nur Mia erkannte mich noch nicht.',None,[(0,14.6),(1,15.9)],.35),
(4,'Z','Nova gab ihr die dunkle Laterne.',None,[(0,.1),(1,2.5)],.4),
(4,'Z','Mia zündete sie an. Und sah mich lange an.',None,[(0,2.9),(.45,4.2),(1,6.2)],.35),
(4,'M','„Zero?“','Zero?',[(0,7.0),(1,7.7)],.9),
(4,'M','„Du bist der Junge, neben dem keiner sitzen wollte.“','Du bist der Junge, neben dem keiner sitzen wollte.',[(0,8.3),(1,10.9)],.6),
(4,'M','„Nur ich. Dich vergesse ich nie wieder!“','Nur ich. Dich vergesse ich nie wieder!',[(0,11.3),(1,13.9)],.35),
(5,'Z','Meine Zahl ist wieder null.',None,[(0,.1),(1,2.0)],.5),
(5,'Z','Und die von Nova auch.',None,[(0,2.4),(.7,3.3),(1,4.0)],.3),
(5,'Z','Denn keiner ist vergessen, solange jemand seine Geschichte erzählt.',None,[(0,4.5),(1,9.2)],.45),
(5,'Z','Wen vergisst du nie? Schreib es in die Kommentare!',None,[(0,10.2),(1,13.2)],.9),
(5,'Z','Like und folge für die nächste Welt morgen!','Like das Video und folge für die nächste Welt morgen!',[(0,13.4),(1,16.0)],.15)]
ALT_ENDE=[8.5,10.2,10.6,16.5,14.9,16.6];AUSKLANG=[.5,.6,.6,.6,1.0,.6]
# Musik je Szene: normal, still, spannend, hell
MUSIK=['still','still','normal','spannend','still','hell']
# Geräusche: (Szene, Animationszeit, Art[, Endzeit])
SFX=[(0,.1,'regen',8.4),(0,.15,'boom'),(0,2.9,'zaehlen',4.9),(0,5.0,'boom'),(0,5.5,'whoosh'),(0,7.3,'tuer'),(1,.1,'regen',10.1),(1,.2,'schritte',1.8),(1,3.0,'whoosh'),(1,5.6,'glocken'),
(2,.1,'regen',6.8),(2,1.6,'klopfen'),(2,2.7,'whoosh'),(2,3.7,'whoosh'),(2,6.9,'glocken'),(2,7.0,'schritte',10.2),(3,.4,'glocken'),(3,2.6,'whoosh'),(3,3.0,'zaehlen',5.5),(3,5.8,'whoosh'),(3,5.9,'schritte',7.4),(3,9.0,'zaehlen',10.2),(3,10.2,'boom'),(3,11.3,'whoosh'),(3,13.2,'boom'),
(4,1.8,'whoosh'),(4,4.2,'glocken'),(4,7.8,'whoosh'),(4,12.5,'glocken'),(5,.1,'jubel',2.2),(5,2.3,'whoosh'),(5,3.3,'glocken'),(5,4.4,'whoosh'),(5,4.5,'jubel',9.5),(5,10.1,'glocken')]
