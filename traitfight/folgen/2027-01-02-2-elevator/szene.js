// Folge: Der Lift, der gar kein Lift ist (Fotoautomat im Einkaufszentrum)
const PX={GREED:195,PANIC:405,LOGIC:665,LAZY:895},FL=1615,OB=500,BO=1560;
const fr2=x=>x-Math.floor(x),ln2=(a,b,c,d,w=7,s=INK)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineWidth=w;g.strokeStyle=s;g.stroke()};
const blitz=i=>[an('bolt')-.35,an('red')-.55,an('again')-.5,an('door')-.65][i];
const druck1=()=>en('red')+.02,druck2=()=>en('again')+.02,auf=()=>an('booth')-.85,zu=()=>an('booth')-1.5,flut=()=>an('still')-.8;
const draussen=t=>ss(auf()-.12,auf()+.1,t);
const faellt=t=>ss(an('fall')-.1,an('fall')+.25,t)*(1-ss(en('fall')+.1,en('fall')+.35,t));
const vorhang=t=>t<zu()?.035:t<auf()?mix(.035,1,ss(zu(),zu()+.5,t)):mix(1,.06,ss(auf()+.1,auf()+.7,t));
// Anzeige: 3-2-1 vor jedem Blitz, danach die Zahl der Bilder
const ANZ=()=>[[0,'?'],[en('too')+.1,'3'],[en('too')+.45,'2'],[en('too')+.8,'1'],[blitz(0),'1/4'],[an('count')+.1,'3'],[an('count')+.9,'2'],[an('count')+1.35,'1'],[blitz(1),'2/4'],[an('bright')-.5,'3'],[an('bright')+.5,'2'],[en('bright')+.05,'1'],[blitz(2),'3/4'],[an('cheese')-.1,'3'],[en('cheese')+.05,'2'],[an('moon')+.8,'1'],[blitz(3),'4/4'],[flut(),'9999+']];
const anz=t=>{let r='?';for(const[a,s]of ANZ())if(t>=a)r=s;return r};
const hop=(n,t)=>{let h=0;for(let i=0;i<4;i++)if(n!='LOGIC')h-=puls(t,blitz(i),.4)*(n=='PANIC'?75:28);h-=puls(t,an('beach')-.55,.4)*50*(n!='LOGIC');h-=puls(t,auf()+.1,.4)*40*(n!='LOGIC');h-=puls(t,an('scream')-.3,.35)*30*(n=='PANIC');for(const l of ZN())if(l.who==n)h-=Math.abs(S((t-l.a)*9))*(t>=l.a&&t<l.a+l.d?10:0);h-=faellt(t)*(n=='LOGIC'?35:95+12*S(t*9+PX[n]));if(t>an('free')&&n!='LOGIC')h-=Math.abs(S(t*13+PX[n]))*12;return h};
const pose=t=>t<blitz(0)+.1?0:t<blitz(1)+.1?1:t<blitz(2)+.1?2:t<auf()?3:4;
window.EP={
 weit:{x:540,y:1010,z:1.03},fern:{x:540,y:1130,z:.68},nah:{dy:-440,z:1.42,x0:365,x1:715},stempelY:1700,
 ort:(n,t)=>({x:PX[n],y:FL+hop(n,t),h:n=='GREED'?530:n=='LAZY'?455:n=='LOGIC'?455:470}),
 ruckeln:t=>[0,1,2,3].reduce((a,i)=>a+(t>blitz(i)?9*Math.exp(-(t-blitz(i))*6):0),0)+faellt(t)*9+(t>druck1()?16*Math.exp(-(t-druck1())*5):0)*(t<druck2())+(t>druck2()?16*Math.exp(-(t-druck2())*5):0)+(t>flut()?cl((t-flut())/4)*5:0),
 kamera(t,c){const a=zu()-.1,b=an('booth')+.1;if(t<a||t>b)return c;const k=ss(a,a+.5,t),f=EP.fern;return{x:mix(c.x,f.x,k),y:mix(c.y,f.y,k),z:mix(c.z,f.z,k)}},
 himmel(t){g.fillStyle=draussen(t)>.5?'#ffe9d6':'#161a2b';g.fillRect(0,0,1080,1920)},
 welt(t){
  const o=draussen(t);
  if(o>0)zentrum(t);
  // Innenraum
  g.save();g.beginPath();g.rect(0,OB,1080,1210);g.clip();kulisse(t);boden();
  if(faellt(t)>0){g.globalAlpha=faellt(t)*.8;for(let i=0;i<26;i++){const y=1750-((rnd(i)*1500+t*2600)%1500);ln2(rnd(i+40)*1080,y,rnd(i+40)*1080,y-170,7,'#ffffffaa')}g.globalAlpha=1}
  g.save();g.translate(0,98);anzeige(t);g.restore();knopf(t);g.restore();
  if(o<1){g.globalAlpha=1-o;decke(t);g.globalAlpha=1}
  if(o>0)automat(t);
  leute(t);
  if(t>flut())flutbilder(t);
  const v=vorhang(t);g.save();g.beginPath();g.rect(-2,OB,1084,1210);g.clip();const W=1110*v;for(let i=0;i<14;i++){const w=W/14;P(()=>{g.moveTo(i*w-8,OB-10);g.lineTo((i+1)*w-8,OB-10);g.lineTo((i+1)*w-8+8*S(t*8+i),1712);g.lineTo(i*w-8+8*S(t*8+i),1712);g.closePath()},i%2?'#d8324a':'#b51f38',v<.1?4:7)}g.restore();
 },
 vorne(t){for(let i=0;i<4;i++){const f=t-blitz(i);if(f>0&&f<.6){g.fillStyle=`rgba(255,255,255,${.95*Math.exp(-f*7)})`;g.fillRect(0,0,1080,1920)}}
  const a=an('pics')-.35,e=an('still')-.75;if(t>a&&t<e+.3){const k=back((t-a)*2.6)*(1-ss(e,e+.28,t));bogen4(t,mix(-760,232,k))}}
};
function kulisse(t){ // Rueckwand: Metall, dann Strand- und Weltraum-Rollo
 const k=g.createLinearGradient(0,OB,1080,BO);k.addColorStop(0,'#9fb0c8');k.addColorStop(.5,'#c9d5e6');k.addColorStop(1,'#8495b0');g.fillStyle=k;g.fillRect(0,OB,1080,1100);for(const x of[270,810])ln2(x,OB,x,BO,7,'#62728f');for(let i=0;i<9;i++)for(const x of[30,245,295,785,835,1050])P(ell(x,540+i*125,6,6),'#62728f',0);P(rr(-20,1330,1120,30,15),'#62728f',8);
 const r1=ss(druck1()+.15,druck1()+.7,t),r2=ss(druck2()+.15,druck2()+.7,t);
 if(r1>0&&r2<1)rollo(r1,strand,t);if(r2>0)rollo(r2,weltraum,t)}
