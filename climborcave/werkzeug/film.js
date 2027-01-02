// ClimbOrCave: DISCIPLINE steigt, EXCUSES wirft ihr Versuchungen in den Weg
const C=window.C,g=C.getContext('2d'),S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},L=(a,b,k)=>a+(b-a)*k,M2=(a,b,k)=>[L(a[0],b[0],k),L(a[1],b[1],k)];
const rn=i=>{const x=S(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const SW=118,SH=80,TD=[150,-74]; // Stufe: Breite, Hoehe, Tiefe schraeg nach hinten
const P=(x,y)=>[x*SW,-y*SH];
// Zeitplan aus den Stimmen: x0..xn = Ausrede, k0..kn = Antwort (Schlag), f0 = Zweifel, r0 = Aufstehen, v0 = Ausreden weg, z0 = oben, e0.. = Schluss
const E={};Z.zeilen.forEach(l=>E[l.id]=l);const N=FO.hindernisse.length,V0=1.22;
const TF=E.f0.a-.35,TR=E.r0.a+.15,TV=E.v0.a-.1,TE=E.z0.a-.15,TX=E.e0.a-.25;
const WEG=[[0,0]],IT=[];{let t=0,p=0;const geh=(bis,v=V0)=>{if(bis>t){p+=(bis-t)*v;t=bis;WEG.push([t,p])}},halt=bis=>{if(bis>t){t=bis;WEG.push([t,p])}};
 geh(E.x0.a,.3);FO.hindernisse.forEach((q,i)=>{const h=E['k'+i].a+.12,a=i?E['x'+i].a-.15:-1;if(q.art=='sprung'){geh(h);IT.push([p+.1,a,h,q,1]);geh(h+.5)}else{geh(h-.85);IT.push([p+1.4,a,h,q,0]);halt(h+.3)}});
 geh(TF);halt(TR+.45);(FO.sturm||[]).forEach((q,i)=>{const h=TR+1.3+i*1.15;if(h>TV-.3)return;geh(h,2.6);IT.push([p+1.3,h-1.1,h,q,0])});geh(TE,2.3);WEG.ziel=p}
const pos=t=>{for(let i=1;i<WEG.length;i++)if(t<WEG[i][0]){const[a,b]=[WEG[i-1],WEG[i]];return L(a[1],b[1],cl((t-a[0])/(b[0]-a[0])))}return WEG.ziel+Math.min(1.1,(t-TE)*.9)};const ZS=Math.ceil(WEG.ziel)+1;
const KT=[[0,1],...FO.hindernisse.map((q,i)=>[E['k'+i].a,q.tag]),[TF,FO.falltag],[TR+.4,FO.falltag],[TE-.2,FO.ziel-1],[TE+.3,FO.ziel]];
const TAG=t=>{for(let i=1;i<KT.length;i++)if(t<KT[i][0]){const a=KT[i-1],b=KT[i];return Math.round(L(a[1],b[1],cl((t-a[0])/(b[0]-a[0]))))}return FO.ziel};
const redet=(t,v)=>{for(const l of Z.zeilen)if(l.who==v&&t>=l.a&&t<l.a+l.d)return l.amp[Math.min(l.amp.length-1,Math.floor((t-l.a)*30))]||0;return 0};
const ik=(a,b,l1,l2,d)=>{let dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,q=Math.min(D,l1+l2-.5);const x=(l1*l1-l2*l2+q*q)/(2*q),h=Math.sqrt(Math.max(0,l1*l1-x*x)),ux=dx/D,uy=dy/D;return[[a[0]+ux*x-uy*h*d,a[1]+uy*x+ux*h*d],[a[0]+ux*q,a[1]+uy*q]]};
function glied(pts,w,f){g.lineCap=g.lineJoin='round';const pf=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))};g.strokeStyle='#05070d';g.lineWidth=w+9;pf();g.stroke();g.strokeStyle=f;g.lineWidth=w;pf();g.stroke()}
// Figur: hip, fuesse, haende, neigung, farben
function figur(o){const{hip,lean,hn,hf,fn,ff,c,c2,head=0}=o;const ch=[hip[0]+S(lean)*104,hip[1]-Math.cos(lean)*104],nk=[ch[0]+S(lean+head)*20,ch[1]-20],hd=[nk[0]+S(lean+head)*40,nk[1]-Math.cos(lean+head)*42];
 const[ka,ea]=ik([ch[0]+2,ch[1]+6],hf,62,62,1),[kl,el]=ik(hip,ff,76,78,-1),[kb,eb]=ik([ch[0]-2,ch[1]+6],hn,62,62,1),[km,em]=ik(hip,fn,76,78,-1);
 const ft=e=>[e[0]+24,e[1]];
 glied([[ch[0]+2,ch[1]+6],ka,ea],21,c2);glied([hip,kl,el,ft(el)],25,c2);glied([hip,ch],34,c);glied([ch,nk],18,c);glied([hip,km,em,ft(em)],27,c);glied([[ch[0]-2,ch[1]+6],kb,eb],23,c);
 g.beginPath();g.arc(hd[0],hd[1],39,0,7);g.fillStyle=o.kopf||c;g.strokeStyle='#05070d';g.lineWidth=9;g.stroke();g.fill();return{ch,hd,hnE:eb,hfE:ea}}
