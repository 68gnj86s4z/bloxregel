const cam=new T.PerspectiveCamera(46,9/16,.1,40);const V=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
const ol=bb(760,1180,2.5);
const Z=await(await fetch('cgb1/bau/zeit.json')).json(),A=Object.fromEntries(Z.zeilen.map(z=>[z.id,z]));
await Promise.all([document.fonts.load('40px L'),document.fonts.load('900 40px N')]);
const a=i=>A[i].a,e=i=>A[i].a+A[i].d,amp=(i,t)=>{const z=A[i],k=Math.floor((t-z.a)*30);return k>=0&&k<z.amp.length?z.amp[k]:0};
// Zettel auf dem Boden
const zet=mk(512,360,()=>{g.fillStyle='#fdf6dd';g.fillRect(0,0,512,360);g.fillStyle='#2b2140';for(let i=0;i<4;i++)g.fillRect(50,60+i*70,330+rnd(i)*80,16)});
const NZ=new T.Mesh(new T.PlaneGeometry(.95,.66),M({map:tex(zet),side:2}));NZ.rotation.x=-PI/2;NZ.visible=false;W.add(NZ);
const LT=[];W.traverse(o=>{if(o.isLight&&o!==dl)LT.push([o,o.intensity])});
// Scheine mit seinem Gesicht
const schein=(pn,t)=>{g.fillStyle='#8fd99a';g.fillRect(0,0,900,420);P(()=>g.rect(22,22,856,376),null,16,'#2f7d45');P(ell(450,210,172,172),'#dcf7d6',13,'#2f7d45');g.save();g.beginPath();g.ellipse(450,210,164,164,0,0,7);g.clip();g.translate(450,560);g.scale(.52,.52);milo(t,pn?'panic':'n',{});g.restore();for(const[x,y]of[[105,100],[795,100],[105,320],[795,320]])txt('100',x,y,74,'#2f7d45',null)};
const KN=[];const kno=(...x)=>KN.push(...x);{const h=a('hook');kno(h+2.05,h+2.2,h+2.72,h+2.86,h+3.0,h+3.5,h+3.62);for(let q=a('loud')+1.0,i=0;q<e('loud')+.3;q+=.16-(i*.004),i++)kno(q);kno(a('ask')+1.0,a('ask')+1.15,a('ask')+1.3,a('help')+.9,a('help')+1.05,a('note')-.25,a('note')-.1,a('look')+.2,a('look')+.35,a('ten')+.3,a('ten')+.45,a('ten')+.6);for(let q=a('dark');q<a('dark')+1.5;q+=.17)kno(q)}
window.KN=KN;
const kinn=(s,t,x,y,px,c,o=INK)=>{const z=back(t/.16);g.save();g.translate(x,y);g.scale(z,z);txt(s,0,0,px,c,o,px*.24);g.restore()};
// Kamera je Zeile: [Start p,l, Ende p,l, fov]
const F={hook1:[[-.25,1.75,3.1],[.02,1.72,.5],[.1,1.62,3.7],[0,1.5,0]],geld:[[-1.2,1.75,2.2],[-2.3,1.5,-1.6],[-1.7,1.65,1.2],[-2.3,1.45,-1.6]],tuer:[[1.3,1.6,2.2],[2.35,1.65,-2.8],[2.0,1.45,.9],[2.35,1.5,-2.8]],
 gang:[[.9,1.9,4.3],[-.9,1.3,-.6],[.2,1.8,3.7],[-1.5,1.35,-.9]],griff:[[-.5,1.9,2.3],[-1.75,1.5,-1.2],[-.7,1.85,1.9],[-1.8,1.5,-1.2]],host:[[-.9,1.8,1.2],[-1.12,1.75,-1.9],[-.98,1.9,.75],[-1.12,1.86,-1.9]],hostN:[[-.9,1.95,.5],[-1.12,1.95,-1.9],[-1.0,2.02,.1],[-1.12,2.02,-1.9]],
 frage:[[-.5,1.8,3.6],[.2,1.6,.2],[-.2,1.8,3.2],[.15,1.66,.2]],anruf:[[.25,1.75,3.7],[.12,1.55,.5],[.2,1.8,3.2],[.12,1.68,.5]],nah:[[.1,1.8,2.7],[0,1.82,.5],[.05,1.82,2.45],[0,1.86,.5]],spalt:[[2.3,.95,.6],[2.35,.35,-2.6],[2.3,1.25,.0],[2.35,.1,-2.3]],stapel:[[-1.7,1.9,.9],[-2.3,1.5,-1.6],[-2.1,1.75,-.25],[-2.3,1.5,-1.6]],
 lauf:[[-.4,1.7,3.6],[1.3,1.4,-1.5],[.6,1.7,2.3],[2.1,1.45,-2.4]],auf:[[1.5,1.6,1.2],[2.35,1.5,-2.8],[1.7,1.65,.5],[2.35,1.55,-2.8]],alt:[[1.9,1.75,.9],[2.3,1.68,-1.9],[2.1,1.85,.55],[2.3,1.8,-1.9]],beide:[[1.1,1.75,2.6],[1.75,1.45,-1.6],[1.25,1.75,2.2],[1.75,1.5,-1.6]],weg:[[.6,1.8,3.2],[1.9,1.4,-2.2],[.9,1.75,2.5],[2.1,1.4,-2.6]]};
