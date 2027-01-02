import * as T from 'three';
const C=window.C,g=C.getContext('2d'),S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const size=(w,h)=>{C.width=w;C.height=h};
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setClearColor(0,0);
const W=new T.Scene(),G=new T.Group();W.add(G);
const AMB='#ffb020';const key=new T.DirectionalLight('#fff',2.3);key.position.set(-3,6,7);W.add(key);W.add(new T.HemisphereLight('#fff','#556',1.15));
const orbL=new T.PointLight(AMB,0,7,1.4);G.add(orbL);
const near=new T.MeshStandardMaterial({color:'#fff',emissive:'#fff',emissiveIntensity:.42,roughness:.9}),far=new T.MeshStandardMaterial({color:'#b9bcc4',emissive:'#fff',emissiveIntensity:.12,roughness:.9}),blk=new T.MeshBasicMaterial({color:'#050507',side:T.BackSide});
const cyl=new T.CylinderGeometry(1,1,1,20),sph=new T.SphereGeometry(1,28,20),box=new T.BoxGeometry(1,1,1);
const mesh=(ge,m)=>{const o=new T.Mesh(ge,m);G.add(o);return o};
class Bone{constructor(r,m){this.r=r;this.p=[[r,m],[r+.022,blk]].map(([q,mm])=>({q,c:mesh(cyl,mm),a:mesh(sph,mm),b:mesh(sph,mm)}))}
 set(A,B){const a=new T.Vector3(...A),b=new T.Vector3(...B),d=b.clone().sub(a),l=d.length()||.001;for(const{q,c,a:x,b:y}of this.p){c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());c.scale.set(q,l,q);x.position.copy(a);y.position.copy(b);x.scale.setScalar(q);y.scale.setScalar(q)}}}
const ik=(a,b,l,dir)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),l*2*.999),n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n,h=Math.sqrt(Math.max(0,l*l-d*d/4));return[[a[0]+ux*d/2-uy*h*dir,a[1]+uy*d/2+ux*h*dir],[a[0]+ux*d,a[1]+uy*d]]};
class Man{constructor(){this.b={};for(const[n,r,m]of[['fa1',.095,far],['fa2',.088,far],['fl1',.118,far],['fl2',.108,far],['t',.15,near],['nl1',.118,near],['nl2',.108,near],['na1',.095,near],['na2',.088,near]])this.b[n]=new Bone(r,m);this.h=mesh(sph,near);this.ho=mesh(sph,blk)}
 // hip,chest,head [x,y]; hn,hf hands ; fn,ff feet ; bend dirs
 pose(o){const Z=.15,{b}=this;const A=(n,s,t,l,d,z)=>{const[k,e]=ik(s,t,l,d);b[n+'1'].set([...s,z],[...k,z*1.15]);b[n+'2'].set([...k,z*1.15],[...e,z]);return e};
  b.t.set([...o.hip,0],[...o.chest,0]);A('fl',o.hip,o.ff,.47,o.kd||1,-Z);A('nl',o.hip,o.fn,.47,o.kd||1,Z);this.hf=A('fa',o.chest,o.hf,.42,o.ed||-1,-Z*1.5);this.hn=A('na',o.chest,o.hn,.42,o.ed||-1,Z*1.5);
  this.h.position.set(...o.head,.04);this.ho.position.copy(this.h.position);this.h.scale.setScalar(.245);this.ho.scale.setScalar(.275)}}

const stone=(c='#cfc8be')=>new T.MeshStandardMaterial({color:c,roughness:.95});
const fr=x=>x-Math.floor(x),rn=i=>fr(S(i*127.1+11.7)*43758.5453),seg=(t,a,b)=>cl((t-a)/(b-a)),L2=(a,b,k)=>a+(b-a)*k;
let cur=null;const scn={};const reg=(n,o)=>{(scn[n]=scn[n]||[]).push(o);return o};
const bx=(n,w,h,d,c)=>{const o=reg(n,mesh(box,c.isMaterial?c:stone(c)));o.scale.set(w,h,d);return o},ball=(n,r,c)=>{const o=reg(n,mesh(sph,c.isMaterial?c:stone(c)));o.scale.setScalar(r);return o};
const A=new Man(),D=new Man(),cam=new T.PerspectiveCamera(33,9/16,.1,60);
const amb=new T.MeshStandardMaterial({color:AMB,emissive:AMB,emissiveIntensity:.55});
const mkOrb=()=>{const m=new T.MeshBasicMaterial({color:'#55555e'}),o=mesh(new T.IcosahedronGeometry(.17,3),m);o.m=m;return o};const O1=mkOrb(),O2=mkOrb();
let LT=[];const light=(o,x,y,on,t)=>{o.visible=true;o.position.set(x,y+S(t*2.4)*.03*(1-cl(on*9)),0);const k=cl(on*6);o.scale.setScalar(1+.4*k*Math.exp(-Math.max(0,on)*5));o.m.color.set('#55555e').lerp(new T.Color('#ffd98a'),k);if(on>0){LT.push([x,y,on]);orbL.position.set(x,y,.6);orbL.intensity=3.2*k}};
// ---- poses
const ST=.36;const leg=p=>{const q=fr(p);if(q<.5)return[ST*(.5-2*q),0];const u=(q-.5)*2;return[ST*(u-.5),.14*S(PI*u)]};
const walk=(x,y,dist,o={})=>{const d=o.d||1,ph=dist/(2*ST),l=o.lean||.05,a=leg(ph),b=leg(ph+.5),hip=[x,y+.99-Math.abs(S(ph*2*PI))*.025-(o.low||0)],chest=[x+l*d,hip[1]+.56-l*.28],sw=S(ph*2*PI+PI/2)*.3;
 return{hip,chest,head:[chest[0]+d*(.03+l*.35),chest[1]+.43-l*.12],fn:[x+a[0]*d,y+.1+a[1]],ff:[x+b[0]*d,y+.1+b[1]],hn:o.hn||[hip[0]-sw*d+.06*d,hip[1]+.06],hf:o.hf||[hip[0]+sw*d+.06*d,hip[1]+.06],kd:d,ed:-d}};
