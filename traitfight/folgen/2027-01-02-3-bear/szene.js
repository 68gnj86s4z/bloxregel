// Folge: Der Riesenbaer am Zelt (kleiner Baer vor grossem Feuer; das Kissen ist seine Mama)
const PX={GREED:190,PANIC:395,LOGIC:640,LAZY:852},FL=1615,AX=540,AY=-100;
const fr2=x=>x-Math.floor(x),ln2=(a,b,c,d,w=7,s=INK)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineWidth=w;g.strokeStyle=s;g.stroke()};
const zip0=()=>an('that')-1.9,zip1=()=>an('that')-1.25,sprung=()=>an('aww')-.95,mama=()=>en('eyes')+.1;
const offen=t=>ss(zip1(),zip1()+.45,t);
const hop=(n,t)=>{let h=0;const J=(a,d,H)=>{h-=puls(t,a,d)*H*(n=='LOGIC'?.2:n=='LAZY'?.25:1)};J(an('belly')-.9,.4,45);J(an('claws')-.55,.4,60);J(an('spikes')-.7,.4,60);J(an('get')-.72,.3,35);J(mama()+.25,.5,110);if(n!='LAZY'&&t>mama()+.5&&n!='LOGIC')h-=Math.abs(S(t*13+PX[n]))*16;for(const l of ZN())if(l.who==n)h-=Math.abs(S((t-l.a)*9))*(t>=l.a&&t<l.a+l.d?10:0);return h};
const F1=()=>({x:540,y:1060,z:.68});
window.EP={
 weit:{x:540,y:1010,z:1.03},fern:{x:540,y:1060,z:.68},nah:{dy:-440,z:1.42,x0:365,x1:715},stempelY:1700,
 ort:(n,t)=>({x:PX[n],y:FL+hop(n,t),h:n=='GREED'?530:n=='LAZY'?455:n=='LOGIC'?455:470}),
 ruckeln:t=>{let s=0;for(const a of[an('belly')-.9,an('claws')-.55,an('get')-.75])if(t>a)s+=8*Math.exp(-(t-a)*3.5);if(t>mama())s+=18*Math.exp(-(t-mama())*1.4);return s},
 kamera(t,c){const a=mama(),b=an('aah')+.1,a2=zip0()-.05,b2=an('that')+.1;if(t>=a&&t<=b){const k=ss(a,a+.5,t),f=EP.fern;return{x:mix(c.x,f.x,k),y:mix(c.y,f.y,k),z:mix(c.z,f.z,k)}}
  if(t>=a2&&t<=b2){const k=ss(a2,a2+.35,t);return{x:mix(c.x,540,k),y:mix(c.y,960,k),z:mix(c.z,1,k)}}return c},
 himmel(t){const k=g.createLinearGradient(0,0,0,1500);k.addColorStop(0,'#0e1240');k.addColorStop(1,'#3a3f8f');g.fillStyle=k;g.fillRect(0,0,1080,1920);for(let i=0;i<60;i++){g.globalAlpha=.5+.5*S(t*2.5+i*3);P(ell(rnd(i)*1080,rnd(i+77)*1000,3+rnd(i+5)*3,3+rnd(i+5)*3),'#fff',0)}g.globalAlpha=1;},
 welt(t){
  wald(t);feuer(540,815,t);
  const sp=sprung();if(t<sp+.05&&offen(t)>0){g.save();g.translate(540,812);baer(1.15,{winkt:t>an('that')-.7,t});g.restore()}
  const weg=t>mama()+.3?(t-mama()-.3):0;
  // Wiese und Zeltboden
  P(()=>g.rect(-1200,1500,3500,1500),'#2f6b4f',9);for(let i=0;i<34;i++){const x=-700+i*75,y=1560+rnd(i)*420;if(x>-180&&x<1250&&y<1800)continue;ln2(x,y,x-10,y-28,6,'#1f4d3a');ln2(x,y,x+12,y-26,6,'#1f4d3a')}
  if(t>mama())mutter(t);
  if(weg<1.6){g.save();g.translate(0,-2300*weg*weg-500*weg);g.translate(AX,800);g.rotate(weg*1.1);g.translate(-AX,-800);zelt(t);g.restore()}
  P(()=>{g.moveTo(-150,1560);g.lineTo(1230,1560);g.lineTo(1330,1770);g.lineTo(-250,1770);g.closePath()},'#2f8f8a',10);for(let i=0;i<9;i++)ln2(-40+i*145,1566,-95+i*160,1764,12,'#58b8ac');
  laterne(t);leute(t);const um=t>mama()?ss(en('aah'),en('aah')+.4,t):0;if(um>0){const px=mix(1200,975,um);limb(1120,1180,1210,1440,px,1535,'#8a5230',118);P(ell(px-10,1535,84,76),'#8a5230',11);for(const q of[-34,0,34])ln2(px-78,1535+q*.9,px-42,1535+q*.7,7,'#5e3519')}jungtier(t)}
};
function wald(t){for(let j=0;j<2;j++)for(let i=0;i<13;i++){const x=-620+i*190+j*95,h=520+rnd(i+j*20)*330,y=1180-j*-60;P(()=>{for(let k=0;k<3;k++){g.moveTo(x-125+k*26,y-h*.28*k);g.lineTo(x,y-h*.28*k-h*.5);g.lineTo(x+125-k*26,y-h*.28*k);g.closePath()}},j?'#173b57':'#122b4b',0)}
 P(()=>{g.moveTo(-1200,1600);g.lineTo(-1200,1040);g.quadraticCurveTo(0,1040,180,880);g.quadraticCurveTo(300,800,540,800);g.quadraticCurveTo(780,800,900,880);g.quadraticCurveTo(1080,1040,2300,1040);g.lineTo(2300,1600);g.closePath()},'#2c6a55',10)}
