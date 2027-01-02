// OneCutToDust: ein Lebensmittel, 1 -> 10 -> 100 -> 1'000 -> 10'000 Schnitte
import * as T from 'three';import RAPIER from 'rapier';import{SORTEN}from'./sorten.js';
await RAPIER.init();const C=window.C,F=SORTEN[FO.sorte];if(!F)throw Error('Sorte fehlt: '+FO.sorte);
const g=C.getContext('2d'),PI=Math.PI,S=Math.sin,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=s=>{let a=s;return()=>{a=a*16807%2147483647;return a/2147483647}};
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(900,1600);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const W=new T.Scene();W.background=new T.Color('#1b1c22');W.fog=new T.Fog('#1b1c22',14,26);
const cam=new T.PerspectiveCamera(30,1080/1920,.1,60);
const key=new T.DirectionalLight('#fff3e2',3.4);key.position.set(4.5,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:20});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=5;W.add(key);
const rim=new T.DirectionalLight('#9db8ff',1.6);rim.position.set(-5,4,-4);W.add(rim);W.add(new T.HemisphereLight('#cfd8ff','#5b3a22',.95));
const FY=2.62; // Hoehe der Frucht, Brett-Oberseite y=0
// ---- Brett
{const k=document.createElement('canvas');k.width=1024;k.height=512;const c=k.getContext('2d'),r=rnd(5);for(let i=0;i<8;i++){c.fillStyle=['#c98d55','#bf8049','#d29a62','#b97a45'][i%4];c.fillRect(0,i*64,1024,64);for(let j=0;j<26;j++){c.strokeStyle=`rgba(90,45,15,${.05+r()*.13})`;c.lineWidth=1+r()*2;c.beginPath();let y=i*64+r()*64;c.moveTo(0,y);for(let x=0;x<=1024;x+=64)c.lineTo(x,y+S(x*.01+j)*3);c.stroke()}c.fillStyle='rgba(60,28,8,.45)';c.fillRect(0,i*64,1024,2)}
 const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const s=new T.Shape(),w=2.35,h=1.55,q=.22;s.moveTo(-w+q,-h);s.lineTo(w-q,-h);s.quadraticCurveTo(w,-h,w,-h+q);s.lineTo(w,h-q);s.quadraticCurveTo(w,h,w-q,h);s.lineTo(-w+q,h);s.quadraticCurveTo(-w,h,-w,h-q);s.lineTo(-w,-h+q);s.quadraticCurveTo(-w,-h,-w+q,-h);
 const ge=new T.ExtrudeGeometry(s,{depth:.26,bevelSize:.04,bevelThickness:.04,bevelSegments:3});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.21,.32);const b=new T.Mesh(ge,new T.MeshStandardMaterial({map:t,roughness:.62}));b.rotation.x=-PI/2;b.position.y=-.3;b.receiveShadow=true;W.add(b);
 const tab=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({color:'#24252c',roughness:.9}));tab.rotation.x=-PI/2;tab.position.y=-.35;tab.receiveShadow=true;W.add(tab)}
// ---- Frucht: Melone. Farbe haengt nur von der Ruheposition ab, darum stimmen alle Schnittflaechen.
const[RX,RY,RZ]=F.r,f3=v=>Number(v).toFixed(4);
const U={nL:{value:0},pl:{value:Array.from({length:12},()=>new T.Vector4(0,1,0,9))},grid:{value:0},rev:{value:0},hot:{value:0}};
const GL=`
uniform int nL;uniform vec4 pl[12];uniform float grid,rev,hot;varying vec3 rp;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
${F.fn||''}
vec3 frucht(vec3 p,out float ro){float r=length(p/vec3(${f3(RX)},${f3(RY)},${f3(RZ)}));ro=.4;vec3 c=vec3(1);
 if(r>.985){${F.schale}
  float l=0.;for(int i=0;i<12;i++){if(i>=nL)break;l=max(l,1.-smoothstep(.009,.017,abs(dot(p,pl[i].xyz)-pl[i].w)));}
  if(grid>0.){for(int k=0;k<3;k++){float q=(k==0?p.x:k==1?p.y:p.z)/grid,n=floor(q+.5);float on=step(fract(n*.618034+float(k)*.37+.5),rev);float wd=min(.011/grid,.16);vec3 nn=normalize(p/vec3(${f3(RX*RX)},${f3(RY*RY)},${f3(RZ*RZ)}));on*=1.-smoothstep(.86,.93,abs(k==0?nn.x:k==1?nn.y:nn.z));l=max(l,on*(1.-smoothstep(wd*.55,wd,abs(q-n))));}}
  return mix(c,vec3(${F.linie||'.95,.96,.9'}),l);}
 ${F.innen}
 return c;}`;
