// ===== Gemeinsame Figuren und Kulisse der Schlangen-Story =====
const ZE=await(await fetch('zeit.json?'+Math.random())).json();
const L=(k,j,o=0)=>(ZE[k].c[j]?.a??0)+o,TK=(k,j,t)=>t>=L(k,j)&&t<ZE[k].c[j].b-.12; // Zeilenanfang, spricht gerade
const kopf=a=>a.userData.hd,ARM=[[-2.75,.2],[-2.75,.2]],VORN=[[-1.5,.05],[-1.5,.05]];
const augen=(a,f)=>{a.userData.fm.material.map=face(f,1,0)};
const HI=o=>hero({s:.85,shirt:'#ffc629',pants:'#34508c',hair:'#7a3b1e',...o});
const Mi=o=>{const a=HI(o),h=kopf(a);box(1.46,.55,1.46,'#2d6cdf',0,.78,0,h);box(1.62,.3,1.62,'#ffffff',0,.5,0,h);box(.42,.42,.42,'#ffffff',0,1.25,0,h);return a};
const brille=(h,c='#3a3050')=>{[-.25,.25].forEach(x=>{box(.46,.06,.06,c,x,.23,.68,h);box(.46,.06,.06,c,x,-.15,.68,h);box(.06,.44,.06,c,x-.2,.04,.68,h);box(.06,.44,.06,c,x+.2,.04,.68,h)})};
const Om=o=>{const a=hero({s:.85,shirt:'#ff7fae',pants:'#7a5aa8',hair:'#e9e9f2',...o}),h=kopf(a);box(.85,.75,.85,o.hair||'#e9e9f2',0,1.1,-.25,h);if(!o.jung)brille(h);box(2.06,.3,1.06,'#ffffff',0,3.9,0,a);return a};
const kappe=(h,k=1)=>{box(1.5,.5,1.5,'#1f4a3f',0,.78,0,h);box(1.56,.2,1.56,'#ffcf33',0,.55,0,h);box(1.3,.12,.6,'#14302a',0,.5,.95,h)};
const Wa=o=>{const a=hero({s:1.18,shirt:'#2c6e5d',pants:'#1c3b34',hair:'#5a4636',f:'flat',...o}),h=kopf(a);kappe(h);if(!o.ohne)box(.8,.18,.12,'#5a4636',0,-.17,.7,h);box(.3,.3,.1,'#ffcf33',-.55,3.4,.55,a);box(2.04,.3,1.04,'#14302a',0,2.2,0,a);box(.4,.4,.1,'#ffcf33',0,2.2,.55,a);return a};
const Jo=o=>{const a=hero({s:.58,shirt:'#ff5d6c',pants:'#3a66c9',hair:'#5a4636',...o});return a};
const Ki=o=>{const a=hero({s:.62,shirt:'#7ed957',pants:'#e0558f',hair:'#2b1d18',...o}),h=kopf(a);[-1,1].forEach(i=>box(.5,.5,.5,'#2b1d18',i*.95,.35,0,h));return a};
const Da=o=>hero({s:.85,shirt:'#9b5de5',pants:'#4a2f7a',hair:'#f2c14e',long:1,...o});
function ente(p,x,y,z,s=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);box(.9,.55,.7,'#ffdb2e',0,.27,0,g);box(.5,.5,.5,'#ffdb2e',-.28,.75,0,g);box(.25,.15,.35,'#ff8a1f',-.62,.7,0,g);box(.08,.1,.52,'#1b1b1f',-.4,.85,0,g);return g}
// Herr Blubb in der Wanne auf Rädern
function Bl(o={}){const g=new T.Group();g.position.set(o.x||0,0,o.z||0);g.rotation.y=o.r||0;S.add(g);const w='#ffffff';box(5,.4,3.4,w,0,.8,0,g);[-1,1].forEach(i=>{box(5,2,.35,w,0,1.8,i*1.6,g);box(.35,2,3.4,w,i*2.45,1.8,0,g);box(5.4,.3,.5,'#e8f6ff',0,2.85,i*1.65,g);box(.5,.3,3.6,'#e8f6ff',i*2.5,2.85,0,g);[-1,1].forEach(j=>box(.5,.7,.5,'#ffcf33',i*1.9,.35,j*1.2,g))});
 box(4.6,.2,2.9,'#6fd3ff',0,2.45,0,g);const sch=[];for(let i=0;i<17;i++){const q=.5+((i*37)%5)*.14;sch.push(box(q,q,q,'#ffffff',-2+((i*53)%40)/10,2.75,-1.1+((i*29)%22)/10,g,glow('#dff4ff',.25)))}
 const a=hero({s:.95,shirt:'#f0bd94',pants:'#f0bd94',skin:'#f0bd94',hair:'#8a5a35',f:'smile'});g.add(a);a.userData.y0=.15;a.userData.ph=.6;a.position.set(.35,0,-.1);a.userData.legs.forEach(l=>l.visible=false);const h=kopf(a);box(1.5,.75,1.5,'#ff8fc4',0,.72,0,h);box(1.65,.2,1.65,'#ffffff',0,.4,0,h);box(.95,.2,.12,'#8a5a35',0,-.17,.7,h);
 const e=ente(g,-1.5,2.6,.9,1.1);return{g,a,e,sch,live(t,x={}){live(a,t,{y:.15,...x});e.position.y=2.55+Math.sin(t*3)*.1;e.rotation.z=Math.sin(t*2.4)*.1;sch.forEach((q,i)=>q.position.y=2.72+Math.sin(t*2+i)*.06)}}}
