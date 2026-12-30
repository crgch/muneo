
(function(){
'use strict'
const cv=document.getElementById('flood'),g=cv.getContext('2d'),root=document.documentElement,U=3,S=Math.sin,R=Math.random,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v))
let W,H,lv=0,dir=0,job=null,raf=0,pt=0,t=0,hold=0,bub=[],fish=[],guard=0,side=1

const FS=`precision highp float;uniform vec2 res;uniform float t,lv,tilt;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float surf(float x,float l,float k){float a=sin(clamp(l,0.,1.)*3.1416);return res.y+16.-(res.y+62.)*l+(x/res.x-.5)*tilt*res.y+sin(x*.031-t*5.2+k)*(2.5+6.*a)+sin(x*.068-t*7.5+k*2.)*(1.2+2.4*a)+sin(x*.17-t*9.+k)*.8;}
float vein(vec2 p){p+=vec2(n(p*.9+t*.5),n(p*.9+9.-t*.45))*1.7;return pow(1.-abs(2.*n(p)-1.),7.);}
float caus(vec2 p){return clamp(vein(p)*.75+vein(p*1.7+5.)*.5,0.,1.);}
float bay(vec2 p){vec2 a=mod(p,2.),b=mod(floor(p/2.),2.);return (mod(2.*a.x+3.*a.y,4.)*4.+mod(2.*b.x+3.*b.y,4.))/16.+.03;}
vec3 pal(float s){s=floor(clamp(s,0.,7.));if(s<1.)return vec3(0.071,0.227,0.361);if(s<2.)return vec3(0.102,0.306,0.451);if(s<3.)return vec3(0.145,0.400,0.545);if(s<4.)return vec3(0.216,0.510,0.635);if(s<5.)return vec3(0.333,0.624,0.714);if(s<6.)return vec3(0.522,0.765,0.812);if(s<7.)return vec3(0.753,0.906,0.910);return vec3(1.);}
void main(){vec2 p=floor(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y));float a=sin(clamp(lv,0.,1.)*3.1416),b=bay(p);
 float d0=p.y-surf(p.x,lv,0.),d1=p.y-surf(p.x,lv+.045*a,2.1),d2=p.y-surf(p.x,lv+.10*a,4.4);
 vec4 o=vec4(0.);
 if(d2>0.){o=vec4(d2<1.5?vec3(1.):pal(5.6+b),d2<1.5?.85:.42);}
 if(d1>0.){o=vec4(d1<1.5?vec3(1.):pal(4.3+b),d1<1.5?.95:.74);}
 if(d0>0.){float v=p.y/res.y,sk=p.x+p.y*.52;
  float ray=smoothstep(.52,.95,n(vec2(sk*.030-t*.35,t*.22)))*.75+smoothstep(.6,.95,n(vec2(sk*.085+t*.3,7.)))*.35;ray*=smoothstep(1.05,.05,v);
  float c=caus(vec2(p.x,p.y*1.7)*.045-vec2(t*1.3,0.))*smoothstep(1.1,.0,v);
  float s=5.1-3.9*smoothstep(0.,1.05,v)+ray*2.3+c*1.6+.55*smoothstep(26.,0.,d0);
  float foam=n(vec2(p.x*.16-t*3.4,d0*.22))*.65+n(vec2(p.x*.38-t*5.,d0*.42))*.35;
  if(d0<2.||foam>.40+d0*.040)s=7.;else if(foam>.34+d0*.034)s=6.;
  o=vec4(pal(s+b),d0<2.?1.:.985);}
 gl_FragColor=vec4(o.rgb*o.a,o.a);}`
let gc=document.createElement('canvas'),gl=null,L={}
try{gl=gc.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error('link');gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);for(const k of['res','t','lv','tilt'])L[k]=gl.getUniformLocation(P,k);gc.addEventListener('webglcontextlost',()=>{gl=null})}catch(e){if(gl)console.warn(e);gl=null}