const glow=(x,y,r,c,a=1)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
const label=(s,x,y,c='#fff',a=1,px=34)=>{g.save();g.globalAlpha=a;g.font=`${px}px Outfit`;g.letterSpacing='5px';g.textAlign='center';g.fillStyle=c;g.shadowColor='#000';g.shadowBlur=12;g.fillText(s,x,y);g.restore()};
const rr=(x,y,w,h,r,f,s=7)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill();if(s){g.strokeStyle='#05070d';g.lineWidth=s;g.stroke()}};
const ART={
 bett(t,sch){rr(-165,-70,330,46,12,'#7a4b2b');rr(-178,-210,34,212,12,'#8d5833');rr(146,-120,30,122,10,'#8d5833');rr(-150,-112,306,56,20,'#e9ecf6');rr(-142,-152,104,58,24,'#fff');
  // Decke wird zum Monster
  const b=S(t*5)*7;g.beginPath();g.moveTo(-40,-112);g.bezierCurveTo(-50,-205+b,40,-225+b,70,-180);g.bezierCurveTo(110,-200-b,165,-150,160,-60);g.lineTo(-46,-60);g.closePath();g.fillStyle='#4a6cf0';g.fill();g.strokeStyle='#05070d';g.lineWidth=7;g.stroke();
  g.fillStyle='#fff';for(const x of[8,62]){g.beginPath();g.ellipse(x,-142+b*.5,14,8+3*S(t*3),0,0,7);g.fill()}g.fillStyle='#05070d';for(const x of[2,56]){g.beginPath();g.arc(x,-141+b*.5,5,0,7);g.fill()}
  if(!sch)for(const[y,k]of[[-118,0],[-82,1]]){const q=S(t*7+k*2)*10;glied([[-36,y],[-120,y-26+q],[-205,y+4-q]],26,'#4a6cf0')}},
 handy(t){const k=S(t*9)*.03;g.save();g.rotate(k-.05);rr(-88,-300,176,300,26,'#14161f',8);const q=g.createLinearGradient(0,-290,0,0);q.addColorStop(0,'#ff4fa0');q.addColorStop(1,'#7a3bff');rr(-76,-284,152,262,16,q,0);rr(-60,-262,120,120,12,'rgba(255,255,255,.22)',0);g.fillStyle='#fff';g.beginPath();g.moveTo(-18,-230);g.lineTo(28,-202);g.lineTo(-18,-174);g.fill();
  for(let i=0;i<3;i++){rr(-60,-126+i*32,70+30*rn(i),16,8,'rgba(255,255,255,.6)',0)}g.restore();
  for(let i=0;i<5;i++){const u=(t*.7+i*.2)%1;g.globalAlpha=1-u;herz(-30-i*26+S(i*9+t*3)*14,-300-u*130+i*20,13+5*rn(i));g.globalAlpha=1}rr(50,-322,64,52,26,'#ff3347',6);g.font='32px Outfit';g.fillStyle='#fff';g.textAlign='center';g.fillText('99',82,-285)},
 pizza(t){const w=S(t*6)*6;g.beginPath();g.moveTo(-170,-36);g.quadraticCurveTo(-60,-60,150,-230+w);g.quadraticCurveTo(186,-130,152,-8);g.closePath();g.fillStyle='#ffc94a';g.fill();g.strokeStyle='#05070d';g.lineWidth=8;g.stroke();g.beginPath();g.moveTo(150,-234+w);g.quadraticCurveTo(206,-120,154,0);g.lineWidth=46;g.strokeStyle='#05070d';g.lineCap='round';g.stroke();g.lineWidth=32;g.strokeStyle='#c9803a';g.stroke();
  for(const[x,y,r]of[[90,-130,26],[30,-72,22],[112,-50,23],[-40,-52,15]]){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#d23b2b';g.fill();g.lineWidth=5;g.strokeStyle='#8f1f17';g.stroke()}
  for(let i=0;i<4;i++){const u=(t*.5+i*.25)%1;g.strokeStyle=`rgba(255,255,255,${.4*(1-u)})`;g.lineWidth=6;g.beginPath();for(let k=0;k<9;k++)g[k?'lineTo':'moveTo'](i*50-60+S(k*.9+t*4+i)*9,-150-u*120-k*9-i*18);g.stroke()}}};
function herz(x,y,r){g.fillStyle='#ff5a8a';g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.8,y-r*.3,x-r*.8,y-r*1.4,x,y-r*.5);g.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.8,y-r*.3,x,y+r);g.fill()}
const EMO=(e,t)=>{g.save();g.rotate(S(t*6)*.06);g.font='230px "Noto Color Emoji"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(190,110,255,.9)';g.shadowBlur=26;g.fillStyle='#000';g.fillText(e,0,-118);g.shadowBlur=0;g.restore();g.textBaseline='alphabetic'};
const DING=(q,t,s)=>ART[q.bild]?ART[q.bild](t,s):EMO(q.bild,t);
const mixc=(a,b,k)=>{const f=h=>h[0]=='r'?h.match(/\d+/g).map(Number):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return`rgb(${x.map((v,i)=>Math.round(L(v,y[i],k))).join()})`};
function treppe(a,b,hell,t){for(let i=b;i>=a;i--){const[x,y]=P(i,i),x1=x+SW;
  const pr=Math.exp(-Math.pow(i-pos(t),2)*.35)*hell;
  g.beginPath();g.moveTo(x,y);g.lineTo(x1,y);g.lineTo(x1+TD[0],y+TD[1]);g.lineTo(x+TD[0],y+TD[1]);g.closePath();let q=g.createLinearGradient(x,y,x+TD[0],y+TD[1]);q.addColorStop(0,mixc('#8f93a6','#ffe1a0',pr));q.addColorStop(1,mixc('#4b4f63','#a8884e',pr));g.fillStyle=q;g.fill();
  g.beginPath();g.moveTo(x,y);g.lineTo(x+TD[0],y+TD[1]);g.lineTo(x+TD[0],y+TD[1]+SH);g.lineTo(x,y+SH);g.closePath();q=g.createLinearGradient(0,y,0,y+SH);q.addColorStop(0,mixc('#3a3d50','#7a5c2e',pr));q.addColorStop(1,'#1b1d2a');g.fillStyle=q;g.fill();
  g.fillStyle=(()=>{const h=g.createLinearGradient(0,y,0,y+900);h.addColorStop(0,'#20222f');h.addColorStop(.35,'#10111a');h.addColorStop(1,'#07080d');return h})();g.fillRect(x,y,SW+1,2400);
  g.strokeStyle=mixc('#d5d8e6','#fff0c8',pr);g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x1,y);g.stroke()}}
