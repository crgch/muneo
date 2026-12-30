
(function(){
'use strict'
var OK={P:1,BR:1,B:1,STRONG:1,I:1,EM:1,U:1,S:1,STRIKE:1,H2:1,UL:1,OL:1,LI:1,TABLE:1,TBODY:1,TR:1,TH:1,TD:1,IMG:1,A:1,FONT:1,DIV:1},BL={P:1,H2:1,UL:1,OL:1,TABLE:1,DIV:1};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function copy(from,to,edit){[].forEach.call(from.childNodes,function(n){if(n.nodeType===3){to.append(n.nodeValue);return}if(n.nodeType!==1)return;var t=n.tagName;if(/^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT|SVG|MATH|TITLE)$/i.test(t))return;if(/^H[13-6]$/.test(t))t='H2';if(!OK[t]){copy(n,to,edit);return}
 if(t==='DIV'){if([].some.call(n.children,function(c){return BL[c.tagName]})){copy(n,to,edit);return}t='P'}
 var e=document.createElement(t.toLowerCase()),al=(n.style&&n.style.textAlign)||n.getAttribute('align')||(n.classList.contains('c')?'center':'');
 if(al==='center')edit?e.style.textAlign='center':e.className='c';
 if(t==='IMG'){var p=n.getAttribute('data-p')||n.getAttribute('src')||'';if(!/^(data\/img|assets)\/[\w.\/-]+$/.test(p)||p.indexOf('..')>=0)return;e.setAttribute('src',p);e.setAttribute('alt',n.getAttribute('alt')||'');to.append(e);return}
 if(t==='A'){var u=n.getAttribute('href')||'';if(!/^https?:\/\//i.test(u)){copy(n,to,edit);return}e.href=u;e.target='_blank';e.rel='noopener noreferrer'}
 if(t==='FONT'){var c=n.getAttribute('color')||'';if(!/^#[0-9a-f]{6}$/i.test(c)){copy(n,to,edit);return}e.setAttribute('color',c)}
 copy(n,e,edit);if(t==='P'&&!e.childNodes.length)return;to.append(e)})}
function clean(html,edit){var d=new DOMParser().parseFromString('<body>'+(html||''),'text/html'),o=document.createElement('div');copy(d.body,o,edit);return o}

function from(l){var li=function(a){return(a||[]).filter(Boolean)},has=function(m){return(m.text||'').trim()||li(m.list).length},m=li(l.more),br=function(t){return esc((t||'').trim()).replace(/\n/g,'<br>')},no=m.filter(function(x){return !has(x)});
 return(l.image?'<p><img src="'+esc(l.image)+'"></p>':'')+'<p>'+br(l.hello)+'</p><h2>해양생물 관찰 보고서</h2><table><tbody>'+li(l.report).map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+(r[0]==='학명'?'<i>'+esc(r[1])+'</i>':esc(r[1]))+'</td></tr>'}).join('')+'</tbody></table>'+m.filter(has).map(function(x){return '<h2>'+esc(x.title)+'</h2>'+(x.text?'<p>'+br(x.text)+'</p>':'')+(li(x.list).length?'<ul>'+li(x.list).map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul>':'')}).join('')+(no.length?'<h2>아직 조사 중</h2><p>'+no.map(function(x){return esc(x.title)}).join(' / ')+'</p>':'')}

function boxes(html){var o=clean(html),r=document.createElement('div'),s=null,st=false;[].slice.call(o.childNodes).forEach(function(n){if(n.tagName==='H2'&&!n.textContent.trim())return;if(!s||n.tagName==='H2'){if(!s&&n.nodeType===3&&!n.nodeValue.trim())return;s=document.createElement('section');s.className='box rich';r.append(s)}s.append(n);if(n.tagName==='TABLE'){n.className='rep';if(!st){st=true;s.classList.add('paper');var k=document.createElement('span');k.className='stamp';k.setAttribute('aria-hidden','true');k.textContent='관찰 완료';s.append(k)}}});r.querySelectorAll('img').forEach(function(i){i.loading='lazy'});return r.innerHTML}
window.Log={clean:clean,from:from,boxes:boxes};
})();
