
(function(){
'use strict'
const $=s=>document.getElementById(s),O=Octopus,LEDGE=O.LEDGE,cfg=CONTENT.octopus,cv=$('octo'),hit=$('hit'),g=cv.getContext('2d'),mid=cv.parentElement,back=$('giveback'),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=Math.random,S=Math.sin,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),now=()=>performance.now()/1000
const M=cfg.moods&&cfg.moods.length?cfg.moods:[{face:'open',text:''}],mood=M[R()*M.length|0]

let st='on',mt=0,ptr=null,near=0,seized=null,cool=now()+1.5,last=now(),sleep=false,blink=now()+2,sq=0,sv=0,flat=0,lx=0,ly=0,face=null,faceT=0,clicks=[],ink=null,food=[],belly=0,chew=0,puffs=[],zz=[],zt=0,lean=0,wave=0,hid=false,emo=null,earT=0,hopT=0,rub=0,melt=false,meltT=0,hat=0
let px=0,py=0,vx=0,vy=0,rot=0,rv=0,down=null,skip=0,fl=null,pk=null,sw=null,out='',inn='',inDue=0,madT=0,mad=0,thrown=false,burp=[],dizzy=0,dzT=1.2
try{hat=(+localStorage.getItem('muneo-hat')||0)%O.HATS.length}catch(e){}
const mark=(k,s)=>{emo={k,t:now(),e:now()+(s||1.1)}}
function status(){const n=$('now');if(!n)return;const s=st==='drag'?'들려 있음':st==='throw'?'날아가는 중':st==='ride'?'방울 타고 산책 중':st==='float'?'둥실둥실 내려오는 중':st==='sweep'||st==='gone'?'물에 쓸려감':st==='peek'||st==='rise'?'빼꼼':st==='swim'?'헤엄쳐 오는 중':st==='daze'?'어질어질':sleep?'낮잠 자는 중':seized?'커서 압수 중':ink?'먹물 뿜고 숨음':melt?'녹는 중':act?{hop:'동동 뛰는 중',heart:'하트 뿌리는 중',nod:'끄덕끄덕',dance:'춤추는 중',pose:'찰칵',sing:'노래하는 중',spin:'빙그르르',twirl:'핑그르르'}[act.k]:madT>now()?'화남':chew>now()?'밥 먹는 중':window.Radio&&Radio.beat()!=null?'라디오 듣는 중':mood.text;if(n.textContent!==s)n.textContent=s;const r=$('ride');if(r){const l=st==='ride'?'터뜨리기':'방울 타기',q=r.lastElementChild;if(q.textContent!==l)q.textContent=l}}
const setFace=(e,s,x)=>{face=Object.assign({eye:e},x);faceT=now()+s}
const dot=()=>cv.offsetWidth/O.W,pos=e=>{const r=cv.getBoundingClientRect(),d=r.width/O.W;return{x:(e.clientX-r.left)/d,y:(e.clientY-r.top)/d}},rest=()=>{const r=mid.getBoundingClientRect();return{x:r.left+cv.offsetLeft+cv.offsetWidth/2,y:r.top+cv.offsetTop+cv.offsetHeight*.52}}
function wake(q){last=now();if(sleep){sleep=false;zz=[];if(!q){setFace('wide',.7);sv+=3;mark('!')}}}

function grab(p,touch){if(seized||st!=='on'||ink||now()<cool)return;seized={t:now(),touch,x:cl(p.x,6,90),y:cl(p.y,14,66)};near=0;if(!touch)root.classList.add('seized');back.hidden=false}
function release(q){if(!seized)return;seized=null;cool=now()+cfg.cooldown;root.classList.remove('seized');const f=document.activeElement===back;back.hidden=true;if(f)$('pet').focus({preventScroll:true});if(!q)mark('~',1.3)}
back.addEventListener('click',()=>release());addEventListener('keydown',e=>{if(e.key==='Escape'&&seized)release()});addEventListener('blur',()=>release(true));addEventListener('pagehide',()=>release(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)release(true)})
const angry=s=>{madT=Math.max(madT,now()+s);melt=false;rub=0},heart=(x,y)=>puffs.push({k:'h',x,y,a:0}),fizz=(n,y)=>{for(let i=0;i<n;i++)puffs.push({k:'b',x:R()<.5?10+R()*12:73+R()*12,y:(y||58)-R()*8,a:0,r:R()*3|0,v:14+R()*20})}
const inBody=p=>((p.x-48)/27)**2+((p.y-45)/24)**2<1
addEventListener('pointermove',e=>{const p=pos(e),t=now();
 if(down&&e.pointerId===down.id){const X=e.clientX,Y=e.clientY;if(st!=='drag'&&Math.hypot(X-down.x,Y-down.y)>9&&/^(on|float|throw|daze|swim)$/.test(st)&&!ink)lift();down.cx=X;down.cy=Y}
 if(e.pointerType==='touch')return;if(ptr&&!down&&st==='on'&&inBody(p)&&inBody(ptr))rub+=Math.min(12,Math.hypot(p.x-ptr.x,p.y-ptr.y));ptr={...p,t,touch:false};if(p.x>-30&&p.x<126&&p.y>-14&&p.y<84)wake();else if(!sleep)last=t},{passive:true})