function rollo(k,f,t){const H=BO-OB,y=OB-H*(1-k);g.save();g.translate(0,y);g.beginPath();g.rect(0,0,1080,H);g.save();g.clip();f(t);g.restore();g.restore();P(rr(-10,y+H-22,1100,30,12),'#6b4a2f',8)}
function strand(){const k=g.createLinearGradient(0,0,0,700);k.addColorStop(0,'#35b6ff');k.addColorStop(1,'#c8f4ff');g.fillStyle=k;g.fillRect(0,0,1080,1100);P(ell(860,230,95,95),'#ffe066',9);cloud(250,300,.7,'#ffffffdd');g.fillStyle='#1c8fd6';g.fillRect(0,640,1080,200);for(let i=0;i<12;i++)ln2(i*100-20+(i%3)*20,680+(i%4)*32,i*100+40,680+(i%4)*32,7,'#9fe2ff');P(()=>{g.moveTo(-20,830);for(let i=0;i<=10;i++)g.quadraticCurveTo(i*110-10,790+(i%2)*40,i*110+45,825);g.lineTo(1100,1100);g.lineTo(-20,1100);g.closePath()},'#f8d990',9);
 P(()=>{g.moveTo(1000,1060);g.quadraticCurveTo(960,800,1020,560);g.lineTo(1055,565);g.quadraticCurveTo(1010,800,1060,1060);g.closePath()},'#a9703c',9);for(const a of[-2.9,-2.3,-1.5,-.7,.1])P(()=>{g.moveTo(1036,560);g.quadraticCurveTo(1036+Math.cos(a)*130,560+S(a)*130-50,1036+Math.cos(a)*200,560+S(a)*150+50);g.quadraticCurveTo(1036+Math.cos(a)*100,560+S(a)*90+10,1036,560)},'#3fae55',8)}