function feuer(x,y,t){const k=g.createRadialGradient(x,y-120,20,x,y-120,460);k.addColorStop(0,'#ffcf6acc');k.addColorStop(1,'#ff9a3c00');g.fillStyle=k;g.fillRect(x-470,y-590,940,940);for(const[w,h,c]of[[200,400,'#ff6a2b'],[140,290,'#ff9f2e'],[86,180,'#ffe066']]){const f=1+.07*S(t*11+w),q=S(t*8+h)*22;P(()=>{g.moveTo(x-w,y);g.quadraticCurveTo(x-w*1.15,y-h*.45,x-w*.45,y-h*.62*f);g.quadraticCurveTo(x-w*.3,y-h*.4,x-w*.12,y-h*.55);g.quadraticCurveTo(x+q*.3,y-h*.8,x+q,y-h*f);g.quadraticCurveTo(x+w*.35,y-h*.75,x+w*.4,y-h*.45);g.quadraticCurveTo(x+w*.6,y-h*.5,x+w*.65,y-h*.64);g.quadraticCurveTo(x+w*1.15,y-h*.35,x+w,y);g.closePath()},c,w>180?9:0)}
 for(const s of[-1,1]){g.save();g.translate(x,y+4);g.rotate(s*.12);P(rr(-235,-22,470,44,22),'#8a5a33',9);P(ell(s*225,0,18,20),'#d9a066',7);g.restore()}}