root.addEventListener('pointerleave',()=>{ptr=null});addEventListener('scroll',()=>{if(!sleep)last=now()},{passive:true})


function daze(s){if(Math.hypot(px,py)<50){floatHome();return}st='daze';mt=now();dzT=s;const v=Math.hypot(vx,vy);if(v>240){vx*=240/v;vy*=240/v}}
function lift(){release(true);wake(true);food=[];st='drag';melt=false;rub=0;down.gx=down.x-px;down.gy=down.y-py;vx=vy=0;root.classList.add('held');sv-=3;mark('!',.7)}
hit.addEventListener('pointerdown',e=>{if(e.button||st==='sweep'||st==='gone'||st==='up'||st==='rise'||st==='peek'||ink)return;down={id:e.pointerId,x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,t:now(),touch:e.pointerType==='touch'};try{hit.setPointerCapture(e.pointerId)}catch(_){}})
const drop=e=>{if(!down||e.pointerId!==down.id)return;const held=now()-down.t>.45;down=null;root.classList.remove('held');if(st==='drag'){skip=now()+.4;if(calm)settle();else if(Math.hypot(vx,vy)>650){st='throw';mt=now();const k=Math.min(1,2200/Math.hypot(vx,vy));vx*=k;vy*=k;rv=cl(vx*.005,-9,9);thrown=true}else daze(1)}else if(held&&st==='on')skip=now()+.4}
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);hit.addEventListener('contextmenu',e=>e.preventDefault())

function settle(){if(thrown&&!calm)angry(4);thrown=false;st='on';px=py=vx=vy=rot=rv=0;fl=null}
function floatHome(){if(calm){settle();return}st='float';const n=Math.atan2(S(rot),Math.cos(rot)),y0=py,c=y0<-120?y0*.5:-130,len=Math.abs(y0-c)+Math.abs(c)+Math.abs(px)*.4;fl={t:now(),x:px,y:y0,c,r:n,T:cl(len/210,1.2,2.7)}}
function fromTop(){const r=rest();if(r.y<-20||r.y>innerHeight+60){settle();return}px=(R()<.5?-1:1)*Math.min(90,innerWidth*.14);py=-(r.y+cv.offsetHeight*.5);rot=0;floatHome();fl.T=2.7}

const pick=(a,not)=>{a=a.filter(x=>x!==not);return a[R()*a.length|0]}
function swim(){st='swim';const a=Math.atan2(S(rot),Math.cos(rot));rot=a;sw={t:now(),k:now()+.1,p:-1,h:a,b:(R()<.5?-1:1),q:0}}
function come(k){const r=rest(),h=cv.offsetHeight*.5,w=dot()*30;if(r.y<-20||r.y>innerHeight+60){settle();return}
 inn=k||pick(['left','right','top','above','bottom','window','bubble'],inn);rot=vx=vy=0;const t=now(),y=innerHeight*(.38+R()*.34)-r.y;
 if(inn==='above')fromTop();
 else if(inn==='window'){st='rise';mt=t;px=py=0}
 else if(inn==='bubble'){st='ride';mt=t;px=(R()-.5)*innerWidth*.3;py=innerHeight-r.y+h;vy=-200;pk={in:true}}
 else if(inn==='bottom'){px=(R()<.5?-1:1)*innerWidth*(.12+R()*.2);py=innerHeight-r.y+h;swim()}
 else{const D=dot(),s=inn==='left'?-1:1;st='peek';if(inn==='top')pk={t,x0:0,y0:-r.y-w,x1:0,y1:-r.y+D*13,r:PI};else pk={t,x0:(s<0?-r.x:innerWidth-r.x)+s*w,y0:y,x1:(s<0?-r.x:innerWidth-r.x)-s*D*9,y1:y-12,r:-s*.42};if(inn==='top')pk.x0=pk.x1=(R()-.5)*innerWidth*.3;px=pk.x0;py=pk.y0;rot=pk.r}}

function ride(){if(st==='ride'){pop();return}if(st!=='on'||ink)return;release(true);wake(true);if(calm){hearts();return}food=[];st='ride';Sfx.ride();mt=now();vx=0;vy=-60;sv+=5}
function pop(){if(st!=='ride')return;pk=null;Sfx.pop();for(let i=0;i<18;i++){const a=i/18*6.28;puffs.push({k:'d',x:48+Math.cos(a)*38,y:46+S(a)*36,a:0,u:Math.cos(a)*34,w:S(a)*34})}skip=now()+.1;sv+=7;mark('!',.8);st='throw';mt=now()-1.1;vy=90;rv=cl(vx*.01,-2,2)}

function dress(){if(st!=="on")return;wake(true);hat=(hat+1)%O.HATS.length;try{localStorage.setItem('muneo-hat',hat)}catch(e){}sv+=5;if(hat){setFace('happy',1);mark('♪',1.2)}else mark('?',1)}