function weltraum(t){g.fillStyle='#1b1246';g.fillRect(0,0,1080,1100);for(let i=0;i<70;i++){g.globalAlpha=.5+.5*S(t*3+i);P(ell(rnd(i)*1080,rnd(i+99)*1060,3+rnd(i+5)*5,3+rnd(i+5)*5),'#fff',0)}g.globalAlpha=1;P(ell(840,300,135,135),'#ffe17a',10);for(const[x,y,r]of[[790,260,30],[880,350,38],[895,235,20],[800,375,18]])P(ell(x,y,r,r*.9),'#e0b53f',6);
 P(ell(200,330,80,80),'#ff7d6b',9);P(ell(200,330,140,26,-.3),null,13,'#ffd0a0');P(()=>{g.moveTo(520,330);g.quadraticCurveTo(470,400,480,490);g.lineTo(560,490);g.quadraticCurveTo(570,400,520,330)},'#f4f8fb',8);P(ell(520,425,16,16),'#4fb8ff',6);P(()=>{g.moveTo(498,492);g.lineTo(520,545);g.lineTo(542,492);g.closePath()},'#ff8a2b',7)}
function boden(){P(()=>g.rect(-20,BO,1120,200),'#5a5470',9);for(let i=0;i<8;i++)ln2(540+(i-3.5)*130,BO,540+(i-3.5)*190,1720,5,'#46415a')}
function anzeige(t){const s=anz(t),z=/^[321]$/.test(s),c=ANZ().filter(a=>a[0]<=t).pop()[0],k=1+.25*Math.exp(-(t-c)*9)*(t>.5);P(rr(420,545,240,150,22),'#2b2340',10);P(rr(440,563,200,114,12),z?'#5b1016':'#1b2b1f',0);g.save();g.translate(540,622);g.scale(k,k);txt(s,0,2,s.length>3?60:s.length>1?78:112,z?'#ff5a5a':'#7dff9a',null);g.restore();P(ell(700,620,24,24),'#20263c',8);P(ell(700,620,11,11),'#6fd3ff',0)}
function knopf(t){const d=Math.max(puls(t,druck1()-.1,.3),puls(t,druck2()-.1,.3));P(rr(484,1142,106,124,20),'#e9eef7',9);P(ell(537,1204+d*6,36,36-d*5),'#ff3b4e',9);P(ell(526,1192+d*6,9,6,-.5),'#ffb3ba',0)}
function decke(){g.fillStyle='#161a2b';g.fillRect(-600,-700,2300,OB+700);g.fillRect(-600,1710,2300,1200);g.fillRect(-600,OB,600,1300);g.fillRect(1080,OB,600,1300);P(()=>g.rect(-20,OB-46,1120,46),'#4c5873',9);P(()=>g.rect(-20,1700,1120,46),'#4c5873',9);for(const x of[300,540,780]){ln2(x,-700,x,OB-48,16,'#0c0f1b');ln2(x,-700,x,OB-48,6,'#39435c')}}
// ---- Arme, Posen, Gesichter ----
function zaehne(){P(()=>{g.moveTo(-50,-158);g.quadraticCurveTo(2,-146,54,-158);g.quadraticCurveTo(46,-92,2,-92);g.quadraticCurveTo(-42,-92,-50,-158)},'#fff',9);for(const x of[-22,2,26])ln2(x,-150,x,-97,4);ln2(-44,-126,48,-126,4)}
function arm(s,x,y,c,bx=s*145,by=-120){limb(s*84,-130,bx,by,x,y,COL[c][1]);hand(x,y,COL[c][0])}
function logik(t,p,m,o={}){const red=m>.02&&!o.foto;FACE.LOGIC(t,red?m:0,o.lx||0,o.ly??.1,o.lid??.3);if(!red&&p<4)zaehne();
 if(o.brille){P(rr(-90,-250,84,62,22),'#1c1430',8);P(rr(6,-250,84,62,22),'#1c1430',8);ln2(-10,-226,10,-226,10);ln2(-74,-236,-50,-206,7,'#ffffff88');ln2(22,-236,46,-206,7,'#ffffff88')}
 const w=S(t*5)*6;if(p==0){arm(-1,-128,-318+w,'LOGIC',-165,-190);arm(1,128,-318-w,'LOGIC',165,-190)}
 else if(p==1){arm(-1,-92,-62,'LOGIC',-170,-90);for(const a of[-.25,.25])limb(128,-345,128+a*40,-375,128+a*110,-402,COL.LOGIC[0],13);arm(1,128,-330+w,'LOGIC',168,-190)}
 else if(p==2){arm(-1,-92,-62,'LOGIC',-170,-90);limb(128,-210,128,-240,126,-256,COL.LOGIC[0],16);arm(1,128,-200,'LOGIC',160,-130)}
 else if(p==3){arm(-1,-38,-66,'LOGIC',-150,-20);arm(1,42,-66,'LOGIC',150,-20)}
 else{const z=o.zeigt||0;arm(-1,-100,-60,'LOGIC',-140,-80);arm(1,mix(100,138,z),mix(-60,-250,z),'LOGIC',150,-100)}
 if(o.helm){P(ell(0,-245,152,168),'#9fe0ff33',9);ln2(-92,-320,-60,-362,12,'#ffffffbb');P(rr(-95,-88,190,30,14),'#e9eef7',8)}}
