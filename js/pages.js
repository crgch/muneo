
(function(){
var D=CONTENT,$=function(s){return document.getElementById(s)},view=$('view');
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var on=function(a){return(a||[]).filter(function(x){return x&&x.public!==false})},enc=encodeURIComponent;
var link=function(u){return /^(https?:\/\/|\.{0,2}\/|[\w-]+\.html)/i.test(u||'')?u:''};
var per,box,pic,gift,kind='전체',tag='전체';
function syncLists(){per=on(D.personas).reverse();box=on(D.prompts).filter(function(t){return t.prompt});pic=on(D.gallery).filter(function(g){return g.src});gift=on(D.gifts).filter(function(g){return g.src})}
syncLists();
var empty=function(i){return '<div class="empty">'+icon(i)+'<p>아직 건져 올린 것이 없습니다.</p></div>'},up='<a class="up" href="#" data-top>↑ 수면으로 올라가기</a>';
var img=function(s,a,x){return '<img loading="lazy" decoding="async" src="'+E(s)+'" alt="'+E(a||'')+'"'+(x||'')+'>'};
document.title=D.site.name;$('foot').innerHTML=D.site.footer?'<span>'+E(D.site.footer)+'</span>':'';$('winHome').innerHTML=icon('x') ;
var M=[['home','home','홈'],['log','octo','무너 관찰일지'],['book','shell','페소 도감'],['gallery','gallery','갤러리']],T=function(t){return '<h1 class="ttl">'+t+'</h1>'},chips=function(a,cur,key){return a.length>2?'<div class="tabs">'+a.map(function(k){return '<button class="tab" type="button" aria-pressed="'+(k===cur)+'" data-'+key+'="'+E(k)+'">'+E(k)+'</button>'}).join('')+'</div>':''},uniq=function(a){return a.filter(function(k,i){return k&&a.indexOf(k)===i})};
$('menu').innerHTML=M.map(function(m,i){return '<a class="b'+[2,1,3,4][i]+'" href="#'+m[0]+'" data-m="'+m[0]+'"><i>'+bubbleSvg()+icon(m[1],'in')+'</i><span>'+m[2].replace(/^(무너의?) /,'$1<br> ')+'</span></a>'}).join('');
(function(){var f=D.friend||{},u=link(f.url),home=link(f.homeUrl),b=$('friend'),q=$('ask'),n=E(f.title||'민트');if(!u&&!home)return;b.innerHTML=icon('clover','mint-in')+'<span>'+n+'</span>';b.hidden=false;
 q.innerHTML='<div class="askb"><b>'+n+'</b><button class="askx" type="button" data-no aria-label="닫기">'+icon('x')+'</button></div><div class="aski">'+icon('clover')+'<p id="askT">'+E(f.ask||'보러 갈래?')+'</p><div class="askr">'+(u?'<a class="btn sub" target="_blank" rel="noopener noreferrer" href="'+E(u)+'">X</a>':'')+(home?'<a class="btn mint" target="_blank" rel="noopener noreferrer" href="'+E(home)+'">민트네집</a>':'')+'</div></div>';
 b.addEventListener('click',function(){q.showModal();window.Sfx&&Sfx.tap()});q.addEventListener('click',function(e){if(e.target===q||e.target.closest('[data-no]'))q.close();else if(e.target.closest('a'))setTimeout(function(){q.close()},0)})})();
function card(t){return '<details class="item"><summary>'+icon('pearl')+'<span><b>'+E(t.title)+'</b><small>'+[t.kind,t.model].filter(Boolean).map(E).join(' · ')+'</small></span></summary><div class="in">'+(t.image?img(t.image,t.title+' 미리보기'):'')+code(t.prompt,t.terms,'p:'+t.id)+'</div></details>'}
function code(x,terms,key){return '<div class="code" tabindex="0" aria-label="프롬프트 전문">'+E(x)+'</div>'+(terms?'<p class="terms">사용 조건: '+E(terms)+'</p>':'')+'<button class="btn" type="button" data-copy="'+E(key)+'">복사하기</button>'}
var V={
home:function(){var w=D.site.welcome||[];return '<div class="hello"><h1>'+E(D.site.line)+'</h1>'+(w.length?'<p class="wel">'+E(w[Math.random()*w.length|0])+'</p>':'')+'</div><div class="now px"><div><b>지금 무너는</b><span id="now"></span></div><div class="play"><button class="btn sub" type="button" id="feed">'+icon('shrimp')+'<span>밥 주기</span></button><button class="btn sub" type="button" id="ride">'+icon('bub')+'<span>방울 타기</span></button><button class="btn sub" type="button" id="dress">'+icon('bow')+'<span>꾸미기</span></button></div></div><p class="tip">무너를 들어 올리거나 문질러 보세요.</p>'},
log:function(){return T('무너 관찰일지')+Log.boxes(D.log.html||Log.from(D.log))},
book:function(id){var k=per.findIndex(function(p){return p.id===id}),no=function(i){return 'No.'+String(i+1).padStart(3,'0')};
 if(k<0){if(!per.length&&!box.length)return T('페소 도감')+empty('shell');var K=['전체'].concat(per.length?['페소']:[],uniq(box.map(function(t){return t.kind})));if(K.indexOf(kind)<0)kind='전체';var a=kind==='전체'||kind==='페소',b=box.filter(function(t){return kind==='전체'||t.kind===kind});
  return T('페소 도감')+chips(K,kind,'kind')+(a&&per.length?'<div class="shells">'+per.map(function(p,i){return '<a class="shell" href="#book/'+enc(p.id)+'">'+(p.image?img(p.image):'')+'<div><small>'+no(i)+'</small><b>'+E(p.name)+'</b>'+E(p.line)+'</div></a>'}).join('')+'</div>':'')+(b.length&&kind!=='페소'?(a&&per.length?'<h2 class="subh">같이 쓰는 프롬프트</h2>':'')+b.map(card).join(''):'')}
 var p=per[k],n=per.length,go=function(d){return '#book/'+enc(per[(k+d+n)%n].id)},sec=function(t,x){return x?'<h3>'+t+'</h3><div class="tx">'+E(x)+'</div>':''};
 return '<div class="who">'+(p.image?'<button class="face px" type="button" data-face aria-label="'+E(p.name)+' 그림 크게 보기">'+img(p.image,p.name)+'</button>':'')+'<div><span class="p">'+no(k)+'</span><h1 class="nm">'+E(p.name)+'</h1>'+(p.line?'<p>'+E(p.line)+'</p>':'')+sec('외형',p.looks)+sec('성격 · 설정',p.about)+on(p.variants).map(function(v){return sec(E(v.world),v.text)+(v.image?img(v.image,p.name+' '+v.world,' style="max-width:200px;height:auto"'):'')}).join('')+(p.prompt?'<h3>외형 프롬프트'+(p.model?' ('+E(p.model)+')':'')+'</h3>'+code(p.prompt,p.terms,'look'):'')+(p.chatSetting?'<h3>AI챗용 설정</h3>'+code(p.chatSetting,'','chat'):'')+'</div></div><div class="turn">'+(n>1?'<a class="btn sub" href="'+go(-1)+'">← 이전</a>':'<i></i>')+'<a class="btn" href="#book">도감 목록</a>'+(n>1?'<a class="btn sub" href="'+go(1)+'">다음 →</a>':'<i></i>')+'</div>'},
gallery:function(section){var isGift=section==='gifts',tabs='<div class="tabs gallery-section" role="group" aria-label="갤러리 메뉴"><button class="tab" type="button" data-section="gallery" aria-pressed="'+!isGift+'">갤러리</button><button class="tab" type="button" data-section="gifts" aria-pressed="'+isGift+'">무너의 자랑함</button></div>';
 if(isGift)return T('갤러리')+tabs+(gift.length?prints(gift,'gift')+up:empty('gift'));
 if(!pic.length)return T('갤러리')+tabs+empty('gallery');var K=['전체'].concat(uniq(pic.map(function(g){return g.tag})));if(K.indexOf(tag)<0)tag='전체';return T('갤러리')+tabs+chips(K,tag,'tag')+prints(pic.filter(function(g){return tag==='전체'||g.tag===tag}),'')+up}};

var shown=[];
function prints(a,pin){shown=a;return '<div class="prints">'+a.map(function(x,i){var u=link(x.link);return '<div class="print">'+(pin&&i%3===0?icon(pin,'pin'):'')+'<button type="button" data-pic="'+i+'" aria-label="'+E(x.alt||x.comment||(i+1)+'번째 그림')+' 크게 보기">'+img(x.src)+'</button>'+(x.comment||x.from||x.date||u?'<div class="cap">'+E(x.comment)+(x.from||x.date?'<small>'+[x.from?'from. '+E(x.from):'',E(x.date)].filter(Boolean).join(' · ')+'</small>':'')+(u?'<a href="'+E(u)+'" target="_blank" rel="noopener">트윗 보기</a>':'')+'</div>':'')+'</div>'}).join('')+'</div>'}

var cur='';
function where(){var h=location.hash.slice(1).split('/'),id='';if(h[0]==='gift')return{k:'gallery',id:'gifts'};h[0]={box:'book',love:'gallery'}[h[0]]||h[0];try{id=decodeURIComponent(h[1]||'')}catch(e){}return{k:V[h[0]]?h[0]:'home',id:id}}
function render(first){var w=where(),m=M.filter(function(x){return x[0]===w.k})[0],same=w.k===cur;cur=w.k;document.body.classList.toggle('home',w.k==='home');document.title=(w.k==='gallery'&&w.id==='gifts'?'무너의 자랑함 · ':m&&w.k!=='home'?m[2]+' · ':'')+D.site.name;view.innerHTML=V[w.k](w.id);
 document.querySelectorAll('#menu a').forEach(function(a){a.dataset.m===w.k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});document.dispatchEvent(new CustomEvent('page',{detail:w}));
 if(!first){var y=$('main').getBoundingClientRect().top;if(same){if(y<0)scrollBy(0,y-8)}else if(y<0)scrollTo(0,Math.max(0,scrollY+y-200));$('main').focus({preventScroll:true})}
}
addEventListener('hashchange',function(){if(location.hash==='#main')return;if(window.Muneo&&where().k!==cur)Muneo.dive(render);else render()});

var tt;function toast(t){var o=$('toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){o.classList.remove('on')},2000)}
function copy(t){var old=function(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok?Promise.resolve():Promise.reject()};return navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t).catch(old):old()}
view.addEventListener('click',function(e){var t=e.target.closest('[data-copy],[data-kind],[data-tag],[data-section],[data-pic],[data-face],[data-top]');if(!t)return;var d=t.dataset,again=function(k,v){view.innerHTML=V[cur]('');view.querySelectorAll('[data-'+k+']').forEach(function(b){if(b.dataset[k]===v)b.focus({preventScroll:true})})};
 if('section' in d){location.hash=d.section==='gifts'?'gallery/gifts':'gallery';return}
 if('top' in d){e.preventDefault();scrollTo(0,0);return}
 var p=per.filter(function(x){return x.id===where().id})[0];
 if('copy' in d){copy(d.copy==='look'?p.prompt:d.copy==='chat'?p.chatSetting:box.filter(function(x){return 'p:'+x.id===d.copy})[0].prompt).then(function(){toast(D.octopus.copied||'복사했어요');t.textContent='복사 완료!';setTimeout(function(){t.textContent='복사하기'},1600);window.Muneo&&Muneo.joy()},function(){toast('복사가 안 됐어요. 글을 길게 눌러 전체 선택한 뒤 복사해 주세요')});return}
 if('kind' in d){kind=d.kind;again('kind',kind)}else if('tag' in d){tag=d.tag;again('tag',tag)}
 else if('pic' in d)show(shown,+d.pic,t);else if('face' in d)show([{src:p.image,alt:p.name}],0,t)});

var L=$('light'),set=[],at=0,from;
L.innerHTML='<figure><div class="fr"><img alt=""></div><figcaption></figcaption></figure><span class="ct"></span><button class="btn sub pv" type="button" aria-label="이전 그림">'+icon('l')+'</button><button class="btn sub nx" type="button" aria-label="다음 그림">'+icon('rr')+'</button><button class="btn cl" type="button" aria-label="닫기">'+icon('x')+'</button>';
function paint(){var g=set[at],i=L.querySelector('img');i.src=g.src;i.alt=g.alt||g.comment||'그림';L.querySelector('figcaption').innerHTML=E(g.comment)+(g.from||g.date?'<small>'+[g.from?'from. '+E(g.from):'',E(g.date)].filter(Boolean).join(' · ')+'</small>':'');L.querySelector('.ct').textContent=set.length>1?at+1+' / '+set.length:'';['pv','nx'].forEach(function(k){L.querySelector('.'+k).style.display=set.length<2?'none':''})}
function show(a,i,el){set=a;at=i;from=el;paint();L.showModal();document.documentElement.style.overflow='hidden'}
function mv(d){if(set.length>1){at=(at+d+set.length)%set.length;paint()}}
L.addEventListener('close',function(){document.documentElement.style.overflow='';from&&from.isConnected&&from.focus({preventScroll:true})});
L.addEventListener('click',function(e){if(e.target.closest('.pv'))mv(-1);else if(e.target.closest('.nx'))mv(1);else if(e.target.closest('.cl')||!e.target.closest('img,figcaption'))L.close()});
L.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)});
var sx=null,sy;L.addEventListener('touchstart',function(e){sx=e.touches.length===1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});L.addEventListener('touchend',function(e){if(sx==null)return;var t=e.changedTouches[0],dx=t.clientX-sx;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-sy)*1.4)mv(dx<0?1:-1)});
document.addEventListener('muneo-data',function(){syncLists();if(cur)render(true)});
window.PAGE=function(){return cur};addEventListener('DOMContentLoaded',function(){render(true);window.refreshMuneoData&&window.refreshMuneoData()});
})();