function pat(p){const t=now();clicks=clicks.filter(c=>t-c<2);clicks.push(t);sv+=calm?0:6.5;if(clicks.length>=6){clicks=[];squirt();return}if(clicks.length>=4){angry(2.6);return}
 if(madT>t){madT+=.5;mark('!',.5);return}
 const ex=lx*3;if(Math.min(Math.abs(p.x-37-ex),Math.abs(p.x-59-ex))<5&&Math.abs(p.y-43-ly*2)<5){setFace('squint',.8,{shake:1});mark('~',1.1);return}
 if(Math.abs(p.x-48)>18&&p.y<37){earT=t+.9;mark('?',1);return}
 if(p.y>55){hopT=t+.5;mark('♪',.9);fizz(4,64);Sfx.land();return}
 setFace('happy',1.3);heart(cl(p.x,20,76),16)}
function squirt(){release(true);angry(3.6);if(calm)return;Sfx.ink();ink={t:now(),d:Array.from({length:46},()=>{const a=R()*6.28,v=12+R()*34;return{x:48,y:44,u:Math.cos(a)*v*1.2,v:Math.sin(a)*v*.75-7,r:1+R()*3.4}})};hid=true}
$('pet').addEventListener('click',()=>{if(st!=='on')return;wake(true);pat({x:48,y:26})})
document.addEventListener('click',e=>{if(e.target.closest('a,button,input,dialog,summary,.code,.radio'))return;const p=pos(e),touch=e.pointerType==='touch',t=now();if(t<skip)return
 if(e.target!==hit){Sea.tap(e.clientX,e.clientY);Sfx.tap();if(st==='on'&&!sleep)ptr={...p,t,touch:true};return}
 if(st==='ride'){pop();return}if(st!=='on'||ink)return;if(sleep){wake();return}last=t
 if(touch&&p.y>59){ptr={...p,t,touch};if(t>=cool){grab(p,true);return}}pat(p)})

function feed(){wake(true);if(food.length>3||st!=='on'||ink)return;if(belly>=6){angry(2.4);sv+=4;return}food.push({x:36+R()*24,y:-6})}
document.addEventListener('page',()=>{for(const[k,f]of[['feed',feed],['ride',ride],['dress',dress]]){const b=$(k);if(b)b.addEventListener('click',f)}status()})
/* ── 구경 반응: 무엇 위에 커서(손가락)가 올라왔는지에 따라 무너가 기분 좋게 반응 ──
   hop 동동 · heart 하트 퐁퐁 · nod 끄덕끄덕 · dance 살랑살랑 · pose 찰칵 반짝 · sing 노래 · spin 데구르르 · twirl 제자리에서 치마 돌리듯 핑그르르 → 어질 */
const FUN=['hop','sing','heart','dance','spin','twirl','pose'],LEN={twirl:3.5,hop:1.68,heart:1.6,nod:1.5,dance:2.4,pose:1.5,sing:3.2,spin:1.0},ON={home:'hop',log:'nod',book:'dance',gallery:'pose'},HOT='#menu a,.next,.print>button,.shell,.face,.radio,#feed,#ride,#dress';let act=null,over=null,lastFun='',beatT=0,beatN=0
const actOk=()=>st==='on'&&!ink&&!seized&&!down&&!food.length&&!melt&&madT<now()&&!calm
function play(k){if(!actOk())return;wake(true);act={k,t:now(),e:now()+LEN[k]};beatT=0;beatN=0;near=0}
function kindOf(n){if(n.matches('.next'))return'heart';if(n.dataset.m)return ON[n.dataset.m]||'hop';if(n.matches('.radio'))return'sing';if(n.id==='dress')return'twirl';if(n.matches('button')&&n.closest('.play'))return'hop';return''}
function look(n){if(!n||n===over)return;over=n;let k=kindOf(n);if(!k){if(act&&now()-act.t<.8)return;k=lastFun=pick(FUN,lastFun)}play(k)}
const hot=e=>e.target.closest&&e.target.closest(HOT)
document.addEventListener('pointerover',e=>{const n=hot(e);if(n){if(n!==over&&!n.matches('#menu a,.next,.radio')&&rest().y<0)Sea.puff(e.clientX,e.clientY,4);look(n)}else over=null})
document.addEventListener('focusin',e=>{const n=hot(e);if(n&&n.matches(':focus-visible'))look(n)})
document.addEventListener('focusout',()=>{over=null});root.addEventListener('pointerleave',()=>{over=null})
$('light').addEventListener('close',()=>{over=null;play(lastFun=pick(FUN,lastFun))})
function acting(t){if(!act)return;if(!actOk()){act=null;return}last=t;const u=t-act.t,k=act.k;
 /* 메뉴 위에 계속 머물면 조금 더 이어서 */
 if(t>act.e){if(over&&over.isConnected&&over.matches('#menu a,.next,.radio')&&u<6)act.e=t+(k==='hop'?.42:k==='spin'?0:.6);if(t>act.e-.01){act=null;sv+=2;return}}
 if(t<beatT)return;const n=beatN++,s=n%2?1:-1;
 if(k==='hop'){beatT=act.t+(n+1)*.42;if(n){sv+=4.6;puffs.push({k:'b',x:48-27,y:66,a:0,r:1,v:16},{k:'b',x:48+25,y:66,a:0,r:1,v:16})}}
 else if(k==='heart'){beatT=t+.15;sv+=1.5;puffs.push({k:'h',x:46+s*(8+R()*20),y:18+R()*8,a:0,v:15+R()*12,u:s*(5+R()*12),c:n%3===1?'R':'r'})}
 else if(k==='sing'){beatT=t+.36;sv+=2.2;puffs.push({k:'n',x:46+s*(24+R()*6),y:22+R()*6,a:0,v:13+R()*5,u:s*3,c:'ywR'[n%3]},{k:'g',x:48-s*(26+R()*8),y:40+R()*8,a:0,r:n%3,v:16+R()*9});if(n%2)Sfx.one()}
 else if(k==='dance'){beatT=act.t+(n+1)*.4;sv+=2;if(n%2)puffs.push({k:'n',x:72,y:20,a:0,v:13,u:4,c:'y'})}
 else if(k==='pose'){beatT=t+.14;const a=R()*6.28;puffs.push({k:'s',x:48+Math.cos(a)*35,y:38+S(a)*26,a:0,v:3})}
 else if(k==='twirl'){beatT=t+.13;if(u<1.6)puffs.push({k:'b',x:48+s*(24+R()*12),y:60+R()*6,a:0,r:R()*3|0,v:9+R()*8,u:s*14});else if(n<90){beatN=99;beatT=t+9;sv+=3;mark('~',1.2)}}
 else if(k==='spin'){beatT=t+.12;puffs.push({k:'b',x:20+R()*56,y:62,a:0,r:R()*3|0,v:18+R()*14})}
 else beatT=t+9}