function leute(t){
 const sp=wer(t).who,schau=(n,f=.9)=>cl((PX[sp]-PX[n])/300,-1,1)*f,zt=t>flut();
 // GREED
 const glas=t>an('jar')-.15&&t<an('count')-.3||t>an('twenty')-.15&&t<an('cheese'),sch=t>an('sell')-.15&&t<an('shades')-.2;
 g.save();g.translate(PX.GREED,FL-12+hop('GREED',t));g.rotate(faellt(t)*.12*S(t*6));if(!glas&&!sch){limb(-84,-120,-120,-90,-104,-50,COL.GREED[1]);hand(-104,-50,COL.GREED[0])}FACE.GREED(t,laut('GREED',t),sp=='GREED'?.5:schau('GREED'));
 if(glas){}
 else if(sch){const k=back((t-an('sell')+.15)*5);g.save();g.translate(0,-45);g.scale(k,k);P(rr(-104,-48,208,96,14),'#fff',10);txt('FOR SALE',0,3,33,'#e8445a',null);g.restore();limb(-84,-120,-130,-80,-100,-45,COL.GREED[1]);hand(-100,-45,COL.GREED[0]);limb(84,-120,130,-80,100,-45,COL.GREED[1]);hand(100,-45,COL.GREED[0])}
 else{const u=sp=='GREED'?1:0;limb(84,-120,125,-110,112,-60-70*u,COL.GREED[1]);hand(112,-60-70*u,COL.GREED[0])}
 g.restore();
 // LAZY
 const wk=['quiet','tide','great','still'].includes(wer(t).id)&&t<en(wer(t).id)+.3||t>an('still')&&t<an('cta');
 g.save();g.translate(PX.LAZY,FL-18+hop('LAZY',t));g.rotate((wk?.03:.1)+.03*S(t*2)-faellt(t)*.15);FACE.LAZY(t,laut('LAZY',t),wk?.55:0);g.restore();
 if(!wk)for(let i=0;i<2;i++){const r=fr2(t*.7+i*.5);g.globalAlpha=1-r;txt('Z',PX.LAZY+60+r*40,1185+hop('LAZY',t)-r*120,44+r*34,'#fff');g.globalAlpha=1}
 // PANIC
 const luft=t>an('quiet')-.5&&t<an('count')-.45,dr=Math.max(ss(druck1()-.35,druck1()-.05,t)*(1-ss(druck1()+.25,druck1()+.5,t)),ss(druck2()-.35,druck2()-.05,t)*(1-ss(druck2()+.25,druck2()+.5,t))),am=laut('PANIC',t),ruhig=t>auf()+.9&&t<flut();
 g.save();g.translate(PX.PANIC+S(t*37)*(ruhig?0:3),FL-4+hop('PANIC',t));g.rotate(faellt(t)*.16*S(t*7+1));const wv=S(t*24)*(ruhig?4:24);
 if(luft){const k=back((t-an('quiet')+.5)*4);g.save();g.scale(1+.13*k,1+.02*k);FACE.PANIC(t,0,.5);P(ell(-66,-142,36*k,34*k),'#ffb173',8);P(ell(68,-142,36*k,34*k),'#ffb173',8);g.restore();limb(-90,-130,-150,-90,-110,-50,COL.PANIC[1]);hand(-110,-50,COL.PANIC[0]);limb(90,-130,150,-90,110,-50,COL.PANIC[1]);hand(110,-50,COL.PANIC[0])}
 else{const hi=!ruhig&&!glas&&!sch;limb(-84,-130,-160,-150,-114,hi?-330+wv:-90+wv*.3,COL.PANIC[1]);hand(-114,hi?-330+wv:-90+wv*.3,COL.PANIC[0]);
  FACE.PANIC(t,Math.max(am,ruhig?0:.12,puls(t,an('count')-.45,.4),faellt(t),t>an('free')?.5:0),t>an('pics')-.2&&t<flut()?.1:sp=='PANIC'?(['why','shades'].includes(wer(t).id)?1:.5):schau('PANIC'));
  const pt=['why','shades'].includes(wer(t).id)?1:0;const hx=mix(132,126,dr),hy=mix(ruhig?-80:-120-75*pt+S(t*26)*8,-402,dr);limb(84,-130,mix(125,165,dr),-130,hx,hy,COL.PANIC[1]);hand(hx,hy,COL.PANIC[0])}
 g.restore();
 if(glas){g.save();g.translate(PX.GREED,FL-12+hop('GREED',t));const k=back((t-(t<an('count')?an('jar'):an('twenty'))+.15)*5);limb(80,-120,125,-130,92,-190,COL.GREED[1]);g.save();g.translate(92,-255);g.scale(k,k);P(rr(-52,-58,104,122,24),'#d8f6ffcc',9);P(rr(-44,-84,88,30,8),'#ffcf3f',8);txt('AIR',0,8,44,'#2a8fdc',null);g.restore();hand(92,-184,COL.GREED[0]);g.restore()}
 // LOGIC
 const p=pose(t),red=laut('LOGIC',t);g.save();g.translate(PX.LOGIC,FL-6+hop('LOGIC',t));if(t<auf())g.rotate(.03*S(t*2.4));logik(t,p,red,{brille:t>an('shades')-.35&&t<druck2()+.2,helm:t>druck2()+.45&&t<auf(),lx:p==4?(sp=='LOGIC'?-.2:schau('LOGIC',.8)):0,ly:p==4?.2:.1,lid:p==4?.36:.25,zeigt:t>an('pics')-.2&&t<flut()||t>an('million')&&t<an('free')?1:0});g.restore();
 for(const n in PX)tag(n,PX[n]+(n=='LAZY'?-20:0),FL+hop(n,t)-(n=='GREED'?468:n=='PANIC'?440:n=='LOGIC'?430:425))}