// Gehzyklus: p = Stufe
function gang(p,t,o={}){const n=Math.floor(p),u=p-n,moving=o.still?0:1;const at=(k,d)=>{const[x,y]=P(k+.42,k);return[x+d*.28*TD[0]+18,y+d*.28*TD[1]-12]};const v=ss(.12,.88,u);const A=n%2==0;
 const sw=k=>{const a=at(n-1,k),b=at(n+1,k),m=M2(a,b,v);m[1]-=S(PI*v)*58;return m};const st=k=>at(n,k);
 const fn=A?sw(0):st(0),ff=A?st(1):sw(1);const[bx,by]=P(L(n-.15,n+.85,ss(0,1,u))+.42,L(n-.5,n+.5,ss(.15,1,u)));const hip=[bx+12,by-142-S(PI*u)*10];return{fn,ff,hip,u,n}}
window.frame=t=>{
 const p=pos(t),G=gang(p,t);const hell=ss(TR-.15,TR+.45,t)*1+.25,fall=ss(TF+.2,TF+.65,t)*(1-ss(TR-.2,TR+.4,t)),grau=ss(TF,TF+1,t)*(1-ss(TR-.35,TR+.15,t));
 // Kamera
 const zo=L(1.13,1.3,ss(TF+.3,TF+1.8,t)*(1-ss(TR+.35,TR+1.25,t)))*L(1,.86,ss(TE-.9,TE+.1,t))*L(1,1.2,ss(TX-.2,TX+1,t));const hit=IT.reduce((s,i)=>s+(t>i[2]?Math.exp(-(t-i[2])*9):0),0)+(t>TR?Math.exp(-(t-TR)*5)*1.4:0);
 const cx=G.hip[0]+L(190,165,ss(TF+.3,TF+1.7,t)*(1-ss(TR+.35,TR+1.25,t)))+S(t*80)*9*hit,cy=G.hip[1]-90+S(t*67)*9*hit;
 g.setTransform(1,0,0,1,0,0);const bg=g.createLinearGradient(0,0,0,1920);bg.addColorStop(0,'#0a0c16');bg.addColorStop(1,'#05060b');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 // Vorhang
 for(let i=-1;i<16;i++){const x=((i*96-cx*.16)%1536+1536)%1536-120,q=g.createLinearGradient(x,0,x+96,0);q.addColorStop(0,'rgba(38,46,84,0)');q.addColorStop(.5,`rgba(52,60,108,${.34+.1*S(i*3)})`);q.addColorStop(1,'rgba(38,46,84,0)');g.fillStyle=q;g.fillRect(x,0,96,1920)}
 g.translate(540,1120);g.scale(zo,zo);g.translate(-cx,-cy);
 // Tuer oben auf Stufe 22
 const[dx,dy]=P(ZS+1.2,ZS);const li=ss(TE-2,TE+.7,t),da=ss(TE-4,TE-3.2,t);
 if(da>0){g.globalAlpha=da;const[fx,fy]=P(ZS,ZS);g.fillStyle='#2a2c3b';g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+1500,fy);g.lineTo(fx+1500+TD[0],fy+TD[1]);g.lineTo(fx+TD[0],fy+TD[1]);g.fill();g.fillStyle='#10111a';g.fillRect(fx,fy,1500,1500);
  g.save();g.translate(dx+120,dy-36);glow(70,-210,900,'rgba(255,210,110,.9)',.35+.6*li);rr(-95,-470,330,470,[165,165,0,0],'#5a4322',10);rr(-66,-440,272,440,[136,136,0,0],'#fff3cf',0);
  if(t>TX-.4){const k=ss(TX-.4,TX+.3,t);g.globalAlpha=k;g.font='250px "Noto Color Emoji"';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#000';g.fillText(FO.grund,70,-40-Math.abs(S(t*5))*16);g.globalAlpha=da}g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=-.9+i*.3+S(t*.8+i)*.05;g.fillStyle=`rgba(255,220,140,${.05+.05*li})`;g.beginPath();g.moveTo(70,-230);g.lineTo(70+Math.cos(PI+a)*1500,-230+S(PI+a)*1500);g.lineTo(70+Math.cos(PI+a+.13)*1500,-230+S(PI+a+.13)*1500);g.fill()}g.restore();g.globalAlpha=1}
 treppe(Math.floor(p)-7,Math.min(ZS,Math.floor(p)+9),hell,t);
 // EXCUSES
 const weg=ss(TV,TV+.55,t),vp=p+4.1+S(t*1.3)*.15-2.6*ss(TR+.6,TV,t);
 if(weg<1){const V=gang(vp,t);let wurf=0;for(const[,a]of IT)if(a>0)wurf=Math.max(wurf,S(PI*cl((t-a+.45)/.8)));const beam=ss(TF-.3,TF+.2,t)*(1-ss(TR-.05,TR+.05,t));wurf=Math.max(wurf,beam);
  g.save();g.globalAlpha=1-weg;if(weg>0)g.translate(weg*260,-weg*120);const c=mixc('#8a5cf6','#ff4d6d',beam),h=V.hip;const r=figur({hip:h,lean:-.05-.12*wurf,hn:[h[0]-90-60*wurf,h[1]-96-50*wurf],hf:[h[0]-70-70*wurf,h[1]-60-90*wurf],fn:V.fn,ff:V.ff,c,c2:'#5b3bb0',head:-.15});
  glow(r.hnE[0]-10,r.hnE[1],130,'rgba(190,110,255,.95)',.25+.75*wurf);
  // Augen + Grinsen
  g.fillStyle='#fff';for(const e of[-22,-4]){g.beginPath();g.ellipse(r.hd[0]+e,r.hd[1]-4,6,9,0,0,7);g.fill()}g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(r.hd[0]-12,r.hd[1]+10,12,.1,PI-.1);g.stroke();{const m=redet(t,'EXC');if(m>.08){g.fillStyle='#fff';g.beginPath();g.ellipse(r.hd[0]-12,r.hd[1]+17,11,3+m*13,0,0,7);g.fill()}}
  label('EXCUSES',r.hd[0],r.hd[1]-62,'#c9a8ff');
  if(beam>0){const H=[G.hip[0]+20+40*fall,G.hip[1]-110+120*fall];g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){g.strokeStyle=['rgba(255,70,110,.25)','rgba(200,90,255,.5)','rgba(255,230,255,.9)'][k];g.lineWidth=[44,20,6][k]*beam;g.beginPath();for(let i=0;i<=16;i++){const q=i/16,a=M2(r.hnE,H,q);g[i?'lineTo':'moveTo'](a[0],a[1]+S(q*19+t*38+k)*20*S(PI*q)+S(t*50+i*i)*7*S(PI*q))}g.stroke()}g.globalCompositeOperation='source-over'}
  g.restore();
  if(weg>0)for(let i=0;i<60;i++){const a=rn(i)*6.3,d=weg*(120+rn(i+9)*420);g.globalAlpha=(1-weg);g.fillStyle=i%2?'#a77bff':'#5b3bb0';g.beginPath();g.arc(V.hip[0]+Math.cos(a)*d+weg*200,V.hip[1]-80+S(a)*d-weg*150,5+rn(i+3)*10,0,7);g.fill();g.globalAlpha=1}}
 // Gegenstaende
 for(const[s,a,h,k,jp]of IT){if(t<a||t>h+2)continue;const e=a<0?1:ss(0,.25,t-a),[x,y]=P(s+.5,Math.floor(s));const w=t-h;g.save();
  if(w<0){g.translate(x+45,y-14);const q=e*(1+.12*S(PI*e));g.scale(q,q);glow(0,-110,300,'rgba(170,90,255,.7)',.45);DING(k,t,0);if(a>0&&e<1){g.globalAlpha=1-e;g.fillStyle='#b88cff';for(let i=0;i<9;i++){g.beginPath();g.arc(Math.cos(i*.7)*190*e,-110+S(i*.7)*190*e,40*(1-e)+6,0,7);g.fill()}}}
  else if(jp){g.translate(x+45-w*260,y-14+w*w*1100);g.rotate(-w*3);DING(k,t,1)}else if(w<1.2){g.translate(x+45+w*330,y-14-w*880+w*w*1500);g.rotate(w*6);const q=1-w*.45;g.scale(q,q);DING(k,t,1)}g.restore();
  if(w>0&&w<.7&&!jp){for(let i=0;i<26;i++){const q=rn(i+s*9)*6.3,d=w*(300+500*rn(i+1));g.globalAlpha=1-w/.7;g.fillStyle=['#fff','#ffd25e','#4fe3c1'][i%3];g.fillRect(x+Math.cos(q)*d,y-120+S(q)*d+w*w*400,13*rn(i+5)+5,8)}g.globalAlpha=1;if(w<.16){g.save();g.translate(x-20,y-130);g.strokeStyle='#fff';g.lineWidth=9;for(let i=0;i<10;i++){const q=i*.63,r=60+w*900;g.beginPath();g.moveTo(Math.cos(q)*r,S(q)*r);g.lineTo(Math.cos(q)*(r+70),S(q)*(r+70));g.stroke()}g.restore()}}}
 // DISCIPLINE
 const jy=IT.reduce((m,[,,h,,j])=>j?Math.max(m,S(PI*cl((t-h+.5)/1))):m,0)*215;G.fn[1]-=jy*1.05;G.ff[1]-=jy*.95;G.hip[1]-=jy;let hip=[...G.hip],lean=.14,hn,hf,head=.05;const sw=S(p*PI)*1;hn=[hip[0]+sw*72+14,hip[1]-26-Math.abs(sw)*18];hf=[hip[0]-sw*72+14,hip[1]-26-Math.abs(sw)*18];
 for(const[s_,a,h,q_,jp]of IT){const z=t-h;if(jp){const q=S(PI*cl((z+.5)/1));hn=M2(hn,[hip[0]+70,hip[1]-215],q);hf=M2(hf,[hip[0]-70,hip[1]-190],q);continue}const aus=ss(-.55,-.15,z)*(1-ss(-.1,.02,z)),hau=ss(-.1,.02,z)*(1-ss(.25,.6,z)),greif=ss(-1.3,-.9,z)*(1-ss(-.55,-.2,z));
  if(a<0&&z<-.2){const q=ss(-1.45,-.9,z)*(1-ss(-.5,-.2,z));lean+=.25*q;hn=M2(hn,[hip[0]+110,hip[1]-120],q);hf=M2(hf,[hip[0]+104,hip[1]-70],q)}
  lean-=.26*aus;lean+=.3*hau;hn=M2(hn,[hip[0]-60,hip[1]-120],aus);hn=M2(hn,[hip[0]+160,hip[1]-130],hau);hf=M2(hf,[hip[0]+70,hip[1]-120],Math.max(aus,hau*.3))}
 const[gx,gy]=[hip[0],G.fn[1]];hip=[hip[0]-10*fall,hip[1]+78*fall];lean+=.75*fall;head+=.45*fall;if(fall>0){const z=S(t*40)*4*fall;hn=M2(hn,[hip[0]+120,hip[1]+18+z],fall);hf=M2(hf,[hip[0]+104,hip[1]+10-z],fall)}
 const pw=t>TR?Math.exp(-(t-TR)*2.2):0;if(t>TR-.1&&t<TR+.75||t>TE+.5){const q=t>TE+.5?ss(TE+.5,TE+.8,t):ss(TR-.1,TR+.1,t)*(1-ss(TR+.4,TR+.75,t));lean-=.28*q;hn=M2(hn,[hip[0]+70,hip[1]-250],q);hf=M2(hf,[hip[0]-50,hip[1]-250],q)}
 const farb=ss(TR-.15,TR+.25,t);glow(hip[0]+10,hip[1]-60,330+260*pw,'rgba(255,196,80,.9)',(.22+.3*farb)*(1-grau*.95)+pw*.8);
 const c1=mixc(mixc('#2fd6b5','#ffd34d',farb),'#6d7284',grau),c2=mixc(mixc('#178f7b','#d9952a',farb),'#494d5c',grau);
 const r=figur({hip,lean,hn,hf,fn:G.fn,ff:G.ff,c:c1,c2,head,kopf:mixc(mixc('#7df5dc','#fff0b0',farb),'#8b90a3',grau)});
 // Gesicht
 const E_=[r.hd[0]+10,r.hd[1]-2];g.fillStyle='#05070d';const au=grau>.5?.25:1;for(const e of[0,19]){g.beginPath();g.ellipse(E_[0]+e,E_[1],5,9*au,0,0,7);g.fill()}g.strokeStyle='#05070d';g.lineWidth=5;g.beginPath();g.moveTo(E_[0]-8,E_[1]-16);g.lineTo(E_[0]+6,E_[1]-11);g.moveTo(E_[0]+14,E_[1]-11);g.lineTo(E_[0]+27,E_[1]-16);g.stroke();
 {const m=redet(t,'DIS');if(m>.08){g.beginPath();g.ellipse(E_[0]+9,E_[1]+19,8,2+m*11,0,0,7);g.fill()}}label('DISCIPLINE',r.hd[0],r.hd[1]-62,mixc(mixc('#8ff5e0','#ffe08a',farb),'#8b90a3',grau));
 if(pw>.02){g.strokeStyle=`rgba(255,220,120,${pw})`;g.lineWidth=16*pw+2;const q=(t-TR)*1300;g.beginPath();g.ellipse(hip[0],hip[1]-50,q,q,0,0,7);g.stroke()}
 if(farb>0&&t<TE)for(let i=0;i<22;i++){const u=(t*1.4+rn(i))%1;g.globalAlpha=(1-u)*farb*.9;g.fillStyle='#ffd25e';g.beginPath();g.arc(hip[0]-u*220+rn(i+4)*60-30,hip[1]-rn(i+7)*200+u*120,3+rn(i)*6,0,7);g.fill()}g.globalAlpha=1;
 // ---- Bild fest
 g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(540,1000,480,540,960,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
 if(grau>0){g.fillStyle=`rgba(10,8,30,${.3*grau})`;g.fillRect(0,0,1080,1920)}if(pw>.6){g.fillStyle=`rgba(255,236,180,${(pw-.6)*1.3})`;g.fillRect(0,0,1080,1920)}
 const d=TAG(t),fa=1-ss(TX-.2,TX+.1,t);if(fa>0){label(FO.titel,540,232,'#cfd6ee',fa,fit(FO.titel,60,980));label((FO.wort||'DAY')+' '+d,540,376,d>=FO.ziel?'#ffd34d':'#fff',fa,138);
 rr(240,412,600,18,9,'rgba(255,255,255,.14)',0);g.globalAlpha=fa;rr(240,412,600*d/FO.ziel,18,9,d>=FO.ziel?'#ffd34d':mixc('#2fd6b5','#ffd34d',farb),0);g.globalAlpha=1}
 if(t<E.x0.a-.1&&t<4){const a=1-ss(E.x0.a-.35,E.x0.a-.1,t);label("WHAT'S BEHIND THE DOOR?",540,500,'#ffd34d',a,48)}
 // Untertitel
 for(const l of Z.zeilen)if(t>=l.a-.03&&t<l.a+l.d+.12&&l.id[0]!='e'){const w=l.text.split(' '),L_=[];let q='';g.font='64px Outfit';for(const u of w){const n=q?q+' '+u:u;if(g.measureText(n).width>900&&q){L_.push(q);q=u}else q=n}L_.push(q);const c={EXC:'#c9a8ff',DIS:mixc('#8ff5e0','#ffe08a',farb),ERZ:'#fff'}[l.who]||'#fff';
  L_.forEach((u,i)=>{g.textAlign='center';g.font='64px Outfit';g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#05070d';g.strokeText(u,540,1470+i*78);g.fillStyle=c;g.fillText(u,540,1470+i*78)})}
 if(t>TX){const w=t-TX,k=ss(0,.3,w);g.fillStyle=`rgba(8,9,18,${.62*k})`;g.fillRect(0,0,1080,700);g.fillRect(0,1290,1080,630);label(FO.aufloesung[0],540,300,'#ffd34d',k,fit(FO.aufloesung[0],104,960));label(FO.aufloesung[1],540,420,'#fff',ss(.5,.8,w),fit(FO.aufloesung[1],66,960));
  label('CLIMB OR CAVE?',540,560,'#8ff5e0',ss(E.e1.a-TX,E.e1.a-TX+.25,w),84);const f=w-(E.e2.a-TX);if(f>0){const b=Math.min(1,f*6)*(1+.03*S(t*9));g.save();g.translate(540,1420);g.scale(b,b);rr(-430,-70,860,140,70,'#ff3b62',0);g.restore();label('FOLLOW FOR DAY 1',540,1442,'#fff',Math.min(1,f*6),62);label('@climborcave',540,1560,'#cfd6ee',Math.min(1,f*4),48)}}};
function fit(s,z,w){g.save();g.font=`${z}px Outfit`;g.letterSpacing='5px';const m=g.measureText(s).width;g.restore();return m>w?z*w/m:z}
window.PLAN={TF,TR,TV,TE,TX,IT,WEG};window.BILDER=[.03,1.5,...FO.hindernisse.flatMap((q,i)=>[E['x'+i].a+.5,E['k'+i].a+.05,E['k'+i].a+.5]),TF+.8,TF+2.5,TR+.2,TR+1.5,TR+2.6,TV+.3,TE-.4,TE+.6,TX+.5,E.e1.a+.4,E.e2.a+.8,Z.ende-.2];window.COVER=.03;