function hearts(){setFace('happy',1.6);sv+=4;heart(30,20);heart(66,24)}

function dive(fn){last=now();release(true);if(sleep)wake(true);if(calm){fn();return}Flood.run(fn)}
window.Muneo={dive,poke(){last=now();if(sleep)wake(true)},joy(){wake(true);hearts()},_play:k=>play(k),_come:k=>{px=0;st='gone';come(k)},_out:k=>{out=k},get state(){return{st,sleep,seized:!!seized,ink:!!ink,food:food.length,belly,melt,hat,act:act&&act.k,mad:+mad.toFixed(2),inn,out,px:Math.round(px),py:Math.round(py),mood:mood.text}}}
let pt=now(),acc=1,awayC=false
function frame(){requestAnimationFrame(frame);const t=now(),dt=Math.min(.05,t-pt);pt=t;if(document.hidden||$('light').open)return;move(t,dt);const r=cv.getBoundingClientRect(),vis=r.bottom>0&&r.top<innerHeight;if(!vis&&st==='on'&&!ink)return;step(t,dt);acc+=dt;if(acc>=1/24){acc=0;paint(t)}}

function move(t,dt){const F=Flood.dir;
 if(F>0&&st!=='sweep'&&st!=='gone'){const r=rest(),X=r.x+px,Y=r.y+py;if(Flood.surf(X)<Y+24){down=null;root.classList.remove('held');food=[];ink=null;hid=false;melt=false;rub=0;st='sweep';mt=t;thrown=false;madT=0;pk=null;out=pick(['side','up','down','roll'],out);vx=Flood.side*120;vy=-60;rv=1.5*Flood.side;sv+=5;mark('!',.6)}}
 if(st==='sweep'&&out!=='side'){const r=rest(),s=Flood.side,u=t-mt;

  if(out==='up'){vx+=(s*300+S(u*9)*260-vx)*dt*5;vy+=(-1500-vy)*Math.min(1,Math.max(0,u-.22)*dt*9);rv+=(s*3-rv)*dt*3}
  else if(out==='down'){vx=Math.cos(u*8.5)*340*s;vy+=((u<.28?-180:Math.max(1500,innerHeight*2.1))-vy)*dt*4.2;rv+=(s*11-rv)*dt*3}
  else{const a=u*8.2-1.2;vx=s*(u<.72?Math.cos(a)*620+240:Math.max(1500,innerWidth*2.2)*Math.min(1,(u-.6)*2.2));vy=u<.72?S(a)*560+90:vy*.9;rv=s*8.2}
  px+=vx*dt;py+=vy*dt;rot+=rv*dt;const h=cv.offsetWidth*.5;if(r.y+py<-h||r.y+py>innerHeight+h||r.x+px>innerWidth+h||r.x+px<-h||F<0){st='gone';inDue=0}}
 else if(st==='sweep'){vx+=(Flood.side*Math.max(1250,innerWidth*1.9)-vx)*Math.min(1,dt*2.6);const r=rest(),ty=cl(Flood.surf(cl(r.x+px,0,innerWidth))+10,70,innerHeight*.55)-r.y;vy+=((ty-py)*26-vy*7)*dt;px+=vx*dt;py+=vy*dt;rv+=(7.5*Flood.side-rv)*dt*3;rot+=rv*dt;if(r.x+px>innerWidth+cv.offsetWidth*.5||r.x+px<-cv.offsetWidth*.5||F<0){st='gone';inDue=0}}
 else if(st==='gone'){if(F<=0&&Flood.level<.3){if(!inDue)inDue=t+.05+R()*.35;if(t>inDue)come()}}
 else if(st==='peek'&&pk){const u=t-pk.t,k=u<.45?1-Math.pow(1-u/.45,3):u<1.55?1:u<1.8?1-Math.pow((u-1.55)/.25,2):0,tw=u>.6&&u<1.5?S((u-.6)*7)*.10:0;px=pk.x0+(pk.x1-pk.x0)*k;py=pk.y0+(pk.y1-pk.y0)*k;rot=pk.r+tw;if(u>=1.8){rot=pk.r===PI?0:rot;pk=null;if(inn==='top')fromTop();else swim()}}
 else if(st==='swim'&&sw){/* 다리를 오므릴 때만 앞으로 나가고, 사이사이 미끄러지며 방향을 고침 */
  const tx=0,ty=-dot()*6,dx=tx-px,dy=ty-py,D=Math.hypot(dx,dy);if(t>=sw.k&&D>95){sw.q=cl(D*2.3,170,760);sw.p=t;sw.k=t+.50+R()*.26;sw.b=-sw.b;sv-=2.2;if(R()<.7)Sfx.one();const r=rest();Sea.puff(r.x+px-S(rot)*60,r.y+py+Math.cos(rot)*50,2)}
  const go=Math.atan2(dx,-dy),want=go+sw.b*(D>150?.42:.12),df=Math.atan2(S(want-sw.h),Math.cos(want-sw.h)),in_=t-sw.p<.24;sw.h+=cl(df,-1,1)*dt*(in_?6.5:3);if(in_){vx+=S(sw.h)*sw.q*dt*6;vy-=Math.cos(sw.h)*sw.q*dt*6}
  const dr=Math.exp(-dt*(D<130?4.4:2.1));vx*=dr;vy=vy*dr+16*dt;if(D<190){vx+=dx*dt*11;vy+=dy*dt*11}px+=vx*dt;py+=vy*dt;const lim=cl(Math.atan2(S(sw.h),Math.cos(sw.h)),-1.35,1.35)*cl((D-20)/150,0,1);rot+=(lim-rot)*Math.min(1,dt*6);
  if((D<22&&Math.hypot(vx,vy)<220)||t-sw.t>9){sw=null;const a=px,b=py;floatHome();fl.T=.8;fl.c=b*.8}}
 else if(st==='daze'){/* 어질어질: 비틀거리며 조금 가라앉다가, 고개를 털고 정신 차림 */
  const u=t-mt,k=Math.exp(-dt*1.6);vx*=k;vy=vy*k+34*dt;px+=vx*dt;py+=vy*dt;const a=Math.atan2(S(rot),Math.cos(rot)),r=rest(),m=dot()*28;px=cl(px,m-r.x,innerWidth-m-r.x);py=cl(py,m*.8-r.y,innerHeight-m*.8-r.y);
  if(u<dzT)rot+=(S(u*4.2)*.30-a)*Math.min(1,dt*4);else if(u<dzT+.45)rot+=(S(u*38)*.13-a)*Math.min(1,dt*22);else if(u<dzT+.85)rot+=(cl((-px)*.0016,-.4,.4)-a)*Math.min(1,dt*7);else swim()}
 else if(st==='drag'&&down){const tx=down.cx-down.gx,ty=down.cy-down.gy;vx+=((tx-px)*260-vx*24)*dt;vy+=((ty-py)*260-vy*24)*dt;px+=vx*dt;py+=vy*dt;rot+=(cl(vx*.0011,-.75,.75)+S(t*7)*.05-rot)*Math.min(1,dt*9);sq+=cl(-Math.abs(vy)*.00025,-.2,0)*dt*8}
 else if(st==='throw'){const k=Math.exp(-dt*.75);vx*=k;vy=vy*k+260*dt;px+=vx*dt;py+=vy*dt;rot+=rv*dt;rv*=Math.exp(-dt*.8);const r=rest(),m=dot()*28;let b=0;if(r.x+px<m&&vx<0){px=m-r.x;vx*=-.72;b=1}if(r.x+px>innerWidth-m&&vx>0){px=innerWidth-m-r.x;vx*=-.72;b=1}if(r.y+py<m*.8&&vy<0){py=m*.8-r.y;vy*=-.72;b=1}if(r.y+py>innerHeight-m*.8&&vy>0){py=innerHeight-m*.8-r.y;vy*=-.6;b=1}if(b){sv+=6;rv=-rv*.8;fizz(5,50);Sfx.land()}if(t-mt>1.7){if(thrown)daze(1.7);else if(Math.hypot(px,py)<120)floatHome();else swim()}}
 else if(st==='ride'&&pk&&pk.in){const u=t-mt,ty=-dot()*9;vx+=((S(u*2)*26-px)*2.6-vx*2.6)*dt;vy+=((ty-py)*3.2-vy*3)*dt;px+=vx*dt;py+=vy*dt;rot=S(u*2.4)*.2;if(Math.abs(py-ty)<10||u>4)pop()}
 else if(st==='ride'){const u=t-mt,r=rest(),k=cl(u/1.6,0,1),tx=innerWidth*(.5+.30*S(u*.62)*k)-r.x,ty=innerHeight*(.40+.15*S(u*.95+1))-r.y;vx+=((tx-px)*2.6-vx*2.6)*dt;vy+=((ty-py)*2.6-vy*2.6)*dt;px+=vx*dt;py+=vy*dt;rot+=(S(u*1.7)*.16+cl(vx*.0012,-.2,.2)-rot)*dt*4;if(u>10)pop()}
 else if(st==='float'&&fl){const u=cl((t-fl.t)/fl.T,0,1),e=1-Math.pow(1-u,1.35),q=1-e,z=t-fl.t,A=Math.min(1,z*1.4)*Math.pow(1-u,.75);px=fl.x*q*q+S(z*2.9)*44*A;py=fl.y*q*q+2*fl.c*q*e;const m=dot()*30,r=rest();px=cl(px,m-r.x,innerWidth-m-r.x);rot=fl.r*Math.pow(1-u,3)+Math.cos(z*2.9)*.34*A;if(u>=1){settle();sv+=5;blink=t+.12;fizz(7,60);Sfx.land()}}
 const a=st!=='on'&&st!=='up'&&st!=='rise';if(a!==awayC){awayC=a;cv.classList.toggle('away',a);hit.classList.toggle('away',a)}const tr=a?'translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)':'';if(cv.style.transform!==tr){cv.style.transform=tr;hit.style.transform=tr}const v=st==='gone'?'hidden':'';if(cv.style.visibility!==v){cv.style.visibility=v;hit.style.visibility=v}}