function mat(inst){const m=new T.MeshPhysicalMaterial({roughness:.4,clearcoat:.35,clearcoatRoughness:.35});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 rp;${inst?'attribute vec3 rest;attribute float sz;':''}`).replace('#include <begin_vertex>',`#include <begin_vertex>\n${inst?'rp=rest+position*sz;':'rp=position;'}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GL).replace('#include <color_fragment>',`float ro;diffuseColor.rgb=frucht(rp,ro);`).replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;')};m.customProgramCacheKey=()=>inst?'i':'n';return m}
const M=mat(0),MI=mat(1);
const ganz=new T.Mesh(new T.SphereGeometry(1,96,64).scale(RX,RY,RZ),M);ganz.castShadow=true;ganz.receiveShadow=true;
const stiel=new T.Group();{const q=F.stiel;if(q&&q.art=='stiel'){const m=new T.Mesh(new T.CylinderGeometry(.035*(q.dick||1),.05*(q.dick||1),q.lang||.2,10),new T.MeshStandardMaterial({color:q.farbe||'#6b6a2c',roughness:.9}));m.position.set(.02,RY+(q.lang||.2)*.3,0);m.rotation.z=.25;stiel.add(m)}
if(q&&q.art=='blatt')for(let i=0;i<(q.n||6);i++){const s=new T.Shape(),l=q.lang||.45,w=q.breit||.11;s.moveTo(-w*.5,0);s.quadraticCurveTo(-w*1.3,l*.45,0,l);s.quadraticCurveTo(w*1.3,l*.45,w*.5,0);const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.02,bevelSize:.008,bevelThickness:.008,bevelSegments:1}),new T.MeshStandardMaterial({color:q.farbe||'#3f8a35',roughness:.7}));const h=new T.Group();m.rotation.x=q.auf??1.15;h.add(m);h.rotation.y=i/(q.n||6)*2*PI;h.position.y=RY*.975;m.castShadow=true;stiel.add(h)}}
const FG=new T.Group();FG.add(ganz,stiel);W.add(FG);
// ---- konvexes Zerschneiden mit Ebenen
const kugel=(()=>{const P=[],a=40,b=24,v=(i,j)=>{const t=i/a*2*PI,f=j/b*PI;return[RX*S(f)*Math.cos(t),RY*Math.cos(f),RZ*S(f)*S(t)]};for(let j=0;j<b;j++)for(let i=0;i<a;i++){const q=j==0?[v(i,0),v(i+1,1),v(i,1)]:j==b-1?[v(i,j),v(i+1,j),v(i,b)]:[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)];P.push({p:q,c:0})}return P})();
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
function clip(P,n,d){const o=[],e=[];for(const f of P){const q=[];for(let i=0;i<f.p.length;i++){const A=f.p[i],B=f.p[(i+1)%f.p.length],a=dot(A,n)-d,b=dot(B,n)-d;if(a<=0)q.push(A);if(a<0&&b>0||a>0&&b<0){const k=a/(a-b),x=A.map((v,j)=>v+(B[j]-v)*k);q.push(x);e.push(x)}}if(q.length>2)o.push({p:q,c:f.c,n:f.n})}
 if(e.length>2){const m=[0,1,2].map(j=>e.reduce((s,x)=>s+x[j],0)/e.length),u=nz(cr(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0])),v=cr(n,u);const s=e.map(x=>{const y=sub(x,m);return[Math.atan2(dot(y,v),dot(y,u)),x]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);o.push({p:s,c:1,n})}return o}
