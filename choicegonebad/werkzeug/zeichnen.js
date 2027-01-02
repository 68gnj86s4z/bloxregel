const C=document.getElementById('c'),g=C.getContext('2d');const INK='#1c1430';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},S=Math.sin,PI=Math.PI;
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const rnd=i=>{const x=S(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function size(w,h){C.width=w;C.height=h;g.lineJoin=g.lineCap='round'}
function P(f,fill,lw=9,st=INK){g.beginPath();f();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}}
const ell=(x,y,a,b,r=0)=>()=>g.ellipse(x,y,a,b,r,0,7);
const rr=(x,y,w,h,r)=>()=>g.roundRect(x,y,w,h,r);
function txt(s,x,y,sz,fill,o=INK,lw=sz*.2,al='center'){g.font=`${sz}px L`;g.textAlign=al;g.textBaseline='middle';if(o){g.lineWidth=lw;g.strokeStyle=o;g.strokeText(s,x,y)}g.fillStyle=fill;g.fillText(s,x,y)}
function drop(x,y,s){P(()=>{g.moveTo(x,y-s*1.5);g.quadraticCurveTo(x+s*1.3,y+s*.6,x,y+s);g.quadraticCurveTo(x-s*1.3,y+s*.6,x,y-s*1.5)},'#bfeaff',5)}