function step(t,dt){status();acting(t);if(seized&&t-seized.t>cfg.releaseAfter)release();if(st==='rise'&&t-mt>1.75){st='up';mt=t}if(st==='up'&&t-mt>.34){st='on';over=null;blink=t+.12;sv+=2.4}
 sv+=(-sq*210-sv*13)*dt;sq=cl(sq+sv*dt,-.35,.9)

 rub=Math.max(0,Math.min(170,rub-dt*38));if(st==='on'&&!ink&&!seized&&(rub>95||(down&&t-down.t>.45))){melt=true;last=t}else if(rub<25&&!down)melt=false;if(melt&&t>meltT&&!calm){meltT=t+.38;heart(26+R()*40,20+R()*6)}
 if(!sleep&&!seized&&!ink&&st==='on'&&!food.length&&t-last>cfg.sleepAfter&&!(window.Radio&&Radio.beat()!=null))sleep=true
 flat+=((melt?1.25:0)-flat)*Math.min(1,dt*3);if(belly>0)belly=Math.max(0,belly-dt/14)
 let gx=0,gy=0;if(food.length&&!ink){gx=(food[0].x-48)/26;gy=(food[0].y-34)/26}else if(ptr&&t-ptr.t<(ptr.touch?1.6:6)){gx=(ptr.x-48)/46*(madT>t&&Math.abs(ptr.x-48)>30?-1:1);gy=(ptr.y-36)/40}else if(!calm)gx=.35*Math.sign(S(t*.37))*(S(t*.9)>.2?1:0);const d=Math.max(1,Math.hypot(gx,gy));lx+=(gx/d-lx)*Math.min(1,dt*8);ly+=(gy/d-ly)*Math.min(1,dt*8)
 dizzy+=((st==='drag'||(st==='throw'&&thrown)||(st==='daze'&&t-mt<dzT)?1:0)-dizzy)*Math.min(1,dt*14);mad+=((madT>t&&!sleep?1:0)-mad)*Math.min(1,dt*9);if(mad>.6&&!ptr&&!food.length)lx+=(.8-lx)*dt;

 let to=0;if(food.length&&!ink&&st==='on'){const f=food[0];to=cl(f.x-48,-12,12);for(const q of food)q.y+=26*dt;if(f.y>37){food.shift();chew=t+1.1;belly+=1;setFace('happy',1.9);sv+=3;/* 꼬르륵 */for(let i=0;i<8;i++)burp.push(t+1.0+i*.13+R()*.05);if(belly>=6)angry(2)}}
 else if(ptr&&!act&&!over&&!ptr.touch&&!down&&st==='on'&&!sleep&&!ink&&!seized&&t-ptr.t<3){const D=Math.hypot(ptr.x-48,ptr.y-44);if(D<46&&!inBody(ptr)){if(!near)mark('?',.9);near+=dt;to=cl((ptr.x-48)*.12,-4,4);if(near>.9&&D<42&&t>cool)grab(ptr,false)}else near=0}else near=0
 lean+=(to-lean)*Math.min(1,dt*7);if(chew>t)sq+=S(t*21)*dt*1.5;if(burp.length&&t>burp[0]){burp.shift();const k=burp.length;Sfx.gulp(7-k);puffs.push({k:'g',x:48+(k%2?3:-3)+R()*3,y:46,a:0,r:k%3,v:17+R()*9});sv+=1.1}
 if(ink){const u=t-ink.t;for(const q of ink.d){q.x+=q.u*dt;q.y+=q.v*dt;q.u*=1-dt*1.7;q.v*=1-dt*1.7}if(u>1.9){ink=null;hid=false;st='up';mt=t;fizz(6);Sfx.land()}}
 for(const p of puffs){p.a+=dt;if(p.k==='d'){p.x+=p.u*dt;p.y+=p.w*dt}else{p.y-=(p.v||11)*dt;p.x+=(p.u||0)*dt}}puffs=puffs.filter(p=>p.a<(p.k==='h'?1:p.k==='s'?.55:p.k==='n'?1.5:p.k==='d'?.35:p.k==='g'?2.6:1.5)&&p.y>-6);if(sleep&&t>zt&&!calm){zt=t+1.5;zz.push({x:68,y:24,a:0})}for(const z of zz){z.a+=dt;z.y-=6*dt;z.x+=3*dt}zz=zz.filter(z=>z.a<2.2)}