// ---- Fotobogen (2x2) ----
function foto(i,w,h,t){g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.fillStyle='#b9c6da';g.fill();g.clip();const s=w/1010;g.save();g.scale(s,s);g.translate(-540,-BO+ (h/2)/s -60);g.translate(0,0);
 if(i>1){g.save();g.translate(0,OB);(i==2?strand:weltraum)(1);g.restore()}else{for(const x of[270,810])ln2(x,0,x,BO+200,8,'#62728f')}g.fillStyle='#5a5470';g.fillRect(0,BO+20,1080,300);
 const T=3+i*1.7,F=BO+70;g.save();g.translate(PX.GREED,F);FACE.GREED(T,i==2?.7:0,[-.5,.8,.2,.5][i]);if(i==2){g.save();g.translate(112,-205);P(rr(-98,-112,196,100,14),'#fff',10);txt('FOR SALE',0,-60,42,'#e8445a',null);g.restore();hand(112,-170,COL.GREED[0])}g.restore();
 g.save();g.translate(PX.LAZY,F);g.rotate(.1);FACE.LAZY(T,0,0);g.restore();
 g.save();g.translate(PX.PANIC,F-[60,0,90,40][i]);g.rotate([.05,-.16,.1,-.1][i]);for(const s2 of[-1,1])arm(s2,s2*118,-330+20*S(T*s2),'PANIC',s2*165,-170);FACE.PANIC(T,[.75,1,.9,1][i],[.9,-.4,.3,-.9][i]);g.restore();
 g.save();g.translate(PX.LOGIC,F);logik(1,i,0,{foto:1,brille:i==2,helm:i==3});g.restore();g.restore();g.restore();P(()=>g.rect(-w/2,-h/2,w,h),null,8)}
