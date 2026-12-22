(function(){
var K='usul-al-iman',U='usul-al-iman-ui',root=document.documentElement,page=document.body.dataset.p;
function load(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var s,ui=load(U);
function read(){s=load(K);s.lu=s.lu||{};s.pos=s.pos||{};if(!s.marks){s.marks=[];if(s.bm){s.marks.push({p:s.bm.p,y:s.bm.y,t:s.bm.t,x:'',pc:0,d:Date.now()})}}delete s.bm;
 for(var k in s.pos){if(typeof s.pos[k]!=='object')delete s.pos[k]}}
read();
var side=$('#side'),veil=$('#veil'),art=$('article'),isChapter=page!=='index';
var links=$$('#toc a[data-c]'),titles={};links.forEach(function(a){titles[a.dataset.p]=a.querySelector('.tt').textContent});
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},2000)}
/* thème et taille */
var mq=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){var m=ui.theme||'auto',d=m==='dark'||(m==='auto'&&mq.matches);root.dataset.theme=d?'dark':'light';
 var meta=$('meta[name=theme-color]');meta.content=d?'#0d1117':'#1c3557';
 $$('[data-theme-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.themeSet===m)})}
function setTheme(m){ui.theme=m;save(U,ui);applyTheme()}
$('#theme').onclick=function(){setTheme(root.dataset.theme==='dark'?'light':'dark')};
$$('[data-theme-set]').forEach(function(b){b.onclick=function(){setTheme(b.dataset.themeSet)}});
if(mq.addEventListener)mq.addEventListener('change',applyTheme);
$$('[data-size]').forEach(function(b){b.onclick=function(){var z=Math.min(1.4,Math.max(.85,(+ui.size||1)+0.075*b.dataset.size));ui.size=Math.round(z*1000)/1000;save(U,ui);root.style.setProperty('--zoom',ui.size);toast('Texte : '+Math.round(ui.size*100)+' %')}});
applyTheme();
/* onglets et tiroir */
function tab(n){ui.tab=n;save(U,ui);$$('[data-tab]').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab===n)});['toc','bm','pg'].forEach(function(x){$('#p-'+x).hidden=x!==n})}
function drawer(o){side.classList.toggle('open',o);veil.classList.toggle('on',o)}
$$('[data-tab]').forEach(function(b){b.onclick=function(){tab(b.dataset.tab)}});
$$('[data-open]').forEach(function(b){b.onclick=function(){tab(b.dataset.open);drawer(true)}});
$('#menu').onclick=function(){drawer(true)};veil.onclick=function(){drawer(false)};
addEventListener('keydown',function(e){if(e.key==='Escape'){drawer(false);$('#pop').style.display='none'}});
tab(ui.tab||'toc');
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[̀-ͯʿ’']/g,'')}
$('#search').oninput=function(){var q=norm(this.value);$$('#toc a').forEach(function(a){a.hidden=q&&norm(a.textContent).indexOf(q)<0});$$('#toc .grp').forEach(function(g){g.hidden=!!q})};
/* position */
function blocks(){var o=[];[].slice.call(art.children).forEach(function(e){if(e.matches('.matn'))o.push.apply(o,[].slice.call(e.children).filter(function(c){return !c.matches('.lab')}));else o.push(e)});return o.filter(function(e){return e.offsetParent&&!e.matches('.bar')})}
function excerpt(i){var b=blocks(),j=i;for(;j<b.length;j++){if(b[j].matches('.ar,.num'))continue;var c=b[j].cloneNode(true);[].forEach.call(c.querySelectorAll('.ar,td.m,.ref,sup,[lang=ar]'),function(x){x.remove()});var t=c.textContent.replace(/\s+/g,' ').trim();if(t)return t.length>90?t.slice(0,90).replace(/\s\S*$/,'')+'…':t}return ''}
function here(){var b=blocks(),i=0;for(;i<b.length-1;i++){if(b[i].getBoundingClientRect().bottom>90)break}return{i:i,e:b[i]}}
function ratio(){var m=root.scrollHeight-innerHeight;return m>0?Math.min(1,Math.max(0,scrollY/m)):1}
function goTo(i,flash){var e=blocks()[i];if(!e)return;scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-76));if(flash){e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}}
/* marque-pages */
$$('[data-add]').forEach(function(b){b.onclick=function(){if(!isChapter){toast('Ouvrez un chapitre pour le marquer');return}read();var h=here();
 var x=excerpt(h.i);
 if(s.marks.some(function(m){return m.p===page&&m.i===h.i})){toast('Cet endroit est déjà marqué');return}
 s.marks.unshift({p:page,i:h.i,t:titles[page],x:x,pc:Math.round(ratio()*100),d:Date.now()});save(K,s);render();toast('Marque-page ajouté')}});