const HRT=['.r.r.','rrrrr','rrrrr','.rrr.','..r..'],Z=['kkkk','..k.','.k..','kkkk'],EMO={'!':['rrr','rrr','rrr','.r.','...','.r.','.r.'],'?':['.eee.','ee.ee','...ee','..ee.','..e..','.....','..e..'],'♪':['..eee','..e.e','..e.e','..e..','eee..','eee..'],'~':['..b..','..b..','.bbb.','bwbbb','bbbbb','.bbb.']}
function paint(t){const T=calm?0:t,beat=window.Radio?Radio.beat():null;if(t>blink+.13)blink=t+(R()<.2?.2:2+R()*3.4)
 let oy=0,behind=false,swoon=false;const E=x=>x*x*(3-2*x);if(st==='up'){const u=(t-mt)/.34;oy=u<.45?52-(52-11)*E(u/.45):u<.62?11:11*(1-E((u-.62)/.38))-3*S(PI*cl((u-.62)/.38,0,1));behind=u<.93}else if(st==='rise'){const u=t-mt;oy=u<.35?52-40*E(cl(u/.35,0,1)):u<1.45?12+S(u*5)*.8:12+40*E(cl((u-1.45)/.25,0,1));behind=true}else if(hid&&ink){const u=t-ink.t;oy=u<.35?0:52*cl((u-.35)/.18,0,1);behind=u>.35}
 const b=beat!=null&&!calm?Math.pow(Math.abs(Math.cos(beat*PI)),3):0,F=t<faceT&&face?face:null,air=st!=='on'&&st!=='up'&&st!=='rise',o={t:T,oy,behind,hat,rot,mad:dizzy>.3?0:mad,dizzy:calm?0:Math.round(dizzy),orb:st==='ride',sq:sq+b*.12,flat,lx,ly,puff:calm?0:S(T*(sleep?1.2:2.2)),br:calm?0:Math.round(S(T*(sleep?1.2:2))*.8),flap:calm?0:S(T*(sleep?1:3))*(sleep?.2:.7)-flat*.5,lean:lean+(beat!=null&&!calm?Math.cos(beat*PI/2)*1.6:0),shut:sleep||melt||t>blink||!!seized||(F?/happy|squint/.test(F.eye):mood.face==='happy'&&!food.length&&!air&&mad<.4)}
 if(mad>.4){o.shut=t>blink&&!seized?1:0;if(seized)o.shut=true;if(!calm&&!air)o.lean+=S(t*40)*.8*(madT-t>1.6?1:0);o.puff=1.4}
 if(st==='swim'&&sw){const u=t-sw.p,p=u<.24?S(u/.24*PI/2):Math.max(-.6,1-(u-.24)*3.6);o.flap=p*1.7;o.puff=-p*3;o.sq-=p*.17;o.shut=t>blink}else if(st==='daze'){o.flap=S(t*4)*.6;const u=t-mt-dzT;o.shut=u>.05&&u<.42;if(u>.45)o.lx=px>0?-.8:.8}else if(st==='peek'||st==='rise'){const u=t-(pk?pk.t:mt);o.shut=(u>.75&&u<.87)||(u>1.0&&u<1.1);if(st==='rise')o.lx=S(u*4.5);else{o.lx=inn==='left'?.7:inn==='right'?-.7:0}o.flap=S(t*5)*.8}else if(st==='float'){o.flap=S(t*7);o.puff=S(t*3.5)*1.6;o.shut=false;o.ly=.6}else if(st==='sweep'){o.flap=S(t*16);o.puff=S(t*12);o.shut=false}else if(st==='throw'||st==='drag'){o.flap=S(t*(st==='drag'?11:15));o.shut=false}else if(st==='ride'){o.shut=t>blink||S(t*.8)>.55}
 if(t<earT)o.flap=S(t*34);if(F&&F.shake&&!calm)o.lean+=S(t*30)*1.8;if(t<wave&&!calm&&!air)o.oy-=Math.abs(S((wave-t)*7))*4;if(t<hopT&&!calm&&!air)o.oy-=S((hopT-t)/.5*PI)*9
 if(act&&!air){const u=t-act.t,k=act.k,w=S(u*PI/.4);
  if(k==='hop'){o.oy-=Math.abs(S(u*PI/.42))*12;o.flap=Math.abs(S(u*PI/.42))*1.6;o.shut=1}
  else if(k==='heart'){o.shut=1;o.lean+=S(u*9)*1.4;o.flap=S(u*9)}
  else if(k==='nod'){o.ly=.2+S(u*9)*.9;o.oy+=Math.max(0,S(u*9))*2;o.shut=S(u*9)>.2}
  else if(k==='dance'){o.lean+=w*6;o.rot=w*.13;o.oy-=Math.abs(w)*3;o.flap=w*1.5;o.shut=(u*1.25|0)%2===0}
  else if(k==='sing'){o.shut=1;o.lean+=S(u*8.7)*3;o.rot=S(u*8.7)*.09;o.sq+=S(u*17.4)*.07;o.ly=-.5;o.flap=S(u*8.7)*1.2}
  else if(k==='spin'){const q=cl(u/.85,0,1);o.rot=E(q)*2*PI;o.oy-=S(q*PI)*3;o.flap=1.4;o.shut=1}
  else if(k==='twirl'){/* 살짝 반대로 감았다가 세 바퀴 반짝 돌고, 비틀비틀 어질, 고개 털고 원래대로 */
   if(u<.22){o.turn=-.55*S(u/.22*PI/2);o.sq+=.10*u/.22;o.lx=0}
   else if(u<1.85){const q=(u-.22)/1.63,e=1-Math.pow(1-q,2.1),v=S(Math.min(1,q*1.5+.12)*PI*.5)*(1-q*q);o.turn=-.55+(6*PI+.55)*e;o.lx=0;o.flap=.3+v*1.7;o.sq+=v*.46;o.puff=v*2.6;o.oy-=v*4;o.shut=0}
   else if(u<3.05){const q=(u-1.85)/1.2,a=1-q*.55;o.dizzy=1;o.mad=0;o.shut=0;o.lx=0;o.rot=S(q*11)*.19*a;o.lean+=S(q*11)*5*a;o.flap=S(q*8)*.6;swoon=true}
   else{o.lean+=S(u*42)*1.8;o.shut=1}}
  else if(k==='pose'){const q=Math.min(1,u*6);o.rot=.16*q;o.lean+=3*q;o.flap=1.2;o.shut=u>.25&&u<1.15}}
 O.draw(o)
 o.after=px=>{const art=(a,x,y,m)=>a.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')px(x+i,y+j,m||c)}))
  for(const f of food)art(O.SHRIMP,f.x-4,f.y);if(mad>.5&&!air&&!ink){if((t*3|0)%4)art(O.ANGRY,70,12);if(!calm)for(const s of[-1,1]){const u=(t*1.5+(s>0?.5:0))%1;art(['.w.','www','.w.'],47+s*(27+u*8),25-u*9)}}
  else if(emo&&t<emo.e&&!ink&&st!=='ride')art(EMO[emo.k],70+(emo.k==='♪'?S(t*8)*1.5:0),12-Math.min(3,(t-emo.t)*16))
  if(seized){const k=cl((t-seized.t-.1)/.32,0,1),q=k*k*(3-2*k),a=seized.touch?O.HEART:O.CUR,X=seized.x+(44-seized.x)*q,Y=seized.y+(LEDGE-a.length+3-seized.y)*q-9*S(PI*k)+(k>=1&&!calm?S(t*8)*.9:0);art(a,X,Y)}

  if((dizzy>.5||swoon)&&!calm){const cx=48+S(rot)*27,cy=44-Math.cos(rot)*27;for(let i=0;i<4;i++){const a=t*5.2+i*PI/2,x=cx+Math.cos(a)*21,y=cy+S(a)*5.5,u=S(a)<0,m=i&1?['..O..','.OwO.','OwwwO','.OwO.','..O..']:['...O...','..OyO..','OOyyyOO','OyyyyyO','.OyyyO.','OyyOyyO','.OO.OO.'];m.forEach((r,j)=>[...r].forEach((c,q)=>{if(c!=='.')px(x-3+q,y-3+j,c,u)}))}}
  for(const p of puffs){if(p.k==='h')art(HRT,p.x,p.y,p.c||'r');else if(p.k==='n')art(EMO['♪'],p.x+S(p.a*6)*1.5,p.y,p.c);else if(p.k==='s')art(p.a>.14&&p.a<.4?['..w..','..w..','wwyww','..w..','..w..']:['.....','..w..','.wyw.','..w..','.....'],p.x-2,p.y-2);else if(p.k==='g'){const x=p.x+S(p.a*7+p.r)*2.2,y=p.y;if(p.r===2)art(['.www.','wbbbw','wbw.w','wb..w','.www.'],x-2,y);else if(p.r)art(['.ww.','wb.w','w..w','.ww.'],x-1,y);else art(['ww','ww'],x,y)}else if(p.k==='d'){px(p.x,p.y,'w');px(p.x+1,p.y,'w');px(p.x,p.y+1,'w')}else{const x=p.x+S(t*7+p.x)*1.2,y=p.y;if(p.r){art(['.ww.','w..w','w..w','.ww.'],x,y)}else px(x,y,'w')}}
  for(const z of zz)art(Z,z.x+S(z.a*3),z.y,'e')
  if(ink){const u=t-ink.t,h=cl((u-.9)/.9,0,1);for(const q of ink.d){const r=q.r*(1+u*1.1);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r){const X=q.x+i|0,Y=q.y+j|0;if(((X*3+Y*5)%8)/8>=h)px(X,Y,i+j<-r*.6?'I':'i')}}}}
 O.put(g,o)}
status();frame()
})();
