
(function(){
'use strict'
const FS=`precision highp float;uniform vec2 res;uniform float t,yaw,pitch,roll,pulse,flap,shut,dots,glow,mad,brow,dizzy;uniform vec3 tint;
#define S(a,b,x) smoothstep(a,b,x)
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.3+ns(p*4.3+7.)*.15;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
mat2 R(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
float cap(vec3 p,vec2 a,vec2 b,float r,float q){vec2 d=b-a;float h=clamp(dot(p.xy-a,d)/dot(d,d),0.,1.);return length(vec3(p.xy-a-d*h,p.z))-mix(r,q,h);}
const vec3 EY=vec3(.46,.13,.0);uniform float eye;
float gEar;
float map(vec3 p){
 // 동글납작한 몸
 float sq=.03*(pulse-.5);float d=el(p-vec3(0.,.13,0.),vec3(.93+sq,.76-sq,.84+sq));
 // 작은 귀
 vec3 q=vec3(abs(p.x)-.70,p.y-.50,p.z-.04);q.xy=R(.10+flap*.22)*q.xy;float ear=el(q-vec3(.205,0.,0.),vec3(.25,.165,.115));gEar=ear;d=smin(d,ear,.07);
 // 짧고 뭉툭한 다리 여덟
 float th=atan(p.z,p.x),rho=length(p.xz),a0=mod(th,.7854)-.3927,w=sin(th*3.+t*1.3)*.5+sin(th*5.-t*.9+1.)*.4;
 vec3 l=vec3(rho*cos(a0),p.y,rho*sin(a0));float o=pulse;
 vec2 A=vec2(.42,-.36),B=vec2(mix(.70,.78,o),mix(-.60,-.52,o)+w*.02),C=vec2(mix(.84,1.02,o)+w*.02,mix(-.74,-.56,o)+w*.045);
 float k=cap(l,A,B,.22,.20);k=smin(k,cap(l,B,C,.20,.105),.10);
 return smin(d,k,.085);}
vec3 nrm(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/res.y*1.52;u*=R(roll);u.y-=.02;
 mat2 Y=R(yaw),X=R(pitch);vec3 ro=vec3(u*.80,4.),rd=normalize(vec3(u*.055,-1.));ro.yz=X*ro.yz;rd.yz=X*rd.yz;ro.xz=Y*ro.xz;rd.xz=Y*rd.xz;
 float z=2.2,d=1.,near=9.,nz=0.;for(int i=0;i<56;i++){d=map(ro+rd*z);if(d<near){near=d;nz=z;}if(d<.0025||z>6.)break;z+=d*.82;}
 float hit=step(z,6.)*step(d,.02);vec3 p=ro+rd*(hit>.5?z:nz);
 // 가장자리 보송한 털
 float fuzz=0.;if(hit<.5){float st=ns(vec3(atan(u.y,u.x)*46.,length(u)*7.,1.))*.65+ns(vec3(atan(u.y,u.x)*110.,length(u)*9.,5.))*.35;fuzz=dots>.5?0.:S(.030,.004,near)*S(.22,.75,st+S(.02,0.,near)*.45);
  if(fuzz<.02){gl_FragColor=vec4(1.,.72,.62,1.)*glow*.45*exp(-near*7.)*step(dots,.5);return;}}
 map(p);float ear=S(.05,-.0,gEar);vec3 n=nrm(p);
 // 짧은 털결: 눌린 자리마다 결이 조금씩 다름
 float f1=.5,f2=.5;if(dots<.5){vec3 q=p*vec3(30.,22.,30.);f1=fb(q);f2=ns(p*74.);n=normalize(n+vec3(fb(q+vec3(.35,0,0))-f1,fb(q+vec3(0,.35,0))-f1,fb(q+vec3(0,0,.35))-f1)*-.62);}
 vec3 L=vec3(-.32,.84,.52),V=-rd;L.yz=X*L.yz;L.xz=Y*L.xz;L=normalize(L);
 float soft=fb(p*2.3+4.);vec3 c=mix(vec3(1.,.60,.44),vec3(1.,.49,.28),S(-.45,.55,p.y+.3*(soft-.5)));c*=.95+.10*soft;c*=.90+.13*f1+.08*f2;
 float ao=clamp(map(p+n*.12)/.12,0.,1.)*.55+clamp(map(p+n*.32)/.32,0.,1.)*.45;ao=mix(.52,1.,ao);
 float df=dot(n,L),wr=S(-.75,1.,df),fr=pow(1.-clamp(dot(n,V),0.,1.),2.2);
 vec3 col=c*(wr*vec3(.72,.69,.70)+vec3(.50,.45,.46)+tint*.06)*mix(vec3(1.,.74,.68),vec3(1.),ao)*mix(.86,1.,ao);
 col+=fr*vec3(.30,.19,.13)*(.45+.55*wr);                                   // 벨벳처럼 밝은 테두리
 col=mix(col,vec3(1.,.70,.52),ear*S(.02,.20,abs(p.x)-.62)*.20);
 // 콩알 눈 + 옅은 볼
 vec2 e=(vec2(abs(p.x),p.y)-EY.xy);float fz=S(.15,.4,p.z);
 col=mix(col,vec3(1.,.42,.36),S(.17,.02,length((e-vec2(.13,-.17))*vec2(.85,1.25)))*fz*.34);
 vec2 k=e/eye;float r=length(k*vec2(1.22,1.)),R0=.072;
 c=mix(c,vec3(.95,.24,.18),mad*.34);col=mix(col,vec3(.93,.20,.16),mad*(.22+.30*S(.34,.05,length((e-vec2(.04,-.16))*vec2(.8,1.2)))*fz));
 float open=1.-shut;float ball=S(R0+.008,R0-.008,r)*fz*(1.-dizzy);col=mix(col,c*.55,S(R0+.045,R0,r)*fz*open*.35);
 vec3 bead=vec3(.075,.05,.06)+vec3(.12,.10,.11)*S(.03,-.08,k.y);float gx=sign(p.x);vec2 kk=vec2(k.x*gx,k.y);bead=mix(bead,vec3(1.),S(.030,.018,length(kk-vec2(-.022,.032))));
 col=mix(col,bead,ball*open);
 float smile=S(.020,.009,abs(k.y-.035+k.x*k.x*6.))*S(.098,.080,abs(k.x))*fz;col=mix(col,vec3(.20,.07,.08),smile*shut);

 float bl=k.y-(.034+k.x*.62*brow);col=mix(col,c*.86,ball*mad*S(-.004,.012,bl));float bw=S(.024,.012,abs(bl-.030))*S(.066,.052,abs(k.x))*fz;col=mix(col,vec3(.20,.05,.08),bw*mad);

 float dr=length(k),dl=abs(fract(dr/.060-atan(k.y,k.x)/6.2832-t*1.5)-.5);vec3 dc=mix(vec3(1.,.97,.93),vec3(.20,.06,.10),max(S(.24,.30,dl),S(.104,.112,dr)));col=mix(col,dc,S(.130,.122,dr)*fz*dizzy);
 col+=glow*vec3(.24,.10,.08)*(.35+fr);float al=hit>.5?1.:fuzz;if(hit<.5)col*=1.04;
 gl_FragColor=vec4(clamp(col,0.,1.)*al,al);}`
const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});let ok=false,U={},P
function init(){const mk=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);for(const n of['res','t','yaw','pitch','roll','pulse','flap','shut','dots','glow','mad','brow','dizzy','tint','eye'])U[n]=gl.getUniformLocation(P,n);ok=true}
if(gl){try{init()}catch(e){console.error(e)}cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{try{init()}catch(e){}})}