const schneide=pl=>{let c=[kugel];for(const[n,d]of pl)c=c.flatMap(P=>[clip(P,n,d),clip(P,n.map(x=>-x),-d)]).filter(P=>P.length>3);return c};
const RG=p=>nz([p[0]/RX/RX,p[1]/RY/RY,p[2]/RZ/RZ]);
function geo(P){const v=[],n=[],m=[0,0,0];let k=0;for(const f of P)for(const x of f.p){m[0]+=x[0];m[1]+=x[1];m[2]+=x[2];k++}m.forEach((x,i)=>m[i]=x/k);
 for(const f of P){let N=f.n;const L=f.c?.9835:1;const put=x=>{v.push(...x.map(y=>y*(f.c?L:1)));n.push(...(f.c?N:RG(x)))};for(let i=1;i+1<f.p.length;i++){const a=f.p[0],b=f.p[i],c=f.p[i+1];const o=dot(cr(sub(b,a),sub(c,a)),sub(a,m))>0;put(a);put(o?b:c);put(o?c:b)}}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setAttribute('normal',new T.Float32BufferAttribute(n,3));return{ge,m}}
// geschnittene Kappen minimal einziehen wuerde Spalte zeigen: Farbe stattdessen ueber r-Schwelle loesen
function stueck(pl,seed,kraft,dreh){const r=rnd(seed),w=new RAPIER.World({x:0,y:-13,z:0});w.timestep=1/60;
 w.createCollider(RAPIER.ColliderDesc.cuboid(2.35,.15,1.55).setTranslation(0,-.15,0).setFriction(.95).setRestitution(.1));w.createCollider(RAPIER.ColliderDesc.cuboid(20,.1,20).setTranslation(0,-.45,0).setFriction(.9));
 {const q=dreh?1.78:2.0;for(const[x,z,a,b]of[[q+.1,0,.1,3],[-q-.1,0,.1,3],[0,1.55,3,.1],[0,-1.45,3,.1]])w.createCollider(RAPIER.ColliderDesc.cuboid(a,8,b).setTranslation(x,6,z).setFriction(.2))}
 const A=schneide(pl).map(P=>{const{ge,m}=geo(P);const o=new T.Mesh(ge,M);o.castShadow=o.receiveShadow=true;o.visible=false;W.add(o);const pts=new Float32Array(P.flatMap(f=>f.p.flatMap(x=>x.map(y=>y*.985))));
  const b=w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(m[0]*.07,FY+m[1]*.07,m[2]*.07).setLinvel(m[0]*kraft+(r()-.5)*.3,m[1]*kraft*.6+.6,m[2]*kraft*.35+(dreh?.3:-.1)).setAngvel(dreh?{x:-.5,y:m[0]<0?-2.5:2.2,z:m[0]<0?.3:-.3}:{x:(r()-.5)*2.4+m[2],y:(r()-.5)*2,z:(r()-.5)*2.4-m[0]}).setAngularDamping(dreh?1.6:.6));
  const cd=RAPIER.ColliderDesc.convexHull(pts);if(cd)w.createCollider(cd.setFriction(.9).setRestitution(.12).setDensity(1),b);return{o,b,f:[]}});
 for(let i=0;i<200;i++){for(const a of A){const t=a.b.translation(),q=a.b.rotation();a.f.push([t.x,t.y,t.z,q.x,q.y,q.z,q.w])}w.step()}return A}
