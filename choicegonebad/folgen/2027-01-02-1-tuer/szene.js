// Folge 1: eine Million oder die Tuer, an der es klopft. VORLAGE fuer alle weiteren Folgen.
raum();lampe();podest(-2.3,-1.6);const T1=tuer(2.35);bild(0,3,hostbild);const alt=figur(760,1180,2.5);
const notiz=ding(512,360,.66,2.35,.03,-2.1,()=>{g.fillStyle='#fdf6dd';g.fillRect(-256,-360,512,374);g.fillStyle='#2b2140';for(let i=0;i<4;i++)g.fillRect(-206,-300+i*70,330+rnd(i)*80,16)});notiz.geometry.translate(0,-.33,0);notiz.rotation.x=-PI/2;
const KN=zeiten('klopf','klopfnah'),h=an('hook');
const schein=(panik,t)=>{g.fillStyle='#8fd99a';g.fillRect(0,0,900,420);P(()=>g.rect(22,22,856,376),null,16,'#2f7d45');P(ell(450,210,172,172),'#dcf7d6',13,'#2f7d45');g.save();g.beginPath();g.ellipse(450,210,164,164,0,0,7);g.clip();g.translate(450,560);g.scale(.52,.52);milo(t,panik?'panic':'n',{});g.restore();for(const[x,y]of[[105,100],[795,100],[105,320],[795,320]])txt('100',x,y,74,'#2f7d45',null);P(()=>g.rect(0,0,900,420),null,14)};
const EP={titel:[['$1,000,000','#6fe08a'],['OR THE DOOR?','#fff']],titelBis:an('easy')-.2,
 uhr:{von:60,ab:an('sixty'),zehn:an('ten'),null:an('dark')+1.6,aus:an('run')-.1,nicht:['zettel','schein','scheine']},
 wahl:{a:'MONEY',b:'DOOR',ab:an('next')+1.15},
 shots:[[0,'hook1'],[h+.97,'geld'],[h+1.95,'tuer'],[an('easy')-.1,'gang'],[an('loud')-.08,'griff'],[an('loud')+1,'tuer'],[an('sixty')-.1,'host'],[an('ask')-.1,'frage'],[an('meet')-.1,'host'],[an('help')-.1,'nah'],[an('call')-.1,'anruf'],[an('call')+1.45,'tuer'],[an('note')-.3,'spalt'],[an('says')-.1,'zettel'],[an('hand')-.08,'nah'],[an('look')-.1,'stapel'],[an('face')-.1,'schein'],[an('scream')-.06,'scheine'],[an('ten')-.1,'hostN'],[an('dark')-.05,'dunkel'],[an('run')-.1,'lauf'],[an('run')+1.15,'auf'],[an('fin')-.1,'alt'],[an('what')-.1,'beide'],[an('leave')-.1,'alt'],[an('truth')-.1,'stapel'],[an('out')-.1,'weg'],[an('out')+1.45,'hostN'],[an('next')-.05,'schluss']],
 // Kamera: [Ort, Blickpunkt, Ort am Ende, Blickpunkt am Ende]
 kameras:{hook1:[[-.25,1.75,3.1],[.02,1.72,.5],[.1,1.62,3.7],[0,1.5,0]],geld:[[-1.2,1.75,2.2],[-2.3,1.5,-1.6],[-1.7,1.65,1.2],[-2.3,1.45,-1.6]],tuer:[[1.3,1.6,2.2],[2.35,1.65,-2.8],[2.0,1.45,.9],[2.35,1.5,-2.8]],gang:[[.9,1.9,4.3],[-.9,1.3,-.6],[.2,1.8,3.7],[-1.5,1.35,-.9]],griff:[[-.5,1.9,2.3],[-1.75,1.5,-1.2],[-.7,1.85,1.9],[-1.8,1.5,-1.2]],host:[[-.9,1.8,1.2],[-1.12,1.75,-1.9],[-.98,1.9,.75],[-1.12,1.86,-1.9]],hostN:[[-.9,1.95,.5],[-1.12,1.95,-1.9],[-1.0,2.02,.1],[-1.12,2.02,-1.9]],schluss:[[-.98,1.98,.7],[-1.12,1.95,-1.9],[-1.08,2.1,-.35],[-1.12,2.08,-1.9]],frage:[[-.5,1.8,3.6],[.2,1.6,.2],[-.2,1.8,3.2],[.15,1.66,.2]],anruf:[[.25,1.75,3.7],[.12,1.55,.5],[.2,1.8,3.2],[.12,1.68,.5]],nah:[[.1,1.8,2.7],[0,1.82,.5],[.05,1.82,2.45],[0,1.86,.5]],spalt:[[2.3,.95,.6],[2.35,.35,-2.6],[2.3,1.25,0],[2.35,.1,-2.3]],stapel:[[-1.7,1.9,.9],[-2.3,1.5,-1.6],[-2.1,1.75,-.25],[-2.3,1.5,-1.6]],lauf:[[-.4,1.7,3.6],[1.3,1.4,-1.5],[.6,1.7,2.3],[2.1,1.45,-2.4]],auf:[[1.5,1.6,1.2],[2.35,1.5,-2.8],[1.7,1.65,.5],[2.35,1.55,-2.8]],alt:[[1.9,1.75,.9],[2.3,1.68,-1.9],[2.1,1.85,.55],[2.3,1.8,-1.9]],beide:[[1.1,1.75,2.6],[1.75,1.45,-1.6],[1.25,1.75,2.2],[1.75,1.5,-1.6]],weg:[[.6,1.8,3.2],[1.9,1.4,-2.2],[.9,1.75,2.5],[2.1,1.4,-2.6]]},
 // 3D-Shots: Figuren hinstellen, Requisiten bewegen. f = Shot, u = Sekunden im Shot, k = 0..1, t = Gesamtzeit
 spiel(f,u,k,t){let w=0;for(const q of KN)if(t>=q)w+=Math.exp(-(t-q)*16);w=Math.min(w,1.4);const o=ss(an('run')+1.35,an('run')+1.75,t)*(1-ss(an('out')+1.05,an('out')+1.4,t));T1.offen(o);T1.ruckeln(w,t);
  notiz.visible=f=='spalt';if(f=='spalt')notiz.position.z=-2.95+ss(.35,1.15,u)*.95;
  const M_=(x,z,m,op)=>zeig(mi,x,z,()=>milo(t,m,op||{})),H_=(x=-1.12,z=-1.9)=>zeig(ho,x,z,()=>host(t,mund('sixty','meet','ten','next'),(t%2.9)>2.78)),O_=(x,z,op,c)=>zeig(alt,x,z,()=>milo(t,'n',{old:1,...op}),c);
  if(f=='hook1'){M_(0,.55,'n',{lx:u<.5?-.5:.6});H_()}
  if(f=='gang'){const q=ss(0,.95,k);M_(-1.3*q,.55-1.25*q,'n',{lx:-.9,lauf:q<1});H_(.2,-2.1)}
  if(f=='griff')t>an('loud')+.85?M_(-1.35,-.75,'panic'):M_(-1.35,-.75,'n',{lx:-.9,arme:[[-250-20*S(u*8),-470],[150,-280]]});
  if(f=='host'||f=='hostN'||f=='schluss')H_();
  if(f=='frage'){M_(0,.55,'n',{lx:.9,pt:1});H_(-1.3,-2)}
  if(f=='anruf')zeig(mi,0,.55,()=>{milo(t,'n',{lx:.5,arme:[[-170,-265],[232,-640]]});g.translate(226,-690);g.rotate(.15);P(rr(-30,-66,60,128,14),'#1d1830',9,'#33251f');g.fillStyle='#7fe0ff';g.fillRect(-18,-50,36,84)});
  if(f=='nah')zeig(mi,0,.55,()=>{const z=t>an('hand')-.2;milo(t,z?'panic':'n',{lx:z?0:S(u*3)*.8});if(z){g.translate(0,-330+S(t*40)*4);g.rotate(-.06);P(rr(-130,-90,260,180,8),'#fdf6dd',10,'#33251f');txt("DON'T!",0,0,70,'#c32a2a',null)}});
  if(f=='lauf'){const q=ss(0,1,k);M_(-.4+2*q,.6-2.4*q,'n',{lx:.9,lauf:1,arme:[[-190+S(t*13)*60,-380],[200-S(t*13)*60,-380]]})}
  if(f=='auf'&&o>.15){const q=ss(an('self')+1.2,an('self')+1.9,t);O_(2.35,-2.72,{arme:[[-180,-280],[180,-280]]},new T.Color('#05060a').lerp(new T.Color('#fff4e6'),q))}
  if(f=='alt')O_(2.3,-1.9,{talk:mund('fin','years','leave'),lx:-.4,arme:t<an('years')?[[-230,-760+S(t*18)*26],[230,-760-S(t*18)*26]]:t<an('what')?[[-240,-470+S(t*9)*50],[200,-300]]:[[-170,-300],[290,-560+S(t*14)*24]]});
  if(f=='beide'){M_(1.15,-1.5,'n',{lx:.8});O_(2.25,-1.75,{lx:-.8,arme:[[-180,-280],[180,-280]]})}
  if(f=='weg'){const q=ss(0,1,u/1.25);if(u<1.22)M_(1.3+q,-1.2-1.5*q,'n',{lx:.9,lauf:1});if(u<.95)O_(2.2+.15*ss(0,.6,u),-1.9-.85*ss(0,.7,u),{lx:.3,lauf:1,arme:[[-180,-280],[180,-280]]})}
  return{wackeln:w+(f=='nah'&&t>an('hand')-.2?.3:0),licht:t>an('dark')&&t<an('run')+1.35?.28:1}},
 // Flache Bilder ueber die ganze Leinwand (1080 x 1920, Mitte 540/900)
 flach:{zettel(u){strahlen('#4a2070');g.translate(540,880);g.rotate(-.04);zettel(860,640);knall('DO NOT TAKE',u-.35,0,-120,124,'#1f2a6b',null);knall('THE MONEY!!!',u-.8,0,60,132,'#c32a2a',null)},
  schein(u,t){strahlen('#123d2a');g.translate(540,880);g.rotate(-.06);g.scale(1.06,1.06);g.translate(-450,-210);schein(0,t)},
  scheine(u,t){strahlen('#123d2a');for(let r=0;r<5;r++)for(let c=0;c<2;c++){g.save();g.translate(540+(c-.5)*560+(r%2?40:-40),880+(r-2)*300);g.rotate((rnd(r*2+c)-.5)*.16+S(t*30+r+c)*.015);g.scale(.6,.6);g.translate(-450,-210);schein(1,t+r*.1+c*.3);g.restore()}},
  dunkel(u){augen(u);knall('...',u-2.5,540,1120,180,'#8d88a0')}},
 // Schriften und Effekte ueber dem Bild
 ueber(f,u,t){if(f=='stapel'&&t>an('truth')){const q=ss(an('truth')+1.95,an('truth')+2.12,t),m=150+560*(1-q);g.globalAlpha=ss(an('truth')+1.5,an('truth')+1.8,t);for(const s of[-1,1])P(()=>{g.moveTo(-40,960+s*1400);g.lineTo(-40,960+s*m);for(let z=0;z<7;z++){g.lineTo(z*165+45,960+s*m-s*110);g.lineTo(z*165+125,960+s*m)}g.lineTo(1160,960+s*1400);g.closePath()},'#c9ced9',18);g.globalAlpha=1;knall('TRAP!',t-an('truth')-2.1,540,960,240,'#ff4b3e')}
  for(const q of KN)if(t>=q&&t<q+.3){const z=(t-q)/.3,i=Math.round(q*100),d=f=='tuer'||f=='dunkel';g.save();g.globalAlpha=1-z*z;g.translate(d?540+(rnd(i)-.5)*560:rnd(i)>.5?860:220,d?640+rnd(i+2)*380:600+rnd(i+2)*240);g.rotate((rnd(i+5)-.5)*.6);const y=back(z*2.2)*(d?1:.7);g.scale(y,y);txt('KNOCK!',0,0,100,'#ffd34d',INK,24);g.restore()}
  if(f=='tuer'&&t>an('call')&&t<an('note'))for(let q=0;q<3;q++)knall('RING!',u-.35-q*.42,[340,730,520][q],[560,760,980][q],130,'#7fe0ff');
  if(t<an('fin')-.1)knall('HIMSELF?!',t-an('self')-1.9,540,300,150);if(f=='alt'&&t>an('years')&&t<an('years')+1.3)knall('40 YEARS',t-an('years'),540,300,160)}};