const stand=(x,y,t=0,o={})=>{const b=S(t*2.6)*.01,d=o.d||1,l=o.lean||0,hip=[x,y+1.02],chest=[x+.02*d+l,y+1.59+b-Math.abs(l)*.25];return{hip,chest,head:[chest[0]+.03*d+(o.hx||0),chest[1]+.43+(o.hy||0)],fn:[x+.11,y+.1],ff:[x-.11,y+.1],hn:o.hn||[x-.2+l*.5,y+.98],hf:o.hf||[x+.24+l*.5,y+.98],kd:d,ed:-d}};
const sit=(x,y,t,o={})=>({hip:[x,y+.17],chest:[x-.1,y+.7+S(t*2.5)*.01],head:[x-.02+(o.hx||0),y+1.1+(o.hy||0)],fn:[x+.62,y+.1],ff:[x+.5,y+.1],hn:o.hn||[x+.3,y+.46],hf:[x-.36,y+.1],kd:1,ed:-1});
const lerpP=(a,b,k)=>{const r={kd:k<.5?a.kd:b.kd,ed:k<.5?a.ed:b.ed};for(const n of['hip','chest','head','fn','ff','hn','hf'])r[n]=mx(a[n],b[n],k);return r};
// ---- 1 : move the block
const UY=3.05;const lane=bx(1,4.7,.05,1,'#3a3a42'),lane4=bx(4,4.7,.05,1,'#3a3a42');lane.position.set(.1,UY-.03,0);lane4.position.set(.1,UY-.03,0);
const cubeA=bx(1,1.02,1.02,1.02,'#cfc8be');const mg=new T.BoxGeometry(1.02,1.02,1.02,16,16,16),mp=mg.attributes.position.array.slice();const mor=reg(1,mesh(mg,stone()));let mk=-1;
const morph=k=>{if(Math.abs(k-mk)<.002)return;mk=k;const p=mg.attributes.position;for(let i=0;i<p.count;i++){const a=[mp[i*3],mp[i*3+1],mp[i*3+2]],n=Math.hypot(...a);p.setXYZ(i,...a.map(v=>L2(v,v/n*.53,k)))}p.needsUpdate=true;mg.computeVertexNormals()};
const ham=new T.Group();G.add(ham);reg(1,ham);{const h=new T.Mesh(cyl,stone('#8d8f99'));h.scale.set(.035,.74,.035);h.position.y=.27;const k=new T.Mesh(box,amb);k.scale.set(.4,.2,.2);k.position.y=.62;ham.add(h,k)}
const chips=[...Array(48)].map((_,i)=>bx(1,.07+rn(i)*.1,.06+rn(i+9)*.07,.08,'#bdb5a9'));const HIT=[.55,1.3,2.0,2.65,3.25,3.8,4.3,4.75];
function s1(t){ // upper pushes, lower reshapes
 const jerk=x=>x+.5*S(x*2*PI)/(2*PI)*1.6;const go=Math.min(t,9.4),xa=-.72+.115*jerk(go*1.1)/1.1;cubeA.position.set(xa,UY+.51,0);const slip=S(t*9)*.015;
 let p=walk(xa-1.02,UY,(xa+1)*1.6+Math.max(0,t*.05),{lean:.42,low:.1,hn:[xa-.55,UY+.82+slip],hf:[xa-.55,UY+.62]});const q=ss(9.5,10.1,t);if(q>0)p=lerpP(p,stand(xa-.95,UY,t,{lean:.0,hx:.06,hy:-.07}),q);A.pose(p);
 const n=HIT.filter(h=>t>=h).length,last=HIT[n-1]||-9,k=cl((n-1+ss(0,.1,t-last))/HIT.length);morph(t<HIT[0]?0:k);
 const r0=6.1,u=Math.max(0,t-r0),run=u<.9?.55*u*u/.9*1:.495+(u-.9)*1.1,X0=-.55;const xb=Math.min(1.18,X0+run),dist=xb-X0,dn=xb>=1.179;const by=.53;mor.position.set(xb,n>=8?by:.51+.02*k,0);mor.rotation.z=-dist/.53;
 chips.forEach((c,i)=>{const h=HIT[i%8],a=t-h;c.visible=a>0;const vx=(rn(i+2)-.62)*2.6,vy=1.6+rn(i+3)*2.2,z=(rn(i+5)-.3)*1.1;let y=.95-.35*rn(i+4)+vy*a-4.9*a*a,x=X0-.3+vx*a;const fl=(vy+Math.sqrt(vy*vy+4*4.9*(.9-.35*rn(i+4))))/9.8;if(a>fl){y=.05;x=X0-.3+vx*fl}c.position.set(x,Math.max(.05,y),.35+z);c.rotation.set(a<fl?a*9:i,i,a<fl?a*7:i)});
 // hammer swing
 const nx=HIT[n]??99,pr=n?HIT[n-1]:-.3,w=nx-pr;let sw;if(n>=8)sw=0;else{const f=(t-pr)/w;sw=f<.22?1-.0*f:f<.72?1-ss(.22,.72,f):ss(.86,1,f)}
 const fx=X0-.98,hr=[fx-.02,1.86],hh=[fx+.44,1.02];let hand=mx(hr,hh,sw);hand[0]+=.12*S(PI*sw);const ang=L2(.9,-1.35,sw);
 let pose=stand(fx,0,t,{lean:.04+.24*sw,hn:hand,hf:[hand[0]-.02,hand[1]-.1]});const dropT=5.1;const q2=ss(dropT,dropT+.3,t);
 if(t>dropT){const px=xb-1.0;const pp=walk(px,0,dist*1.0,{lean:.26,hn:[xb-.5,.86],hf:[xb-.5,.66]});pose=lerpP(stand(fx,0,t,{hn:[fx+.3,1],hf:[fx+.2,1]}),pp,ss(5.55,6.1,t));if(dn)pose=lerpP(pp,stand(px,0,t,{hn:[px-.3,1.1],hf:[px+.25,.98],hx:-.06,hy:.05}),ss(8.3,8.8,t));}
 ham.position.set(...(t<dropT?hand:mx(hand,[fx-.25,.1],q2)),.2);ham.rotation.z=t<dropT?ang:L2(.9,1.57,q2);D.pose(pose);
 const on=dn?Math.max(0,t-8.25):0;light(O1,1.75,UY+1.5,0,t);light(O2,1.75,1.5,on,t);
 return{ttl:'MOVE THE BLOCK',labs:[['HARD WAY',-1.35,UY-.27,0],['SMART WAY',-1.15,-.45,on>0]]}}
