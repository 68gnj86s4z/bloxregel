const C=document.getElementById('c'),g=C.getContext('2d');const INK='#1c1430';
const COL={GREED:['#3fbf63','#249447'],PANIC:['#ff8a2b','#e0651a'],LOGIC:['#8f6bff','#6a45dd'],LAZY:['#4fb8ff','#2a8fdc']};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},S=Math.sin,PI=Math.PI;
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const rnd=i=>{const x=S(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function size(w,h){C.width=w;C.height=h;g.lineJoin=g.lineCap='round'}
function P(f,fill,lw=9,st=INK){g.beginPath();f();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}}
const ell=(x,y,a,b,r=0)=>()=>g.ellipse(x,y,a,b,r,0,7);
const rr=(x,y,w,h,r)=>()=>g.roundRect(x,y,w,h,r);
function txt(s,x,y,sz,fill,o=INK,lw=sz*.2,al='center'){g.font=`${sz}px L`;g.textAlign=al;g.textBaseline='middle';if(o){g.lineWidth=lw;g.strokeStyle=o;g.strokeText(s,x,y)}g.fillStyle=fill;g.fillText(s,x,y)}
function limb(x1,y1,cx,cy,x2,y2,col,w=34){for(const[c,l]of[[INK,w+16],[col,w]]){g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.lineWidth=l;g.strokeStyle=c;g.stroke()}}
function hand(x,y,col){P(ell(x,y,27,26),col,8)}
// body origin = feet centre; body 190 wide, 330 high
function bean(col,w=95,h=330){const[a,b]=col;P(()=>{g.moveTo(-w,-40);g.bezierCurveTo(-w-12,-h*.6,-w+5,-h,0,-h);g.bezierCurveTo(w-5,-h,w+12,-h*.6,w,-40);g.bezierCurveTo(w,10,-w,10,-w,-40)},a,0);
 g.save();g.clip();g.fillStyle=b;g.beginPath();g.ellipse(-26,-h*.58,w*1.08,h*.62,0,0,7);g.rect(w*3,-h*2,-w*6,h*3);g.fill('evenodd');g.fillStyle='#ffffff55';g.beginPath();g.ellipse(-w*.5,-h*.84,13,26,.6,0,7);g.fill();g.restore();
 g.lineWidth=11;g.strokeStyle=INK;g.stroke&&(g.beginPath(),g.moveTo(-w,-40),g.bezierCurveTo(-w-12,-h*.6,-w+5,-h,0,-h),g.bezierCurveTo(w-5,-h,w+12,-h*.6,w,-40),g.bezierCurveTo(w,10,-w,10,-w,-40),g.closePath(),g.stroke())}
function eye(x,y,r,px,py,ps=.42,lid=0,col='#fff'){P(ell(x,y,r,r*1.12),'#fff',8);g.save();g.beginPath();g.ellipse(x,y,r-3,r*1.12-3,0,0,7);g.clip();g.fillStyle=INK;g.beginPath();g.arc(x+px*r*.5,y+py*r*.5,r*ps,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+px*r*.5-r*.14,y+py*r*.5-r*.16,r*.13,0,7);g.fill();if(lid>0){g.fillStyle=col;g.fillRect(x-r-5,y-r*1.3,2*r+10,r*2.6*lid);g.fillStyle=INK;g.fillRect(x-r-5,y-r*1.3+r*2.6*lid,2*r+10,7)}g.restore()}
function brow(x,y,w,a){g.save();g.translate(x,y);g.rotate(a);g.lineWidth=15;g.strokeStyle=INK;g.beginPath();g.moveTo(-w,0);g.lineTo(w,0);g.stroke();g.restore()}
function mouth(x,y,w,h){if(h<7){g.lineWidth=9;g.strokeStyle=INK;g.beginPath();g.moveTo(x-w*.7,y);g.lineTo(x+w*.7,y);g.stroke();return}
 P(()=>g.roundRect(x-w,y-h*.45,2*w,h,Math.min(w,h/2)),'#5b1230',9);g.save();g.clip();g.fillStyle='#ff6b81';g.beginPath();g.ellipse(x,y+h*.5,w*.8,h*.38,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x-w*.7,y-h*.45,w*1.4,Math.min(12,h*.2));g.restore()}
function drop(x,y,s){P(()=>{g.moveTo(x,y-s*1.5);g.quadraticCurveTo(x+s*1.3,y+s*.6,x,y+s);g.quadraticCurveTo(x-s*1.3,y+s*.6,x,y-s*1.5)},'#bfeaff',5)}
const FACE={
PANIC(t,m,look=.9){for(let i=-2;i<=2;i++)P(()=>{const a=i*.32+S(t*31+i)*.05;g.moveTo(i*26-17,-312+Math.abs(i)*9);g.lineTo(i*26+S(a)*80,-312-78*Math.cos(a));g.lineTo(i*26+17,-312+Math.abs(i)*9)},'#7a2d10',8);
 bean(COL.PANIC);const j=S(t*50)*.07;eye(-36,-236,37,look+j,.1,.2);eye(38,-240,43,look+j,.1,.2);brow(-40,-297,24,-.35);brow(44,-304,26,.35);mouth(2,-140,36+m*12,18+m*70);
 const d=(t*1.6)%1;g.globalAlpha=1-d;drop(-98-d*26,-262+d*60,13);drop(104+d*22,-286+d*70,11);g.globalAlpha=1},
LOGIC(t,m,lx=0,ly=.7,lid=.36){P(ell(0,-352,38,32),'#35205f',9);bean(COL.LOGIC);P(()=>{g.moveTo(-80,-262);g.bezierCurveTo(-64,-342,64,-342,80,-262);g.bezierCurveTo(30,-306,-10,-300,-80,-262)},'#35205f',8);
 for(const x of[-40,42]){P(ell(x,-216,42,42),'#e9fbff',0);eye(x,-216,34,lx,ly,.4,lid,COL.LOGIC[0]);g.lineWidth=10;g.strokeStyle='#ffd34d';g.beginPath();g.arc(x,-216,43,0,7);g.stroke()}g.beginPath();g.moveTo(-3,-220);g.lineTo(4,-220);g.stroke();
 mouth(2,-136,24,m*38)},
GREED(t,m,lx=-.5){bean(COL.GREED,98,300);eye(-38,-205,33,lx,.6,.4,.22,COL.GREED[0]);eye(36,-205,33,lx,.6,.4,.22,COL.GREED[0]);brow(-40,-248,26,.3);brow(38,-248,26,-.3);
 g.lineWidth=9;g.strokeStyle='#ffd34d';g.beginPath();g.arc(36,-205,40,0,7);g.stroke();P(()=>{g.moveTo(-36,-148);g.quadraticCurveTo(0,-100,44,-152);g.closePath()},'#fff',8);P(()=>g.rect(14,-142,13,16),'#ffd34d',4);
 P(rr(-88,-312,176,24,10),'#2b2340',8);P(rr(-56,-408,112,100,10),'#2b2340',9);g.fillStyle='#e8445a';g.fillRect(-51,-336,102,20)},
LAZY(t,m,open=0){bean(COL.LAZY,98,290);eye(-38,-196,34,0,.1,open>.5?.22:.4,1-open,COL.LAZY[0]);eye(38,-196,34,0,.1,open>.5?.22:.4,1-open,COL.LAZY[0]);mouth(0,-120,22+m*6,12+m*44+(1-open)*(10+8*S(t*5)));
 P(()=>{g.moveTo(-84,-238);g.bezierCurveTo(-60,-350,40,-400,118,-318);g.bezierCurveTo(70,-318,80,-280,84,-238);g.closePath()},'#ff5d8f',9);P(rr(-94,-256,188,36,18),'#fff',8);P(ell(124,-300+S(t*5)*5,25,25),'#fff',8)}};
function tag(n,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.font='34px L';const w=g.measureText(n).width+36;P(rr(-w/2,-25,w,50,25),'#fff',7);txt(n,0,2,34,COL[n][1],null);g.restore()}
function sky(w,h){const k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#123a5c');k.addColorStop(.45,'#2c7f8f');k.addColorStop(.75,'#f2b178');g.fillStyle=k;g.fillRect(0,0,w,h)}
function cloud(x,y,s,c){g.fillStyle=c;g.beginPath();for(const[a,b,r]of[[0,0,80],[90,-36,100],[200,-10,90],[290,14,64],[140,34,90]]){g.moveTo(x+(a+r)*s,y+b*s);g.arc(x+a*s,y+b*s,r*s,0,7)}g.fill()}
const LN=[['p1','PANIC',"WE'RE SINKING!",.25,.72],['p2','PANIC','WHY ARE YOU|DRILLING A HOLE?!',1.12,1.04],['l1','LOGIC','TRUST ME.',2.6,.61],['z1','LAZY','UH OH.',4.1,.61]];
window.AMP={};function amp(n,t){let m=0;for(const[k,w,,a,d]of LN)if(w==n&&t>=a&&t<a+d){const A=AMP[k];m=A?A[Math.floor((t-a)*30)]||0:.5}return m}
const PX={GREED:195,PANIC:405,LOGIC:665,LAZY:895};
function frame(t){size(1080,1920);const W=1080;const crack=3.45,br=t>crack;sky(W,1920);
 cloud(-150+t*14,420,1.5,'#1d5570');cloud(560-t*10,300,1.7,'#1a4d69');cloud(180+t*18,760,1.2,'#3b93997a');cloud(760-t*12,820,1.1,'#3b93997a');
 g.strokeStyle='#d5f4ff66';g.lineWidth=5;for(let i=0;i<70;i++){const y=((rnd(i)*2100+t*(1900+rnd(i+9)*700))%2100)-100,x=rnd(i+50)*1200-60-y*.06;g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+70);g.stroke()}
 g.save();let z=1+.02*t+.42*ss(2.35,2.75,t)-.5*ss(3.42,3.6,t)+.1*ss(3.7,5,t);const fx=540+ (PX.LOGIC-540)*ss(2.35,2.75,t)*(1-ss(3.42,3.6,t)),fy=1400;
 const sh=br?28*Math.exp(-(t-crack)*4):(t<2.4?3:1.5);g.translate(fx+S(t*71)*sh,fy+S(t*93)*sh);g.scale(z,z);g.translate(-fx,-fy);
 const rock=(br?.05*Math.exp(-(t-crack)*2)*S((t-crack)*17):0)+.008*S(t*3);g.translate(540,1560);g.rotate(rock);g.translate(-540,-1560);
 // back hull
 P(()=>{g.moveTo(20,1230);g.lineTo(1060,1230);g.lineTo(985,1690);g.lineTo(95,1690);g.closePath()},'#7d4526',0);
 g.strokeStyle='#5e3119';g.lineWidth=7;for(let y=1310;y<1690;y+=78){g.beginPath();g.moveTo(40,y);g.lineTo(1040,y);g.stroke()}
 const fl=1615,bob=(n,a=8,f=4)=>S(t*f+PX[n])*a,hop=br?-90*Math.max(0,S((t-crack)*6.5))*(t-crack<.48?1:0):0;
 // GREED + chest
 g.save();g.translate(PX.GREED,fl-70+bob('GREED',4)+hop*.7);g.scale(.98,.98);FACE.GREED(t,0,br?.6:-.3);g.restore();
 // LAZY in ring
 g.save();g.translate(PX.LAZY,fl-55+bob('LAZY',9,2.4)+hop);g.rotate(br?0:.1+.03*S(t*2));FACE.LAZY(t,amp('LAZY',t),br?1:0);g.restore();
 if(!br){const q=(t*.7)%1;for(let i=0;i<2;i++){const r=(q+i*.5)%1;g.globalAlpha=1-r;txt('Z',PX.LAZY+50+r*40,1165-r*120,44+r*34,'#fff');g.globalAlpha=1}}
 // PANIC
 const am=amp('PANIC',t);g.save();g.translate(PX.PANIC+S(t*37)*3,fl-14+bob('PANIC',7,13)+hop);const wav=S(t*24)*26;limb(-84,-130,-160,-150,-118,-330+wav,COL.PANIC[1]);hand(-118,-330+wav,COL.PANIC[0]);FACE.PANIC(t,br?1:Math.max(am,.12));
 const pt=ss(1.05,1.2,t);limb(84,-130,135,-110,150,-190+60*pt+S(t*26)*8,COL.PANIC[1]);hand(150,-190+60*pt+S(t*26)*8,COL.PANIC[0]);g.restore();
 // LOGIC + drill
 const lk=ss(2.3,2.45,t),vib=br||t>2.35&&t<3.0?0:S(t*160)*4;g.save();g.translate(PX.LOGIC,fl-8+hop*.3);const down=lk*(1-ss(3.05,3.2,t));
 g.save();g.translate(vib,0);FACE.LOGIC(t,amp('LOGIC',t),-.1*down,br?.9:.75-.8*down,.42-.12*down);g.restore();
 const dy=(t<2.35?t*8:19+ss(3.05,3.45,t)*30),dx=vib*1.4;
 const hy=-112+dy;
 P(rr(-11+dx,hy,22,80,6),'#dfe7ef',8);P(()=>{g.moveTo(-26+dx,-52+dy);g.lineTo(26+dx,-52+dy);g.lineTo(dx,42+dy);g.closePath()},'#f4f8fb',8);
 const sp=(t*9)%1;g.lineWidth=8;g.strokeStyle=INK;for(let i=0;i<4;i++){const y=((i/4+sp/4)%1)*80,w2=26*(1-y/94);g.beginPath();g.moveTo(-w2+dx,-52+dy+y);g.lineTo(w2+dx,-44+dy+y);g.stroke()}
 limb(-84,-130,-140,-60,-74+dx,hy+4,COL.LOGIC[1]);limb(84,-130,140,-60,74+dx,hy+4,COL.LOGIC[1]);
 P(rr(-34+dx,hy-14,68,64,14),'#e8445a',9);P(rr(-96+dx,hy-16,192,34,17),'#ffcf3f',9);
 hand(-76+dx,hy,COL.LOGIC[0]);hand(76+dx,hy,COL.LOGIC[0]);g.restore();
 // water inside
 const wl=1500-t*8+(br?(t-crack)*34:0);g.save();g.beginPath();g.moveTo(40,1100);g.lineTo(1040,1100);g.lineTo(985,1700);g.lineTo(95,1700);g.clip();const wp=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,1700);for(let x=0;x<=1080;x+=20)g.lineTo(x,wl+o+S(x*.017+t*6+o)*9+S(x*.04-t*9)*5);g.lineTo(1080,1700);g.fill()};wp(0,'#1f9dff55');g.beginPath();for(let x=0;x<=1080;x+=20)g.lineTo(x,wl+S(x*.017+t*6)*9+S(x*.04-t*9)*5);g.lineWidth=13;g.strokeStyle='#eafcff';g.stroke();
 if(br){const q=cl((t-crack)*1.4);g.strokeStyle='#eafcff';g.lineWidth=9;for(let i=1;i<4;i++){g.globalAlpha=.9;g.beginPath();g.ellipse(PX.LOGIC,wl+20,(40*i+((t*140)%40))*q,(9*i+4)*q,0,0,7);g.stroke()}g.globalAlpha=1}g.restore();
 // splash + chips from drill
 if(t<2.35||t>3.05&&t<3.9)for(let i=0;i<16;i++){const q=(t*2.3+rnd(i))%1,a=-PI/2+(rnd(i+3)-.5)*2,v=(br?330:190)*(0.6+rnd(i+7));const x=PX.LOGIC+Math.cos(a)*v*q,y=wl+S(a)*v*q+300*q*q;g.globalAlpha=1-q*q;if(i%3)drop(x,y,11);else{g.save();g.translate(x,y);g.rotate(q*9);P(()=>g.rect(-13,-6,26,12),'#d98a4b',5);g.restore()}g.globalAlpha=1}
 // front hull
 P(()=>{g.moveTo(40,1640);g.quadraticCurveTo(540,1666,1040,1640);g.quadraticCurveTo(1000,1790,880,1830);g.lineTo(200,1830);g.quadraticCurveTo(80,1790,40,1640)},'#c9743a',12);
 g.save();g.clip();g.fillStyle='#a95a29';g.fillRect(0,1745,1080,160);g.strokeStyle='#8a451d';g.lineWidth=8;for(const y of[1745,1800]){g.beginPath();g.moveTo(0,y-20);g.quadraticCurveTo(540,y+22,1080,y-20);g.stroke()}
 if(br){const q=cl((t-crack)*5);g.strokeStyle=INK;g.lineWidth=13;for(const s of[[0,0,-40,60,10,110,-50,190,-10,280],[-40,60,-120,90,-150,140],[10,110,90,130,130,190]]){g.beginPath();for(let i=0;i<s.length*q;i+=2)g.lineTo(PX.LOGIC+s[i],1650+s[i+1]*.62);g.stroke()}}g.restore();
 P(()=>{g.moveTo(25,1628);g.quadraticCurveTo(540,1654,1055,1628);g.lineTo(1048,1660);g.quadraticCurveTo(540,1688,32,1660);g.closePath()},'#f0a057',10);
 for(const[a,b]of[[-4,40],[1084,1040]]){const m=a<500?1:-1;P(()=>{g.moveTo(a,1215);g.lineTo(a+40*m,1215);g.lineTo(b+36*m,1665);g.lineTo(b,1665);g.closePath()},'#c9743a',10)}
 // tags
 const ty={GREED:1098,PANIC:1160,LOGIC:1168,LAZY:1180};for(const n in PX)tag(n,PX[n]+(n=='LAZY'?-20:0),ty[n]+hop*(n=='LOGIC'?.3:n=='GREED'?.7:1),1);
 g.restore();
 // fog hides the ground
 for(let i=0;i<9;i++)cloud(-260+i*165+S(t*.8+i)*40,1880+(i%2)*34,.95,i%2?'#ffe3c8d9':'#fff1e0e6');const f=g.createLinearGradient(0,1720,0,1920);f.addColorStop(0,'#fff1e000');f.addColorStop(1,'#fff1e0');g.fillStyle=f;g.fillRect(0,1700,1080,220);
 // headline
 txt('WHO GETS OFF',540,265,104,'#fff');txt('THIS BOAT ALIVE?',540,375,104,'#ffd34d');txt('@traitfight',540,475,38,'#ffffffcc',null);
 // speech
 for(const[k,w,s,a,d]of LN){const e=a+d+(k=='p1'?.12:.28);if(t<a-.03||t>e)continue;const q=back((t-a+.03)*7),ls=s.split('|'),sz=w=='LOGIC'?104:ls.length>1?84:100;g.font=`${sz}px L`;const bw=Math.max(...ls.map(x=>g.measureText(x).width))+90,bh=ls.length*sz*1.06+62;const sx=w=='LOGIC'?665:PX[w],cx=cl(sx,bw/2+40,1040-bw/2),by=w=='LOGIC'?690:830;
  g.save();g.translate(sx,by+bh/2+70);g.scale(q,q);g.rotate(w=='PANIC'?S(t*40)*.008:0);g.translate(-sx,-(by+bh/2+70));const c=COL[w][0];P(()=>{g.roundRect(cx-bw/2,by-bh/2,bw,bh,44)},c,12);P(()=>{g.moveTo(sx-34,by+bh/2-8);g.lineTo(sx+(w=='LAZY'?0:6),by+bh/2+62);g.lineTo(sx+34,by+bh/2-8)},c,0);g.lineWidth=12;g.strokeStyle=INK;g.beginPath();g.moveTo(sx-34,by+bh/2);g.lineTo(sx+6,by+bh/2+62);g.lineTo(sx+34,by+bh/2);g.stroke();
  ls.forEach((x,i)=>txt(x,cx,by+(i-(ls.length-1)/2)*sz*1.06+4,sz,'#fff',INK,16));g.restore()}
}
function avatar(){size(1080,1080);g.fillStyle='#ffd34d';g.fillRect(0,0,1080,1080);g.save();g.translate(540,540);g.fillStyle='#ffbe1f';for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,900,i*PI/6,i*PI/6+PI/12);g.fill()}g.restore();
 g.save();g.translate(372,1120);g.rotate(-.05);g.scale(2.1,2.1);FACE.PANIC(.1,1,.8);g.restore();g.save();g.translate(725,1135);g.rotate(.04);g.scale(2.1,2.1);FACE.LOGIC(0,0,-.75,.1,.36);g.restore()}