// Eis in der Hand (Winkel a gleicht den gehobenen Arm aus)
const eis=(a,c='#ff6f91',st=1)=>q=>{const g=new T.Group();g.position.set(0,-1.9,0);g.rotation.x=a;q.add(g);eisAn(g,0,0,.1,c,st,.8)};
function eisAn(p,x,y,z,c='#ff6f91',st=1,s=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);box(.3,.35,.3,'#d99a55',0,-.3,0,g);box(.5,.35,.5,'#e0a763',0,0,0,g);box(.72,.35,.72,'#e8b573',0,.33,0,g);box(.95,.7,.95,c,0,.85,0,g);box(.65,.4,.65,c,0,1.35,0,g);if(st)for(let i=0;i<9;i++)box(.1,.1,.22,['#ffe14d','#5ad1ff','#7ed957','#ffffff'][i%4],[-.3,.1,.32,-.15,.22,-.34,0,.3,-.2][i],[1.25,1.58,1.2,1.57,.9,.85,.95,.6,1.1][i],i>3?.5:.25,g);return g}
// ---- Welt ----
const SAND='#f5b988';
function welt(o={}){const n=o.nacht;world(o.bg||(n?'#23305e':'#a6ebe0'),o.hi||(n?1.0:1.85),n?['#a9b8ff',1.3]:['#fff0d0',2.9],o.sun||[-12,24,16],o.fog||[45,125],o.ext||30);box(300,.5,300,n?'#6f6a8f':SAND,0,-.25,-40).castShadow=false;
 if(!o.leer){const d=n?'#5d5a85':'#efa871';[[-30,-62,26,7],[2,-80,40,11],[34,-66,26,8],[-46,-90,40,14],[50,-95,40,15]].forEach(([x,z,w,h])=>{for(let i=0;i<3;i++)box(w-i*w*.28,h/3,w*.5-i*3,d,x,h/6+i*h/3,z).castShadow=false})}}
