// ---------- Motor: Schnitt, Kamera, Untertitel, Uhr, Schlusskarten. Die Folge liefert EP (siehe ANLEITUNG.md).
const Z=await(await fetch('/zeit.json')).json(),A=Object.fromEntries(Z.zeilen.map(z=>[z.id,z]));
await Promise.all([document.fonts.load('40px L'),document.fonts.load('900 40px N')]);
const zl=i=>{if(!A[i])throw Error('Zeile fehlt: '+i);return A[i]};
const an=i=>zl(i).a,en=i=>zl(i).a+zl(i).d,mund=(...ids)=>{let m=0;for(const i of ids){const z=zl(i),k=Math.floor((ZEIT-z.a)*30);if(k>=0&&k<z.amp.length)m=Math.max(m,z.amp[k])}return m};
const zeiten=(...n)=>Z.sfx.filter(s=>n.includes(s[0])).map(s=>s[1]);
let ZEIT=0;
// Wort, das hineinspringt: t = Sekunden seit Erscheinen (vorher unsichtbar)
const knall=(s,t,x,y,px,c='#ffd34d',o=INK)=>{if(t<=0)return;const z=back(t/.16);g.save();g.translate(x,y);g.scale(z,z);g.font=px+'px L';const m=Math.min(1,960/g.measureText(s).width);g.scale(m,m);txt(s,0,0,px,c,o,px*.24);g.restore()};
const strahlen=(a,b='#fff',t=ZEIT)=>{g.fillStyle=a;g.fillRect(0,0,1080,1920);g.save();g.globalAlpha=.25;for(let q=0;q<16;q++){g.fillStyle=q%2?b:'#000';g.beginPath();g.moveTo(540,900);const z=q*PI/8+t*.1;g.lineTo(540+Math.cos(z)*1600,900+S(z)*1600);g.lineTo(540+Math.cos(z+PI/8)*1600,900+S(z+PI/8)*1600);g.fill()}g.restore()};
const zettel=(w,h,c='#fdf6dd')=>{P(rr(-w/2,-h/2,w,h,10),c,14,INK);g.fillStyle='#b9d4ef';for(let q=1;q<h/84-.3;q++)g.fillRect(-w/2+30,-h/2+q*84,w-60,5)};
const augen=(u,c='#050409')=>{g.fillStyle=c;g.fillRect(0,0,1080,1920);const bl=(u%1.1)>1?.08:1,x=u>1.8?S((u-1.8)*3)*26:S(u*50)*5;for(const s of[-1,1]){P(ell(540+s*120,880,92,104*bl),'#fff',0);if(bl>.5){g.fillStyle=c;g.beginPath();g.arc(540+s*120+x,884,26,0,7);g.fill()}}};
// Figur fuer dieses Bild hinstellen und zeichnen. Figuren sind in jedem Bild zuerst unsichtbar.
const FIG=new Set([mi,ho]);const zeig=(f,x,z,zeichne,farbe='#fff4e6')=>{FIG.add(f);f.visible=true;f.position.set(x,.02,z);f.material.color.set(farbe);f.draw(zeichne)};
function start(EP){const SH=EP.shots.slice().sort((a,b)=>a[0]-b[0]),F=EP.kameras,ENDE=Z.ende,LT=[];W.traverse(o=>{if(o.isLight)LT.push(o)});
 for(const[,f]of SH)if(!F[f]&&!(EP.flach||{})[f])throw Error('Keine Kamera und kein flach fuer Shot: '+f);
 const KAP=[];for(const z of Z.zeilen){const w=z.text.split(' '),G=[];let c='';for(const x of w){const n=c?c+' '+x:x;if(c&&(n.length>17||/[.,!?:]$/.test(c))){G.push(c);c=x}else c=n}G.push(c);const L=G.map(x=>x.length+3),s=L.reduce((p,q)=>p+q);let q=z.a;G.forEach((x,i)=>{const q2=q+z.d*L[i]/s;KAP.push([q,i==G.length-1?q2+.12:q2,x,z.who]);q=q2})}
 const U=EP.uhr,zahl=t=>!U||t<U.ab||t>U.aus?null:t<U.zehn?Math.round(U.von-(U.von-10)*(t-U.ab)/(U.zehn-U.ab)):Math.max(0,Math.round(10-10*(t-U.zehn)/(U.null-U.zehn)));
 const V=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);window.SCHNITTE=SH.map(s=>s[0]);R.setPixelRatio(1);
 window.frame=t=>{ZEIT=t;const w=1080,h=1920;let i=0;while(i<SH.length-1&&t>=SH[i+1][0])i++;const[t0,f]=SH[i],t1=i<SH.length-1?SH[i+1][0]:ENDE,u=t-t0,k=ss(0,1,u/(t1-t0));
  for(const m of FIG)m.visible=false;const r=EP.spiel(f,u,k,t)||{},zoom=1+.09*Math.exp(-u*11);size(w,h);
  if(F[f]){let[p0,l0,p1,l1]=F[f],p=V(p0,p1||p0,k),l=V(l0,l1||l0,k);const s=.018*(r.wackeln||0);p=p.map((x,j)=>x+S(t*90+j*9)*s);cam.fov=46/zoom;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();
   for(const m of FIG)m.rotation.y=Math.atan2(p[0]-m.position.x,p[2]-m.position.z)*.75;const q=r.licht==null?1:r.licht,I=LT.map(o=>o.intensity);if(q!=1)LT.forEach(o=>o.intensity*=q);R.setSize(w,h,false);R.render(W,cam);if(q!=1)LT.forEach((o,j)=>o.intensity=I[j]);size(w,h);g.drawImage(R.domElement,0,0)}
  else{const z=zoom*(1+u*.02);g.save();g.translate(540,900);g.scale(z,z);g.translate(-540,-900);EP.flach[f](u,t,k);g.restore()}
  const v=g.createRadialGradient(w/2,h*.45,h*.25,w/2,h*.5,h*.72);v.addColorStop(0,'#0000');v.addColorStop(1,'#0a0414b0');g.fillStyle=v;g.fillRect(0,0,w,h);
  if(EP.ueber){g.save();EP.ueber(f,u,t);g.restore();g.globalAlpha=1}
  if(t<EP.titelBis){g.globalAlpha=1-ss(EP.titelBis-.2,EP.titelBis,t);EP.titel.forEach(([s,c],j)=>{let px=j?104:128;g.font=px+'px L';px*=Math.min(1,960/g.measureText(s).width);txt(s,540,250+j*135,px,c,INK,px*.25)});g.globalAlpha=1}
  const n=zahl(t);if(n!=null&&!(U.nicht||[]).includes(f)){const ro=n<=10,z=1+(ro?.08*Math.abs(S(t*9)):0);g.save();g.translate(540,290);g.scale(z,z);P(ell(0,0,122,122),ro?'#ff4b3e':'#1d1830',16,'#fff');txt(String(n),0,8,132,'#fff',INK,24);g.restore()}
  const WA=EP.wahl;if(WA&&t>WA.ab){[[WA.a,'#2f9d55',290,0],[WA.b,'#d6433a',790,.75]].forEach(([s,c,x,d])=>{const q=t-WA.ab;if(q<d)return;const y=back((q-d)/.18);g.save();g.translate(x,1520);g.rotate(x<540?-.05:.05);g.scale(y,y);P(rr(-215,-100,430,200,34),c,14);g.font='112px L';txt(s,0,6,112*Math.min(1,370/g.measureText(s).width),'#fff',INK,24);g.restore()});knall('COMMENT NOW!',t-ENDE+1.6,540,300,112)}
  const c=KAP.find(q=>t>=q[0]-.02&&t<q[1]-.02);if(c){const z=.86+.14*back((t-c[0]+.05)/.12);g.save();g.translate(540,1335);g.scale(z,z);g.font='900 82px N';const m=Math.min(1,980/g.measureText(c[2]).width);g.scale(m,m);g.textAlign='center';g.textBaseline='middle';g.lineWidth=22;g.strokeStyle='#120d18';g.strokeText(c[2],0,0);g.fillStyle={HOST:'#ff9be0',OLD:'#ffd34d',FRAU:'#8fe3ff',KIND:'#a9f5a0'}[c[3]]||'#fff';g.fillText(c[2],0,0);g.restore()}};
 frame(0);window.ready=1}
