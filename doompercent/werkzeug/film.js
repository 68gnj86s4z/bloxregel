const g=C.getContext('2d'),S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},L=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2},rnd=i=>{const x=S(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const ell=(x,y,a,b,r=0)=>()=>g.ellipse(x,y,a,b,r,0,7),rr=(x,y,w,h,r)=>()=>g.roundRect(x,y,w,h,r);
const F=(f,c)=>{g.beginPath();f();g.fillStyle=c;g.fill()};
const bt=(s,x,y,z,c,al='center')=>{g.font=`${z}px Barlow`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const ln=(pts,w,c)=>{g.beginPath();pts.forEach((p,i)=>p.length==2?(i?g.lineTo(...p):g.moveTo(...p)):g.quadraticCurveTo(...p));g.lineWidth=w;g.strokeStyle=c;g.stroke()};
let K={x:0,y:2.4,z:-6,f:1500,h:900};
const pr=(x,y,z)=>{const d=Math.max(.15,z-K.z);return[540+(x-K.x)*K.f/d,K.h-(y-K.y)*K.f/d,K.f/d]};
const quad=(a,c)=>F(()=>a.forEach((p,i)=>{const q=pr(...p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}),c);
function kid(t,o){const{sk,hair,top,bot,mood='ok',style=0,fl=0}=o,sw=S(t*3+(o.p||0))*12;
 ln([[-32,120],[-50+sw,190,-34+sw*1.6,262]],46,bot);ln([[32,120],[62-sw,186,58-sw*1.6,250]],46,bot);
 at(-34+sw*1.6,270,1,.25,()=>F(()=>g.roundRect(-34,-18,64,36,16),'#f4f1ea'));at(60-sw*1.6,258,1,-.3,()=>F(()=>g.roundRect(-30,-18,64,36,16),'#f4f1ea'));
 const A=o.arms||[[-170,-90],[170,-70]];for(const[i,a]of A.entries()){const s=i?1:-1;ln([[s*66,-34],[s*120,(a[1]-34)/2+22,a[0],a[1]]],40,top);F(ell(a[0],a[1],25,25),sk)}
 F(()=>{g.moveTo(-84,-50);g.quadraticCurveTo(0,-84,84,-50);g.lineTo(78,130);g.quadraticCurveTo(0,154,-78,130);g.closePath()},top);
 if(o.over){F(()=>{g.roundRect(-58,0,116,140,16)},bot);ln([[-46,6],[-52,-62]],15,bot);ln([[46,6],[52,-62]],15,bot);F(ell(-46,8,8,8),'#f6d36b');F(ell(46,8,8,8),'#f6d36b');F(rr(-26,44,52,42,8),'#0002')}
 F(()=>g.rect(20,-66,70,204),'#0000');g.save();g.globalAlpha=.1;F(()=>{g.moveTo(34,-70);g.quadraticCurveTo(70,-62,84,-50);g.lineTo(78,130);g.lineTo(40,140)},'#000');g.restore();
 F(rr(-22,-96,44,50,16),sk);
 at(0,-190,1,(o.tilt||0)+S(t*2.2+(o.p||0))*.05,()=>{
  if(style==1)for(const s of[-1,1]){const u=S(t*3+s)*16;ln([[s*92,-30],[s*176,-70+u,s*168,-190+u]],50,hair);F(ell(s*168,-206+u,24,32),hair);F(ell(s*150,-84+u*.5,24,13),'#f2545b')}
  if(style==2)F(ell(0,-36,136,116),hair);
  F(rr(-112,-112,224,222,96),sk);g.save();g.beginPath();g.roundRect(-112,-112,224,222,96);g.clip();g.globalAlpha=.09;g.fillStyle='#000';g.beginPath();g.ellipse(-36,-20,128,150,0,0,7);g.rect(300,-300,-600,600);g.fill('evenodd');g.restore();
  if(style==0)F(()=>{g.moveTo(-118,0);g.quadraticCurveTo(-130,-136,0,-134);g.quadraticCurveTo(130,-136,118,0);g.quadraticCurveTo(96,-72,10,-62);g.quadraticCurveTo(-90,-62,-118,0)},hair);
  if(style==1){F(()=>{g.moveTo(-116,10);g.quadraticCurveTo(-134,-138,0,-136);g.quadraticCurveTo(134,-138,116,10);g.quadraticCurveTo(92,-76,0,-84);g.quadraticCurveTo(-92,-76,-116,10)},hair);for(const[x,y]of[[-62,42],[-46,54],[-74,56],[62,42],[46,54],[74,56]])F(ell(x,y,5,5),'#d98a5b')}
  if(style==2)F(()=>{g.moveTo(-112,-20);g.quadraticCurveTo(-60,-96,0,-90);g.quadraticCurveTo(60,-96,112,-20);g.lineTo(112,-100);g.lineTo(0,-140);g.lineTo(-112,-100)},hair);
  const lx=(o.lx||0)*12,ly=(o.ly||0)*10,wide=mood!='ok';for(const s of[-1,1]){if(wide){F(ell(s*46,4,27,31),'#fff');F(ell(s*46+lx,6+ly,12,14),'#2b2233')}else{F(ell(s*46+lx,4+ly,13,18),'#2b2233');F(ell(s*46+lx-4,-3+ly,5,5),'#fff')}ln([[s*46-20,wide?-46-(s>0?2:8):-36],[s*46+20,wide?-46-(s>0?8:2):-36]],9,o.br||hair)}
  if(mood=='scream'){F(rr(-32,46,64,46+S(t*40)*3,26),'#6a1f33');F(ell(0,84,20,10),'#f07a86')}else if(mood=='worry')ln([[-26,66],[-13,54,0,66],[13,78,26,66]],8,'#5c3030');else ln([[-20,60],[0,74,22,58]],8,'#5c3030')})}
const NIA={sk:'#f6c9a4',hair:'#e0662e',top:'#f4f0e6',bot:'#2aa198',over:1,style:1,br:'#b04a1c'},LEO={sk:'#8a5a3c',hair:'#2b2024',top:'#5f7fd1',bot:'#39405e',style:2,p:2},MIN={sk:'#f0c8a0',hair:'#27222e',top:'#e7a93c',bot:'#5a4a7a',style:0,p:4};
const TEA={sk:'#e8b591',hair:'#9a98a3',top:'#8c5aa8',bot:'#4a4458',style:0,p:1};
function ham(t,run=1){F(ell(0,0,128,128),'#bfe9f255');g.save();g.beginPath();g.arc(0,0,126,0,7);g.clip();at(0,26,1,S(t*18)*.06*run,()=>{F(ell(0,6,74,60),'#e9a45a');F(ell(22,22,46,38),'#fff3df');F(ell(-8,-42,20,20),'#e9a45a');F(ell(-8,-42,10,10),'#f5b9a0');F(ell(54,-36,20,20),'#e9a45a');F(ell(54,-36,10,10),'#f5b9a0');F(ell(42,-8,46,38),'#e9a45a');F(ell(60,8,26,20),'#fff3df');F(ell(44,-10,8,10),'#2b2233');F(ell(72,-12,8,10),'#2b2233');F(ell(41,-14,3,3),'#fff');F(ell(69,-16,3,3),'#fff');F(ell(68,2,7,5),'#e26d6d');for(const[x,p]of[[-30,0],[0,2],[28,4]])F(ell(x+S(t*22+p)*10*run,62,13,9),'#f5b9a0')});g.restore();
 g.lineWidth=9;g.strokeStyle='#e9fbff';g.beginPath();g.arc(0,0,126,0,7);g.stroke();g.lineWidth=5;g.globalAlpha=.55;for(const a of[t*5*run,t*5*run+PI/2]){g.beginPath();g.ellipse(0,0,126,Math.abs(S(a))*126,0,0,7);g.stroke()}g.globalAlpha=1;ln([[-84,-52],[-66,-86,-30,-100]],12,'#fff')}
function room(t,open=0){const W=4.6,H=5.2,D=7;
 quad([[-W,0,-5],[W,0,-5],[W,0,D],[-W,0,D]],'#c9a77d');for(let i=-9;i<9;i++)quad([[i*.52,0.005,-5],[i*.52+.02,.005,-5],[i*.52+.02,.005,D],[i*.52,.005,D]],'#b8946a');
 quad([[-W,H,-5],[W,H,-5],[W,H,D],[-W,H,D]],'#e7e2d6');for(const z of[-1,2,5])for(const x of[-1.8,1.8]){quad([[x-.9,H-.02,z],[x+.9,H-.02,z],[x+.9,H-.02,z+.9],[x-.9,H-.02,z+.9]],'#fffdf2')}
 quad([[-W,0,-5],[-W,H,-5],[-W,H,D],[-W,0,D]],'#a9c4b8');quad([[W,0,-5],[W,H,-5],[W,H,D],[W,0,D]],'#9db8ae');quad([[-W,0,D],[W,0,D],[W,H,D],[-W,H,D]],'#bcd3c7');
 quad([[-W,0,-5],[-W,1.1,-5],[-W,1.1,D],[-W,0,D]],'#7fa294');quad([[W,0,-5],[W,1.1,-5],[W,1.1,D],[W,0,D]],'#77988b');quad([[-W,0,D],[W,0,D],[W,1.1,D],[-W,1.1,D]],'#86a99b');
 for(const z of[-1.4,1.6,4.4]){quad([[-W+.01,1.6,z],[-W+.01,4.3,z],[-W+.01,4.3,z+2],[-W+.01,1.6,z+2]],'#f7f5ec');quad([[-W+.02,1.72,z+.12],[-W+.02,4.18,z+.12],[-W+.02,4.18,z+1.88],[-W+.02,1.72,z+1.88]],'#7cc8ee');quad([[-W+.03,2.2,z+.3],[-W+.03,2.6,z+.3],[-W+.03,2.6,z+1.3],[-W+.03,2.2,z+1.3]],'#ffffffb0');quad([[-W+.04,1.7,z+.95],[-W+.04,4.2,z+.95],[-W+.04,4.2,z+1.05],[-W+.04,1.7,z+1.05]],'#f7f5ec')}
 // blackboard
 quad([[-2.7,1.5,D-.01],[2.7,1.5,D-.01],[2.7,4.2,D-.01],[-2.7,4.2,D-.01]],'#b98552');quad([[-2.56,1.64,D-.02],[2.56,1.64,D-.02],[2.56,4.06,D-.02],[-2.56,4.06,D-.02]],'#2f5d50');const b=pr(0,2.95,D);at(b[0],b[1],b[2]/100,0,()=>{bt('1 + 1 = ?',0,-46,92,'#e9f3ec');bt('F = m × g',-70,54,64,'#e9f3ecb0');ln([[72,54],[186,42]],9,'#f2545b');bt('0',160,90,1,'#fff')});
 const uh=pr(3.6,4.1,D-.02);at(uh[0],uh[1],uh[2]/100,0,()=>{F(ell(0,0,46,46),'#4b5263');F(ell(0,0,38,38),'#fff');ln([[0,0],[0,-26]],6,'#333');ln([[0,0],[-18,-10]],6,'#333')})}
function vig(w,h,c='#1a1430',a=.45){const q=g.createRadialGradient(w/2,h*.46,h*.28,w/2,h*.5,h*.68);q.addColorStop(0,c+'00');q.addColorStop(1,c+Math.round(a*255).toString(16).padStart(2,'0'));g.fillStyle=q;g.fillRect(0,0,w,h)}
function hud(t,v,col,x=905){at(x,150,1,0,()=>{F(rr(-120,-74,240,148,18),'#232733ee');g.lineWidth=5;g.strokeStyle=col;g.beginPath();g.roundRect(-120,-74,240,148,18);g.stroke();bt('SURVIVAL ODDS',0,-44,28,'#cfd4de');bt(v+'%',0,8,84,col);F(rr(-94,50,188,10,5),'#4a5060');F(rr(-94,50,188*v/100,10,5),col)})}
const FIG={NIA,LEO,MIN,TEA};const emo=(e,x,y,z,r=0)=>at(x,y,1,r,()=>{g.font=`${z}px "Noto Color Emoji"`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(e,0,z*.05)});
const fit=(s,z,w)=>{g.font=z+'px Barlow';const m=g.measureText(s).width;return m>w?z*w/m:z},ein=(t,d=0)=>t<d?0:back((t-d)*4);
const mund=T=>{for(const l of Z.zeilen){const k=T-l.a;if(k>=0&&k<l.d)return l.amp[Math.min(l.amp.length-1,Math.floor(k*30))]||0}return 0};
// Orte: {art:'schule'} oder {wand,wand2,boden,deko:[[emoji,x,y,grösse],..],himmel:true}
function ort(o,t,dz=0){if(o.art=='schule'){K={x:S(t*.3)*.3,y:2.5,z:-5.6+dz,f:1500,h:960};room(t);return}
 const q=g.createLinearGradient(0,0,0,1400);q.addColorStop(0,o.wand);q.addColorStop(1,o.wand2||o.wand);g.fillStyle=q;g.fillRect(-200,-200,1480,2320);if(o.himmel)for(let i=0;i<4;i++){g.globalAlpha=.8;const x=((i*390+t*26)%1600)-260,y=420+i*120;F(()=>{for(const[a,b,r]of[[0,0,60],[66,-28,76],[150,-6,66]]){g.moveTo(x+a+r,y+b);g.arc(x+a,y+b,r,0,7)}},'#fff');g.globalAlpha=1}
 else{g.globalAlpha=.1;for(let i=0;i<14;i++)if(i%2)F(()=>g.rect(i*90-90,-200,90,1600),'#fff');g.globalAlpha=1;F(()=>g.rect(-200,1330,1480,26),'#ffffff70')}
 F(()=>g.rect(-200,1356,1480,900),o.boden);g.globalAlpha=.12;for(let i=0;i<8;i++)F(()=>{const y=1356+i*i*13;g.rect(-200,y,1480,7)},'#000');g.globalAlpha=1;(o.deko||[]).forEach(([e,x,y,z],i)=>emo(e,x,y,z,0))}
const ARM={hoch:[[-190,-210],[190,-190]],seit:[[-170,-90],[170,-70]],zeigt:[[-150,40],[230,-150]],halt:[[-70,40],[70,40]],kopf:[[-120,-250],[120,-250]]};
const schweb=(l,t)=>(l||[]).forEach((e,i)=>{const a=i*2.4+.6,x=540+Math.cos(a+t*.25)*(390-20*(i%3)),y=930+S(a+t*.25)*480;emo(e,x+S(t*2+i)*16,y+S(t*1.6+i*2)*22,(150+40*rnd(i))*ein(t,i*.07),S(t*2+i)*.35)});
const BILD={
 // eine Figur gross: {wer:'NIA', mood:'ok|worry|scream', arme, dinge:[emoji schwebend], hand:emoji, kopfüber:true}
 held(f,t,T,D){ort(f.ort||FO.ort,t);schweb(f.dinge,t);const m=mund(T),k=1.9+.12*t/D;const zi=f.mood=='scream'?S(t*70)*6:0;at(540+zi,f.kopf?820:1110,k,(f.kopf?PI:0)+S(t*2)*.04,()=>{kid(t,{...FIG[f.wer||'NIA'],mood:f.mood||'ok',lx:f.lx??S(t*1.3)*.7,arms:ARM[f.arme||'seit']});if(f.hand)emo(f.hand,0,60,190,S(t*6)*.08)})},
 // mehrere Figuren: {wer:[..], mood, dinge}
 gruppe(f,t,T,D){ort(f.ort||FO.ort,t);schweb(f.dinge,t);const w=f.wer||['LEO','NIA','MIN'];w.forEach((n,i)=>{const x=540+(i-(w.length-1)/2)*(w.length>3?250:330),we=f.weg&&f.weg[i]!=null&&t>f.weg[i]?t-f.weg[i]:0;at(x+we*300*(i%2?1:-1),1130-Math.abs(S(t*(f.mood=='scream'?11:3)+i))*22-we*1500,1.28,S(t*2+i)*.06+we*5,()=>kid(t,{...FIG[n],mood:we?'scream':f.mood||'ok',lx:f.lx??S(t+i),arms:ARM[we?'hoch':f.arme||'seit']}))})},
 // Gefahr kommt: {ding, von:'links|rechts|oben|unten|vorne', n:Anzahl, wer, mood}
 gefahr(f,t,T,D){ort(f.ort||FO.ort,t);const n=f.n||1,u=ss(0,.9,t);if(f.wer)at(f.von=='rechts'?300:760,1200,1.35,0,()=>kid(t,{...FIG[f.wer],mood:f.mood||'scream',lx:f.von=='rechts'?1:-1,arms:ARM.hoch}));
  for(let i=0;i<n;i++){const s=n>1?170+90*rnd(i+2):f.z||560,dx=n>1?(rnd(i)-.5)*900:0,dy=n>1?(rnd(i+5)-.5)*900:0;let x=540+dx,y=880+dy,q=cl(u*1.4-i*.03);if(f.von=='links')x=L(-500,x-(f.wer&&n==1?170:0),q);else if(f.von=='rechts')x=L(1580,x+(f.wer&&n==1?170:0),q);else if(f.von=='unten')y=L(2200,y,q);else if(f.von=='vorne'){const z=.2+q*.8;emo(f.ding,x,y,s*z+t*70,S(t*9+i)*.08);continue}else y=L(-500,y,q);emo(f.ding,x+S(t*7+i)*14,y+S(t*9+i*2)*16,s,S(t*6+i)*.16)}},
 // der Hamster in seiner Kugel: {sagt}
 hamster(f,t,T,D){ort(f.ort||FO.ort,t);if(f.ding)emo(f.ding,540,620,360*ein(t,.2),S(t*4)*.07);at(540+S(t*2.4)*190,1120-Math.abs(S(t*7))*26,2.1,S(t*2.4)*.3,()=>ham(t,f.still?0:1.6))},
 // Regelkarte: {nr, text:"DO NOT *OPEN* IT", wer, mood, ding}
 regel(f,t,T,D){ort(f.ort||FO.ort,t);if(f.ding)emo(f.ding,760,1000,330*ein(t,.15),S(t*4)*.06);at(f.ding?330:540,1240,1.45,0,()=>kid(t,{...FIG[f.wer||'TEA'],mood:f.mood||'worry',lx:.8,arms:ARM.zeigt}));at(540,500,ein(t),-.018,()=>{g.shadowColor='#0007';g.shadowBlur=30;F(rr(-460,-130,920,260,14),'#f8f4ea');g.shadowColor='#0000';F(()=>g.rect(-460,-130,16,260),'#f2545b');F(rr(-416,-104,190,58,8),'#f2545b');bt('RULE #'+(f.nr||1),-321,-74,46,'#fff');const p=f.text.split('*'),z=fit(p.join(''),104,850);let x=-416;p.forEach((q,i)=>{bt(q,x,42,z,i%2?'#f2545b':'#232733','left');x+=g.measureText(q).width})})},
 // Nahaufnahme eines Gegenstands: {ding, sagt, augen}
 nah(f,t,T,D){ort(f.ort||FO.ort,t);g.fillStyle='#1a143066';g.fillRect(-200,-200,1480,2320);for(let i=0;i<16;i++){const a=i/16*2*PI+t*.2;ln([[540+Math.cos(a)*420,930+S(a)*420],[540+Math.cos(a)*900,930+S(a)*900]],14,'#ffffff30')}emo(f.ding,540+S(t*40)*(f.zittert?9:0),930,(620+40*t/D)*ein(t,-.1),S(t*3)*.06);if(f.sagt)at(540,1250,ein(t,.4),-.05,()=>{const z=fit(f.sagt,110,820);g.font=z+'px Barlow';const w=g.measureText(f.sagt).width+60;F(rr(-w/2,-z*.65,w,z*1.3,16),'#f2545b');bt(f.sagt,0,4,z,'#fff')})},
 schluss(f,t,T,D){ort(f.ort||FO.ort,t);['LEO','NIA','MIN'].forEach((n,i)=>at(540+(i-1)*310,1180,1.15,S(t*3+i)*.05,()=>kid(t,{...FIG[n],mood:f.mood||'ok',arms:ARM.hoch})));g.fillStyle='#1a143088';g.fillRect(-200,300,1480,470);bt(f.frage,540,470,fit(f.frage,132,980),'#fff');const a=f.ab??1.5;if(t>a)at(540,640,ein(t,a)*(1+.03*S(t*9)),-.01,()=>{F(rr(-420,-66,840,132,66),'#f2545b');bt('FOLLOW TO SURVIVE THE NEXT ONE',0,4,62,'#fff')})}};
const KA=[];for(const z of Z.zeilen){const p=z.text.split('|'),n=p.map(x=>x.replace(/[*]/g,'').length+4),s=n.reduce((a,b)=>a+b);let q=z.a;p.forEach((x,i)=>{const e=q+z.d*n[i]/s;KA.push([q,i==p.length-1?e+.25:e,x.toUpperCase()]);q=e})}
const cap=T=>{for(const[a,b,s]of KA)if((T>=a-.02||a<.3)&&T<b){const z=fit(s.replace(/[*]/g,''),112,960),p=s.split('*');g.font=z+'px Barlow';const w=p.reduce((n,q)=>n+g.measureText(q).width,0);let x=540-w/2;const k=back((T-a+.04)*7);g.save();g.translate(540,1500);g.scale(.88+.12*k,.88+.12*k);g.translate(-540,-1500);g.save();g.filter='blur(16px)';F(rr(x-34,1436,w+68,128,30),'#150f22b8');g.restore();p.forEach((q,i)=>{g.font=z+'px Barlow';g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#150f22';g.strokeText(q,x,1500);g.fillStyle=i%2?'#ffc845':'#fff';g.fillText(q,x,1500);x+=g.measureText(q).width});g.restore();return}};
const E={};Z.zeilen.forEach(l=>E[l.id]=l);const SZ=[];let od=100;const OD=[[0,100]];
FO.zeilen.forEach((q,i)=>{const l=E['l'+i],n=i<FO.zeilen.length-1?E['l'+(i+1)].a-.1:Z.ende,a=i?l.a-.1:0;if(q.odds!=null)OD.push([l.a+l.d*.55,q.odds]);q.bilder.forEach((b,k)=>{const m=q.bilder.length;SZ.push([a+(n-a)*k/m,a+(n-a)*(k+1)/m,b])})});
const odds=T=>{let v=100;for(let i=1;i<OD.length;i++)if(T>=OD[i][0])v=L(OD[i-1][1],OD[i][1],ss(0,.6,T-OD[i][0]));else break;return v},fallt=T=>{for(let i=OD.length-1;i;i--)if(T>=OD[i][0])return OD[i][1]<OD[i-1][1]?T-OD[i][0]:9;return 9};
window.frame=T=>{let i=SZ.length-1;while(i&&T<SZ[i][0])i--;const[a,b,f]=SZ[i],t=T-a,w=fallt(T),sh=w<.5?(1-w*2)*16:0;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#232733';g.fillRect(0,0,1080,1920);g.lineCap=g.lineJoin='round';
 const z=1+.05*t/(b-a)+.06*Math.exp(-t*13);g.save();g.translate(540+S(T*83)*sh,960+S(T*71)*sh);g.scale(z,z);g.translate(-540,-960);BILD[f.art](f,t+(i?0:.5),T,b-a);g.restore();
 const o=Math.round(odds(T)),c=o<25?'#ff5a5f':o<60?'#f2b632':'#58d39a';vig(1080,1920,w<.6?'#b01030':'#1a1430',.45);
 if(f.art!='schluss'){const t1=T<E.l1.a+1e-3;at(t1?540:360,t1?170:150,t1?1:.72,0,()=>{const q=FO.titel,z=fit(q,84,860);g.font=z+'px Barlow';const W=g.measureText(q).width+54;F(rr(-W/2,-54,W,108,10),'#f2545b');bt(q,0,4,z,'#fff')})}
 at(f.art!='schluss'&&T<E.l1.a+1e-3?540:890,T<E.l1.a+1e-3?330:170,w<.5?1.25-w*.4:1.05,0,()=>{g.translate(-905,-150);hud(T,o,c)});cap(T)};
window.BILDER=SZ.flatMap(([a,b])=>b-a>2?[a+(b-a)*.3,a+(b-a)*.85]:[a+(b-a)*.6]);window.BILDER[0]=.03;window.COVER=.03;
