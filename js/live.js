(function(){
var keys=['personas','prompts','gallery','gifts'],base={},log=CONTENT.log,last=null,version=-1,pending=null;
keys.forEach(function(k){base[k]=(CONTENT[k]||[]).slice()});
function apply(m,notify){if(!m||typeof m!=='object'||!keys.every(function(k){return Array.isArray(m[k])}))return;
 var v=Number(m.v)||0,sig=JSON.stringify(m);if(v<version||sig===last)return;
 version=v;last=sig;keys.forEach(function(k){CONTENT[k]=m[k].concat(base[k])});CONTENT.log=m.log&&m.log.html?{html:String(m.log.html)}:log;
 if(notify)document.dispatchEvent(new Event('muneo-data'));
}
apply(window.MY,false);
window.refreshMuneoData=function(){if(pending)return pending;pending=fetch('data/my.js?'+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw Error('data');return r.text()}).then(function(t){var m=/^\s*window\.MY\s*=\s*([\s\S]*?)\s*;?\s*$/.exec(t);if(!m)return;apply(JSON.parse(m[1]),true)}).catch(function(){}).finally(function(){pending=null});return pending};
addEventListener('hashchange',window.refreshMuneoData);
addEventListener('focus',window.refreshMuneoData);
document.addEventListener('visibilitychange',function(){if(!document.hidden)window.refreshMuneoData()});
setInterval(function(){if(!document.hidden)window.refreshMuneoData()},60000);
})();