const BB=[1,2,3,4,6].map(r=>{const n=r*2+1,a=document.createElement('canvas');a.width=a.height=n;const q=a.getContext('2d');for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x-r,y-r);if(d>r+.35)continue;q.fillStyle=d>r-.75?'rgba(255,255,255,.88)':'rgba(255,255,255,.16)';q.fillRect(x,y,1,1)}if(r>2){q.fillStyle='#fff';q.fillRect(r-(r>>1),r-(r>>1),r>3?2:1,1);q.fillRect(r-(r>>1),r-(r>>1),1,r>3?2:1)}return a})
const tiltNow=()=>S(cl(lv,0,1)*PI)*(dir>0?.62:-.38)*cl(W/H,.35,1)
const surf=x=>H+16-(H+62)*lv+(x/W-.5)*tiltNow()*H+S(x*.031-t*5.2)*(2.5+6*S(cl(lv,0,1)*PI))
function size(){W=Math.ceil(innerWidth/U);H=Math.ceil(innerHeight/U);cv.width=W;cv.height=H;gc.width=W;gc.height=H;cv.style.width=W*U+'px';cv.style.height=H*U+'px'}
function done(){const j=job;job=null;clearTimeout(guard);if(j)j()}
function school(){const k=Sea.fish.length,y=H*(.35+R()*.3);fish=Array.from({length:W>250?9:6},(_,i)=>({x:-14-R()*W*.42,y:y+(R()-.5)*H*.42,v:W*(1.15+R()*.45),a:Sea.fish[i%k],p:R()*9}))}
function run(fn){job=fn;clearTimeout(guard);guard=setTimeout(()=>{if(job)done()},2200);hold=0;if(!raf){size();side=R()<.5?-1:1;cv.style.transform=side<0?'scaleX(-1)':''}if(dir<=0)school();dir=1;window.Sfx&&Sfx.flood();if(raf)return;lv=0;t=R()*20;bub=[];root.classList.add('flooding');pt=performance.now();raf=requestAnimationFrame(loop)}
function loop(n){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(n-pt)/1000);pt=n;t+=dt
 if(dir>0){lv=Math.min(1,lv+dt*(.95+1.35*S(lv*PI)));if(lv>=1){if(job&&hold>.08)done();hold+=dt;if(hold>.34){dir=-1;window.Sea&&Sea.burst()}}}
 else{lv-=dt*(.5+1.35*S(cl(lv,0,1)*PI));if(lv<=0){lv=0;dir=0;cancelAnimationFrame(raf);raf=0;bub=[];fish=[];g.clearRect(0,0,W,H);root.classList.remove('flooding');return}}
 paint(dt)}
function paint(dt){g.clearRect(0,0,W,H);
 if(gl){gl.viewport(0,0,W,H);gl.uniform2f(L.res,W,H);gl.uniform1f(L.t,t);gl.uniform1f(L.lv,lv);gl.uniform1f(L.tilt,tiltNow());gl.drawArrays(gl.TRIANGLES,0,3);g.drawImage(gc,0,0)}
 else{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#6FB4C4');q.addColorStop(1,'#17466A');for(let x=0;x<W;x++){const y=Math.round(surf(x));if(y>=H)continue;g.fillStyle=q;g.fillRect(x,y,1,H-y);g.fillStyle='#fff';g.fillRect(x,y,1,2)}}
 g.globalAlpha=.8;for(const f of fish){f.x+=f.v*dt;const y=f.y+S(t*5+f.p)*3;if(f.x<-14||f.x>W+14||y<surf(cl(f.x,0,W))+8)continue;g.drawImage(f.a,Math.round(f.x),Math.round(y))}g.globalAlpha=1
 if(R()<dt*(dir>0?26:9)){const x=R()*W,k=1+(R()*4|0);for(let i=0;i<k;i++)bub.push({x:x+(R()-.5)*18,y:Math.min(H+6,Math.max(surf(x)+22,H*(.35+R()*.65)))+R()*14,r:R()*R()*5|0,v:34+R()*46,u:dir>0?40+R()*50:12,p:R()*9})}
 bub=bub.filter(b=>{b.y-=b.v*dt;b.x+=b.u*dt;if(b.y<surf(cl(b.x,0,W))+5||b.x>W+8)return false;const a=BB[b.r];g.drawImage(a,Math.round(b.x+S(t*5+b.p)*1.6)-(a.width>>1),Math.round(b.y)-(a.width>>1));return true})}
addEventListener('resize',()=>{if(raf)size()})
window.Flood={run,surf:x=>surf((side<0?innerWidth-x:x)/U)*U,get side(){return side},get level(){return lv},get dir(){return dir},get busy(){return !!raf}}
})();