// ---- 2 : grow the tree
const pot=x=>{const o=reg(2,mesh(new T.CylinderGeometry(.36,.26,.46,32),stone('#a89f92')));o.position.set(x,.23,0);const e=reg(2,mesh(new T.CylinderGeometry(.32,.32,.04,32),stone('#2c2a2c')));e.position.set(x,.455,0)};const PX=[-.8,.92];PX.forEach(pot);
const can=()=>{const c=new T.Group();G.add(c);reg(2,c);const b=new T.Mesh(new T.CylinderGeometry(.13,.15,.26,24),amb),s=new T.Mesh(cyl,amb);s.scale.set(.03,.3,.03);s.position.set(.22,.05,0);s.rotation.z=-1;c.add(b,s);return c},cA=can(),cB=can();
const drops=[...Array(20)].map(()=>ball(2,.028,new T.MeshBasicMaterial({color:'#dfe9f5'})));
const trunk=reg(2,mesh(new T.CylinderGeometry(.06,.14,1,16),stone('#8d8377')));const br=[...Array(4)].map(()=>reg(2,mesh(cyl,stone('#8d8377'))));const lf=[...Array(16)].map((_,i)=>ball(2,1,['#f1efe9','#dcd9d2','#c9c6bf'][i%3])),fruit=[...Array(9)].map(()=>ball(2,1,amb));const sp1=ball(2,1,'#e8e5de'),sp1b=ball(2,1,'#e8e5de'),stm=reg(2,mesh(cyl,stone('#8d8377')));
function s2(t){const pour=(u)=>ss(.15,.35,u)*(1-ss(.75,.95,u));const wA=t<4.2?pour(fr(t/1.4)):0,wB=t<9.2?pour(fr(t/1.4)):0;
 const P=(x,w,c,px)=>{const h=[px-.48,1.18+.05*w];c.position.set(h[0]+.1,h[1]-.02,.2);c.rotation.z=-w*.75;return stand(x,0,t,{lean:.1+.06*w,hn:h,hf:[h[0]-.04,h[1]-.06]})};
 const ax=PX[0]-.9,bx0=PX[1]-.9;let a=P(ax,wA,cA,PX[0]);
 if(t>4.2){const k=ss(4.2,4.8,t);const look={...stand(ax+.05,0,t,{lean:.34,hx:.14,hy:-.2}),hn:[ax+.35,.72],hf:[ax+.4,.7]};let b=lerpP(a,look,k);const k2=ss(5.5,5.9,t);b=lerpP(b,stand(ax,0,t,{hn:[ax-.3,1.5],hf:[ax+.35,1.45],hy:.04}),k2);const th=Math.max(0,t-5.95);cA.position.set(ax+.3+th*.0-(th>0?0:0),1.1,.2);if(t<5.95)cA.position.set(L2(PX[0]-.38,ax-.25,k2),L2(1.15,1.5,k2),.2);else{const f=.55,u=Math.min(th,f);cA.position.set(ax-.25+1.1*u*.4,Math.max(.14,1.5-4.2*u*u-.4*u),.45);cA.rotation.z=-u*3.2}
  const wk=Math.max(0,t-6.3);if(wk>0)b=lerpP(b,walk(ax-wk*.75,0,wk*.75,{d:-1,lean:.12}),ss(0,.3,wk));a=b}A.pose(a);A.off=t>8.6;
 let b=P(bx0,wB,cB,PX[1]);const G0=9.9,gr=ss(G0,G0+1.5,t),pop=x=>{x=cl(x);return x<=0?0.0001:1-Math.pow(2,-9*x)*Math.cos(x*13)};const back=ss(9.5,9.95,t);if(back>0){const up=ss(10.5,11.2,t);b=lerpP(b,stand(bx0-.28,0,t,{hn:[bx0-.28-.5*up-.2*(1-up),1.05+1.2*up],hf:[bx0-.28+.45*up+.2*(1-up),1.05+1.2*up],lean:-.06,hx:-.03*up,hy:.03}),back);const q=ss(9.5,9.8,t);cB.position.set(PX[1]-.5-.35*q,1.15-1.01*q,.35);cB.rotation.z=-.2*q}D.pose(b);
 drops.forEach((d,i)=>{const s=i<10?0:1,w=s?wB:wA,q=fr(t*2.6+i*.1);d.visible=w>.6;d.position.set(PX[s]-.16+.13*q,1.08-.62*q*q-.02,.2)});
 const H=3.3*pop(gr);trunk.visible=gr>0;trunk.scale.set(Math.max(.2,gr),H,Math.max(.2,gr));trunk.position.set(PX[1],.45+H/2,0);
 br.forEach((m,i)=>{const s=i%2?1:-1,y=.45+H*(.5+.12*i),l=.75*cl(gr*1.6-.6);m.visible=l>.01;m.scale.set(.04,Math.max(.01,l),.04);m.rotation.z=-s*.9;m.position.set(PX[1]+s*.32*l,y+.2*l,0)});
 lf.forEach((m,i)=>{const k=pop((t-G0-.55-i*.045)/.8),an=i*2.4,r=.25+.5*Math.sqrt(rn(i+1));m.visible=t>G0+.55+i*.045;m.scale.setScalar(.01+(.3+.13*rn(i))*k);m.position.set(PX[1]+Math.cos(an)*r*.98,.45+H*.98+S(an)*r*.72+.1,(rn(i+6)-.5)*.5)});
 fruit.forEach((m,i)=>{const q=t-G0-1.4-i*.09,k=pop(q/.7),an=i*1.9;m.visible=q>0;m.scale.setScalar(.01+.085*k);m.position.set(PX[1]+Math.cos(an)*.72,.5+H*.98+S(an)*.52,.55)});
 const se=ss(7.4,9.4,t)*(gr>0?0:1);stm.visible=sp1.visible=sp1b.visible=t>12.1;const k=pop((t-12.1)/.8);stm.scale.set(.025,.3*k,.025);stm.position.set(PX[0],.47+.15*k,0);sp1.scale.set(.1*k,.05*k,.05);sp1b.scale.copy(sp1.scale);sp1.position.set(PX[0]-.09,.47+.3*k,0);sp1b.position.set(PX[0]+.09,.47+.32*k,0);sp1.rotation.z=-.5;sp1b.rotation.z=.5;
 if(t>G0+1.4)LT.push([PX[1],.5+H,(t-G0-1.4)]),orbL.position.set(PX[1],3.6,1),orbL.intensity=2.4;
 const day=t<4.2?1+Math.floor(t/4.2*18):t<9.9?18+Math.floor((t-4.2)/5.7*81):Math.min(100,99+Math.floor(t-9.9+1));
 return{ttl:'GROW THE TREE',day:'DAY '+day,labs:[['IMPATIENT',PX[0]-.55,-.42,0],['PATIENT',PX[1]-.45,-.42,t>G0+1.4]]}}
// ---- 3 : reach the light
const N=7,DX=.2,DY=.36,X0=.17,Y0=.11,at=i=>[X0+i*DX,Y0+i*DY],st=[...Array(8)].map((_,i)=>bx(3,.5,.2,.85,['#cfc8be','#c4bcb0','#d8d2c8'][i%3])),carry=bx(3,.5,.2,.85,'#cfc8be'),tw=[...Array(11)].map((_,i)=>bx(3,.5,.26,.6,['#cfc8be','#c4bcb0','#d8d2c8'][i%3]));
function stairs(t,CY,lit,OX,OY){const k=Math.min(6,Math.max(0,Math.floor(t/CY))),u=k>=6?0:cl(t/CY-k),c=at(k),n=at(k+1);st.forEach((s,i)=>{const[x,y]=at(i);s.visible=i<=k||(i==k+1&&u>.46&&k<6);s.position.set(x,y,0)});
 const up=ss(.5,.95,u),cr=S(PI*cl(u/.5))*.2,fx=c[0],fy=c[1]+.2,nx=n[0],ny=n[1]+.2;const fn=u>.5?[fx+(nx-fx)*ss(.5,.74,u),fy+(ny-fy)*ss(.48,.68,u)+.1*S(PI*cl((u-.5)/.24))]:[fx+.08,fy],ff=u>.68?[fx+(nx-fx)*ss(.7,.96,u)-.08,fy+(ny-fy)*ss(.68,.9,u)+.08*S(PI*cl((u-.7)/.26))]:[fx-.08,fy];
 let hip=[fx+(nx-fx)*up-.02+cr*.1,fy+.84+(ny-fy)*up-cr],lean=.1+cr*1.5,chest=[hip[0]+lean*.8,hip[1]+.56-cr*.5];const pl=ss(.05,.44,u),hx=c[0]-.42+(nx-c[0]+.4)*pl,hy=c[1]+.95+(ny-c[1]-1)*pl+S(PI*pl)*.55;let hn=[hx,hy],hf=[hx+.1,hy];if(u>.48){const q=ss(.48,.9,u);hn=mx([nx-.02,ny-.03],[hip[0]-.35,hip[1]+.05],q);hf=mx([nx+.08,ny-.03],[hip[0]+.3,hip[1]+.12],q)}let head=[chest[0]+.1+lean*.22,chest[1]+.44-cr*.35];
 const w=t-6*CY;if(k>=6){const r=ss(0,.35,w);hip=[fx,fy+.88];chest=[fx+.03+.07*r,hip[1]+.57+.04*r];head=[chest[0]-.03*r,chest[1]+.43];hn=mx([fx-.33,hip[1]+.05],[OX-.1,OY-.17],r);hf=mx([fx+.3,hip[1]+.12],[fx-.28,hip[1]+.1],r)}carry.visible=u>.03&&u<=.46&&k<6;carry.position.set(hx+.1,hy-.02,0);carry.rotation.z=(1-pl)*.9;
 return{pose:{hip,chest,head,hn,hf,fn:k>=6?[fx+.1,fy]:fn,ff:k>=6?[fx-.1,fy]:ff,kd:1,ed:-1},on:Math.max(0,w-.32)}}
