// TraitFight-Figuren: PANIC, LOGIC, GREED, LAZY (Canvas 2D, Ursprung = Fusspunkt, ca. 330 hoch)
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
 g.lineWidth=9;g.strokeStyle='#ffd34d';g.beginPath();g.arc(36,-205,40,0,7);g.stroke();if(m>.12){mouth(4,-128,34,16+m*44);P(()=>g.rect(14,-142,13,13),'#ffd34d',4)}else{P(()=>{g.moveTo(-36,-148);g.quadraticCurveTo(0,-100,44,-152);g.closePath()},'#fff',8);P(()=>g.rect(14,-142,13,16),'#ffd34d',4)}
 P(rr(-88,-312,176,24,10),'#2b2340',8);P(rr(-56,-408,112,100,10),'#2b2340',9);g.fillStyle='#e8445a';g.fillRect(-51,-336,102,20)},
LAZY(t,m,open=0){bean(COL.LAZY,98,290);eye(-38,-196,34,0,.1,open>.5?.22:.4,1-open,COL.LAZY[0]);eye(38,-196,34,0,.1,open>.5?.22:.4,1-open,COL.LAZY[0]);mouth(0,-120,22+m*6,12+m*44+(1-open)*(10+8*S(t*5)));
 P(()=>{g.moveTo(-84,-238);g.bezierCurveTo(-60,-350,40,-400,118,-318);g.bezierCurveTo(70,-318,80,-280,84,-238);g.closePath()},'#ff5d8f',9);P(rr(-94,-256,188,36,18),'#fff',8);P(ell(124,-300+S(t*5)*5,25,25),'#fff',8)}};
function tag(n,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.font='34px L';const w=g.measureText(n).width+36;P(rr(-w/2,-25,w,50,25),'#fff',7);txt(n,0,2,34,COL[n][1],null);g.restore()}
function sky(w,h){const k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#123a5c');k.addColorStop(.45,'#2c7f8f');k.addColorStop(.75,'#f2b178');g.fillStyle=k;g.fillRect(0,0,w,h)}
function cloud(x,y,s,c){g.fillStyle=c;g.beginPath();for(const[a,b,r]of[[0,0,80],[90,-36,100],[200,-10,90],[290,14,64],[140,34,90]]){g.moveTo(x+(a+r)*s,y+b*s);g.arc(x+a*s,y+b*s,r*s,0,7)}g.fill()}