const SH=[];const sh=(t,f,o={})=>SH.push([t,f,o]);
{const h=a('hook');sh(0,'hook1');sh(h+.97,'geld');sh(h+1.95,'tuer');sh(a('easy')-.1,'gang');sh(a('loud')-.08,'griff');sh(a('loud')+1.0,'tuer');sh(a('sixty')-.1,'host');sh(a('ask')-.1,'frage');sh(a('meet')-.1,'host');sh(a('help')-.1,'nah');sh(a('call')-.1,'anruf');sh(a('call')+1.45,'tuer');sh(a('note')-.3,'spalt');sh(a('says')-.1,'zettel');sh(a('hand')-.08,'nah');sh(a('look')-.1,'stapel');sh(a('face')-.1,'schein');sh(a('scream')-.06,'scheine');sh(a('ten')-.1,'hostN');sh(a('dark')-.05,'dunkel');sh(a('run')-.1,'lauf');sh(a('run')+1.15,'auf');sh(a('fin')-.1,'alt');sh(a('what')-.1,'beide');sh(a('leave')-.1,'alt');sh(a('truth')-.1,'stapel');sh(a('out')-.1,'weg');sh(a('out')+1.45,'hostN');sh(a('next')-.05,'hostN')}
window.SCH2=SH.map((s,i)=>[s[0],i<SH.length-1?SH[i+1][0]:Z.ende,s[1]]);
const KAP=[];for(const z of Z.zeilen){const w=z.text.split(' ');const G=[];let c='';for(const x of w){const n=c?c+' '+x:x;if(c&&(n.length>17||/[.,!?:]$/.test(c))){G.push(c);c=x}else c=n}G.push(c);const L=G.map(x=>x.length+3),s=L.reduce((p,q)=>p+q);let q=z.a;G.forEach((x,i)=>{const q2=q+z.d*L[i]/s;KAP.push([q,i==G.length-1?q2+.12:q2,x,z.who]);q=q2})}
const zahl=t=>t<a('sixty')?null:t<a('ten')?Math.round(60-50*(t-a('sixty'))/(a('ten')-a('sixty'))):Math.max(0,Math.round(10-10*(t-a('ten'))/(a('dark')+1.6-a('ten'))));
window.frame=t=>{const w=1080,h=1920;let i=0;while(i<SH.length-1&&t>=SH[i+1][0])i++;const[t0,f]=SH[i],t1=i<SH.length-1?SH[i+1][0]:Z.ende,u=t-t0,k=ss(0,1,u/(t1-t0));
 let sk=0;for(const q of KN)if(t>=q)sk+=Math.exp(-(t-q)*16);sk=Math.min(sk,1.4);
 const offen=ss(a('run')+1.35,a('run')+1.75,t)*(1-ss(a('out')+1.05,a('out')+1.4,t));dp.rotation.y=-.035*sk-1.95*offen;dp.position.x=-.8+S(t*120)*.012*sk;dl.intensity=6+22*sk+60*offen;
 // Licht: dunkel bis Tuer offen
 const du=t>a('dark')&&t<a('run')+1.35?.28:1;for(const[o,v]of LT)o.intensity=v*du;
 // Figuren
 mi.visible=ho.visible=true;ol.visible=false;NZ.visible=false;mi.material.color.set('#fff4e6');let mp=[0,.55],mo='n',op={lx:0},hp=[-1.12,-1.9],tk=0;
 if(f=='hook1')op.lx=u<.5?-.5:.6;
 if(f=='gang'){const q=ss(0,.95,u/(t1-t0));mp=[-1.3*q,.55-1.25*q];op={lx:-.9,lauf:q<1?1:0};hp=[.2,-2.1]}
 if(f=='griff'){mp=[-1.35,-.75];op={lx:-.9,arme:[[-250-20*S(u*8),-470],[150,-280]]};hp=[9,0];if(t>a('loud')+.85)mo='panic',op={}}
 if(f=='host'||f=='hostN'){mi.visible=false;for(const q of['sixty','meet','ten','next'])tk=Math.max(tk,amp(q,t))}
 if(f=='frage'){op={lx:.9,pt:1};hp=[-1.3,-2]}
 if(f=='anruf'){hp=[9,0];op={lx:.5,arme:[[-170,-265],[232,-640]]}}
 if(f=='nah'){hp=[9,0];if(t>a('hand')-.2&&t<a('look'))mo='panic';else op={lx:S(u*3)*.8}}
 if(f=='spalt'){mi.visible=ho.visible=false;NZ.visible=true;const q=ss(.35,1.15,u);NZ.position.set(2.35,.03,-2.95+q*.95);NZ.rotation.z=.25*q}
 if(f=='stapel'||f=='tuer'||f=='geld')mi.visible=f=='geld'?false:false,ho.visible=false;
 if(f=='lauf'){const q=ss(0,1,u/(t1-t0));mp=[-.4+2.0*q,.6-2.4*q];op={lx:.9,lauf:1,arme:[[-190+S(t*13)*60,-380],[200-S(t*13)*60,-380]]};hp=[9,0]}
 if(f=='auf'){hp=[9,0];mi.visible=false;ol.visible=offen>.15;ol.position.set(2.35,.05,-2.72);const q=ss(a('self')+1.2,a('self')+1.9,t);ol.material.color.set('#05060a').lerp(new T.Color('#fff4e6'),q)}
 const alt=(x,z,o)=>{ol.visible=true;ol.position.set(x,.02,z);ol.material.color.set('#fff4e6');op_o=o};let op_o={arme:[[-180,-280],[180,-280]]};
 if(f=='alt'){hp=[9,0];mi.visible=false;const q=Math.max(amp('fin',t),amp('years',t),amp('leave',t)),j=t<a('years')?1:0;alt(2.3,-1.9,{talk:q,lx:-.4,arme:j?[[-230,-760+S(t*18)*26],[230,-760-S(t*18)*26]]:t<a('what')?[[-240,-470+S(t*9)*50],[200,-300]]:[[-170,-300],[290,-560+S(t*14)*24]]})}
 if(f=='beide'){hp=[9,0];mp=[1.15,-1.5];op={lx:.8};alt(2.25,-1.75,{lx:-.8,arme:[[-180,-280],[180,-280]]})}
 if(f=='weg'){hp=[-.9,-1.9];const q=ss(0,1,u/1.25);mp=[1.3+1.0*q,-1.2-1.5*q];op={lx:.9,lauf:q<1?1:0};alt(2.2+.15*ss(0,.6,u),-1.9-.85*ss(0,.7,u),{lx:.3,lauf:1});if(u>.95)ol.visible=false;if(u>1.22)mi.visible=false}
 mi.position.set(mp[0],.02,mp[1]);ho.position.set(hp[0],.02,hp[1]);
 if(mi.visible)mi.draw(()=>{milo(t,mo,op);if(f=='anruf'){g.save();g.translate(226,-690);g.rotate(.15);P(rr(-30,-66,60,128,14),'#1d1830',9,'#33251f');g.fillStyle='#7fe0ff';g.fillRect(-18,-50,36,84);g.restore()}if(f=='nah'&&t>a('hand')-.1&&t<a('look')){g.save();g.translate(0,-330+S(t*40)*4);g.rotate(-.06);P(rr(-130,-90,260,180,8),'#fdf6dd',10,'#33251f');txt("DON'T!",0,0,70,'#c32a2a',null);g.restore()}});
 if(ho.visible)ho.draw(()=>host(t,tk,(t%2.9)>2.78));if(ol.visible)ol.draw(()=>milo(t,'n',{old:1,...op_o}));
 const zoom=1+.09*Math.exp(-u*11);size(w,h);
 if(F[f]){let[p0,l0,p1,l1]=F[f];let p=V(p0,p1,k),l=V(l0,l1,k);if(f=='hostN'&&t>a('next')-.1){const q=ss(0,1,(t-a('next'))/2.6);p=V([-.98,1.98,.7],[-1.08,2.1,-.35],q);l=V([-1.12,1.95,-1.9],[-1.12,2.08,-1.9],q)}
  const s=.018*sk+(mo=='panic'?.006:0);p=p.map((x,j)=>x+S(t*90+j*9)*s);cam.fov=46/zoom;cam.aspect=w/h;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();for(const m of[mi,ho,ol])m.rotation.y=Math.atan2(p[0]-m.position.x,p[2]-m.position.z)*.75;
  R.setPixelRatio(1);R.setSize(w,h,false);R.render(W,cam);size(w,h);g.drawImage(R.domElement,0,0)}
 else if(f=='zettel'||f=='schein'||f=='scheine'){g.fillStyle=f=='zettel'?'#4a2070':'#123d2a';g.fillRect(0,0,w,h);g.save();g.globalAlpha=.25;for(let q=0;q<16;q++){g.fillStyle=q%2?'#fff':'#000';g.beginPath();g.moveTo(540,900);const z=q*PI/8+t*.1;g.lineTo(540+Math.cos(z)*1600,900+S(z)*1600);g.lineTo(540+Math.cos(z+PI/8)*1600,900+S(z+PI/8)*1600);g.fill()}g.restore();
  g.save();g.translate(540,880);g.scale(zoom*(1+u*.03),zoom*(1+u*.03));
  if(f=='zettel'){g.rotate(-.04+S(t*3)*.01);P(rr(-430,-330,860,640,10),'#fdf6dd',14,INK);g.fillStyle='#b9d4ef';for(let q=0;q<7;q++)g.fillRect(-400,-230+q*84,800,5);const z=u-.35;kinn('DO NOT TAKE',Math.max(.001,z*1),0,-120,124,'#1f2a6b',null);if(z>.45)kinn('THE MONEY!!!',z-.45,0,60,132,'#c32a2a',null)}
  else if(f=='schein'){g.rotate(-.06);g.translate(-450*1.06,-210*1.06);g.scale(1.06,1.06);schein(0,t);P(()=>g.rect(0,0,900,420),null,12)}
  else for(let r=0;r<5;r++)for(let c=0;c<2;c++){g.save();g.translate((c-.5)*560+(r%2?40:-40),(r-2)*300);g.rotate((rnd(r*2+c)-.5)*.16+S(t*30+r+c)*.015);g.scale(.6,.6);g.translate(-450,-210);schein(1,t+r*.1+c*.3);P(()=>g.rect(0,0,900,420),null,16);g.restore()}
  g.restore()}
 else{ // dunkel: nur Augen
  g.fillStyle='#050409';g.fillRect(0,0,w,h);const bl=(u%1.1)>1.0?.08:1,x=u>1.8?S((u-1.8)*3)*26:S(t*50)*5;for(const s of[-1,1]){P(ell(540+s*120,880,92,104*bl),'#fff',0);if(bl>.5){g.fillStyle='#050409';g.beginPath();g.arc(540+s*120+x,884,26,0,7);g.fill()}}
  if(t>a('dark')+2.55)kinn('...',t-a('dark')-2.55,540,1120,180,'#8d88a0')}
 // Randabdunkelung
 const v=g.createRadialGradient(w/2,h*.45,h*.25,w/2,h*.5,h*.72);v.addColorStop(0,'#0000');v.addColorStop(1,'#0a0414b0');g.fillStyle=v;g.fillRect(0,0,w,h);
 // Falle schnappt zu
 if(f=='stapel'&&t>a('truth')){const q=ss(a('truth')+1.95,a('truth')+2.12,t),m=150+560*(1-q);g.save();g.globalAlpha=ss(a('truth')+1.5,a('truth')+1.8,t);for(const s of[-1,1])P(()=>{g.moveTo(-40,960+s*1400);g.lineTo(-40,960+s*m);for(let z=0;z<7;z++){g.lineTo(z*165+45,960+s*m-s*110);g.lineTo(z*165+125,960+s*m)}g.lineTo(1160,960+s*1400);g.closePath()},'#c9ced9',18);g.restore();if(t>a('truth')+2.1)kinn('TRAP!',t-a('truth')-2.1,540,960,240,'#ff4b3e')}
 // KNOCK-Schriften
 for(const q of KN)if(t>=q&&t<q+.3&&f!='dunkel'){const z=(t-q)/.3,i=Math.round(q*100),d=f=='tuer';g.save();g.translate(d?540+(rnd(i)-.5)*560:rnd(i)>.5?860:220,d?640+rnd(i+2)*380:600+rnd(i+2)*240);g.rotate((rnd(i+5)-.5)*.6);g.globalAlpha=1-z*z;const y=back(z*2.2)*(d?1:.7);g.scale(y,y);txt('KNOCK!',0,0,100,'#ffd34d',INK,24);g.restore()}
 if(f=='dunkel')for(const q of KN)if(t>=q&&t<q+.3){const i=Math.round(q*100),z=(t-q)/.3;g.globalAlpha=1-z*z;txt('KNOCK!',200+rnd(i)*680,500+rnd(i+3)*900>1230?560:500+rnd(i+3)*700,92,'#ffd34d',INK,22);g.globalAlpha=1}
 if(f=='tuer'&&t>a('call')&&t<a('note')){for(let q=0;q<3;q++){const z=u-.35-q*.42;if(z>0)kinn('RING!',z,[340,730,520][q],[560,760,980][q],130,'#7fe0ff')}}
 // Kopf: Wahl am Anfang, danach Uhr
 if(t<3.95){const z=1-ss(3.75,3.95,t);g.globalAlpha=z;txt('$1,000,000',540,250,128,'#6fe08a',INK,32);txt('OR THE DOOR?',540,385,104,'#fff',INK,28);g.globalAlpha=1}
 const n=zahl(t);if(n!=null&&t<a('run')-.1&&!(f=='zettel'||f=='schein'||f=='scheine')){const ro=n<=10,z=1+(ro?.08*Math.abs(S(t*9)):0);g.save();g.translate(540,290);g.scale(z,z);P(ell(0,0,122,122),ro?'#ff4b3e':'#1d1830',16,'#fff');txt(String(n),0,8,132,'#fff',INK,24);g.restore()}
 if(f=='beide'||f=='alt'&&t>a('fin')){if(t<a('years')+1.3&&t>a('years'))kinn('40 YEARS',t-a('years'),540,300,160,'#ffd34d')}
 if(t>a('self')+1.0&&t<a('fin')-.1){if(t>a('self')+1.9)kinn('HIMSELF?!',t-a('self')-1.9,540,300,150,'#ffd34d')}
 // Schluss: Wahl an den Zuschauer
 if(t>a('next')+1.15){const z=t-a('next')-1.15;[['MONEY','#2f9d55',290,0],['DOOR','#d6433a',790,.75]].forEach(([s,c,x,d])=>{if(z<d)return;const y=back((z-d)/.18);g.save();g.translate(x,1520);g.rotate(x<540?-.05:.05);g.scale(y,y);P(rr(-215,-100,430,200,34),c,14);txt(s,0,6,112,'#fff',INK,24);g.restore()});if(t>e('next')-.1)kinn('COMMENT NOW!',t-e('next')+.1,540,300,112,'#ffd34d')}
 // Untertitel
 const c=KAP.find(q=>t>=q[0]-.02&&t<q[1]-.02);if(c){const z=.86+.14*back((t-c[0]+.05)/.12);g.save();g.translate(540,1335);g.scale(z,z);g.font='900 82px N';const m=Math.min(1,980/g.measureText(c[2]).width);g.scale(m,m);g.textAlign='center';g.textBaseline='middle';g.lineWidth=22;g.strokeStyle='#120d18';g.strokeText(c[2],0,0);g.fillStyle=c[3]=='HOST'?'#ff9be0':c[3]=='OLD'?'#ffd34d':'#fff';g.fillText(c[2],0,0);g.restore()}};
window.ready=1;