function s3(t){const TX=-1.15,OX=1.84,OY=4.8,cy=.44,n=Math.min(10,1+Math.floor(t/cy)),u=cl(t/cy-(n-1)),C0=6.0,f=t-C0,wob=ss(3.6,6,t)*.11*S(t*5.2);
 tw.forEach((b,i)=>{b.visible=i<n;const y=.13+i*.26;if(f<0){const q=i/10;b.position.set(TX+wob*q*q*5+ (rn(i)-.5)*.05,y,0);b.rotation.set(0,(rn(i)-.5)*.2,-wob*q*.9)}else{const q=i/10,vx=(.2+rn(i+2)*.9)*(i%2?1:-.75)*q*1.5,fl=Math.sqrt(Math.max(.01,(y-.13)/4.9)),a=Math.min(f,fl*1.05);b.position.set(TX+wob*q*q*5+vx*a,Math.max(.13+(i>7?.26:0)*0,y-4.9*a*a),(rn(i+8)-.4)*a*1.1);b.rotation.set(a<fl*1.05?a*3*(rn(i)-.5):0,rn(i)*a*2,a<fl*1.05?-vx*a*2.5:0)}});
 const top=f<0?.13+(n-1)*.26+.13:0;let p;const hop=n<10?S(PI*u)*.26:0;if(f<0){const sx=TX+wob*5*Math.pow((n-1)/10,2),pn=ss(3.8,5.6,t);p=stand(sx,top+hop,t);p.hip[1]-=.1*(1-Math.abs(S(PI*u)))*(n<10?1:0);p.chest[0]-=wob*3*pn;p.head[0]-=wob*4*pn;const ar=S(t*13)*.25*pn;p.hn=[sx-.45-.2*pn,top+hop+1.15+.5*pn+ar];p.hf=[sx+.5+.2*pn,top+hop+1.2+.45*pn-ar]}
 else{const fall=ss(0,.75,f*f/.62),y=2.6*(1-Math.min(1,f*f/.56)),a=stand(TX+f*.5,y,t,{hn:[TX+f*.5-.6,y+2],hf:[TX+f*.5+.5,y+2.1]});const s=sit(TX-.05,0,t,{hx:.05+.05*ss(8,8.6,t),hy:.03*ss(8,8.6,t)});p=lerpP(a,s,ss(.55,.85,f))}A.pose(p);
 const q=stairs(t,1.28,0,OX,OY);D.pose(q.pose);light(O1,OX,OY,q.on,t);
 // second chance : picks one block and starts a step
 if(t>10){const k=ss(10,10.8,t),x=TX-.05;const pk=stand(x-.1,0,t,{lean:.42*(1-ss(11.1,11.8,t))+.05,hy:-.12*(1-ss(11.1,11.8,t))});pk.hn=mx([x+.38,.42],[x+.38,1.05],ss(11.1,11.8,t));pk.hf=mx([x+.46,.42],[x+.46,1.05],ss(11.1,11.8,t));A.pose(lerpP(sit(x,0,t,{hx:.1}),pk,k));const b=tw[9];b.position.set(pk.hn[0]+.12,pk.hn[1]-.03,.25);b.rotation.set(0,0,0);}
 return{ttl:'REACH THE LIGHT',labs:[['SHORTCUT',-1.15,-.42,0],['STEP BY STEP',.95,-.42,q.on>0]]}}
// ---- 4 : move on
const mkChain=()=>({b:ball(4,.44,'#4b4b55'),l:[...Array(9)].map(()=>ball(4,.045,'#9a9aa6'))}),k1=mkChain(),k2=mkChain();const clasp1=ball(4,.07,amb),clasp2=ball(4,.07,amb);
function chain(c,bx,y,h,slack){c.b.position.set(bx,y+.44,0);c.b.rotation.z=-bx/.44;c.l.forEach((o,i)=>{const q=(i+.5)/9,x0=bx+.42,y0=y+.5;o.position.set(L2(x0,h[0],q),Math.max(y+.05,L2(y0,h[1],q)-slack*4*q*(1-q)),.12)})}
function s4(t){const hv=(d)=>d+.07*S(d*2*PI*1.6);
 const xa=-.52+hv(Math.min(t,11.4)*.085);let a=walk(xa,UY,(xa+1)*1.5,{lean:.36,low:.07});a.hn=[a.hip[0]+.24,a.hip[1]+.02];a.hf=[a.hip[0]+.3,a.hip[1]+.1];const q=ss(11.5,12.2,t);if(q>0)a=lerpP(a,stand(xa,UY,t,{hn:[xa-.06,UY+.98],hf:[xa+.05,UY+.98],hx:-.04,hy:-.1}),q);A.pose(a);chain(k1,xa-1.25,UY,[a.hip[0]-.1,a.hip[1]+.03],.05+.2*q);clasp1.position.set(a.hip[0]-.12,a.hip[1]+.03,.28);
 const x1=-.52+hv(3.6*.085),xs=-.52+hv(Math.min(t,3.6)*.085);let b=walk(xs,0,(xs+1)*1.5,{lean:.36,low:.07});b.hn=[b.hip[0]+.24,b.hip[1]+.02];b.hf=[b.hip[0]+.3,b.hip[1]+.1];
 const stp=ss(3.6,4.2,t);if(stp>0)b=lerpP(b,stand(x1,0,t,{}),stp);const lk=ss(4.5,5,t)*(1-ss(6.9,7.3,t));b.head[0]-=.1*lk;b.head[1]-=.03*lk;const hw=ss(5.3,5.7,t)*(1-ss(6.5,6.8,t));b.hn=mx(b.hn,[x1-.12,.99],hw);b.hf=mx(b.hf,[x1-.02,1.0],hw);
 const fr0=6.2,ff=Math.max(0,t-fr0);let end=[b.hip[0]-.1,b.hip[1]+.03],sl=.05+.25*stp;if(ff>0){end=[x1-.12-.15*cl(ff*3),Math.max(.05,.98-4.9*ff*ff)];sl=.25*(1-cl(ff*3))}
 const r=Math.max(0,t-7.5),d=r<.8?r*r*.55/.8:.44+(r-.8)*1.05,XE=1.4,xr=Math.min(XE,x1+d),dn=xr>=XE-.001;if(r>0){let w=walk(xr,0,xr-x1,{lean:.14});b=lerpP(b,w,ss(0,.25,r));if(dn){const td=7.5+.8+(XE-x1-.44)/1.05,k=ss(0,.4,t-td);b=lerpP(w,{...stand(XE,0,t,{hx:-.02}),hn:[1.79,2.26],hf:[XE-.3,1.05]},k)}}
 const roll=ss(6.4,9.5,t)*.55;chain(k2,x1-1.25-roll*.6,0,ff>.3?[x1-1.25-roll*.6+1.0,.05]:end,sl);if(ff>.3)k2.l.forEach((o,i)=>o.position.set(x1-1.25-roll*.6+.45+i*.085,.05,.12+.05*S(i*2)));clasp2.position.set(ff>.3?x1-1.25-roll*.6+1.22:end[0],ff>.3?.07:end[1],.28);D.pose(b);
 const td=7.5+.8+(XE-x1-.44)/1.05+.3,on=Math.max(0,t-td);light(O1,1.85,UY+2.4,0,t);light(O2,1.85,2.42,on,t);
 return{ttl:'MOVE ON',past:[[xa-1.25,UY+.44],[x1-1.25-roll*.6,.44]],labs:[['HOLDING ON',-1.3,UY-.27,0],['LETTING GO',-1.15,-.45,on>0]]}}

