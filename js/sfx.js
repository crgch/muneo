
(function(){
'use strict'
const R=Math.random,AC=window.AudioContext||window.webkitAudioContext;let c=null,out,nz,busy=0
function wake(){if(!AC)return;try{if(!c){c=new AC();out=c.createGain();const f=c.createBiquadFilter(),k=c.createDynamicsCompressor();f.type='lowpass';f.frequency.value=3200;out.connect(f);f.connect(k);k.connect(c.destination);nz=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nz.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(R()*2-1))/1.02;d[i]=b*3.5}}if(c.state!=='running')c.resume()}catch(e){c=null}}
for(const k of['pointerdown','pointerup','touchend','keydown','click'])addEventListener(k,wake,{passive:true,capture:true})
document.addEventListener('visibilitychange',()=>{if(c&&document.hidden)c.suspend()})
const on=()=>{if(!c||document.hidden||c.state==='closed')return false;const v=Radio.level();if(!v)return false;out.gain.value=v*1.5;return true}

function blip(f,v,at,len){const t=c.currentTime+(at||0),o=c.createOscillator(),g=c.createGain(),L=len||.07+R()*.06;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(1.7+R()*.7),t+L);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+L);o.connect(g);g.connect(out);o.start(t);o.stop(t+L+.02)}

function bubbles(n,s,lo,hi,v){if(!on())return;for(let i=0;i<n;i++)blip(lo+(hi-lo)*R()*R(),(v||.14)*(.45+R()*.55),R()*s)}
const S={
 one(){if(on())blip(420+R()*420,.11)},
 tap(){if(!on())return;blip(330,.16,0,.09);bubbles(4,.34,480,1100,.10)},
 pop(){if(!on())return;blip(620,.26,0,.05);bubbles(6,.25,700,1500,.10)},
 land(){bubbles(5,.35,380,900,.11)},
 ride(){if(!on())return;[260,330,420,540].forEach((f,i)=>blip(f,.15,i*.07,.12))},
 ink(){if(!on())return;blip(110,.34,0,.22);bubbles(12,.7,180,520,.14)},

 gulp(i){if(on())blip(210+i*42+R()*40,.20,0,.10)},

 flood(){if(!on()||c.currentTime<busy)return;const t=c.currentTime;busy=t+.9;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nz;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(1100,t+.65);f.frequency.linearRampToValueAtTime(240,t+2.1);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.30,t+.55);g.gain.linearRampToValueAtTime(.16,t+1.1);g.gain.linearRampToValueAtTime(.0001,t+2.2);s.connect(f);f.connect(g);g.connect(out);s.start(t,R());s.stop(t+2.3);for(let i=0;i<34;i++){const u=Math.pow(R(),.8)*1.9;blip(230+R()*R()*900,.13*(.4+R()*.6)*(u<1.2?1:.6),u)}}}
window.Sfx=S;window._sfx=()=>c&&c.state
})();