window.DumboBody={get ok(){return ok},draw(w,h,o){if(!ok)return null;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.uniform2f(U.res,w,h);for(const k of['t','yaw','pitch','roll','pulse','flap','shut','dots','glow','mad','brow','dizzy'])gl.uniform1f(U[k],o[k]||0);gl.uniform1f(U.eye,o.eye||1.12);gl.uniform3fv(U.tint,o.tint||[.45,.75,.72]);gl.drawArrays(gl.TRIANGLES,0,3);return cv},

dots(w,h,o){const src=this.draw(w*3,h*3,Object.assign({dots:1,eye:1.85},o));if(!src)return null;if(a.width!==w||a.height!==h){a.width=w;a.height=h}g.clearRect(0,0,w,h);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);const m=g.getImageData(0,0,w,h),d=m.data,L=11
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<128){d[k+3]=0;continue}d[k+3]=255;const z=(BY[(y&3)*4+(x&3)]/16-.47)*.5;for(let c=0;c<3;c++)d[k+c]=Math.min(255,Math.max(0,Math.round(d[k+c]*1.05/255*L+z)*255/L))}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3])continue;if((x&&d[k-1]===255)||(x<w-1&&d[k+7]===255)||(y&&d[k-w*4+3]===255)||(y<h-1&&d[k+w*4+3]===255)){d[k]=96;d[k+1]=34;d[k+2]=58;d[k+3]=254}}
 g.putImageData(m,0,0);return a}}
const a=document.createElement('canvas'),g=a.getContext('2d',{willReadFrequently:true}),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
})();