const SZ={block:s1,baum:s2,treppe:s3,kette:s4};const NR={block:1,baum:2,treppe:3,kette:4};
const bahn=n=>{const o=bx(n,4.7,.05,1,'#3a3a42');o.position.set(.1,UY-.03,0);return o};
const splitter=(n,a=16,c='#bdb5a9')=>[...Array(a)].map((_,i)=>bx(n,.06+rn(i)*.09,.06+rn(i+9)*.06,.08,c));
const burst=(P,x,y,b,t0)=>P.forEach((c,i)=>{const a=t0;c.visible=a>0&&a<3;const vx=(rn(i+2)-.6)*2.4,vy=1.3+rn(i+3)*2;let py=y+vy*a-4.9*a*a,f=(vy+Math.sqrt(vy*vy+19.6*Math.max(.01,y-b)))/9.8,q=Math.min(a,f);if(a>f)py=b+.05;c.position.set(x+vx*q,Math.max(b+.05,py),.3+(rn(i+5)-.3));c.rotation.set(q*8+i,i,q*6)});
const mode=(a,b,k)=>lerpP(a,b,cl(k));
const liegt=(x,y,d=1)=>({hip:[x,y+.16],chest:[x+.5*d,y+.2],head:[x+.92*d,y+.24],fn:[x-.75*d,y+.1],ff:[x-.7*d,y+.14],hn:[x+.95*d,y+.1],hf:[x+.75*d,y+.1],kd:d,ed:-d});
const geher=(x0,x1,t0,v,y,t,o)=>{const d=cl((t-t0)*v,0,Math.abs(x1-x0)),s=Math.sign(x1-x0);return{x:x0+s*d,da:d>=Math.abs(x1-x0)-1e-3,pose:d>0&&d<Math.abs(x1-x0)-1e-3?walk(x0+s*d,y,d,{d:s,lean:.1,...o}):stand(x0+s*d,y,t,{d:s})}};
const greift=(p,x,y,k)=>{p.hn=mx(p.hn,[x,y],k);p.head=[p.head[0],p.head[1]+.03*k];return p};
// ---- graben
const gL=bahn('graben'),gA=[...Array(6)].map((_,i)=>bx('graben',.48,1.5,.8,['#8f8a84','#7f7a75','#9a948d'][i%3])),gB=[...Array(6)].map((_,i)=>bx('graben',.48,1.5,.8,['#8f8a84','#7f7a75','#9a948d'][i%3])),gS=[splitter('graben'),splitter('graben')];
const hacke=()=>{const p=new T.Group();G.add(p);reg('graben',p);const s=new T.Mesh(cyl,stone('#8d8f99'));s.scale.set(.03,.8,.03);s.position.y=.25;const k=new T.Mesh(box,amb);k.scale.set(.62,.09,.09);k.position.y=.64;p.add(s,k);return p},hk1=hacke(),hk2=hacke();
SZ.graben=t=>{const X=i=>-.62+i*.5;const arb=(y,B,S_,H,hk,n,stop)=>{const c=H.slice(0,n).filter(h=>t>=h).length;B.forEach((b,i)=>{b.visible=i>=c;b.position.set(X(i),y+.75,0)});const last=H[c-1]??-9;burst(S_,X(Math.max(0,c-1)),y+.9,y,c?t-last:-1);
  const nx=H[c]??99,pr=c?last:-.2,f=cl((t-pr)/(nx-pr));const sw=c>=n?0:f<.15?1-f/.15*.2:f<.6?.8*(1-ss(.15,.6,f)):ss(.84,1,f);const zx=c=>X(c)-.85,px=L2(zx(Math.max(0,c-1)),zx(c),ss(0,.4,t-last));const hand=mx([px+.0,y+1.9],[px+.42,y+1.05],sw);hk.position.set(hand[0],hand[1],.2);hk.rotation.z=L2(.9,-1.2,sw);return{p:stand(px,y,t,{lean:.05+.2*sw,hn:hand,hf:[hand[0]-.03,hand[1]-.12]}),x:px,c,last}};
 const a=arb(UY,gA,gS[0],[.8,1.7,2.6,3.5,4.4],hk1,5),b=arb(0,gB,gS[1],[1.0,2.4,3.8,5.2,6.6,9.4],hk2,6);
 let p=a.p;if(t>5.2){const q=ss(5.2,5.7,t),m=stand(a.x,UY,t,{lean:.12,hx:.1,hy:-.1,hn:[a.x+.3,UY+.95],hf:[a.x-.2,UY+.95]});p=mode(p,m,q);const w=geher(a.x,-3.4,6.9,.62,UY,t,{lean:.2});if(t>6.9)p=mode(m,w.pose,(t-6.9)*4);const f=ss(5.2,5.6,t);hk1.position.set(L2(a.x+.1,a.x+.25,f),L2(UY+1.9,UY+.12,f),.35);hk1.rotation.z=L2(.9,1.57,f)}A.pose(p);A.off=t>11.2;
 let d=b.p;const on=t-9.6;if(b.c>=6){const w=geher(b.x,1.35,9.9,1.5,0,t);d=mode(b.p,w.da?greift(stand(w.x,0,t,{}),1.75,2.15,ss(0,.4,t-10.9)):w.pose,(t-9.7)*4);const f=ss(9.6,9.95,t);hk2.position.set(b.x+.1,L2(1.9,.12,f),.35);hk2.rotation.z=L2(.9,1.57,f)}D.pose(d);
 light(O1,2.25,UY+.85,0,t);light(O2,L2(2.25,1.85,ss(9.6,10.4,t)),L2(.85,2.3,ss(9.6,10.4,t)),Math.max(0,on),t);
 return{ttl:'DIG FOR THE LIGHT',labs:[['STOPS TOO EARLY',-1.1,UY-.27,0],['ONE MORE TIME',-1.05,-.45,on>0]]}};
// ---- regen
const rL=bahn('regen'),rD=[...Array(70)].map((_,i)=>{const o=reg('regen',mesh(box,new T.MeshBasicMaterial({color:'#7fa3c8'})));o.scale.set(.012,.17,.012);return o}),rDa=[bx('regen',1.15,.07,.9,'#8d8f99'),bx('regen',1.15,.07,.9,'#8d8f99')],rP=[bx('regen',.06,1.95,.06,'#6d6f79'),bx('regen',.06,1.95,.06,'#6d6f79')];
SZ.regen=t=>{[UY,0].forEach((y,k)=>{rDa[k].position.set(-1.55,y+2.28,0);rP[k].position.set(-2.05,y+1.3,-.3)});rD.forEach((o,i)=>{const y=i%2?UY:0,x=-.9+rn(i)*2.0,q=fr(t*1.5+rn(i+4));o.position.set(x-q*.12,y+2.55-q*2.5,(rn(i+8)-.5)*.9);o.rotation.z=-.05});
 let a=stand(-1.55,UY,t,{hx:.05,hy:.03});a.hn=mx(a.hn,[-1.0,UY+1.5],ss(1.2,1.6,t)*(1-ss(2.6,3,t)));if(t>5){const q=ss(5,5.8,t);a=mode(a,sit(-1.55,UY,t,{hy:-.05}),q)}A.pose(a);
 const w=geher(-1.55,1.45,2.2,.42,0,t,{lean:.3,low:.05});let d=w.pose;const naz=ss(1.0,1.5,t)*(1-ss(.9,1.4,w.x));if(!w.da){d.head[1]-=.05*naz;d.hf=mx(d.hf,[d.head[0]+.18,d.head[1]+.22],naz*ss(2.2,2.6,t))}const on=w.da?t-2.2-3/.42:0;if(w.da)d=greift(d,1.8,2.2,ss(0,.4,on));D.pose(d);
 light(O1,1.85,UY+2.35,0,t);light(O2,1.85,2.35,Math.max(0,on-.2),t);return{ttl:'WAIT FOR THE SUN',labs:[['WAITING',-1.35,UY-.27,0],['WALKING',-1.35,-.45,on>.2]]}};