function banner(){size(2560,1440);sky(2560,1440);for(const[x,y,s,c]of[[-100,300,2,'#1d5570'],[700,180,1.8,'#1a4d69'],[1700,280,2.2,'#1d5570'],[200,1000,2,'#f7c795'],[1100,1060,2.2,'#f7c795'],[1900,1000,2.2,'#f7c795']])cloud(x,y,s,c);
 // safe area 507..2053 x 508..931
 const s=(n,x,f)=>{g.save();g.translate(x,962);g.scale(1.06,1.06);f();g.restore()};
 s('G',640,()=>FACE.GREED(0,0,.7));s('P',850,()=>FACE.PANIC(.1,1,.9));s('L',1715,()=>FACE.LOGIC(0,0,-.7,.1,.36));s('Z',1925,()=>FACE.LAZY(.2,0,0));
 g.fillStyle='#fff1e0';for(let i=0;i<16;i++)cloud(-200+i*190,1010+(i%2)*26,.95,'#fff1e0');g.fillRect(0,1020,2560,420);
 txt('TRAIT',1282,620,150,'#fff',INK,34);txt('FIGHT',1282,752,150,'#ffd34d',INK,34);txt('ONE BAD SITUATION. WHO WINS?',1282,868,42,'#fff',INK,12)}