const zeig=(A,t)=>A.forEach(a=>{a.o.visible=t>=0;if(t<0)return;const x=cl(t*60,0,198.99),i=x|0,k=x-i,p=a.f[i],q=a.f[i+1];a.o.position.set(...[0,1,2].map(j=>p[j]+(q[j]-p[j])*k));a.o.quaternion.set(p[3],p[4],p[5],p[6]).slerp(new T.Quaternion(q[3],q[4],q[5],q[6]),k)});
const r0=rnd(77),P1=[[nz([1,.16,.34]),0.0]];
const P10=[[nz([.1,1,.05]),.02],[nz([1,.1,.1]),.05],[nz([.15,.1,1]),-.05],[nz([1,1,.2]),.3],[nz([-1,1,.3]),.25],[nz([1,.3,-1]),-.3],[nz([.2,1,-.3]),-.55],[nz([1,-.2,.5]),.62],[nz([1,.2,.4]),-.6],[nz([.3,1,.2]),.62]];
const A1=stueck(P1,3,1.1,1),A10=stueck(P10,9,.8);
// ---- Wuerfelhaufen
const dm=new T.Object3D(),qa=new T.Quaternion(),qb=new T.Quaternion(),eu=new T.Euler();
function haufen(s,seed,H,RA,T0){const r=rnd(seed),L=[];const n=Math.ceil(Math.max(RX,RY,RZ)*1.05/s);for(let x=-n;x<n;x++)for(let y=-n;y<n;y++)for(let z=-n;z<n;z++){const p=[(x+.5)*s,(y+.5)*s,(z+.5)*s],q=Math.hypot(p[0]/RX,p[1]/RY,p[2]/RZ);if(q<1.0&&q>(s<.07?.45:0))L.push(p)}
 const ge=new T.BoxGeometry(1,1,1),I=new T.InstancedMesh(ge,MI,L.length);I.frustumCulled=false;I.castShadow=I.receiveShadow=true;ge.setAttribute('rest',new T.InstancedBufferAttribute(new Float32Array(L.flat()),3));ge.setAttribute('sz',new T.InstancedBufferAttribute(new Float32Array(L.length).fill(s),1));I.visible=false;W.add(I);
 // untere Stuecke landen zuerst, Kegel mit Rundung oben
 const o=L.map((p,i)=>[p[1]+(r()-.5)*.9,i]).sort((a,b)=>a[0]-b[0]);const D=[];
 o.forEach(([,i],k)=>{const f=k/o.length;const h=H*(1-Math.cbrt(1-f*.995)),ra=RA*Math.pow(1-h/H,.8)*(h<.04?1.08:1);const shell=s<.07?.55+.45*Math.pow(r(),.35):Math.sqrt(r());const a=r()*2*PI,R_=ra*shell;const bump=.07*S(a*3+1)+.05*S(a*7);
  const yy=s<.07?Math.max(s*.5,H*(1-Math.pow(R_/RA,1.15))*(1-.12*r())+ (r()-.5)*s):h+s*.5;const p=L[i];
  const ex=[R_*(1+bump)*Math.cos(a)*1.16,yy,R_*(1+bump)*S(a)*.92];const dl=.0+(p[1]+RY)/(2*RY)*.16+r()*.1;const du=Math.sqrt(2*(FY+p[1]-yy+.25)/13)+.08+f*.28;D[i]={ex,dl,du,ax:[(r()-.5)*9,(r()-.5)*9,(r()-.5)*9],b:1.1+r()*.5}});
 return{I,set(t){I.visible=t>=0;if(t<0)return;for(let i=0;i<L.length;i++){const p=L[i],d=D[i],k=cl((t-d.dl)/d.du),b=ss(0,1,Math.min(1,t*5))*.10*(1-k)*d.b;const h=1-(1-k)*(1-k)*.35-.65*(1-k);const x0=p[0]*(1+b*1.6),y0=FY+p[1]*(1+b),z0=p[2]*(1+b*1.6);const yk=k*k;
   dm.position.set(x0+(d.ex[0]-x0)*k,y0+(d.ex[1]-y0)*yk+S(PI*k)*.10,z0+(d.ex[2]-z0)*k);dm.rotation.set(d.ax[0]*k,d.ax[1]*k,d.ax[2]*k);dm.scale.setScalar(s*(.93+.07*(1-k)));dm.updateMatrix();I.setMatrixAt(i,dm.matrix)}I.instanceMatrix.needsUpdate=true}}}
const H100=haufen(.17,21,1.15,1.45),H1k=haufen(.088,22,1.25,1.5),H10k=haufen(.046,23,1.35,1.52);
// ---- Messer
const klinge=(()=>{const G=new T.Group(),s=new T.Shape();s.moveTo(0,0);s.lineTo(1.9,.0);s.quadraticCurveTo(2.15,.1,2.2,.42);s.lineTo(0,.62);s.lineTo(0,0);const b=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.03,bevelSize:.012,bevelThickness:.012,bevelSegments:1}),new T.MeshStandardMaterial({color:'#dfe5ee',metalness:.55,roughness:.22,emissive:'#8d99ad',emissiveIntensity:.35,transparent:true}));
 const h=new T.Mesh(new T.CapsuleGeometry(.13,.75,6,14),new T.MeshStandardMaterial({color:'#e8503a',roughness:.45,transparent:true}));h.rotation.z=PI/2;h.position.set(-.5,.42,.015);h.scale.set(1.2,1,.7);const rg=new T.Mesh(new T.CylinderGeometry(.15,.15,.1,18),new T.MeshStandardMaterial({color:'#f2c14e',metalness:.5,roughness:.3,transparent:true}));rg.rotation.z=PI/2;rg.position.set(-.03,.42,.015);G.add(b,h,rg);return G})();