// ---- hinfallen
const hL=bahn('fallen'),hS=[[-.9,UY],[-.9,0],[.15,0]].map(([x,y])=>{const o=ball('fallen',.15,'#8f8a84');o.position.set(x,y+.09,.1);return o});
SZ.fallen=t=>{const lauf=(y,F,stay)=>{let x=-2.1,T0=0,p=null;for(const[fx,up]of F){const ta=T0+(fx-x)/.8;if(t<ta)return{p:walk(x+(t-T0)*.8,y,(t-T0)*.8+x+3,{lean:.1}),x};const f=t-ta;const sturz=mode(walk(fx,y,fx+3,{lean:.5}),liegt(fx+.05,y),ss(0,.32,f));if(f<up||stay)return{p:stay&&f>1.6?mode(liegt(fx+.05,y),sit(fx+.15,y,t,{hx:.1,hy:-.12}),(f-1.6)/.8):sturz,x:fx,f};const q=ss(up,up+.75,f);if(f<up+.75)return{p:mode(liegt(fx+.05,y),stand(fx+.45,y,t,{}),q),x:fx};x=fx+.45;T0=ta+up+.75}const w=geher(x,1.45,T0,.9,y,t);return{p:w.pose,x:w.x,da:w.da,ab:T0+(1.45-x)/.9}};
 A.pose(lauf(UY,[[-1.05,99]],1).p);const r=lauf(0,[[-1.05,1.5],[0,.8]]);let d=r.p,on=0;if(r.da){on=t-r.ab;d=greift(d,1.8,2.2,ss(0,.4,on))}D.pose(d);light(O1,1.85,UY+2.35,0,t);light(O2,1.85,2.35,Math.max(0,on-.2),t);
 return{ttl:'FALL DOWN',labs:[['STAYS DOWN',-1.3,UY-.27,0],['GETS UP. AGAIN.',-1.1,-.45,on>.2]]}};
// ---- lücke
const kB=[[-1.45,UY,2.1],[1.6,UY,1.5],[-1.45,0,2.1],[1.6,0,1.5]].map(([x,y,w])=>{const o=bx('luecke',w,.5,1,'#4a4a54');o.position.set(x,y-.27,0);return o}),kP=bx('luecke',1.75,.09,.5,amb);
SZ.luecke=t=>{const ph=t*.55,x=-1.35+.55*S(ph*1.7),d_=Math.cos(ph*1.7)>0?1:-1;let a=walk(x,UY,x*1+3,{d:d_,lean:.06});a.hn=mx(a.hn,[a.head[0]+.14*d_,a.head[1]-.2],1);if(t>7.5)a=mode(a,sit(-1.3,UY,t,{hy:-.06,hx:.08}),(t-7.5)/.9);A.pose(a);
 // unten: Brett holen, legen, gehen
 const w0=geher(-1.2,-1.95,.5,.9,0,t),w1=geher(-1.95,-.72,2.2,.8,0,t,{lean:.05});let d=t<2.2?w0.pose:w1.pose;if(t<1.3){kP.position.set(-2.35,.9,-.1);kP.rotation.z=1.5}else if(t<3.85){const k=ss(1.3,2.0,t);kP.position.set(L2(-2.35,(t<2.2?-1.95:w1.x)+.12,k),L2(.9,1.35,k),.3);kP.rotation.z=L2(1.5,1.3,k);d.hn=mx(d.hn,[kP.position.x,1.3],k);d.hf=mx(d.hf,[kP.position.x-.05,1.0],k)}else{const f=ss(3.85,4.5,t),an=L2(1.3,0,f*f);kP.position.set(-.62+Math.cos(an)*.87,.045+S(an)*.87,0);kP.rotation.z=an;d.hn=mx([-.5,1.3],d.hn,ss(4.2,4.8,t))}
 const sh=t>4.5?Math.exp(-(t-4.5)*6)*.03:0;let on=0;if(t>5.3){const w=geher(-.72,1.45,5.3,.55,0,t);d=w.pose;if(w.da){on=t-5.3-2.17/.55;d=greift(d,1.8,2.2,ss(0,.4,on))}else{const b=S(t*5)*.08;d.hn=[d.chest[0]+.55,d.chest[1]+.05+b];d.hf=[d.chest[0]-.55,d.chest[1]+.05-b]}}D.pose(d);
 light(O1,1.85,UY+2.35,0,t);light(O2,1.85,2.35,Math.max(0,on-.2),t);return{ttl:'CROSS THE GAP',labs:[['OVERTHINKING',-1.25,UY-.72,0],['JUST STARTING',-1.2,-.85,on>.2]]}};
// ---- zusammen
const M3=new Man(),zL=bahn('zusammen'),zA=ball('zusammen',.72,'#8f8a84'),zB=ball('zusammen',.72,'#8f8a84');M3.an='zusammen';
SZ.zusammen=t=>{const schieb=(x,y,k)=>{const z=S(t*9)*.015*k;return{...walk(x,y,x*1.4+3,{lean:.42,low:.1,hn:[x+.5,y+.85+z],hf:[x+.5,y+.62]})}};zA.position.set(-.2+.02*S(t*3),UY+.72,0);let a=schieb(-1.35,UY,1);const q=ss(7,7.7,t);if(q)a=mode(a,sit(-1.5,UY,t,{hx:.12,hy:-.12}),q);A.pose(a);
 const los=Math.max(0,t-5.6),d0=Math.min(1.0,los*los*.09+los*.1),x=-.2+d0;zB.position.set(x,.72,0);zB.rotation.z=-d0/.72;const ruf=ss(1.6,2,t)*(1-ss(3.2,3.6,t));let d=t<1.6?schieb(-1.35,0,1):mode(schieb(x-1.15,0,1),stand(-1.35,0,t,{d:-1}),ruf);if(ruf>.3&&t<3.6)d.hn=mx(d.hn,[-1.85,2.15+S(t*12)*.1],ruf);D.pose(d);
 const w=geher(-3.3,-1.95,2.4,.62,0,t);M3.pose(t>4.7?mode(w.pose,schieb(x-1.72,0,1),(t-4.7)*2.5):w.pose);if(t>4.7){const on=d0>=.999?1:0}const ab=5.6+2.82,on=Math.max(0,t-ab);if(on>0){D.pose(mode(schieb(x-1.15,0,0),stand(x-1.15,0,t,{hn:[x-1.3,2.15],hf:[x-.8,1]}),on*3));M3.pose(mode(schieb(x-1.72,0,0),stand(x-1.75,0,t,{hn:[x-1.42,2.15],hf:[x-2,1]}),on*3))}
 light(O1,1.85,UY+2.1,0,t);light(O2,1.85,2.1,on,t);return{ttl:'TOO HEAVY FOR ONE',labs:[['ALONE',-1.5,UY-.27,0],['ASKS FOR HELP',-1.1,-.45,on>0]]}};
