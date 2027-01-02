const C=window.C,g=C.getContext('2d'),S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},L=(a,b,k)=>a+(b-a)*k,bk=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},rn=i=>{const x=S(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const W='#f3f1ec',GR='#8d8a9e',DK='#4b495c',LN='#2b2a38',AM='#ffb830',RO='#ff4b55',OUT='#0b0a10';
const rr=(x,y,w,h,r,f,st,lw=7)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
const ell=(x,y,a,b,f,st,lw=7,ro=0)=>{g.beginPath();g.ellipse(x,y,a,b,ro,0,7);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
const ln=(p,c,w)=>{g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const tx=(s,x,y,px,c,a=1,al='center')=>{g.save();g.globalAlpha*=a;g.font=px+'px Bebas';g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.letterSpacing='2px';g.fillText(s,x,y);g.restore()};
const gl=(x,y,r,c,a=1)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=a;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
const at=(x,y,s,f,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,Math.abs(s));f();g.restore()};
const blink=t=>((t+.4)%2.7)<.11?.12:1;
// ---- Figur YOU: Glockenkoerper, Fuesse, Ursprung am Boden
function you(t,o={}){const{walk=0,dir=1,look=dir,mood='',arm=0}=o;const f=walk*t*9,hop=Math.abs(S(f))*12*walk;
 for(const k of[0,1]){const a=walk?S(f+k*PI)*34:k?22:-22,u=walk?Math.max(0,S(f+k*PI+PI/2))*20:0;ln([[a*.4,-90],[a,-14-u]],W,24);ell(a+10*dir,-10-u,24,13,W)}
 g.save();g.translate(0,-hop);g.rotate(walk*.05*dir);g.beginPath();g.moveTo(-74,-70);g.bezierCurveTo(-70,-190,-58,-250,0,-252);g.bezierCurveTo(58,-250,70,-190,74,-70);g.quadraticCurveTo(0,-48,-74,-70);g.fillStyle=W;g.fill();
 ell(0,-318,70,68,W);const e=blink(t),x=look*17;g.fillStyle=OUT;
 for(const k of[-1,1]){ell(x+k*23,-322,9,mood=='schock'?17:13*e,OUT);if(mood=='schock')ell(x+k*23+3,-328,3.5,4,W)}
 if(mood=='schock')ell(x,-286,9,12,OUT);else if(mood=='traurig'){g.strokeStyle=OUT;g.lineWidth=6;g.beginPath();g.arc(x,-272,15,PI+.5,-.5);g.stroke();ln([[x-34,-346],[x-14,-354]],OUT,6);ln([[x+34,-346],[x+14,-354]],OUT,6)}else if(mood=='skeptisch'){ln([[x-13,-288],[x+13,-292]],OUT,6);ln([[x-34,-348],[x-12,-344]],OUT,6);ln([[x+10,-356],[x+34,-362]],OUT,6)}else{g.strokeStyle=OUT;g.lineWidth=6;g.beginPath();g.arc(x,-296,11,.3,PI-.3);g.stroke()}
 if(arm){ln([[58,-200],[96,-250],[46+ S(t*7)*5,-370]],OUT,34);ln([[58,-200],[96,-250],[46+S(t*7)*5,-370]],W,22)}g.restore()}
// ---- BRAIN: eigene Figur mit Augen und Beinchen, Ursprung Mitte
function brain(t,o={}){const{mood='',walk=0,arm=null}=o;const f=t*12;gl(0,0,190,'rgba(255,184,48,.55)',.5+.12*S(t*4));for(const k of[-1,1]){const a=walk?S(f+k*1.57)*12:0;ln([[k*22,50],[k*22+a,82]],'#c67d10',11);ell(k*22+a+6,86,14,7,'#c67d10')}
 if(arm)for(const[a,b]of arm)ln([[a[0],a[1]],b],'#c67d10',11);
 g.beginPath();const n=9;for(let i=0;i<=n*8;i++){const a=i/(n*8)*2*PI,r=1+.07*Math.abs(S(a*n/2+.4));g[i?'lineTo':'moveTo'](Math.cos(a)*78*r,S(a)*57*r)}g.closePath();g.fillStyle=AM;g.fill();g.strokeStyle='#8a5506';g.lineWidth=6;g.stroke();
 g.strokeStyle='#d98d12';g.lineWidth=6;g.lineCap='round';for(const[x,y,r,a,b]of[[0,-38,17,.2,2.9],[-42,-20,16,3.6,6.1],[42,-22,16,3.4,5.9],[-50,16,14,.4,2.6],[50,16,14,.6,2.8]]){g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
 const e=blink(t+1);for(const k of[-1,1]){ell(k*21,2,15,17*e,'#fff',OUT,4);ell(k*21+(o.look||0)*6,4,6.5,8*e,OUT)}g.strokeStyle=OUT;g.lineWidth=5;g.beginPath();if(mood=='ups'){g.moveTo(-10,32);g.lineTo(10,29)}else g.arc(0,24,10,.2,PI-.2);g.stroke();if(mood=='streng'){ln([[-38,-22],[-10,-13]],OUT,6);ln([[38,-22],[10,-13]],OUT,6)}}
const key=(s=1,c=AM)=>{g.save();g.scale(s,s);g.rotate(-.6);ell(-24,0,19,19,null,c,11);ln([[-4,0],[44,0],[44,16]],c,11);ln([[28,0],[28,13]],c,11);g.restore()};
const blase=(t,s,inh)=>{at(0,0,s,()=>{const q=S(t*3)*4;ell(0,q,92,70,'#1d1b29',W,7);ell(-58,82+q,16,13,'#1d1b29',W,6);ell(-82,112+q,9,8,'#1d1b29',W,5);g.translate(0,q);inh()})};
// ---- Tuer mit Gesicht, Ursprung unten Mitte. m = Mund 0..1, auf = geoeffnet
function tuer(t,o={}){const{m=0,look=-1,mood='',gruen=0}=o;rr(-176,-620,352,620,[24,24,0,0],'#231f31',GR,10);const q=g.createLinearGradient(0,-600,0,0);q.addColorStop(0,'#6a4fd0');q.addColorStop(1,'#3d2b86');rr(-148,-592,296,592,[14,14,0,0],q);
 for(const[y,h]of[[-556,150],[-150,118]])rr(-112,y,224,h,10,null,'rgba(20,10,50,.5)',8);ell(112,-262,15,15,AM,'#8a5506',5);
 const e=blink(t+.8);for(const k of[-1,1]){ell(k*52,-478,37,41*e,'#fff',OUT,7);ell(k*52+look*13,-472,16,19*e,OUT);ell(k*52+look*13+5,-480,5,6*e,'#fff')}
 if(mood=='ertappt'){ln([[-92,-546],[-30,-560]],OUT,11);ln([[92,-546],[30,-560]],OUT,11)}else{ln([[-96,-552],[-24,-526]],OUT,13);ln([[96,-552],[24,-526]],OUT,13)}
 g.save();g.beginPath();const H=16+150*m;g.moveTo(-98,-372);g.quadraticCurveTo(0,-372+(mood=='ertappt'?-30:34)*(1-m),98,-372);g.quadraticCurveTo(104,-372+H,0,-372+H*1.35+20);g.quadraticCurveTo(-104,-372+H,-98,-372);g.closePath();g.fillStyle='#14061c';g.fill();g.strokeStyle=OUT;g.lineWidth=8;g.stroke();g.clip();g.fillStyle='#fff';for(let i=0;i<8;i++){const x=-98+i*25;g.beginPath();g.moveTo(x,-380);g.lineTo(x+25,-380);g.lineTo(x+12.5,-340);g.fill()}if(m>.3)ell(0,-372+H*1.3+20,62,40,RO);g.restore()}
const boden=(y,x=0)=>{const q=g.createLinearGradient(0,y,0,y+500);q.addColorStop(0,'#16151f');q.addColorStop(1,'#08080c');g.fillStyle=q;g.fillRect(-200,y,1500,1200);ln([[-200,y],[1300,y]],LN,6)};
const wand=(o,c='#1b1a27')=>{for(let i=-1;i<7;i++)rr(i*230-((o%230)+230)%230,560,190,640,6,null,c,5)};
const partikel=(x,y,w,n,c,r=260,s=1)=>{if(w<=0||w>=1)return;for(let i=0;i<n;i++){const a=rn(i+s)*6.3,d=r*(.3+rn(i+s+40))*Math.pow(w,.6);g.globalAlpha=1-w;ell(x+Math.cos(a)*d,y+S(a)*d,4+rn(i+7)*9,4+rn(i+7)*9,c[i%c.length])}g.globalAlpha=1};
const stem=(s,x,y,k,c,r=-.08,px=92)=>{if(k<=0)return;const z=1+1.5*Math.pow(1-cl(k),3);at(x,y,z,()=>{g.globalAlpha=cl(k*2);g.font=px+'px Bebas';const w=g.measureText(s).width+64;rr(-w/2,-px*.62,w,px*1.2,10,OUT,c,9);tx(s,0,5,px,c)},r)};
const YB=1420,VI='#8f6bff',BL='#62c9e8';
let TT=0;const emo=(e,x,y,z,r=0)=>e=='🚪'?z>0&&at(x,y+z*.55,z/580,()=>tuer(TT,{look:S(TT*2)>0?1:-1,m:.12+.12*Math.abs(S(TT*5)),mood:z>420?'ertappt':''}),r):at(x,y,1,()=>{g.font=`${z}px "Noto Color Emoji"`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(e,0,z*.05)},r);
const fit=(s,z,w)=>{g.font=z+'px Bebas';const m=g.measureText(s).width+s.length*2;return m>w?z*w/m:z};
const ein=(t,d=0)=>t<d?0:bk((t-d)/.28);
const mund=T=>{for(const l of Z.zeilen){const k=T-l.a;if(k>=0&&k<l.d)return l.amp[Math.min(l.amp.length-1,Math.floor(k*30))]||0}return 0};
// Bilder: f=Angaben aus folge.json, t=Zeit im Bild, T=Gesamtzeit, D=Dauer
const BILD={
 // YOU mit Gedanke, Gegenstand rechts, optional laufend: {mood, denk, ding, lauf, arm, dann:[sek, mood2, denk2]}
 du(f,t,T,D){wand(t*(f.lauf?60:12));boden(YB);gl(540,1000,640,'rgba(95,80,190,.32)');const w=f.dann&&t>f.dann[0],m=w?f.dann[1]:f.mood||'',dk=w?f.dann[2]:f.denk;const x=f.ding?330:540;
  if(f.ding)emo(f.ding,800,YB-190+S(t*3)*8,330*ein(t,.1),S(t*5)*.04);
  at(x,YB+20,1.45,()=>you(t,{mood:m,walk:f.lauf?1:0,arm:f.arm?1:0,dir:1}));if(dk){const k=w?ein(t,f.dann[0]):ein(t,.25);at(x+235,YB-700,k*1.35,()=>blase(t,1,()=>dk=='?'?tx('?',0,8,120,RO):emo(dk,0,4,92)))}if(w)partikel(x+235,YB-700,(t-f.dann[0])/.6,20,[AM,W],240)},
 // BRAIN gross mit Dingen, die um ihn kreisen: {mood, dinge:[..], sagt}
 hirn(f,t,T,D){gl(540,930,760,'rgba(255,170,50,.22)');const n=(f.dinge||[]).length;const dr=(i,v)=>{const a=t*.9+i/n*2*PI,z=S(a);if((z>0)!=v)return;const k=ein(t,.15+i*.14);emo(f.dinge[i],540+Math.cos(a)*390,960+z*130,(150+z*36)*k,S(t*3+i)*.15)};for(let i=0;i<n;i++)dr(i,false);
  const m=mund(T);at(540,930-Math.abs(S(t*6))*14,3.5+m*.12,()=>brain(t,{mood:f.mood||'',look:S(t*1.7),walk:1,arm:f.arm?[[[60,10],[104,-30+S(t*9)*14]],[[-60,10],[-104,-30-S(t*9)*14]]]:null}));for(let i=0;i<n;i++)dr(i,true);if(f.sagt)stem(f.sagt,540,1390,(t-.6)/.18,f.rot?RO:AM,-.04,fit(f.sagt,104,820))},
 // Gegenüberstellung mit Verdächtigen: {wer:[[emoji,name],..], weg:[sek je Verdächtiger oder 0]}
 reihe(f,t,T,D){g.fillStyle='#191824';g.fillRect(0,0,1080,YB);for(let i=0;i<8;i++)ln([[0,620+i*100],[1080,620+i*100]],LN,5);boden(YB);const n=f.wer.length;f.wer.forEach(([e,nm],i)=>{const x=540+(i-(n-1)/2)*335,k=ein(t,i*.16);if(!k)return;const we=f.weg&&f.weg[i]&&t>f.weg[i]?1:0;at(x,YB+(1-k)*260,1,()=>{g.globalAlpha=we?.35:1;rr(-142,-430,284,430,22,e=='?'?'#08080c':'#26243a',e=='?'?DK:GR,8);e=='?'?tx('?',0,-215,300,AM):emo(e,0,-215+S(t*3+i)*7,210);g.globalAlpha=1;rr(-146,40,292,74,8,OUT,DK,5);tx(nm,0,80,fit(nm,50,262),e=='?'?AM:W);if(we){const q=ein(t,f.weg[i]);ln([[-120*q,-215-120*q],[120*q,-215+120*q]],RO,24);ln([[120*q,-215-120*q],[-120*q,-215+120*q]],RO,24)}})});const q=540+330*S(t*2.6);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,240,200,.1)';g.beginPath();g.moveTo(540,300);g.lineTo(q-190,YB);g.lineTo(q+190,YB);g.fill();g.restore()},
 // Enthüllung: ein Ding gross im Scheinwerfer {ding, sagt, augen}
 enthuellt(f,t,T,D){boden(YB);g.fillStyle='rgba(255,238,190,.14)';g.beginPath();g.moveTo(470,0);g.lineTo(610,0);g.lineTo(930,YB+40);g.lineTo(150,YB+40);g.fill();gl(540,950,680,'rgba(140,100,255,.4)');const k=ein(t);for(let i=0;i<12;i++){const a=i/12*2*PI+t*.25;ln([[540+Math.cos(a)*380,960+S(a)*380],[540+Math.cos(a)*(450+30*S(t*8+i)),960+S(a)*(450+30*S(t*8+i))]],AM,10)}emo(f.ding,540,960,(620-50*ss(0,.5,t))*k,S(t*4)*.05);if(f.augen)for(const s of[-1,1]){ell(540+s*85,f.augen,52,58*blink(t),'#fff',OUT,8);ell(540+s*85+S(t*6)*16,f.augen+6,23,26*blink(t),OUT)}if(f.sagt)stem(f.sagt,540,YB-20,(t-.5)/.18,AM,-.05,fit(f.sagt,120,860))},
 // Vergleich links/rechts {links:[emoji,name], rechts:[emoji,name], sieger:0|1, ab:sek}
 gegen(f,t,T,D){g.fillStyle='#191726';g.fillRect(0,480,540,960);g.fillStyle='#12212b';g.fillRect(540,480,540,960);ln([[540,480],[540,1440]],OUT,12);[f.links,f.rechts].forEach(([e,n],i)=>{const x=270+i*540,an=f.ab!=null&&t>f.ab,win=an&&f.sieger==i,lo=an&&f.sieger!=i;g.globalAlpha=lo?.35:1;if(win)gl(x,900,430,'rgba(255,190,70,.5)');emo(e,x,900+S(t*3+i*2)*10,(win?380:330)*ein(t,.1+i*.25),S(t*4+i)*.05);const z=fit(n,78,480);tx(n,x,1260,z,win?AM:W,ein(t,.1+i*.25)?1:0);g.globalAlpha=1;if(win)stem('✓',x+150,700,(t-f.ab)/.18,'#3ddc84',.1,90)});rr(482,850,116,100,20,OUT,GR,7);tx('VS',540,905,66,W)},
 // Zahl zählt hoch {von, bis, vor, nach, text, ding}
 zahl(f,t,T,D){boden(YB);gl(540,900,620,'rgba(98,201,232,.25)');const v=Math.round(L(f.von||0,f.bis,ss(.1,1.1,t))),s=(f.vor||'')+v.toLocaleString('en-US')+(f.nach||'');tx(s,540,880,fit(s,420,940)*(1+.08*Math.exp(-Math.max(0,t-1.1)*6)*(t>1.1)),AM);tx(f.text,540,1120,fit(f.text,96,920),W,ss(.5,.8,t));if(f.ding)emo(f.ding,540,1290,210*ein(t,.7),S(t*5)*.08)},
 // Ablauf: Dinge fliegen nacheinander ins Gehirn oder hinaus {dinge:[..], raus:true}
 fluss(f,t,T,D){gl(540,900,700,'rgba(143,107,255,.3)');at(540,900,2.9+.1*S(t*8),()=>brain(t,{mood:f.mood||'',look:S(t*2)}));const n=f.dinge.length;f.dinge.forEach((e,i)=>{const st=.15+i*(D-.9)/n,u=cl((t-st)/.75);if(t<st||u>=1)return;const a=rn(i+3)*PI*2,q=f.raus?u:1-u,x=540+Math.cos(a)*720*q,y=900+S(a)*620*q;emo(e,x,y,210*(.35+.65*q),u*5);if(u>.85&&!f.raus)partikel(540,900,(u-.85)*5,10,[AM,W],260,i)});if(f.sagt)stem(f.sagt,540,1370,(t-.5)/.18,f.raus?RO:AM,-.04,fit(f.sagt,100,840))},
 // Schluss: Frage und Folgen
 schluss(f,t,T,D){gl(540,980,720,'rgba(255,170,50,.25)');at(270,1230,1.15,()=>you(t,{mood:'schock',arm:1}));at(780,1060+S(t*5)*16,2.1,()=>brain(t,{mood:'',look:-1,walk:1,arm:[[[60,10],[104,-34]],[[-60,10],[-104,-34+S(t*12)*16]]]}));tx(f.frage,540,690,fit(f.frage,118,960),W,ss(0,.2,t));
  const a=f.ab||1.6;if(t>a){const k=ein(t,a)*(1+.03*S(t*9));at(540,1390,k,()=>{rr(-420,-74,840,148,74,RO);tx('FOLLOW FOR BRAIN SECRETS',0,6,80,'#fff')});tx('@brainwhatwhy',540,1520,62,GR,ss(a,a+.3,t))}}};
// Untertitel: * hebt hervor, | trennt Einblendungen
const KA=[];for(const z of Z.zeilen){const p=z.text.split('|'),n=p.map(x=>x.replace(/[*]/g,'').length+4),s=n.reduce((a,b)=>a+b);let q=z.a;p.forEach((x,i)=>{const e=q+z.d*n[i]/s;KA.push([q,i==p.length-1?e+.3:e,x.toUpperCase()]);q=e})}
const cap=T=>{for(const[a,b,s]of KA)if((T>=a-.02||a<.3)&&T<b){const sz=fit(s.replace(/[*]/g,''),124,980),teile=s.split('*');g.save();g.font=sz+'px Bebas';g.letterSpacing='2px';g.textBaseline='middle';g.textAlign='left';const w=teile.map(q=>g.measureText(q).width),W_=w.reduce((a,b)=>a+b);let x=540-W_/2;const k=bk((T-a+.05)/.14);g.translate(540,440);g.scale(.9+.1*k,.9+.1*k);g.translate(-540,-440);teile.forEach((q,i)=>{g.lineJoin='round';g.lineWidth=16;g.strokeStyle=OUT;g.strokeText(q,x,440);g.fillStyle=i%2?AM:W;g.fillText(q,x,440);x+=w[i]});g.restore();return}};
const E={};Z.zeilen.forEach(l=>E[l.id]=l);
const SZ=[];FO.zeilen.forEach((q,i)=>{const l=E['l'+i],n=i<FO.zeilen.length-1?E['l'+(i+1)].a-.1:Z.ende;const a=i?l.a-.1:0;q.bilder.forEach((b,k)=>{const m=q.bilder.length;SZ.push([a+(n-a)*k/m,a+(n-a)*(k+1)/m,b])})});
window.SCHNITTE=SZ.map(s=>s[0]);window.frame=T=>{TT=T;let i=SZ.length-1;while(i&&T<SZ[i][0])i--;const[a,b,f]=SZ[i],t=T-a;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#15131f');q.addColorStop(1,'#0b0a12');g.fillStyle=q;g.fillRect(0,0,1080,1920);
 const z=1+.045*t/(b-a)+.05*Math.exp(-t*14);g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);BILD[f.art](f,t+(i?0:.45),T,b-a);g.restore();
 const v=g.createRadialGradient(540,1000,560,540,960,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
 tx(FO.titel,540,236,fit(FO.titel,70,900),VI);if(f.quelle||FO.zeilen.some(z=>z.quelle&&z.bilder.includes(f))){const s=(FO.zeilen.find(z=>z.bilder.includes(f))||{}).quelle;if(s)tx(s,540,1600,fit(s,46,960),GR)}if(f.art!='schluss'||!KA.some(k=>T>=k[0]&&T<k[1]&&0))cap(T)};
window.BILDER=SZ.flatMap(([a,b])=>b-a>2?[a+(b-a)*.3,a+(b-a)*.85]:[a+(b-a)*.6]);window.BILDER[0]=.03;window.COVER=.03;
