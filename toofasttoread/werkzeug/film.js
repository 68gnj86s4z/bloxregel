const g=C.getContext('2d'),K='#14202e',PI=Math.PI,E={};Z.zeilen.forEach(l=>E[l.id]=l);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)},bk=x=>{x=cl(x);const c=2.2;return 1+(c+1)*(x-1)**3+c*(x-1)**2},S=Math.sin;
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const ln=(p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(...p[0]);p.length==3?g.quadraticCurveTo(...p[1],...p[2]):g.lineTo(...p[1]);g.stroke()};
const rr=(x,y,w,h,r,f,l=0,c=K)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke()}};
const font=(z,f='Lilita')=>g.font=`${z}px ${f}`;
const tx=(s,x,y,z,c='#fff',o=.16,al='center',oc=K)=>{font(z);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';if(o){g.lineWidth=z*o;g.strokeStyle=oc;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const fit=(s,z,w)=>{font(z);const m=g.measureText(s).width;return m>w?z*w/m:z};
const emo=(e,x,y,z,r=0)=>at(x,y,1,r,()=>{g.font=`${z}px "Noto Color Emoji"`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(e,0,z*.05)});
const wrap=(s,z,w)=>{font(z);const o=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(g.measureText(n).width>w&&l){o.push(l);l=q}else l=n}o.push(l);return o};
const FB=['#1fb47a','#7fc31c','#ffc21f','#ff8a1f','#ff4b4b','#c43bff'],N=FO.runden.length;
// --- Figur: rennendes Buch
const limb=p=>{ln(p,30,K);ln(p,16,'#ff5b4a')};
const shoe=(x,y,r)=>at(x,y,1,r,()=>{g.beginPath();g.moveTo(-26,-24);g.lineTo(14,-24);g.quadraticCurveTo(24,-4,52,0);g.quadraticCurveTo(66,8,58,22);g.lineTo(-28,22);g.closePath();g.fillStyle='#ffd23e';g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke();g.fillStyle='#fff';g.fillRect(-26,12,84,8)});
const beine=(p,w=50,h=120)=>{for(const q of[0,1]){const a=p+q*PI,fx=(q?1:-1)*w*.5+Math.cos(a)*105,fy=h+110-Math.max(0,-S(a))*95,x=(q?1:-1)*w;limb([[x,h],[(x+fx)/2+38,(h+fy)/2-8],[fx,fy]]);shoe(fx,fy,-Math.max(0,-S(a))*-.9)}};
const buch=(p,o={})=>{const m=o.m||0,sw=S(p)*38;beine(p);
 limb([[-120,20],[-196,50],[-180+sw,-30]]);
 g.lineJoin='round';g.lineWidth=10;g.strokeStyle=K;g.beginPath();g.moveTo(-150,-140);g.lineTo(0,-118);g.lineTo(150,-140);g.lineTo(150,132);g.lineTo(0,152);g.lineTo(-150,132);g.closePath();g.fillStyle='#ff5b4a';g.fill();g.stroke();
 for(const d of[-1,1]){g.beginPath();g.moveTo(0,-112);g.quadraticCurveTo(d*60,-165,d*134,-150);g.lineTo(d*134,108);g.quadraticCurveTo(d*60,92,0,132);g.closePath();g.fillStyle=d<0?'#fff6df':'#fffdf4';g.fill();g.lineWidth=8;g.stroke()}
 ln([[0,-112],[0,132]],6,'#d9c9a3');const bl=((o.t+2.4)%3.1)<.12?.08:1;
 for(const x of[-46,58]){g.beginPath();g.ellipse(x,-50,46,54*bl,0,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke();if(bl==1){const a=o.lx??17,b=o.ly??4;g.beginPath();g.ellipse(x+a,-50+b,20,26,0,0,7);g.fillStyle=K;g.fill();g.beginPath();g.arc(x+a+7,-60+b,8,0,7);g.fillStyle='#fff';g.fill()}}
 const br=o.br||0;ln([[-96,-128-br],[-16,-108-br*1.6]],13,K);ln([[104,-132-br],[28,-108-br*1.6]],13,K);
 g.beginPath();g.moveTo(-32,26);g.quadraticCurveTo(12,34,62,18);g.quadraticCurveTo(58,34+m*55,18,36+m*55);g.quadraticCurveTo(-22,36+m*50,-32,26);g.closePath();g.fillStyle='#7d1626';g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke();
 const hand=o.hoch?[190,-190+S(o.t*14)*14]:[205-sw,-40];limb([[130,10],[200,40],hand]);
 for(const[x,y]of[[-180+sw,-36],hand]){g.beginPath();g.arc(x,y,22,0,7);g.fillStyle='#ffd23e';g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke()}};
const mund=t=>{for(const l of Z.zeilen){const k=t-l.a;if(k>=0&&k<l.d)return l.amp[Math.min(l.amp.length-1,Math.floor(k*30))]||0}return 0};
// --- Zeitplan
const P=SK.lesen.map((r,i)=>{const q=E['q'+i],a=E['a'+i],s=q.a-.3-r.dur;return{s,ein:s-.85,q:q.a-.22,a:a.a-.05,r,aus:i<N-1?E['q'+(i+1)].a-.3-SK.lesen[i+1].dur-.85:E.o0.a-.35}});
window.PLAN=P;const phase=t=>{let i=-1;P.forEach((p,j)=>{if(t>=p.ein)i=j});return i};
const hint=(t,i)=>{const sp=i<0?1.2:.5+FO.wpm[i]/260,f=i<0?'#0c7fa8':FB[i];const q=g.createRadialGradient(540,760,0,540,760,1250);q.addColorStop(0,'#2ad6c8');q.addColorStop(.55,'#0e8fae');q.addColorStop(1,'#0a4f74');g.fillStyle=q;g.fillRect(0,0,1080,1920);
 for(let k=0;k<26;k++){const y=(k*397)%1920,w=180+(k*131)%420,x=1500-((t*(500+(k*97)%500)*sp+k*331)%2600),l=g.createLinearGradient(x,0,x+w,0);l.addColorStop(0,'rgba(255,255,255,.34)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(x,y,w,8+(k%3)*4)}
 // Boden
 g.fillStyle='#0a3f5c';g.fillRect(0,1640,1080,280);g.fillStyle='#ffd23e';for(let k=0;k<7;k++){const x=1300-((t*620*sp+k*220)%1540);g.fillRect(x,1690,120,16)}};
const kopf=(t,i)=>{const z=fit(FO.titel[0],92,980);tx(FO.titel[0],540,188,z);
 rr(540-215,262,430,64,32,FO.farbe,6);tx(FO.stufe,540,296,40,'#fff',.14);
 for(let k=0;k<N;k++){const x=540+(k-(N-1)/2)*84,ok=i>k||(i==k&&t>P[k].a);const s=i==k&&!ok?1.12+.05*S(t*9):1;at(x,385,s,0,()=>{g.beginPath();g.arc(0,0,30,0,7);g.fillStyle=ok?'#1fb47a':i==k?FB[k]:'#e9ddc0';g.fill();g.lineWidth=6;g.strokeStyle=K;g.stroke();if(ok)ln([[-12,2],[-3,12]],8,'#fff'),ln([[-3,12],[14,-10]],8,'#fff');else tx(k+1,0,2,32,i==k?'#fff':K,0)})}};
const tacho=(x,y,v,c,r=104)=>{g.lineCap='round';g.lineWidth=26;g.strokeStyle=K;g.beginPath();g.arc(x,y,r,PI,2*PI);g.stroke();g.lineWidth=16;g.strokeStyle='#e0d3b0';g.beginPath();g.arc(x,y,r,PI,2*PI);g.stroke();g.strokeStyle=c;const a=PI+PI*cl(v/1000);g.beginPath();g.arc(x,y,r,PI,a);g.stroke();ln([[x,y],[x+Math.cos(a)*r*.72,y+S(a)*r*.72]],11,K);g.beginPath();g.arc(x,y,14,0,7);g.fillStyle=K;g.fill()};
const zeuge=(t,i)=>{const V=FO.verdacht,n=V.length,w=300;V.forEach((v,k)=>{const x=540+(k-(n-1)/2)*(w+22),y=1135;let r=99;FO.runden.forEach((q,j)=>{if(q.raus==k)r=P[j].a+.55});const win=FO.sieger==k&&t>P[N-1].a+.1,o=t>r;const b=win?1+.07*Math.abs(S(t*6)):1;
 at(x,y,b,0,()=>{g.globalAlpha=o?.55:1;rr(-w/2,-84,w,168,30,win?'#ffd23e':'#fff6df',7);emo(v[0],-88,-2,92);const z=fit(v[1],44,150);tx(v[1],52,2,z,K,0);g.globalAlpha=1;if(o){const k=bk((t-r)*4);ln([[-120*k,-56*k],[120*k,56*k]],18,'#ff3b3b');ln([[120*k,-56*k],[-120*k,56*k]],18,'#ff3b3b')}})})};
const blase=(s,t,a,x=735,y=1352)=>{if(t<a||!s)return;const k=bk((t-a)*5),L=wrap(s,46,420),h=L.length*54+44;font(46);const w=Math.max(...L.map(l=>g.measureText(l).width))+64;at(x,y,k,-.03,()=>{g.beginPath();g.moveTo(-w/2+10,h/2-26);g.lineTo(-w/2-46,h/2+34);g.lineTo(-w/2+70,h/2-10);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=7;g.strokeStyle=K;g.stroke();rr(-w/2,-h/2,w,h,34,'#fff',7);g.fillStyle='#fff';g.fillRect(-w/2+22,h/2-24,50,16);L.forEach((l,j)=>tx(l,0,-h/2+48+j*54,46,K,0))})};
const karte=(t,i)=>{const p=P[i],r=p.r,R=FO.runden[i],c=FB[i],ei=bk((t-p.ein)/.38),off=(1-ei)*1100-(t>p.aus-.2&&i<N-1?ss(p.aus-.2,p.aus,t)*1150:0);
 at(540+off,0,1,0,()=>{rr(-470,452,940,586,54,K);rr(-470,440,940,586,54,'#fff6df',9);const X=s=>s;
  if(t<p.q){tacho(0,592,FO.wpm[i]*ss(p.ein+.1,p.s,t)+(t>p.s?S(t*40)*9:0),c);tx(`${FO.wpm[i]} WORDS PER MINUTE`,0,656,48,K,0);
   const k=t-p.s;if(k<0){const u=ss(p.ein+.25,p.ein+.4,t);g.globalAlpha=u;tx(['READY?','FASTER!','FASTER!','EVEN FASTER!','DON\'T BLINK!','LAST ONE!'][i%6],0,810,104,K,0);g.globalAlpha=1}
   else{let a=0,j=0;while(j<r.w.length-1&&k>=a+r.g[j])a+=r.g[j++];if(k<r.dur){const w=r.w[j],z=fit(w,168,840);font(z);const m=Math.floor((w.replace(/\W/g,'').length-1)*.4),W=g.measureText(w).width;let x=-W/2;g.textAlign='left';g.textBaseline='middle';[...w].forEach((q,n)=>{g.fillStyle=n==m?'#ff3b3b':K;g.fillText(q,-W/2+g.measureText(w.slice(0,n)).width,812)})}}
   rr(-400,935,800,26,13,'#e0d3b0');if(k>0)rr(-400,935,Math.max(26,800*cl(k/r.dur)),26,13,c)}
  else if(t<p.a){const L=wrap(R.frage,92,860),k=bk((t-p.q)*6);at(0,690,k,0,()=>L.forEach((l,j)=>tx(l,0,(j-(L.length-1)/2)*102,92,K,0)));
   const q0=E['q'+i].a+E['q'+i].d,l=cl((p.a-t)/(p.a-q0)),n=Math.ceil(l*3-.001);if(t>q0){g.lineWidth=20;g.lineCap='round';g.strokeStyle='#e0d3b0';g.beginPath();g.arc(0,935,54,0,7);g.stroke();g.strokeStyle=c;g.beginPath();g.arc(0,935,54,-PI/2,-PI/2+2*PI*l);g.stroke();tx(Math.max(1,n),0,938,62,K,0)}}
  else{const k=bk((t-p.a)*5);emo(R.bild,0,560,150*k,S(t*5)*.06);const z=fit(R.antwort,92,720);font(z);const w=g.measureText(R.antwort).width+90;at(0,726,k,0,()=>{rr(-w/2,-66,w,132,36,'#1fb47a',8);tx(R.antwort,0,4,z,'#fff',.13)});
   const z2=46,L=wrap(R.satz,z2,830),ke=R.key.toLowerCase().split(' ');g.globalAlpha=ss(p.a+.3,p.a+.55,t);L.forEach((l,j)=>{font(z2);let x=-g.measureText(l).width/2;g.textAlign='left';for(const q of l.split(' ')){const on=ke.includes(q.toLowerCase().replace(/[^\w']/g,''));g.fillStyle=on?'#0e9a63':K;g.fillText(q,x,868+j*58);if(on)g.fillRect(x,868+j*58+25,g.measureText(q.replace(/[.,]/g,'')).width,6);x+=g.measureText(q+' ').width}});g.globalAlpha=1}})};
const hakenbild=(t)=>{const H=FO.hakenbild,f=Math.abs(S(t*9))*26;at(540,880-f,1,S(t*9)*.05,()=>{if(H.beine)at(0,0,1.55,0,()=>beine(t*13,70,60));for(const[e,x,y,z,r]of H.teile)emo(e,x,y,z,r||0);if(H.augen)for(const[x,y]of H.augen){g.beginPath();g.ellipse(x,y,46,54,0,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=9;g.strokeStyle=K;g.stroke();g.beginPath();g.arc(x+15+S(t*3)*6,y+5,21,0,7);g.fillStyle=K;g.fill()}})};
const konf=(t,a)=>{if(t<a)return;for(let k=0;k<70;k++){const u=t-a,x=(k*173)%1080+S(u*3+k)*40,y=-60+((k*97)%500)*-1+u*(520+(k*53)%420);if(y<1950)at(x,y,1,u*5+k,()=>{g.fillStyle=FB[k%6];g.fillRect(-12,-8,24,16)})}};
window.frame=t=>{const i=phase(t),m=mund(t);hint(t,i);
 if(i<0){hakenbild(t);const T=FO.titel,z=fit(T[0],150,1000),k=t<.05?1:1+.04*Math.exp(-t*6);at(540,270,k,-.02,()=>tx(T[0],0,0,z,'#fff'));const z2=fit(T[1],84,960);tx(T[1],540,408,z2,'#ffd23e');
  let l=null;for(const q of Z.zeilen)if(q.id[0]=='h'&&t>=q.a-.05)l=q;if(l){const w=l.text.split(' '),n=Math.ceil(cl((t-l.a)/(l.d*.9))*w.length),L=[];for(let j=0;j<w.length;j+=4)L.push(w.slice(j,j+4).join(' '));const c=Math.min(L.length-1,Math.floor(Math.max(0,n-1)/4));tx(L[c],540,1330,fit(L[c],84,980),'#fff')}
  at(215,1530-Math.abs(S(t*13))*14,.62,.08,()=>buch(t*13,{t,m,br:10}));rr(360,1470,560,84,42,FO.farbe,7);tx(FO.stufe,640,1514,50,'#fff',.14);return}
 const p=P[i],o=t>=E.o0.a-.35;if(!o){kopf(t,i);zeuge(t,i);karte(t,i);
  const le=t<p.q,an=t>=p.a,sp=le?9+FO.wpm[i]/60:an?6:3.2;const ho=an?Math.abs(S((t-p.a)*9))*46*Math.exp(-(t-p.a)*1.3):Math.abs(S(t*sp))*10;
  at(300,1480-ho,.78,le?.12:0,()=>buch(le?t*sp*1.3:an?PI*.5:PI*.5+S(t*2)*.1,{t,m,lx:le?17:4,ly:le?4:-16,br:an?14:0,hoch:an}));if(an)blase(E['a'+i].text,t,p.a+.05);if(i==N-1)konf(t,p.a+.1)}
 else{const a=E.o0.a-.35,k=bk((t-a)*3.5);konf(t,a-1);tx('YOUR SCORE?',540,230,fit('YOUR SCORE?',150,980)*k,'#fff');
  FO.punkte.forEach((q,j)=>{const u=bk((t-a-.35-j*.45)*4);if(t>a+.35+j*.45)at(540,450+j*205,u,0,()=>{rr(-450,-84,900,168,40,'#fff6df',8);emo(q[0],-350,0,118);tx(q[1],-245,-2,74,FB[j*2],0,'left');tx(q[2],420,-2,fit(q[2],56,430),K,0,'right')})});
  const f=E['o'+(FO.schluss.length-1)].a,u=bk((t-f)*4);if(t>f){at(540,1130,u*(1+.03*S(t*9)),-.02,()=>{rr(-430,-76,860,152,76,'#ff3b62',9);tx(FO.folgen,0,4,fit(FO.folgen,72,780),'#fff',.12)});tx('@toofasttoread',540,1262,56,'#fff')}
  at(540,1480-Math.abs(S(t*8))*36,.85,0,()=>buch(t*8,{t,m,br:14,hoch:1}))}
};
window.BILDER=[.03,1.2,...P.flatMap(p=>[p.ein+.3,p.s+p.r.dur*.5,p.q+.9,p.a+.2,p.a+1]),E.o0.a+.5,E.o0.a+2,Z.ende-1];window.COVER=.03;