// ---- last
const lL=bahn('last'),lA=[...Array(7)].map((_,i)=>bx('last',.5,.3,.5,['#cfc8be','#b5ada1','#9a948d'][i%3])),lB=[...Array(4)].map((_,i)=>bx('last',.5,.3,.5,['#cfc8be','#b5ada1','#9a948d'][i%3]));
SZ.last=t=>{const TA=[-9,-9,-9,-9,1.6,3.2,4.8],n=TA.filter(x=>t>x+.35).length,knie=ss(6.2,7,t),low=.05+.05*(n-4)+.02*S(t*3);const xa=-1.6+Math.min(t,6.2)*.11;let a=walk(xa,UY,xa*1.5+3,{lean:.34+.05*(n-4),low});a.hn=[a.hip[0]+.3,a.hip[1]+.35];a.hf=[a.hip[0]+.25,a.hip[1]+.3];if(knie){const k={hip:[xa,UY+.5],chest:[xa+.42,UY+.72],head:[xa+.8,UY+.68],fn:[xa-.35,UY+.1],ff:[xa-.45,UY+.1],hn:[xa+.6,UY+.1],hf:[xa+.5,UY+.1],kd:1,ed:-1};a=mode(a,k,knie)}A.pose(a);
 const r=(p,i,w)=>[(p.hip[0]+p.chest[0])/2-.36-.03*i*w,(p.hip[1]+p.chest[1])/2+.12+i*.31];lA.forEach((b,i)=>{const[x,y]=r(a,i,1),f=cl((t-TA[i])/.35);b.visible=t>TA[i];b.position.set(x,y+(1-f*f)*1.3,-.02);b.rotation.z=.25*(1-knie*.4)+.02*i});
 const WB=[1.2,2.6,4.0,5.4],m=WB.filter(x=>t>x+.3).length;let x=-1.6,T0=0;const V=[.12,.25,.4,.55,.85];let v=V[0];[0,...WB.map(q=>q+.3),99].forEach((z,i,Q)=>{if(i<5)x+=V[i]*cl(t-z,0,Q[i+1]-z)});const da=x>=1.45;x=Math.min(x,1.45);let d=da?stand(x,0,t,{}):walk(x,0,x*1.2+3,{lean:.34-.075*m,low:.06*(1-m/4)});
 lB.forEach((b,i)=>{const k=3-i,w=WB[k],f=t-w-.05,[bx_,by]=r(d,i,1);if(f<0){b.position.set(bx_,by,-.02);b.rotation.z=.25}else{const u0=[-1.42,-1.07,-.51,.26][k]-.45;const fl=Math.min(f,Math.sqrt((1.2+i*.31)/4.9));b.position.set(u0-.5*fl,Math.max(.15,1.35+i*.31-4.9*fl*fl),.1);b.rotation.z=.25+fl*2.6-(f>fl?2.6*fl+.25:0)}const wu=ss(w-.3,w,t)*(1-ss(w+.05,w+.4,t));if(wu)d.hn=mx(d.hn,[bx_,by],wu)});
 let on=0;if(da){on=Math.max(0,t-7.1);d=greift(d,1.8,2.2,ss(0,.4,on))}D.pose(d);light(O1,1.85,UY+2.35,0,t);light(O2,1.85,2.35,Math.max(0,on-.2),t);return{ttl:'CARRY YOUR WORRIES',labs:[['ONE MORE',-1.4,UY-.27,0],['ONE LESS',-1.4,-.45,on>.2]]}};
// ---- wand
const wL=bahn('wand'),wA=bx('wand',.3,2.5,.95,'#7f7a75'),wB=bx('wand',.3,2.5,.95,'#7f7a75'),wT=bx('wand',.34,2.2,.6,amb),wS=splitter('wand',10);
SZ.wand=t=>{wA.position.set(.25,UY+1.25,0);const H=[1.0,2.2,3.4,4.6];const n=H.filter(h=>t>=h).length,l=H[n-1]??-9,st=ss(0,.06,t-l)*(1-ss(.1,.5,t-l));const nx=H[n]??99,an=n<4?ss(nx-.35,nx,t):0;let a=walk(-.65+.2*an-.05*st,UY,an*.3,{lean:.08+.34*an});if(t>5.6)a=mode(a,sit(-.75,UY,t,{hx:.14,hy:-.1}),(t-5.6)/.9);a.head[1]-=.04*an;A.pose(a);wA.position.x+=.03*st;burst(wS,.1,UY+1.5,UY,n?t-l:-1);
 // unten: einmal stossen, Schritt zurück, suchen, Tür öffnet
 const auf=ss(7.0,7.7,t);wB.visible=true;wB.position.set(.25,L2(1.25,3.65,auf),0);wB.scale.y=2.5*(1-auf)+.02;wT.position.set(.22,1.1,.02);wT.scale.set(.34,2.2*(1-auf)+.01,.6);wT.visible=t>5.6&&auf<.98;
 let d;if(t<1.3)d=walk(-.65+.2*ss(.65,1,t),0,0,{lean:.08+.34*ss(.65,1,t)});else if(t<3){const w=geher(-.5,-1.5,1.5,.9,0,t,{});d=w.pose;if(w.da)d=stand(-1.5,0,t,{})}else if(t<7.8){d=stand(-1.5,0,t,{hx:.05*S(t*2.2),hy:.05*S(t*1.7)});d.hn=mx(d.hn,[d.head[0]+.12,d.head[1]-.2],ss(3,3.5,t)*(1-ss(5.5,5.8,t)));const w=geher(-1.5,-.5,5.7,1.1,0,t);if(t>5.7){d=w.pose;if(w.da)d.hn=mx(d.hn,[.05,1.15],ss(6.6,6.9,t))}}else d=null;
 let on=0;if(!d){const w=geher(-.5,1.45,7.8,.8,0,t);d=w.pose;if(w.da){on=t-7.8-1.95/.8;d=greift(d,1.8,2.2,ss(0,.4,on))}}D.pose(d);light(O1,1.85,UY+2.35,0,t);light(O2,1.85,2.35,Math.max(0,on-.2),t);return{ttl:'HIT A WALL',labs:[['TRIES HARDER',-1.2,UY-.27,0],['TRIES DIFFERENT',-1.05,-.45,on>.2]]}};
// ---- teilen
const tL=bahn('teilen'),tS=[0,1,2].map(i=>{const o=bx('teilen',.09,.95,.09,'#6d6f79');o.position.set(-.15+i*.8,.47,0);return o}),tK=[0,1,2].map(()=>{const m=new T.MeshBasicMaterial({color:'#55555e'}),o=ball('teilen',.16,stone());o.material=m;return o}),tH=bx('teilen',.62,.62,.62,'#5a5650'),tO=ball('teilen',.15,stone());tO.material=new T.MeshBasicMaterial({color:'#ffd98a'});
SZ.teilen=t=>{const zu=ss(2.6,3.3,t),aus=ss(3.3,6,t);let a=stand(-.6,UY,t,{hn:[-.22,UY+1.12],hf:[-.2,UY+1.05],hy:-.05,hx:.06});tH.position.set(.0,UY+1.05+(1-zu)*2.6,.1);tH.visible=t>2;if(t>6.5)a=mode(a,sit(-.9,UY,t,{hx:.1,hy:-.1}),(t-6.5)/.8);A.pose(a);light(O1,0,UY+1.15,0,t);O1.m.color.set('#ffd98a').lerp(new T.Color('#33333a'),aus);if(aus<.8)LT.push([0,UY+1.15,.5*(1-aus)*(1-zu*.8)]);
 const TT=[2.2,4.2,6.2];const i=TT.filter(q=>t>q).length,zx=k=>-.15+k*.8-.52;let x=-1.9,T0=.4;const w=geher(-1.9,zx(0),.4,.95,0,t);let d=w.pose;for(let k=0;k<2;k++)if(t>TT[k]+.5){const u=geher(zx(k),zx(k+1),TT[k]+.5,.8,0,t);d=u.pose;x=u.x}if(t<=TT[0]+.5)x=w.x;let h=[x+.34,1.25];TT.forEach((q,k)=>{const z=ss(q-.35,q,t)*(1-ss(q+.1,q+.45,t));h=mx(h,[-.15+k*.8-.1,1.2],z)});d.hn=h;tO.position.set(h[0]+.06,h[1]+.16,.25);LT.push([h[0]+.06,h[1]+.16,.6]);
 tK.forEach((o,k)=>{const q=t-TT[k];o.position.set(-.15+k*.8,1.1,0);o.material.color.set(q>0?'#ffd98a':'#55555e');o.scale.setScalar(.16*(1+.5*Math.exp(-Math.max(0,q)*5)*(q>0)));if(q>0)LT.push([-.15+k*.8,1.1,q])});const on=Math.max(0,t-7.4);if(t>7.2)d=mode(d,stand(x,0,t,{hn:[x+.34,1.9],hf:[x-.4,2.05]}),(t-7.2)*3);if(t>7.2)tO.position.set(d.hn[0]+.06,d.hn[1]+.16,.25);D.pose(d);light(O2,1.85,2.5,on,t);orbL.position.set(.6,1.6,1);orbL.intensity=1+i;
 return{ttl:'KEEP THE LIGHT',labs:[['HIDES IT',-1.4,UY-.27,0],['SHARES IT',-1.4,-.45,i>0]]}};