// Baer: s = Groesse, Ursprung Fuesse; schatten = nur Umriss
function baer(s,o={}){const sch=o.schatten,c=sch||o.c||'#b9743f',h=sch||o.h||'#f0c896',lw=sch?0:o.lw||9,t=o.t||0,L=o.l||(o.winkt?[-82,-128+10*S(t*12)]:[-66,-52]),R=o.r||[66,-52];
 const E=(x,y,a,b,f,w=lw)=>P(ell(x*s,y*s,a*s,b*s),f,w);
 const arm=p=>{const q=p[0]<0?-1:1;if(sch){g.beginPath();g.moveTo(q*40*s,-78*s);g.quadraticCurveTo(q*85*s,-80*s,p[0]*s,p[1]*s);g.lineWidth=32*s;g.strokeStyle=sch;g.stroke();E(p[0],p[1],20,19,sch)}else{limb(q*44*s,-78*s,q*82*s,-76*s,p[0]*s,p[1]*s,c,24*s);E(p[0],p[1],17,16,c)}
  if(o.krallen)for(const a of[-.5,0,.5]){const X=p[0]*s+Math.sin(a+q*.15)*17*s,Y=p[1]*s-Math.cos(a)*15*s,l=o.krallen*s;P(()=>{g.moveTo(X-5*s,Y+3*s);g.lineTo(X+Math.sin(a+q*.15)*l,Y-Math.cos(a)*l);g.lineTo(X+5*s,Y+3*s);g.closePath()},sch||'#fff6e0',sch?0:7)}};
 for(const x of[-34,34])E(x,-10,27,16,c);for(const x of[-44,44]){E(x,-178,20,20,c);if(!sch)E(x,-177,10,10,h,0)}
 E(0,-56,60,54,c);if(!sch)E(0,-48,38,36,h,0);if(!o.vornArm){arm(L);arm(R)}
 E(0,-132,66,56,c);if(sch)return;E(0,-112,29,21,h,0);E(0,-122,11,8,INK,0);
 const r=(o.auge||11);for(const x of[-27,27]){if(o.boese){eye(x*s,-142*s,r*s,o.blick||0,.5,.45,.22,c);brow(x*s,-160*s,13*s,x<0?.35:-.35)}else{E(x,-140,r,r*1.1,INK,0);E(x-3,-144,4,4,'#fff',0)}}
 const m=o.m||0;if(m>.05)E(0,-100,9,4+9*m,'#5b1230',7);else{g.lineWidth=Math.max(5,3*s);g.strokeStyle=INK;g.beginPath();g.arc(-6*s,-107*s,6*s,0,PI);g.arc(6*s,-107*s,6*s,0,PI);g.stroke()}
 if(o.vornArm){arm(L);arm(R)}}
function zelt(t){const k=offen(t),fl=.5+.5*S(t*7)*S(t*4.3);
 const form=()=>{g.moveTo(AX,AY);g.quadraticCurveTo(160,760,-250,1700);g.lineTo(1330,1700);g.quadraticCurveTo(920,760,AX,AY);g.closePath()};
 const W=640*k,loch=()=>{if(k<=0)return;g.moveTo(AX,140);g.bezierCurveTo(AX-W*.5,420,AX-W*.6,700,AX-W,1705);g.lineTo(AX+W,1705);g.bezierCurveTo(AX+W*.6,700,AX+W*.5,420,AX,140);g.closePath()};
 g.save();g.beginPath();form();loch();g.clip('evenodd');const G=g.createRadialGradient(AX,880,60,AX,880,980+40*fl);G.addColorStop(0,'#fff0b8');G.addColorStop(.4,'#ffd27a');G.addColorStop(1,'#c96f4a');g.fillStyle=G;g.fillRect(-400,-200,1900,2000);
 for(const x of[-60,1140])ln2(AX,AY,x,1700,6,'#b8643e88');
 // Schatten des Baeren
 const gr=keys(t,[[0,4.1],[an('belly')-.9,4.15],[an('belly')-.3,4.5],[an('claws')-.6,4.5],[an('claws')-.2,4.9],[an('dont'),5],[zip0(),5.2]]),kr=ss(an('claws')-.6,an('claws')-.25,t)*(1-ss(en('more'),en('more')+.6,t)),br=puls(t,an('belly')-1.1,1.2),kl=t>an('get')-.8&&t<an('get')?puls(fr2((t-an('get')+.8)*5.5),0,1)*25:0;
 g.save();g.globalAlpha=cl(1-k*5);g.translate(AX+S(t*1.3)*22,1440+6*S(t*2.6));g.rotate(.02*S(t*1.3));
 baer(gr*(1+.05*br),{schatten:'#8f5a3a',krallen:16+22*kr,l:[-80-kl*.2,-112-34*kr-20*br+6*S(t*2)],r:[80-kl,-112-34*kr-20*br-6*S(t*2)]});g.restore();
 // zweiter Schatten = PANICs Frisur
 const a=an('spikes')-.75,b=an('take')-.2,q=ss(a,a+.25,t)*(1-ss(b,b+.3,t));if(q>0){g.save();g.globalAlpha=q*.95;g.translate(300+S(t*6)*6,1500+hop('PANIC',t)*2);g.scale(2.15,2.15*q);g.fillStyle='#4f2431';g.beginPath();for(let i=-2;i<=2;i++){const a2=i*.32+S(t*31+i)*.05;g.moveTo(i*26-19,-290);g.lineTo(i*26+S(a2)*84,-312-84*Math.cos(a2));g.lineTo(i*26+19,-290)}g.moveTo(-100,0);g.bezierCurveTo(-112,-200,-90,-330,0,-330);g.bezierCurveTo(90,-330,112,-200,100,0);g.closePath();g.fill();limb(84,-130,150,-170,135,-300+S(t*24)*20,'#4f2431',18);g.restore()}
 g.restore();
 // Reissverschluss
 const zy=mix(150,1560,ss(zip0(),zip1(),t));if(k<=0){g.setLineDash([16,12]);ln2(AX,140,AX,1700,10,'#7a3b26');g.setLineDash([]);P(rr(AX-14,zy-6,28,54,10),'#c9cdd8',7)}else{P(loch,null,12,'#7a3b26')}
 P(form,null,20,INK);P(form,null,9,'#ffe7b0');P(ell(AX,AY+10,26,26),'#8a5a33',9)}
