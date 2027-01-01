// Folge: Das Boot, das gar nicht im Wasser ist
const PX={GREED:195,PANIC:405,LOGIC:665,LAZY:895},FL=1615;
const loch=()=>an('uhoh')-.55,pop=()=>en('three')+.2,licht=()=>an('drive')-1.3,los=()=>an('moving')-.3;
const bohrt=t=>t<an('trust')-.1||t>en('trust')+.1&&t<loch()||t>an('almost')-.3&&t<an('crazy')-.1||t>an('three')-.2&&t<pop();
const level=t=>keys(t,[[0,1540],[loch(),1532],[an('gold'),1520],[an('chin')-.6,1508],[an('chin'),1478],[pop()+.25,1474],[licht()+.3,1625],[licht()+1,1690]]);
const hell=t=>ss(licht(),licht()+.9,t);
const roll=t=>{const u=Math.max(0,t-los());return 30*u*u+40*u};
const hop=(n,t)=>{let h=0;for(const[a,d,H]of[[loch(),.45,80],[an('shark')-.5,.4,70],[pop(),.3,40]])h-=puls(t,a,d)*H*(n=='LOGIC'?.3:1);for(const l of ZN())if(l.who==n)h-=Math.abs(S((t-l.a)*9))*(t>=l.a&&t<l.a+l.d?10:0);if(t>los())h-=Math.abs(S(t*13+PX[n]))*12*cl((t-los())/2);return h};
const nass=t=>1-ss(pop()+.4,licht()+.8,t);
window.EP={
 weit:{x:540,y:1010,z:1.03},fern:{x:490,y:1290,z:.72},nah:{dy:-440,z:1.42,x0:365,x1:715},stempelY:1640,
 ort:(n,t)=>({x:PX[n],y:FL+hop(n,t),h:n=='GREED'?530:n=='LAZY'?455:n=='LOGIC'?455:470}),
 ruckeln:t=>24*Math.exp(-Math.max(0,t-loch())*4)*(t>loch())+10*Math.exp(-Math.max(0,t-pop())*3)*(t>pop())+(t>los()?cl((t-los())/3)*7:0)+(bohrt(t)?2.2:0),
 himmel(t){const h=hell(t);sky(1080,1920);if(h>0){g.globalAlpha=h;const k=g.createLinearGradient(0,0,0,1300);k.addColorStop(0,'#49b4f2');k.addColorStop(1,'#d8f3ff');g.fillStyle=k;g.fillRect(0,0,1080,1920);P(ell(880,330,92,92),'#ffe066',0);g.globalAlpha=1}
  const d=roll(t)*.15;cloud(-150+t*12-d,430,1.5,h>.5?'#ffffffcc':'#1d5570');cloud(560-t*6-d,300,1.6,h>.5?'#ffffffcc':'#1a4d69');
  if(h<1){g.globalAlpha=1-h;g.strokeStyle='#d5f4ff66';g.lineWidth=5;for(let i=0;i<70;i++){const y=((rnd(i)*2100+t*(1900+rnd(i+9)*700))%2100)-100,x=rnd(i+50)*1200-60-y*.06;g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+70);g.stroke()}g.globalAlpha=1}
  const f=t-an('chin')+.85;if(f>0&&f<.5){g.fillStyle=`rgba(255,255,255,${.85*Math.exp(-f*8)})`;g.fillRect(0,0,1080,1920)}},
 welt(t){const h=hell(t),d=roll(t),nx=.055*cl((t-los())/2.2);
  g.save();g.translate(540,1900);g.rotate(nx);g.translate(-540,-1900);
  if(h>0){g.globalAlpha=h;for(let i=-1;i<9;i++){const x=i*1150-d;if(x<-1700||x>2400)continue;const c=['#f7d794','#f8a5c2','#9adcd0','#c9b6f2'][(i+4)%4];
    P(()=>g.rect(x+40,1300,620,660),c,10);P(()=>{g.moveTo(x-10,1310);g.lineTo(x+350,1040);g.lineTo(x+710,1310);g.closePath()},'#c8553d',10);P(rr(x+290,1640,130,320,10),'#7a4a2a',9);for(const w of[100,480]){P(()=>g.rect(x+w,1430,130,130),'#dff4ff',9);ln2(x+w+65,1430,x+w+65,1560);ln2(x+w,1495,x+w+130,1495)}
    P(()=>g.rect(x+850,1560,30,400),'#8a5a33',9);P(ell(x+865,1480,150,150),'#57b957',10);P(ell(x+800,1560,90,80),'#57b957',0)}
   P(()=>g.rect(-3000,1955,8000,1500),'#86cf6a',10);P(()=>g.rect(-3000,2010,8000,190),'#8d93a1',10);g.fillStyle='#fff';for(let i=-4;i<60;i++)g.fillRect(i*260-d-400,2096,130,14);
   for(let i=0;i<8;i++){const x=1420+i*1150-d;P(()=>g.rect(x,1830,16,140),'#8a5a33',7);P(rr(x-44,1780,104,62,26),'#4a7fd4',8)}
   // Katze (= der «Hai»)
   const kx=-72-d;if(kx>-900)katze(kx,1990,t);g.globalAlpha=1}
  // Anhaenger
  if(h>0||1){P(rr(120,1838,860,34,10),'#5b6070',9);P(()=>{g.moveTo(970,1846);g.lineTo(1180,1900);g.lineTo(1180,1926);g.lineTo(970,1872);g.closePath()},'#5b6070',9)}
  const wob=.008*S(t*3)*nass(t)+(t>los()?.012*S(t*17):0)+(t>loch()?.05*Math.exp(-(t-loch())*2)*S((t-loch())*17):0);
  g.save();g.translate(540,1700);g.rotate(wob);g.translate(-540,-1700);boot(t);g.restore();
  for(const x of[380,700]){g.save();g.translate(x,1930);g.rotate(d/72);P(ell(0,0,74,74),'#2b2b38',10);P(ell(0,0,36,36),'#c9cdd8',8);for(let i=0;i<4;i++){const a=i*PI/2;ln2(0,0,Math.cos(a)*34,S(a)*34)}g.restore()}
  const zg=t<an('brick')-.1;if(zg||t<an('brick')+.02){if(t<los()-.5)P(()=>g.rect(782,1958,92,46),'#c8553d',9)}
  // Wasserstrahl aus dem Loch
  const w0=pop()+.1,w1=licht()+1.4;if(t>w0&&t<w1){const a=1-ss(w1-.5,w1,t),wd=44*a;g.fillStyle='#4cc3f0';g.fillRect(540-wd/2+4*S(t*40),1838,wd,170);P(ell(540,2006,60+260*ss(w0,w1,t),20*a+8),'#7fd8f7',0);for(let i=0;i<9;i++){const q=fr2(t*2.2+i/9);g.globalAlpha=1-q;drop(540+(rnd(i)-.5)*300*q,1990-90*S(PI*q),11);g.globalAlpha=1}}
  // Nebel versteckt den Boden
  if(h<1){const sh2=t-an('shark')+.6;if(sh2>0&&h<.5){const fx=1250-sh2*330;P(()=>{g.moveTo(fx-80,1860);g.quadraticCurveTo(fx-10,1700,fx+62,1668);g.quadraticCurveTo(fx+40,1780,fx+84,1860);g.closePath()},'#8d93a8',11)}
   g.globalAlpha=1-h;const of=h*900;for(let i=0;i<13;i++){const s=i<6?-1:1;cloud(-420+i*165+S(t*.8+i)*40+s*of,1875+(i%2)*40+h*200,1.05,i%2?'#ffe3c8':'#fff1e0')}g.fillStyle='#fff1e0';g.fillRect(-900,1915+h*300,3000,1500);g.globalAlpha=1}
  g.restore()}};