function bogen4(t,y){g.save();g.translate(540,y-14);g.scale(.93,.93);g.rotate(.012*S(t*2));P(rr(-470,0,940,650,18),'#fff',11);for(let i=0;i<4;i++){g.save();g.translate((i%2?1:-1)*228,165+(i>1?305:0));foto(i,436,284,t);g.restore()}
 const a=an('scream')-.3,b=an('great')-.15;if(t>a&&t<b)for(let i=0;i<4;i++){const k=back((t-a-i*.16)*5);if(t<a+i*.16)continue;const s=436/1010;g.save();g.translate((i%2?1:-1)*228+(PX.PANIC-540)*s,165+(i>1?305:0)+20-[22,0,34,15][i]);g.scale(k,k);P(ell(0,0,66,84),null,12,'#ff3b4e');g.restore()}
 if(t>b)for(let i=0;i<4;i++){if(t<b+i*.1)continue;const k=back((t-b-i*.1)*5),s=436/1010;g.save();g.translate((i%2?1:-1)*228+(PX.LAZY-540)*s,165+(i>1?305:0)+30);g.scale(k,k);P(ell(0,0,62,76),null,12,'#ffd34d');g.restore()}g.restore()}
// ---- Kopienflut ----
const NB=330;
function bildchen(x,y,r,i){g.save();g.translate(x,y);g.rotate(r);P(rr(-46,-36,92,72,5),'#fff',5);P(()=>g.rect(-36,-26,72,48),['#b9c6da','#c8d3e4','#8fe0ff','#2a1d63'][i%4],0);P(ell(-8+(i%3)*8,8,13,20),[COL.PANIC[0],COL.PANIC[0],COL.LOGIC[0],COL.LAZY[0]][i%4],3);g.restore()}
function flutbilder(t){const T0=flut(),T1=Z.ende-.6;for(let i=0;i<NB;i++){const u=Math.pow(i/NB,.62),ab=T0+u*(T1-T0),f=(t-ab)/.95;if(f<=0)continue;const zx=-90+rnd(i)*1260,zy=1760-(i/NB)*250+rnd(i+7)*70,r=(rnd(i+3)-.5)*2;if(f<1)bildchen(mix(860,zx,f),mix(425,zy,f*f)-260*S(PI*f)*(1-f*.5),r+(1-f)*9,i);else bildchen(zx,zy,r,i)}}
// ---- Einkaufszentrum und Automat von aussen ----
function zentrum(t){P(()=>g.rect(-900,-900,2900,2600),'#ffe9d6',0);for(let i=0;i<9;i++){g.fillStyle=i%2?'#ffdcc0':'#ffe9d6';g.fillRect(-700+i*300,-900,300,2600)}
 for(const[x,n,c]of[[-420,'SHOES','#4fb8ff'],[1150,'DONUTS','#ff7eb0']]){P(()=>g.rect(x,500,420,1160),'#fff6ea',10);P(()=>g.rect(x+36,800,348,860),'#bfe9f5',9);for(let i=0;i<6;i++)P(()=>{g.moveTo(x+i*70,620);g.lineTo(x+i*70+70,620);g.lineTo(x+i*70+70,710);g.arc(x+i*70+35,710,35,0,PI);g.closePath()},i%2?'#fff':c,7);P(rr(x+20,520,380,96,20),c,9);txt(n,x+(x<0?265:120),570,58,'#fff')}
 P(ell(1235,980,62,62),'#ff9ec6',9);P(ell(1235,980,22,22),'#bfe9f5',8);
 P(()=>g.rect(-900,1660,2900,1500),'#f6c9d6',10);for(let i=0;i<12;i++)ln2(540+(i-5.5)*190,1660,540+(i-5.5)*420,2700,6,'#e3a6ba');for(const y of[1790,1970,2230])ln2(-900,y,2000,y,6,'#e3a6ba');
 for(const x of[-400,-60,280,620,960]){const px=x+((t*18)%340);P(rr(px,-60,150,90,18),'#fff',7);txt('SALE',px+75,-14,48,'#e8445a',null)}ln2(-700,-62,1800,-62,7);
 // Wartender Kunde
 g.save();g.translate(1235,1850);bean(['#ffc27a','#e39a4d'],80,290);eye(-28,-200,28,-.8,.1);eye(32,-200,28,-.8,.1);brow(-30,-246,20,.25);brow(34,-246,20,-.25);mouth(0,-128,20,3);P(rr(-70,-310,140,34,17),'#e8445a',8);g.restore()}
function automat(t){const c='#21b8a6';P(()=>g.rect(-74,300,74,1440),c,10);P(()=>g.rect(1080,300,74,1440),c,10);P(rr(-100,250,1280,250,40),'#ff4f5e',13);P(rr(40,290,720,170,30),'#fff6d8',9);txt('PHOTO BOOTH',400,378,100,'#e8445a',null);P(rr(800,345,270,70,20),'#2b2340',9);P(rr(820,372,230,18,9),'#0b0716',0);txt('PHOTOS',935,322,34,'#fff',null);for(let i=0;i<14;i++)P(ell(-60+i*92.5,272,12,12),(Math.floor(t*4)+i)%2?'#ffe066':'#fff',5);P(()=>g.rect(-100,1706,1280,90),'#178f81',11);P(rr(1092,1180,52,90,10),'#2b2340',7);ln2(1118,1200,1118,1250,7,'#ffd34d');txt('25¢',1117,1150,32,'#fff',null)}
