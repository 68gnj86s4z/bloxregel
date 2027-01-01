// Motor: Kamera, Sprechblasen, Titel, Stempel. Die Folge liefert window.EP (siehe ANLEITUNG.md)
const ZN=()=>window.Z.zeilen,zl=i=>{const l=ZN().find(l=>l.id==i);if(!l)throw Error('Zeile fehlt: '+i);return l};
const an=i=>zl(i).a,en=i=>zl(i).a+zl(i).d;                       // Anfang / Ende einer Zeile
const laut=(w,t)=>{for(const l of ZN())if(l.who==w&&t>=l.a&&t<l.a+l.d)return l.amp[Math.floor((t-l.a)*30)]||0;return 0};  // Mundbewegung 0..1
const wer=t=>{let r=ZN()[0];for(const l of ZN())if(t>=l.a-.12)r=l;return r};   // wer spricht (zuletzt)
const mix=(a,b,k)=>a+(b-a)*k,puls=(t,t0,d)=>{const u=(t-t0)/d;return u>0&&u<1?S(PI*u):0};
const keys=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ss(K[i-1][0],K[i][0],t));return K[K.length-1][1]};
const wurf=(t,t0,x0,y0,vx,vy,boden=1e9)=>{const u=Math.max(0,t-t0);return[x0+vx*u,Math.min(boden,y0+vy*u+900*u*u)]};
let CAM={x:540,y:960,z:1};const proj=(x,y)=>[540+(x-CAM.x)*CAM.z,960+(y-CAM.y)*CAM.z];
function camZiel(l,t){if(typeof l.cam=='object')return l.cam;const w=EP.weit||{x:540,y:960,z:1};if(l.cam=='w')return w;if(l.cam=='r')return EP.fern||w;const p=EP.ort(l.who,t),n=EP.nah||{};return{x:cl(p.x,n.x0??330,n.x1??750),y:p.y+(n.dy??-430),z:n.z??1.42}}
function kamera(t){const Q=ZN();let i=0;while(i<Q.length-1&&t>=Q[i+1].a-.16)i++;const b=camZiel(Q[i],t),a=i?camZiel(Q[i-1],t):b,k=i?ss(Q[i].a-.16,Q[i].a+.06,t):1,dr=1+.03*cl((t-Q[i].a)/2.5);let c={x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),z:mix(a.z,b.z,k)*dr};if(EP.kamera)c=EP.kamera(t,c)||c;return c}
function film(t){size(1080,1920);CAM=kamera(t);const sh=EP.ruckeln?EP.ruckeln(t):0;const C2=CAM;CAM={x:C2.x+S(t*71)*sh,y:C2.y+S(t*93)*sh,z:C2.z};
 EP.himmel(t);g.save();g.translate(540,960);g.scale(CAM.z,CAM.z);g.translate(-CAM.x,-CAM.y);EP.welt(t);g.restore();if(EP.vorne)EP.vorne(t);
 const q=ZN(),T1=Math.min(5,q[3].a);if(t<T1){const k=1-ss(T1-.2,T1,t);g.globalAlpha=k;const[a,b]=Z.titel;const f=x=>{g.font='100px L';return Math.min(108,980/g.measureText(x).width*100)};txt(a,540,255,f(a),'#fff');txt(b,540,368,f(b),'#ffd34d');txt('@traitfight',540,462,38,'#ffffffdd',INK,8);g.globalAlpha=1}
 else if(t<an('cta')-.1){g.font='46px L';const w=g.measureText(Z.pille).width+64;P(rr(540-w/2,130,w,78,39),'#1c1430dd',0);txt(Z.pille,540,171,46,'#ffd34d',null)}
 for(const l of q){const e=Math.min(l.a+l.d+.26,...q.filter(m=>m.a>l.a).map(m=>m.a-.02));if(t<l.a-.04||t>e)continue;blase(l,t)}
 for(const[a,d,s,c]of Z.stempel)if(t>=a&&t<a+d){const k=cl((t-a)*7),z=mix(2.4,1,1-(1-k)**3);g.save();g.translate(540,EP.stempelY||1560);g.rotate(-.09);g.scale(z,z);g.globalAlpha=cl(k*2)*(1-ss(a+d-.2,a+d,t));g.font='112px L';const w=Math.min(940,g.measureText(s).width+90);P(rr(-w/2,-88,w,176,26),'#fff',16,c);txt(s,0,4,112*Math.min(1,(w-90)/(g.measureText(s).width)),c,null);g.restore()}
 if(t>an('cta')-.1){const k=back((t-an('cta')+.1)*4);g.save();g.translate(540,215);g.scale(k,k);P(rr(-330,-62,660,124,62),'#ff4f5e',12);txt('FOLLOW @traitfight',0,4,62,'#fff',null);g.restore()}
}
function blase(l,t){const c=COL[l.who][0],ls=l.text.split('|'),p=EP.ort(l.who,t),[hx,hy]=proj(p.x,p.y-(p.h||440));let sz=ls.length>1?82:100;g.font=`${sz}px L`;let mw=Math.max(...ls.map(x=>g.measureText(x).width));if(mw>900){sz*=900/mw;mw=900}
 const bw=mw+92,bh=ls.length*sz*1.06+60,sx=cl(hx,90,990),tip=cl(hy-14,300+bh,1500),by=tip-62-bh/2,cx=cl(sx,bw/2+34,1046-bw/2),k=back((t-l.a+.04)*7);
 g.save();g.translate(sx,tip);g.scale(k,k);g.rotate(l.who=='PANIC'?S(t*40)*.008*(t<l.a+l.d):0);g.translate(-sx,-tip);const b0=by+bh/2,tx=cl(sx,cx-bw/2+80,cx+bw/2-80);P(()=>g.roundRect(cx-bw/2,by-bh/2,bw,bh,44),c,12);P(()=>{g.moveTo(tx-34,b0-9);g.lineTo(sx,tip);g.lineTo(tx+34,b0-9)},c,0);g.lineWidth=12;g.strokeStyle=INK;g.beginPath();g.moveTo(tx-34,b0);g.lineTo(sx,tip);g.lineTo(tx+34,b0);g.stroke();
 ls.forEach((x,i)=>txt(x,cx,by+(i-(ls.length-1)/2)*sz*1.06+4,sz,'#fff',INK,16));g.restore()}