const MS=[];for(let i=0;i<20;i++){const k=klinge.clone(true);k.traverse(o=>{if(o.material)o.material=o.material.clone()});k.visible=false;W.add(k);MS.push(k)}let mi=0;
// Hieb: bewegt sich mit Nachbild quer durch die Mitte
function hieb(t,t0,L,win,seite,z,y){const u=(t-t0)/L;if(u<0||u>1||mi>16)return;for(let j=0;j<3;j++){const v=u-j*.07;if(v<0)continue;const k=MS[mi++];if(!k)return;k.visible=true;const x=(-4.6+9.2*v)*seite,c=Math.cos(win),s=S(win);k.position.set(x*c-.9*seite*c,FY+y+x*s*.9-.25,z);k.rotation.set(.12,seite<0?PI:0,win*seite+(v-.5)*.9*-1);k.traverse(o=>{if(o.material){o.material.opacity=[1,.3,.13][j];o.castShadow=j==0}})}}
// ---- Saftspritzer
const SP=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshPhysicalMaterial({color:F.saft,roughness:.15,clearcoat:1}),420);SP.frustumCulled=false;W.add(SP);const spr=(()=>{const r=rnd(91);return Array.from({length:420},()=>{const a=r()*2*PI,b=r()*2-1,c=Math.sqrt(1-b*b);return{v:[c*Math.cos(a)*(1.5+r()*3),b*3+1.6,c*S(a)*(1+r()*2)],s:.012+.03*r()*r()}})})();
// ---- Ablauf
const K=[[1.6,0,'1 CUT',1],[4.6,1,'10 CUTS',10],[8.4,2,'100 CUTS',100],[12.2,3,'1,000 CUTS',1000],[16.0,4,'10,000 CUTS',10000]],CU=[1.0,1.75,1.75,1.75,2.0];const ENDE=21.4;
const tx=(s,y,px,f,a=1,x=540)=>{g.globalAlpha=a;g.font=`${px}px Outfit`;g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=18;g.shadowOffsetY=5;g.fillStyle=f;g.fillText(s,x,y);g.shadowColor='transparent';g.globalAlpha=1};
let P10L=P10.map(([n,d])=>new T.Vector4(...n,d));
const fit=(s,z,w)=>{g.font=`${z}px Outfit`;const m=g.measureText(s).width;return m>w?z*w/m:z};
window.frame=t=>{mi=0;MS.forEach(k=>k.visible=false);SP.visible=false;
 let sg=-1;K.forEach((k,i)=>{if(t>=k[0])sg=i});const hook=sg<0,lt=hook?t:t-K[sg][0],cu=hook?99:CU[sg],nach=lt-cu,ab=!hook&&nach>=0;
 FG.visible=!ab;U.nL.value=0;U.grid.value=0;U.rev.value=0;
 zeig(A1,sg==0?nach:-1);zeig(A10,sg==1?nach:-1);H100.set(sg==2?nach:-1);H1k.set(sg==3?nach:-1);H10k.set(sg==4?nach:-1);
 const ein=hook?1:ss(0,.28,lt);FG.position.set(0,FY+(1-ein)*3.4+S(t*2.2)*.025*(1-ss(cu-.3,cu,lt)),0);let sh=0;FG.rotation.set(0,0,0);
 let cnt=0;
 if(hook){U.grid.value=.17;U.rev.value=ss(0,1.3,t)*.9;for(let i=0;i<9;i++)hieb(t,-.1+i*.17,.3,(i*2.4%1.5)-.75,i%2?1:-1,1.35+(i%3)*.15,((i*7)%5-2)*.22);sh=.03*S(t*70)}
 else if(!ab){if(sg==0){hieb(lt,.55,.42,1.3,-1,1.35,0);U.nL.value=lt>.78?1:0;U.pl.value[0]=new T.Vector4(...P1[0][0],P1[0][1]);cnt=lt>.78?1:0;sh=.05*Math.exp(-Math.abs(lt-.78)*18)*S(lt*80)}
  else if(sg==1){const f=q=>.45+q*.118;for(let i=0;i<10;i++){hieb(lt,f(i)-.14,.3,[.1,1.2,-.5,.75,-.75,.9,.2,1.1,-1.1,.3][i],i%2?-1:1,1.35,(i%3-1)*.3);U.pl.value[i]=P10L[i];if(lt>f(i)){cnt=i+1;sh=.03*Math.exp(-(lt-f(i))*20)*S(lt*90)}}U.nL.value=cnt}
  else{const a=.42,e=cu-.18,k=cl((lt-a)/(e-a)),kk=Math.pow(k,1.25);cnt=Math.round(K[sg][3]*kk);U.grid.value=[0,0,.17,.088,.046][sg];U.rev.value=kk*1.01;const n=sg==4?16:11;for(let i=0;i<n;i++)hieb(lt,a-.1+i*(e-a)/n,.26-.02*(sg-2),((i*2.4+sg)%1.7)-.85,i%2?1:-1,1.35+(i%3)*.12,((i*7)%5-2)*.24);sh=.02*S(t*95)*(k>0&&k<1)}}
 else cnt=K[sg][3];
 FG.position.x+=sh;FG.rotation.z=sh*.4;
 // Spritzer
 const s0=hook?-1:nach;if(s0>0&&s0<.9){SP.visible=true;const n=[60,160,260,340,420][sg];spr.forEach((p,i)=>{const on=i<n;dm.position.set(p.v[0]*s0+p.v[0]*.25,FY+p.v[1]*s0-6.5*s0*s0,p.v[2]*s0+p.v[2]*.25);dm.rotation.set(0,0,0);dm.scale.setScalar(on?p.s*(1-s0/.95):0);dm.updateMatrix();SP.setMatrixAt(i,dm.matrix)});SP.instanceMatrix.needsUpdate=true}
 // Kamera
 const im=ab?Math.exp(-nach*9)*.07:0,z=ab?ss(.25,1.6,nach):0;cam.position.set(.35+S(t*.5)*.18+im*S(t*88),3.15+z*.35+im*S(t*71),12.4-z*(sg<2?.2:1.2));cam.lookAt(0,2.35-z*.75,0);
 R.render(W,cam);g.drawImage(R.domElement,0,0,1080,1920);
 const v=g.createRadialGradient(540,1050,620,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
 if(hook){const a=1;tx(FO.titel||F.titel,212,fit(FO.titel||F.titel,132,960),'#fff',a);tx('1 CUT  VS',328,70,'#dfe2ea',a);tx('10,000 CUTS',432,124,'#ffc53d',a)}
 else{const p=1+.12*Math.exp(-lt*12);tx(K[sg][2],300,138*p,sg==4?'#ffc53d':'#fff');if(sg>0&&!ab&&cnt>0)tx(cnt.toLocaleString('en-US')+' / '+K[sg][3].toLocaleString('en-US'),405,58,'#dfe2ea');
  if(sg==4&&nach>1.15){{const a=ss(1.15,1.4,nach);tx(FO.frage||'What should I cut next?',420,60,'#fff',a);if(nach>1.6){const k=Math.min(1,(nach-1.6)*6),p=1+.03*S(t*9);g.save();g.translate(540,540);g.scale(k*p,k*p);g.fillStyle='#ff3b62';g.beginPath();g.roundRect(-390,-62,780,124,62);g.fill();g.restore();tx('FOLLOW FOR MORE CUTS',544,58*k,'#fff')}}}}
 if(ab&&nach<.07){g.fillStyle=`rgba(255,255,255,${.28*(1-nach/.07)})`;g.fillRect(0,0,1080,1920)}};
window.BILDER=[.03,.8,1.5,2.3,3.2,4.4,5.4,6.9,8.2,9.4,10.6,12,13.4,14.5,15.8,17.2,18.2,18.7,19.3,19.9,20.8,21.3];window.COVER=.5;