/* affichage */
function render(){
 var n=0;links.forEach(function(a){var p=a.dataset.p,lu=!!s.lu[p],r=lu?1:(s.pos[p]?s.pos[p].r:0);if(lu)n++;a.classList.toggle('lu',lu);a.classList.toggle('started',r>0.03);a.querySelector('.mini b').style.width=r*100+'%'});
 $$('#toc a').forEach(function(a){a.classList.toggle('on',a.dataset.p===page)});
 var pc=Math.round(n/links.length*100);$('#ring').style.setProperty('--v',pc);$('#pct').textContent=pc+' %';$('#count').textContent=n+' / '+links.length+' pages lues';
 var l=$('#bmlist');l.textContent='';
 if(!s.marks.length)l.appendChild(el('p','empty','Aucun marque-page. Placez-vous sur un passage, puis touchez « Marquer cet endroit ».'));
 s.marks.forEach(function(m,k){var c=el('div','bm'),a=el('a');a.href=m.p+'.html#m'+m.d;a.appendChild(el('strong',null,m.t));if(m.x)a.appendChild(el('small',null,m.x));a.appendChild(el('em',null,m.pc+' % · '+new Date(m.d).toLocaleDateString('fr-FR')));
  a.onclick=function(ev){if(m.p===page){ev.preventDefault();drawer(false);m.i!=null?goTo(m.i,true):scrollTo(0,m.y||0)}};
  var d=el('button',null,'×');d.setAttribute('aria-label','Supprimer ce marque-page');d.onclick=function(){read();s.marks.splice(k,1);save(K,s);render()};c.appendChild(a);c.appendChild(d);l.appendChild(c)});
 var pl=$('#pglist');pl.textContent='';
 var cur=links.filter(function(a){var p=a.dataset.p;return !s.lu[p]&&s.pos[p]&&s.pos[p].r>0.03});
 if(cur.length){pl.appendChild(el('p','empty','En cours de lecture'));cur.forEach(function(a){pl.appendChild(a.cloneNode(true))})}
 var last=$('#last'),res=$('#resume');
 if(s.last&&titles[s.last]){var t='Reprendre : '+titles[s.last];[last,res].forEach(function(e){if(e){e.hidden=false;e.href=s.last+'.html#reprise';e.textContent=t.length>70?t.slice(0,68)+'…':t}})}else{last.hidden=true;if(res)res.hidden=true}
 var tr=$('#toggle-read');tr.hidden=!isChapter;tr.textContent=s.lu[page]?'Marquer ce chapitre comme non lu':'Marquer ce chapitre comme lu'}
$('#toggle-read').onclick=function(){read();if(s.lu[page]){delete s.lu[page];delete s.pos[page];manual=true}else{s.lu[page]=1;manual=false}save(K,s);render()};
$('#reset').onclick=function(){if(confirm('Réinitialiser la progression de lecture ? Les marque-pages sont conservés.')){read();s.lu={};s.pos={};delete s.last;save(K,s);manual=true;render();toast('Progression réinitialisée')}};
/* suivi */
var bar=$('#prog'),timer,manual=false,restoring=true;
function track(){if(!isChapter)return;read();var r=ratio();s.last=page;s.pos[page]={r:Math.max(r,s.pos[page]&&!manual?s.pos[page].r:0),i:here().i};if(r>0.97&&!manual)s.lu[page]=1;save(K,s);render()}
addEventListener('scroll',function(){bar.style.width=ratio()*100+'%';if(restoring)return;if(manual&&ratio()<0.9)manual=false;clearTimeout(timer);timer=setTimeout(track,250)},{passive:true});
addEventListener('pagehide',function(){if(!restoring){clearTimeout(timer);if(!manual)track()}});
addEventListener('pageshow',function(e){if(e.persisted){read();ui=load(U);applyTheme();render()}});
render();
function start(){var h=location.hash;
 if(h==='#reprise'&&s.pos[page])goTo(s.pos[page].i,true);
 else if(h.indexOf('#m')===0){var m=s.marks.filter(function(x){return '#m'+x.d===h})[0];if(m){m.i!=null?goTo(m.i,true):scrollTo(0,m.y||0)}}
 setTimeout(function(){restoring=false;if(isChapter){read();s.last=page;save(K,s);render()}},300)}
(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(start,60)});
var on=$('#toc a.on');if(on)$('#p-toc').scrollTop=Math.max(0,on.offsetTop-220);
/* notes */
var pop=$('#pop');document.addEventListener('click',function(e){var a=e.target.closest('sup a');if(a){pop.querySelector('div').innerHTML=document.getElementById('n'+a.dataset.n).innerHTML;pop.style.display='block'}else if(!e.target.closest('#pop')||e.target.tagName==='BUTTON')pop.style.display='none'});
})();