function laterne(t){const on=t>an('spikes')-.8&&t<an('take');if(on)return;g.save();g.translate(292,1706);lampe();g.restore()}
function lampe(){g.fillStyle='#fff3a055';g.beginPath();g.arc(0,-42,74,0,7);g.fill();P(()=>g.arc(0,-82,24,PI,0),null,8);P(rr(-28,-70,56,54,10),'#fff3a0',8);P(rr(-34,-84,68,18,8),'#e8445a',7);P(rr(-36,-20,72,20,8),'#e8445a',7)}
function brot(n){P(ell(0,0,100,20),'#fff',8);let y=-6;P(rr(-66,y-22,132,24,11),'#e9b872',7);y-=20;for(let i=0;i<n;i++){P(rr(-60,y-13,120,15,7),'#ffb400',6);y-=13}P(rr(-66,y-24,132,27,13),'#d99a4e',7);for(const x of[-34,4,38])P(ell(x,y-13,4,3),'#fff3d0',0)}
function leute(t){
 const sp=wer(t).who,id=wer(t).id,jung=t>an('that')-1&&t<mama(),schau=(n,f=.9)=>cl((PX[sp]-PX[n])/300,-1,1)*f,wild=t>mama()+.2;
 // Kissen (= Baerenmama)
 if(t<=mama()+.05){const at=1+.035*S(t*2.1),e=ss(an('eyes')-.65,an('eyes')-.45,t);g.save();g.translate(985,1625);g.scale(1/at*.5+.5,at);P(()=>{for(let i=0;i<=22;i++){const a=PI+i/22*PI,r=i%2?1:1.07,x=Math.cos(a)*185*r,y=S(a)*455*r;i?g.lineTo(x,y):g.moveTo(x,y)}g.quadraticCurveTo(205,70,90,72);g.lineTo(-90,72);g.quadraticCurveTo(-205,70,-185,0);g.closePath()},'#8a5230',10);for(const[x,y]of[[120,-120],[80,-210],[135,-220],[-20,-300]])ln2(x,y,x+12,y+26,7,'#6b3c20');
  if(e>0){for(const x of[-52,30]){eye(x,-382,30,-.5,.6,.42,1-e*.8,'#8a5230');brow(x,-424,24,x<0?.3:-.3)}}g.restore()}
 // GREED
 const fl=t>an('spray')-.15&&t<an('claws')-.5,geld=t>an('pet')-.15&&t<an('baby');g.save();g.translate(PX.GREED+(wild?S(t*35)*4:0),FL-12+hop('GREED',t));limb(-84,-120,-120,-90,-104,-50,COL.GREED[1]);hand(-104,-50,COL.GREED[0]);FACE.GREED(t,Math.max(laut('GREED',t),wild&&t<an('cta')?.6:0),wild?.4:sp=='GREED'?.5:jung?.7:schau('GREED'));
 if(fl){}
 else if(geld){const k=back((t-an('pet')+.15)*5);g.save();g.translate(0,-45);g.scale(k,k);P(rr(-104,-48,208,96,14),'#fff',10);txt('PET $5',0,3,44,'#249447',null);g.restore();for(const q of[-1,1]){limb(q*84,-120,q*130,-80,q*100,-45,COL.GREED[1]);hand(q*100,-45,COL.GREED[0])}}
 else{const u=sp=='GREED'?1:0;limb(84,-120,125,-110,112,-60-70*u,COL.GREED[1]);hand(112,-60-70*u,COL.GREED[0])}g.restore();
 // PANIC
 const fels=t>en('rock')-.15&&t<en('sweat')+.25,lat=t>an('spikes')-.8&&t<an('take'),ruhig=t>an('aww')-.5&&t<an('mom'),am=laut('PANIC',t),duft=t>an('flower')-.5&&t<an('take');
 g.save();g.translate(PX.PANIC+S(t*37)*(ruhig?0:wild?6:3),FL-4+hop('PANIC',t));const wv=S(t*24)*(ruhig?4:24),hi=!ruhig&&!fl&&!geld;
 if(fels){const k=back((t-en('rock')+.15)*5),z=S(t*55)*4;for(let i=-1;i<=1;i++)P(()=>{g.moveTo(i*30-17,-322);g.lineTo(i*40,-392);g.lineTo(i*30+17,-322);g.closePath()},'#7a2d10',8);g.save();g.translate(z,0);g.scale(k,k);P(()=>{g.moveTo(-122,10);g.lineTo(-130,-130);g.lineTo(-92,-268);g.lineTo(-30,-336);g.lineTo(58,-326);g.lineTo(112,-240);g.lineTo(132,-90);g.lineTo(122,10);g.closePath()},'#9aa3b5',11);P(()=>{g.moveTo(-122,10);g.lineTo(-60,-60);g.lineTo(40,-36);g.lineTo(122,10);g.closePath()},'#7d869a',0);ln2(-84,-120,-50,-90,7,'#7d869a');ln2(70,-90,92,-130,7,'#7d869a');P(rr(-84,-288,172,96,46),'#3a2a3a',8);eye(-34,-240,33,.9+z*.02,.1,.2);eye(38,-240,37,.9+z*.02,.1,.2);g.restore();for(let i=0;i<3;i++){const q=fr2(t*1.3+i/3);g.globalAlpha=1-q;drop([-136,138,120][i],-250+q*150+i*20,15);g.globalAlpha=1}}
 else{limb(-84,-130,-160,-150,-112,hi?-330+wv:-90+wv*.3,COL.PANIC[1]);hand(-112,hi?-330+wv:-90+wv*.3,COL.PANIC[0]);
  FACE.PANIC(t,Math.max(am,ruhig?0:id=='hair'||id=='oh'?0:.12,puls(t,an('that')-1.1,1)*.7,wild?.5:0),id=='spikes'?-.9:id=='oh'?-.9:jung&&t<an('aww')-.5?.7:jung?.6:sp=='PANIC'?(id=='why'?1:.5):schau('PANIC'));
  if(duft){g.save();g.translate(-62,-318);for(let i=0;i<5;i++)P(ell(Math.cos(i*1.257)*19,S(i*1.257)*19,14,14),'#ff8fc7',5);P(ell(0,0,10,10),'#ffd34d',5);g.restore()}
  if(lat){const y=-205+S(t*24)*6;limb(84,-130,150,-150,122,y-30,COL.PANIC[1]);g.save();g.translate(122,y+78);lampe();g.restore();hand(122,y-28,COL.PANIC[0])}
  else{const oh=ss(an('oh')-.35,an('oh')-.1,t)*0,pt=id=='why'||id=='mom'?1:0,gz=id=='take'?1:0;const y=-120-60*pt+S(t*26)*(ruhig?2:8);limb(84,-130,135,-120,126,y,COL.PANIC[1]);hand(126,y,COL.PANIC[0])}}
 g.restore();
 if(fl){g.save();g.translate(PX.GREED,FL-12+hop('GREED',t));const k=back((t-an('spray')+.15)*5),pf=t>an('flower')-.65&&t<an('flower')-.3;limb(80,-120,125,-120,100,-175,COL.GREED[1]);g.save();g.translate(100,-215);g.scale(k,k);g.rotate(pf?.2:0);P(rr(-36,-40,72,104,16),'#ff8fc7',9);P(rr(-18,-70,36,32,6),'#fff',7);P(rr(10,-66,26,14,5),'#fff',6);for(let i=0;i<5;i++)P(ell(Math.cos(i*1.257)*14,12+S(i*1.257)*14,10,10),'#fff',0);P(ell(0,12,8,8),'#ffd34d',0);g.restore();hand(98,-165,COL.GREED[0]);g.restore()}
 // Duftwolke
 const pu=t-an('flower')+.65;if(pu>0&&pu<1.4)for(let i=0;i<9;i++){const q=cl(pu*1.5-i*.05);g.globalAlpha=.75*(1-ss(.7,1.4,pu));P(ell(325+q*(40+rnd(i)*150),1330-q*(rnd(i+4)-.3)*150,18+q*42,16+q*38),i%2?'#ffc3e1':'#ff9fd0',0);g.globalAlpha=1}
 // LAZY
 const wk=['belly','pillow','get','eyes'].includes(id)&&t<en(id)+.25;g.save();g.translate(PX.LAZY,FL-18+hop('LAZY',t));g.rotate((wk?.02:.07)+.025*S(t*2.1));FACE.LAZY(t,laut('LAZY',t),wk?.55:0);g.restore();
 if(!wk)for(let i=0;i<2;i++){const r=fr2(t*.7+i*.5);g.globalAlpha=1-r;txt('Z',PX.LAZY+70+r*40,1170+hop('LAZY',t)-r*120,44+r*34,'#fff');g.globalAlpha=1}
 // LOGIC mit Honigbrot
 const gegeben=t>sprung()+.5,zweit=t>an('aah')+.3,giesst=t<an('honey')+.2||t>an('more')-.25&&t<en('more')+.3,n=t<an('more')?1:3;g.save();g.translate(PX.LOGIC,FL-6+hop('LOGIC',t));FACE.LOGIC(t,laut('LOGIC',t),sp=='LOGIC'?(['where','hair'].includes(id)?-.7:-.05):giesst?0:jung?-.5:schau('LOGIC',.8),giesst&&sp!='LOGIC'?.8:jung&&t>an('aww')-.5?.7:.15,.36);
 const ziehen=t>zip0()-.3&&t<zip1()+.2;
 if(!gegeben||zweit){const hy=zweit?-58-30*back((t-an('aah')-.3)*3)*0:-46;limb(-84,-130,-150,-50,-88,hy+8,COL.LOGIC[1]);g.save();g.translate(0,hy);brot(zweit?3:n);g.restore();hand(-90,hy+2,COL.LOGIC[0]);
  if(zweit){limb(84,-130,150,-50,88,hy+8,COL.LOGIC[1]);hand(90,hy+2,COL.LOGIC[0])}
  else if(ziehen){const zy=mix(-330,-120,ss(zip0(),zip1(),t));limb(84,-130,150,-170,122,zy,COL.LOGIC[1]);hand(122,zy,COL.LOGIC[0])}
  else{const kp=giesst?-1.9:0,jx=giesst?104:120,jy=giesst?-160:-120;limb(84,-130,165,-120,jx+14,jy,COL.LOGIC[1]);g.save();g.translate(jx,jy);g.rotate(kp);P(rr(-34,-42,68,74,18),'#ffb400',8);P(rr(-28,-62,56,22,7),'#fff3d0',7);P(rr(-34,-18,68,26,2),'#fff',0);g.restore();hand(jx+18,jy+10,COL.LOGIC[0]);if(giesst){g.lineCap='round';ln2(48,-150,40+S(t*6)*4,hy-38,18,INK);ln2(48,-150,40+S(t*6)*4,hy-38,10,'#ffb400')}}}
 else{limb(-84,-130,-140,-80,-100,-60,COL.LOGIC[1]);hand(-100,-60,COL.LOGIC[0]);const u=sp=='LOGIC'?1:0;limb(84,-130,140,-100,118,-60-80*u,COL.LOGIC[1]);hand(118,-60-80*u,COL.LOGIC[0])}
 g.restore();
 if(!wild)for(const n2 in PX)schild(n2,t);else for(const n2 in PX)schild(n2,t)}