const fr2=x=>x-Math.floor(x),ln2=(a,b,c,d,w=7,s=INK)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineWidth=w;g.strokeStyle=s;g.stroke()};
function katze(x,y,t){g.save();g.translate(x,y);g.scale(1.25,1.25);const c='#8d93a8';limb(60,-20,150,-20,140,-110+S(t*3)*20,c,26);P(()=>{g.moveTo(-80,0);g.bezierCurveTo(-90,-150,80,-150,80,0);g.closePath()},c,9);P(()=>{g.moveTo(-78,-190);g.lineTo(-66,-278);g.lineTo(-8,-226);g.lineTo(12,-226);g.lineTo(66,-278);g.lineTo(74,-190);g.closePath()},c,9);P(ell(0,-178,82,66),c,9);eye(-30,-186,17,.5,.1,.5);eye(30,-186,17,.5,.1,.5);P(()=>{g.moveTo(-9,-160);g.lineTo(9,-160);g.lineTo(0,-150);g.closePath()},'#ff8fa3',5);mouth(0,-136,12,4);g.restore();P(rr(x-130,y+22,330,64,32),'#fff',8);txt('NOT A SHARK',x+35,y+56,44,'#5b6070',null)}
function boot(t){const nb=pop();
 P(()=>{g.moveTo(20,1230);g.lineTo(1060,1230);g.lineTo(985,1690);g.lineTo(95,1690);g.closePath()},'#7d4526',0);g.strokeStyle='#5e3119';g.lineWidth=7;for(let y=1310;y<1690;y+=78){g.beginPath();g.moveTo(40,y);g.lineTo(1040,y);g.stroke()}
 const sp=wer(t).who,schau=(n,f=.9)=>cl((PX[sp]-PX[n])/300,-1,1)*f,bw=nass(t),W=(n,a,f)=>S(t*f+PX[n])*a*bw;
 // GREED
 const ring=t>an('vest')-.15&&t<an('chin')-.5,stein=t>an('exp')-.2;g.save();g.translate(PX.GREED,FL-42+W('GREED',4,4)+hop('GREED',t));FACE.GREED(t,laut('GREED',t),sp=='GREED'?.5:schau('GREED'));
 if(ring){const k=back((t-an('vest')+.15)*5);limb(80,-130,120,-180,105,-245,COL.GREED[1]);g.save();g.translate(105,-300);g.scale(k,k);P(ell(0,0,72,72),'#ff6b3d',9);P(ell(0,0,36,36),'#00000000',9);g.fillStyle='#7d4526';g.beginPath();g.arc(0,0,32,0,7);g.fill();for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2+.4);P(()=>g.rect(-13,-70,26,34),'#fff',6);g.restore()}g.restore();hand(105,-240,COL.GREED[0])}
 if(stein){const k=back((t-an('exp')+.2)*5);limb(80,-130,135,-170,110,-262,COL.GREED[1]);g.save();g.translate(112,-300);g.rotate(-.2);g.scale(k,k);P(()=>g.rect(-52,-28,104,56),'#c8553d',9);ln2(-20,-28,-20,28,5);g.restore();hand(110,-258,COL.GREED[0])}g.restore();
 // LAZY
 const wach=t>loch()&&t<an('side')-1||t>an('side')-.1&&!(t>an('tell')-.1&&t<pop()-.2)||t>an('uhoh')-.1&&t<an('gold')+1||t>an('quiet')-.2&&t<en('quiet')+.5;const wk=t>loch()&&wach;g.save();g.translate(PX.LAZY,FL-50+W('LAZY',9,2.4)+hop('LAZY',t));g.rotate(wk?0:.1+.03*S(t*2));FACE.LAZY(t,laut('LAZY',t),wk?(t>an('quiet')-.2&&t<an('crazy')?.52:1):0);g.restore();
 if(!wk)for(let i=0;i<2;i++){const r=fr2(t*.7+i*.5);g.globalAlpha=1-r;txt('Z',PX.LAZY+50+r*40,1165-r*120,44+r*34,'#fff');g.globalAlpha=1}
 // PANIC
 const am=laut('PANIC',t),lf=t>an('spoon')-.25&&t<an('vest')-.3,tug=t>an('crazy')-.1&&t<an('side')-.2;g.save();g.translate(PX.PANIC+S(t*37)*3*(t<licht()||t>los()?1:0),FL-10+W('PANIC',7,13)+hop('PANIC',t));const wv=S(t*24)*26;
 if(lf){const q=fr2(t*1.9),lx=-118+10*S(q*6.28),ly=-215-130*S(PI*q);limb(-84,-130,-160,-150,lx,ly,COL.PANIC[1]);g.save();g.translate(lx,ly-10);g.rotate(-.6+1.3*q);P(rr(-6,-88,12,80,6),'#dfe7ef',6);P(ell(0,-104,20,27),'#dfe7ef',7);g.restore();hand(lx,ly,COL.PANIC[0]);if(q>.5)for(let i=0;i<3;i++)drop(lx-30-(q-.5)*200-i*22,ly-120+(q-.5)**2*700+i*18,10)}
 else{const hi=(t<licht()||t>los())&&!ring&&!stein;limb(-84,-130,-160,-150,-118,hi?-330+wv:-120,COL.PANIC[1]);hand(-118,hi?-330+wv:-120,COL.PANIC[0])}
 FACE.PANIC(t,t>loch()&&t<an('gold')?1:Math.max(am,t>los()+1?.6:.12),sp=='PANIC'?(['shark','down'].includes(wer(t).id)?1:.9):schau('PANIC'));
 if(tug){const x=178+S(t*30)*16;limb(84,-130,135,-110,x,-118,COL.PANIC[1]);hand(x,-118,COL.PANIC[0])}else{const pt=sp=='PANIC'&&['why','shark','knew','parked'].includes(wer(t).id)?1:0;limb(84,-130,135,-110,150,-180+60*pt+S(t*26)*8,COL.PANIC[1]);hand(150,-180+60*pt+S(t*26)*8,COL.PANIC[0])}g.restore();
 // LOGIC mit Bohrer
 const br=bohrt(t),vb=br?S(t*160)*4:tug?S(t*30)*12:0,cool=sp=='LOGIC'||!br,fertig=t>nb;g.save();g.translate(PX.LOGIC,FL-6+hop('LOGIC',t));g.save();g.translate(vb,0);FACE.LOGIC(t,laut('LOGIC',t),sp=='LOGIC'?-.05:cool?schau('LOGIC',.8):0,br&&sp!='LOGIC'?.8:0,.36);g.restore();
 const dy=fertig?-6*ss(nb,nb+.5,t):(br?S(t*50)*2:0)+14,hy=-112+dy;P(rr(-11+vb,hy,22,80,6),'#dfe7ef',8);P(()=>{g.moveTo(-26+vb,-52+dy);g.lineTo(26+vb,-52+dy);g.lineTo(vb,42+dy);g.closePath()},'#f4f8fb',8);const sq=br?fr2(t*9):0;g.lineWidth=8;g.strokeStyle=INK;for(let i=0;i<4;i++){const y=((i/4+sq/4)%1)*80,w2=26*(1-y/94);g.beginPath();g.moveTo(-w2+vb,-52+dy+y);g.lineTo(w2+vb,-44+dy+y);g.stroke()}
 limb(-84,-130,-140,-60,-74+vb,hy+4,COL.LOGIC[1]);limb(84,-130,140,-60,74+vb,hy+4,COL.LOGIC[1]);P(rr(-34+vb,hy-14,68,64,14),'#e8445a',9);P(rr(-96+vb,hy-16,192,34,17),'#ffcf3f',9);hand(-76+vb,hy,COL.LOGIC[0]);hand(76+vb,hy,COL.LOGIC[0]);g.restore();
 // Goldtruhe
 g.save();g.translate(175,1652+W('GREED',5,3));P(rr(-88,-74,176,92,10),'#8a5a33',9);for(let i=0;i<7;i++)P(ell(-66+i*22,-78-(i%2)*14,18,18),'#ffd34d',6);P(rr(-88,-58,176,26,6),'#6e4526',8);P(rr(-16,-50,32,36,6),'#ffd34d',7);g.restore();
 // Wasser
 const wl=level(t);if(wl<1688){g.save();g.beginPath();g.moveTo(40,1100);g.lineTo(1040,1100);g.lineTo(985,1700);g.lineTo(95,1700);g.clip();const yy=x=>wl+S(x*.017+t*6)*9+S(x*.04-t*9)*5;g.fillStyle='#1f9dff55';g.beginPath();g.moveTo(0,1760);for(let x=0;x<=1080;x+=20)g.lineTo(x,yy(x));g.lineTo(1080,1760);g.fill();g.beginPath();for(let x=0;x<=1080;x+=20)g.lineTo(x,yy(x));g.lineWidth=13;g.strokeStyle='#eafcff';g.stroke();
  if(t>nb&&t<licht()+.6){g.lineWidth=9;for(let i=0;i<3;i++){const r=150-((t*190+i*50)%150);g.beginPath();g.ellipse(PX.LOGIC,wl+24,r,r*.2,0,0,7);g.stroke()}}g.restore()}
 if(br)for(let i=0;i<14;i++){const q=fr2(t*2.3+rnd(i)),a=-PI/2+(rnd(i+3)-.5)*2,v=190*(.6+rnd(i+7)),x=PX.LOGIC+Math.cos(a)*v*q,y=Math.min(wl,1560)+S(a)*v*q+300*q*q;g.globalAlpha=1-q*q;if(i%3)drop(x,y,10);else{g.save();g.translate(x,y);g.rotate(q*9);P(()=>g.rect(-13,-6,26,12),'#d98a4b',5);g.restore()}g.globalAlpha=1}
 // Rumpf vorne
 P(()=>{g.moveTo(40,1640);g.quadraticCurveTo(540,1666,1040,1640);g.quadraticCurveTo(1000,1790,880,1838);g.lineTo(200,1838);g.quadraticCurveTo(80,1790,40,1640)},'#c9743a',12);g.save();g.clip();g.fillStyle='#a95a29';g.fillRect(0,1750,1080,160);g.strokeStyle='#8a451d';g.lineWidth=8;for(const y of[1745,1800]){g.beginPath();g.moveTo(0,y-20);g.quadraticCurveTo(540,y+22,1080,y-20);g.stroke()}
 if(t>loch()){const q=cl((t-loch())*5);g.strokeStyle=INK;g.lineWidth=11;for(const s of[[0,0,-40,40,10,80,-50,130],[-40,40,-120,60,-150,110],[10,80,90,95,130,140]]){g.beginPath();for(let i=0;i<s.length*q;i+=2)g.lineTo(PX.LOGIC+s[i],1655+s[i+1]);g.stroke()}}g.restore();
 P(()=>{g.moveTo(25,1628);g.quadraticCurveTo(540,1654,1055,1628);g.lineTo(1048,1660);g.quadraticCurveTo(540,1688,32,1660);g.closePath()},'#f0a057',10);for(const[a,b]of[[-4,40],[1084,1040]]){const m=a<500?1:-1;P(()=>{g.moveTo(a,1215);g.lineTo(a+40*m,1215);g.lineTo(b+36*m,1665);g.lineTo(b,1665);g.closePath()},'#c9743a',10)}
 for(const n in PX)tag(n,PX[n]+(n=='LAZY'?-20:0),FL+hop(n,t)-(n=='GREED'?492:n=='PANIC'?440:n=='LOGIC'?430:425))}