const kaktus=(x,z,s=1)=>{box(1*s,4*s,1*s,'#3fa76a',x,2*s,z);box(1.6*s,.7*s,.7*s,'#3fa76a',x+1*s,2*s,z);box(.7*s,1.5*s,.7*s,'#3fa76a',x+1.5*s,2.8*s,z);box(1.4*s,.7*s,.7*s,'#3fa76a',x-1*s,1.4*s,z);box(.7*s,1.2*s,.7*s,'#3fa76a',x-1.4*s,2*s,z);box(.5*s,.3*s,.5*s,'#ff6f91',x,4.1*s,z)};
// Nebelwand aus Blöcken
function nebel(x,z,w,h,d=4,n=40,o=1){const a=[];for(let i=0;i<n;i++){const s=2.2+((i*31)%7)*.45;const m=box(s*1.5,s,s,'#ffffff',x-w/2+((i*47)%100)/100*w,((i*61)%100)/100*h+.6,z-d/2+((i*29)%100)/100*d,S,{...glow('#eef6ff',.35),transparent:o<1,opacity:o});m.castShadow=false;a.push(m)}return t=>a.forEach((m,i)=>m.position.x+=Math.sin(t*.7+i)*.004)}
// Weg: s läuft nach hinten, r zeigt in Gehrichtung (nach vorne zur Kamera)
const pf=(s,A=2.6,f=0)=>{const d=A/9*Math.cos(s/9+f);return{x:A*Math.sin(s/9+f),z:-s,r:Math.atan2(-d,1)}};
function absperr(pts){let p=null;pts.forEach(([x,z])=>{box(.35,2.1,.35,'#ffcf33',x,1.05,z);box(.55,.3,.55,'#ffe27a',x,2.2,z);box(.8,.15,.8,'#d99a1f',x,.08,z);if(p){const dx=x-p[0],dz=z-p[1],l=Math.hypot(dx,dz);const m=box(.18,.22,l,'#b3203f',(x+p[0])/2,1.7,(z+p[1])/2);m.rotation.y=Math.atan2(dx,dz)}p=[x,z]})}
function weg(a,b,A,f){for(let s=a;s<b;s+=1.5){const q=pf(s,A,f);const m=box(5.2,.1,1.75,Math.round((s-a)/1.5)%2?'#e0495a':'#d63f52',q.x,.05,q.z);m.rotation.y=q.r;m.castShadow=false}[-1,1].forEach(i=>{const P=[];for(let s=a;s<Math.min(b,60);s+=4.5){const q=pf(s,A,f);P.push([q.x+i*2.75*Math.cos(q.r),q.z-i*2.75*Math.sin(q.r)])}absperr(P)})}
const stell=(a,s,A,f)=>{const q=pf(s,A,f);a.position.x=q.x;a.position.z=q.z;a.rotation.y=q.r;return a};
// Viele einfache Figuren auf einmal
const VS=['#ff8a5c','#4da3ff','#9b5de5','#2fb8a0','#ffd23f','#ef476f','#7ed957','#ffffff','#5562c9'],VH=['#33211a','#e8c85a','#1c1614','#8a5a35','#d9d9d9','#c2452d'],VK=['#f3c8a0','#8d5a3b','#d9a679','#a86f48','#f3c8a0'],VP=['#2c3350','#5b4636','#34508c','#3b3b46'];
function volk(n,o={}){const D=new T.Object3D(),E=new T.Object3D(),seed=o.seed||0,ms=[];const mk=(w,h,d,cf,x,y,z,mat)=>{const g=mat?new T.PlaneGeometry(w,h):new T.BoxGeometry(w,h,d);g.translate(x,y,z);const m=new T.InstancedMesh(g,mat||new T.MeshStandardMaterial({roughness:.65}),n);m.castShadow=m.receiveShadow=!mat;m.frustumCulled=false;if(!mat)for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(cf(i+seed)));S.add(m);ms.push(m);return m};
 mk(.96,2,.96,i=>VP[i%4],-.5,1,0);mk(.96,2,.96,i=>VP[i%4],.5,1,0);mk(2,2,1,i=>VS[(i*4)%9],0,3,0);mk(.94,2.1,.94,i=>VK[i%5],-1.5,3,0);mk(.94,2.1,.94,i=>VK[i%5],1.5,3,0);mk(1.25,1.25,1.25,i=>VK[i%5],0,4.65,0);mk(1.4,.45,1.4,i=>VH[(i*5)%6],0,5.28,0);mk(1.4,1,.35,i=>VH[(i*5)%6],0,4.75,-.58);
 const fm=new T.MeshBasicMaterial({map:face(o.f||'flat',0,0),transparent:true});mk(1.2,1.2,0,0,0,4.56,.645,fm);
 return{f(k,op=0,b=0){fm.map=face(k,b,op)},set(fn){for(let i=0;i<n;i++){const q=fn(i)||{s:0};D.position.set(q.x||0,q.y||0,q.z||0);D.rotation.set(0,q.r||0,q.k||0);D.scale.setScalar(q.s??.85);D.updateMatrix();ms.forEach(m=>{m.setMatrixAt(i,D.matrix);m.instanceMatrix.needsUpdate=true})}}}}