// ---- outro
function s5(t){const k=ss(1.0,2.3,t),x=-.62,y=.4;const s=sit(x-.15,0,t,{hx:.12,hy:.04}),u=stand(x+.1,0,t,{hn:[x-.1,1]});let a=lerpP(s,u,k);const r=ss(.2,.8,t);const H=mx([.05,.86],[.02,1.12],k);if(t<3.1)a.hn=mx(a.hn,H,r);const lg=1-k;let b=stand(.62,0,t,{d:-1,lean:-.3*lg-.05});b.hn=mx([.4,1],H,Math.min(r,1-ss(3.1,3.5,t)));const pt=ss(4.0,4.6,t);a.hn=mx(a.hn,[-.2,2.3],pt);b.hn=mx(b.hn,[.28,2.3],pt);a.head[1]+=.03*pt;b.head[1]+=.03*pt;A.pose(a);D.pose(b);light(O1,0,3.05,t+.3+(t>4.5?-.0:0),t);return{out:1,labs:[]}}
const KL={};const klein=s=>{const q=KL[s]=KL[s]||document.createElement('canvas'),W_=Math.round(1080*s),H_=Math.round(1920*s);if(q.width!=W_){q.width=W_;q.height=H_}const c=q.getContext('2d');c.clearRect(0,0,W_,H_);c.imageSmoothingQuality='high';c.drawImage(R.domElement,0,0,W_,H_);return q};
function shot(w,h,c,l,f,gl){R.setSize(w,h,false);cam.fov=f;cam.aspect=w/h;cam.position.set(...c);cam.lookAt(...l);cam.updateProjectionMatrix();
 const im=s=>{G.scale.y=s;R.render(W,cam)};size(w,h);g.fillStyle='#030304';g.fillRect(0,0,w,h);
 im(-1);g.save();g.globalAlpha=.34;{const K1=klein(.4);g.drawImage(K1,0,0,w,h)}g.restore();const y0=pj([0,0,.3],w,h)[1],gr=g.createLinearGradient(0,y0,0,y0+h*.13);gr.addColorStop(0,'#03030400');gr.addColorStop(1,'#030304');g.fillStyle=gr;g.fillRect(0,y0,w,h-y0);
 if(gl)gl();im(1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3;{const K2=klein(.08);g.drawImage(K2,0,0,w,h);g.globalAlpha=.15;g.drawImage(K2,-10,0,w,h);g.drawImage(K2,10,0,w,h)}g.restore();g.drawImage(R.domElement,0,0)}
const pj=(p,w,h)=>{const v=new T.Vector3(...p).project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]};
const lab=(s,x,y,z,c='#fff',sp=.16)=>{g.font=`${z}px Outfit`;g.textBaseline='middle';g.textAlign='left';g.fillStyle=c;const ws=[...s].map(q=>g.measureText(q).width+z*sp);let X=x-(ws.reduce((a,b)=>a+b)-z*sp)/2;[...s].forEach((q,i)=>{g.fillText(q,X,y);X+=ws[i]})};
const glow=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,190,70,${a})`);q.addColorStop(1,'rgba(255,170,40,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(0,0,C.width,C.height);g.restore()};


const TP=FO.tempo||1,DA=await(await fetch('/k/szenen.json')).json(),TL=[];{let s=0;for(const n of FO.szenen){const d=DA[n].dauer/TP;TL.push([s,SZ[n],d,n]);s+=d}TL.push([s,s5,9.5,'schluss'])}
window.frame=T0=>{let i=TL.length-1;while(i&&T0<TL[i][0])i--;const[a,f,d,name]=TL[i],out=name=='schluss',t=(T0-a)*(out?1:TP);LT=[];orbL.intensity=0;O1.visible=O2.visible=false;const key_=NR[name]||(out?5:name);for(const n in scn)scn[n].forEach(o=>o.visible=n==String(key_));A.off=false;const r=f(t);
 for(const[m,an]of[[A,!A.off],[D,true],[M3,name=='zusammen']]){for(const b of Object.values(m.b))b.p.forEach(p=>[p.c,p.a,p.b].forEach(o=>o.visible=an));m.h.visible=m.ho.visible=an}
 const z=(T0-a)/d,cy=out?1.75:name=='baum'?2.35:name=='treppe'?2.25:2.72,cd=out?10:name=='baum'?12.5:name=='treppe'?12.6:13.3;let sh=0;for(const h of DA[name]?.schlag||[])if(t>=h)sh+=Math.exp(-(t-h)*18)*.03;
 const sx=S(t*83)*sh,sy=S(t*97)*sh;shot(1080,1920,[.55-.35*z+sx,cy+.3+sy,cd-.7*z],[.08+sx,cy+sy,0],33,()=>LT.forEach(([x,y,on])=>{const o=pj([x,y,0],1080,1920);glow(o[0],o[1],360+300*Math.exp(-on*4),.8*cl(on*6))}));
 const W8='#fff',fitl=(s,z,w)=>{g.font=z+'px Outfit';const m=g.measureText(s).width+s.length*z*.1;return m>w?z*w/m:z};
 if(out){const k=ss(.9,1.3,t);g.globalAlpha=k;lab(FO.frage?.[0]||'WHICH ONE',540,190,96,W8,.06);lab(FO.frage?.[1]||'ARE YOU?',540,305,96,'#ffc555',.06);const q=ss(2.4,2.7,t);g.globalAlpha=q;const s=1+.03*S(t*8);g.save();g.translate(540,1630);g.scale(s,s);g.fillStyle='#ffc555';g.beginPath();g.roundRect(-430,-66,860,132,66);g.fill();lab('FOLLOW FOR THE NEXT DUEL',0,4,50,'#111',.05);g.restore();lab('@bothmindset',540,1760,40,'#b9b9c2',.1);g.globalAlpha=1}
 else{lab(`${i+1} / ${FO.szenen.length}`,540,140,32,'#8d8d97',.2);const k=ss(0,.25,t);g.save();g.globalAlpha=T0<.3?1:k;const tt=(FO.titel||{})[name]||r.ttl;lab(tt,540,212,fitl(tt,74,960),W8,.08);if(!i&&FO.haken){lab(FO.haken,540,318,fitl(FO.haken,50,960),'#ffc555',.06)}g.restore();if(r.day)lab(r.day,540,i?310:390,46,'#ffc555',.14);for(const[s,x,y,on]of r.labs){const p=pj([x,y,0],1080,1920),z=fitl(s,42,520);g.font=z+'px Outfit';const w=([...s].reduce((n,q)=>n+g.measureText(q).width+z*.12,0))/2;lab(s,Math.max(w+30,p[0]+(y>1?60:0)),p[1],z,on?'#ffc555':W8,.12)}if(r.past)for(const[x,y]of r.past){const p=pj([x,y,.45],1080,1920);lab('PAST',p[0],p[1],27,'#e8e8ee',.06)}lab('@bothmindset',540,1800,28,'#6c6c75',.2)}
 const e=Math.min(1,(T0<.2?1:ss(0,.18,t))*(out?1:1-ss(d-.16,d,T0-a)));if(e<1){g.fillStyle=`rgba(3,3,4,${1-e})`;g.fillRect(0,0,1080,1920)}};
window.BILDER=TL.flatMap(([s,f,d])=>[.06,.2,.35,.5,.65,.8,.94].map(k=>s+d*k));window.BILDER[0]=.03;window.COVER=.03;
