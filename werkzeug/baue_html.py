# setzt kopf + szenen + ende zu film.html und thumb.html zusammen
k=open('kopf.html').read();s=open('szenen.js').read();e=open('ende.html').read()
open('film.html','w').write(k+s+e)
a=k.index('<script type=importmap>');j=k[a:]
css='''<!DOCTYPE html><meta charset=utf8><style>body{margin:0;font-family:Poppins;font-weight:700}canvas{display:none}#f{position:relative;overflow:hidden;width:1080px;height:1920px}img{display:block;position:absolute;left:0;top:0;width:100%;height:100%}
.t{position:absolute;left:0;right:0;text-align:center;word-spacing:14px;color:#fff;-webkit-text-stroke:34px #14121f;paint-order:stroke;stroke-linejoin:round;line-height:.98;letter-spacing:-3px;text-transform:uppercase;font-size:148px}.t u{text-decoration:none;color:#c79bff}.t i{font-style:normal;color:#ff4d55}.t b{color:#ffd23f}</style><div id=f></div>'''
t=css+j+s+'''
{const w=1080,h=1920;r.setSize(w*2,h*2,false);world('#ffc93a',2.1,['#fff1d6',3],[-9,16,16],null);
S.background=tex(w,h,g=>{const cx=540,cy=1050,q=g.createRadialGradient(cx,cy,40,cx,cy,1200),F=THUMB.farben||['#fff07a','#ff7a1c'];q.addColorStop(0,F[0]);q.addColorStop(1,F[1]);g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<16;i++){const a=i*PI/8;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+2500*Math.cos(a),cy+2500*Math.sin(a));g.lineTo(cx+2500*Math.cos(a+.19),cy+2500*Math.sin(a+.19));g.fill()}});
const big=(a,k)=>{const d=a.userData.hd;d.scale.setScalar(k);d.position.y=4+.62*k;a.userData.n.position.y=4+1.28*k+.75;return a};THUMB.bau(big);
const cam=new T.PerspectiveCamera(40,w/h,.1,200);cam.position.set(0,6.6,17.5);cam.lookAt(0,6.55,0);r.render(S,cam);const im=new Image();im.src=r.domElement.toDataURL();await im.decode();f.append(im);
for(const [x,y] of [[THUMB.oben,296],[THUMB.unten,1478]]){const d=document.createElement('div');d.className='t';d.innerHTML=x;d.style.top=y+'px';f.append(d)}
window.done=1}</script>'''
open('thumb.html','w').write(t)
