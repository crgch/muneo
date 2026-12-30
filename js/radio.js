
(function(){
var c=CONTENT.radio||{},tr=(c.tracks||[]).filter(function(t){return t&&t.src}),el=document.getElementById('radio'),au=new Audio(),i=0,has=tr.length>0;
au.preload='none';au.volume=c.volume==null?.5:c.volume;au.loop=tr.length<2;
el.className='radio'+(tr.length>1?' multi':'');
el.innerHTML='<div class="song"></div><button class="sk" data-a="prev" type="button" aria-label="이전 곡">'+icon('prev')+'</button><button data-a="play" type="button">'+icon('play')+'</button><button class="sk" data-a="next" type="button" aria-label="다음 곡">'+icon('next')+'</button><button data-a="mute" type="button">'+icon('sound')+'</button><input type="range" min="0" max="100" aria-label="음량">';
try{au.muted=localStorage.getItem('muneo-mute')==='1'}catch(e){}
var B=function(a){return el.querySelector('[data-a='+a+']')},vol=el.querySelector('input'),song=el.querySelector('.song');
vol.value=au.volume*100;
function ui(msg){var on=!au.paused;B('play').innerHTML=icon(on?'pause':'play');B('play').setAttribute('aria-label',on?'일시정지':'재생');B('mute').innerHTML=icon(au.muted||!au.volume?'mute':'sound');B('mute').setAttribute('aria-label',au.muted?'소리 켜기':'음소거');song.textContent='♪ '+(msg||(has?tr[i].title||'제목 없는 곡':'수중 라디오 · 음원 준비 중'))}
function load(n,go){i=(n+tr.length)%tr.length;au.src=tr[i].src;ui();if(go)play()}
var awaiting=false;
function stopAuto(){awaiting=false;document.removeEventListener('click',onGesture,true);document.removeEventListener('keydown',onGesture,true)}
function onGesture(e){if(!awaiting||el.contains(e.target)||(e.type==='keydown'&&['Escape','Tab'].indexOf(e.key)>=0))return;stopAuto();if(au.paused)play(true)}
function waitAuto(){if(awaiting)return;awaiting=true;document.addEventListener('click',onGesture,true);document.addEventListener('keydown',onGesture,true)}
function play(auto){var p=au.play();if(p)p.then(stopAuto).catch(function(e){if(e.name==='NotAllowedError'){ui((tr[i].title||'수중 라디오')+' · 화면을 누르면 재생');if(auto)waitAuto()}else if(e.name!=='AbortError')ui('곡을 열 수 없어요')})}
if(!has)el.querySelectorAll('button:not([data-a=mute])').forEach(function(b){b.disabled=true});else load(0);
el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var a=b.dataset.a;if(a==='play'){stopAuto();au.paused?play(false):au.pause()}if(a==='mute'){au.muted=!au.muted;keep();ui()}if(a==='next')load(i+1,!au.paused);if(a==='prev')load(i-1,!au.paused)});
vol.addEventListener('input',function(){au.volume=vol.value/100;au.muted=false;keep();ui()});
function keep(){try{localStorage.setItem('muneo-mute',au.muted?'1':'0')}catch(e){}}
au.addEventListener('play',function(){stopAuto();ui();if(window.Muneo)Muneo.poke()});au.addEventListener('pause',function(){ui()});au.addEventListener('ended',function(){if(tr.length>1)load(i+1,true)});

window.Radio={level:function(){return au.muted?0:+vol.value/100},beat:function(){return has&&!au.paused?au.currentTime*(tr[i].bpm||92)/60:null}};
ui();if(has)play(true);
})();