function schild(n,t){tag(n,PX[n]+(n=='LAZY'?-26:0),FL+hop(n,t)-(n=='GREED'?468:n=='PANIC'?440:n=='LOGIC'?430:425))}
function jungtier(t){const a=sprung();if(t<a)return;const u=cl((t-a)/.55),x=mix(540,518,u),y=mix(812,1745,u*u)-330*S(PI*u),ess=t>a+.6;g.save();g.translate(x,y);const s=mix(1.15,1.25,u);const q=1+.06*S(t*9)*(ess?1:0)+.25*puls(t,a+.55,.25);g.scale(q,2-q);baer(s,ess&&t<an('aah')?{l:[-22,-82],r:[22,-82],vornArm:1,t,m:.5+.5*S(t*16)}:{winkt:1,t,m:ess?.6:.3});
 if(ess&&t<an('aah')){g.save();g.translate(0,-88*s);g.scale(.5,.5);brot(2);g.restore();for(let i=0;i<3;i++){const r=fr2(t*1.8+i/3);g.globalAlpha=1-r;P(ell((i-1)*60*r,-80*s+r*80,5,4),'#d99a4e',0);g.globalAlpha=1}}g.restore();
 if(t>an('baby')-.1&&t<an('mom'))for(let i=0;i<3;i++){const r=fr2(t*.8+i/3);g.globalAlpha=1-r;herz(x+(i-1)*85,1500-r*120,22);g.globalAlpha=1}}
function herz(x,y,s){P(()=>{g.moveTo(x,y+s);g.bezierCurveTo(x-s*2,y-s*.3,x-s*.9,y-s*1.5,x,y-s*.5);g.bezierCurveTo(x+s*.9,y-s*1.5,x+s*2,y-s*.3,x,y+s)},'#ff4f7e',6)}
function mutter(t){const k=back((t-mama())*1.5),lieb=ss(en('aah'),en('aah')+.4,t),s=7.2;g.save();g.translate(mix(900,575,cl(k)),1560+(1-k)*1250);g.rotate(.015*S(t*2));
 baer(s,{c:'#8a5230',h:'#d9a877',lw:12,auge:11,boese:lieb<.5,m:lieb<.5?.9+.3*S(t*20):0,krallen:lieb<.5?14:0,l:lieb<.5?[-92,-140+5*S(t*9)]:[-74,-60],r:[mix(92,70,lieb),mix(-140,-52,lieb)+5*S(t*9)*(1-lieb)],t});g.restore();
 if(lieb>0)for(let i=0;i<4;i++){const r=fr2(t*.6+i/4);g.globalAlpha=(1-r)*lieb;herz(880+(i-1.5)*95,1080-r*260,34);g.globalAlpha=1}}