// Ringförmige Schlange von oben
function ring(R){for(let i=0;i<96;i++){const a=i/96*PI*2,m=box(5.4,.1,R*PI*2/96+.25,i%2?'#e0495a':'#d63f52',Math.cos(a)*R,.05,Math.sin(a)*R);m.rotation.y=-a;m.castShadow=false}[R-2.9,R+2.9].forEach(q=>{const P=[];for(let i=0;i<=36;i++)P.push([Math.cos(i/36*PI*2)*q,Math.sin(i/36*PI*2)*q]);absperr(P)})}
const aufRing=(R,a)=>({x:Math.cos(a)*R,z:Math.sin(a)*R,r:-a}); // Gehrichtung: wachsender Winkel
// Eisladen; alt = verlassen
function laden(x,z,o={}){const g=new T.Group();g.position.set(x,o.y||0,z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1);S.add(g);const A=o.alt,c=A?'#a8c0c4':'#8fe3e0',c2=A?'#c9c4bc':'#fffaf0',pk=A?'#b98a98':'#ff7fae';[-1,1].forEach(i=>box(1.1,7,5,c,i*3.7,3.5,0,g));box(8.5,2.9,.5,c,0,1.45,2.25,g);box(8.5,1,.5,c,0,6.9,2.25,g);box(8.5,7.3,.3,A?'#7a8c92':'#d5fbf6',0,3.65,-2.4,g);box(9.4,.5,6,c2,0,7.6,0,g);for(let i=0;i<8;i++)box(1.12,.2,2,i%2?c2:pk,-3.92+i*1.12,7,3.3,g).rotation.x=.38;for(let i=0;i<7;i++)box(.5,1.9,.12,i%2?pk:c2,-3+i,1.4,2.55,g);
 box(7.6,.35,1.5,c2,0,3,2.7,g);const sh=new T.Group();g.add(sh);for(let i=0;i<7;i++)box(6.3,.5,.22,i%2?'#8fa4ad':'#9fb4bd',0,3.45+i*.5,2.35,sh);
 sign('EIS',4,1.5,0,8.75,1.2,A?'#8a5f6c':'#ef3f7f','#ffffff',185,g);box(4.3,1.8,.3,c2,0,8.75,1,g);const k=eisAn(g,0,10.6,0,A?'#d79aa8':'#ff7fae',1,2.1);
 const zt=sign(o.zettel||'Bin gleich|zurück!|Lotte',3.6,2.7,0,4.75,2.6,'#fff6dc','#33211a',84,g);zt.visible=!!o.zettel||!!A;const li=new T.PointLight('#ffe0b0',0,14,1.5);li.position.set(0,5.8,1);g.add(li);
 return{g,k,zt,li,auf(v){sh.scale.y=Math.max(.02,1-v);sh.position.y=6.9*v;li.intensity=v*4}}}
const puls=(m,t,t0,s=1)=>{const q=t<t0?0:s*back(pr(t,t0,t0+.25));m.scale.set(2.5*q,q,1);m.visible=q>0};
const zeichen=(x,c,s=1.6)=>{const m=num(x,S,0,s);setN(m,x,c||YEL);return m};
// ===== Ende gemeinsamer Teil =====
const leute=[{shirt:'#2fb8a0',hair:'#1c1614',skin:'#8d5a3b'},{shirt:'#ff8a5c',hair:'#e8c85a',long:1},{shirt:'#5562c9',hair:'#d9d9d9'},{shirt:'#ef476f',hair:'#33211a',skin:'#d9a679'}].map(q=>({s:.85,f:'flat',...q}));
const fern=(s0,n=26,A=2.6,f=0,sd=0)=>{const v=volk(n,{seed:sd});const u=(t,o=0)=>v.set(i=>{const q=pf(s0+i*3.3-o,A,f);return{...q,y:Math.abs(Math.sin(t*2+i))*.05}});u.v=v;return u};
const reihe=(s0,ex=[])=>{const p=leute.map((q,i)=>stell(hero(q),s0+i*3.3)),v=fern(s0+13.2);return t=>{v(t);p.forEach(a=>live(a,t,{f:'flat'}))}};
// Ring mit Menschen; dreh(Winkel) bewegt alle
const kreis=(R=14,n=26,o={})=>{ring(R);const v=volk(n,o);return{v,dreh(w,t,x={}){v.set(i=>i<(x.n??n)?{...aufRing(R,i/n*PI*2+w),y:Math.abs(Math.sin(t*6+i))*(x.hop??.1),s:x.s||.85}:{s:0})}}};
const haufen=(x,z,R,n=34)=>{const a=[];for(let i=0;i<n;i++){const w=i*2.4,r=R*Math.sqrt((i+.5)/n),s=2.4+((i*31)%7)*.35;const m=box(s*1.3,s,s*1.2,'#ffffff',x+Math.cos(w)*r,1.1+(1-r/R)*3.6+((i*17)%5)*.2,z+Math.sin(w)*r,S,glow('#eef6ff',.3));m.castShadow=false;a.push(m)}return a};
const traene=(a,n=2)=>{const h=kopf(a),q=[];for(let i=0;i<n;i++)q.push(box(.14,.24,.1,'#6fd3ff',0,0,.72,h,glow('#6fd3ff',.5)));return(t,an=1)=>q.forEach((m,i)=>{const u=(t*.8+i*.5)%1;m.visible=!!an;m.position.set(i%2?.33:-.33,-.05-u*.75,.72);m.scale.setScalar(.6+Math.sin(u*PI)*.7)})};
