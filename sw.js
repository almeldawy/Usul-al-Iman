const P='usul-al-iman-',C=P+'775d0c3c2625';
const FILES=["./", "allah.html", "anges-1.html", "anges-2.html", "anges-3.html", "asma-1.html", "asma-2.html", "asma-3.html", "asma.html", "assets/app.js", "assets/pwa.js", "assets/style.css", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/eb-garamond-latin-400-italic.woff2", "fonts/eb-garamond-latin-400-normal.woff2", "fonts/eb-garamond-latin-700-normal.woff2", "fonts/eb-garamond-latin-ext-400-italic.woff2", "fonts/eb-garamond-latin-ext-400-normal.woff2", "fonts/eb-garamond-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "imams.html", "index.html", "introduction.html", "islam-1.html", "islam-2.html", "islam-3.html", "islam-4.html", "itisam-1.html", "itisam-2.html", "itisam-3.html", "jour-1.html", "jour-2.html", "jour-3.html", "livres-1.html", "livres-2.html", "livres-3.html", "livres-4.html", "livres.html", "manifest.webmanifest", "messagers-1.html", "messagers-10.html", "messagers-11.html", "messagers-2.html", "messagers-3.html", "messagers-4.html", "messagers-5.html", "messagers-6.html", "messagers-7.html", "messagers-8.html", "messagers-9.html", "preambule.html", "preface.html", "qadar-1.html", "qadar-2.html", "rububiyya-1.html", "rububiyya-2.html", "rububiyya-3.html", "sahaba-1.html", "sahaba-2.html", "sahaba-3.html", "sahaba-4.html", "sahaba-5.html", "uluhiyya-1.html", "uluhiyya-2.html", "uluhiyya-3.html", "uluhiyya-4.html", "uluhiyya-5.html", "uluhiyya.html", "wala.html"];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:r.headers})}
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))}
let job=null;
function fill(){return job||(job=doFill().finally(()=>{job=null}))}
async function doFill(){const c=await caches.open(C);let done=0;const missing=[],queue=FILES.slice();
async function worker(){while(queue.length){const f=queue.shift();let ok=!!(await c.match(f,{ignoreVary:true}));
for(let i=0;!ok&&i<3;i++){try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,await clean(r));ok=true}else if(r.status===404)break}catch(e){}}
if(ok)done++;else missing.push(f);await tell({type:'offline',done,total:FILES.length,missing,end:false})}}
await Promise.all([worker(),worker(),worker(),worker()]);
if(!missing.length)for(const n of await caches.keys())if(n.startsWith(P)&&n!==C)await caches.delete(n);
await tell({type:'offline',done,total:FILES.length,missing,end:true})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('message',e=>{if(e.data==='sync')e.waitUntil(fill())});
async function answer(req){const o={ignoreSearch:true,ignoreVary:true},c=await caches.open(C);
let r=await c.match(req,o);if(r)return r;
try{r=await fetch(req);if(r.ok&&r.status===200){const k=await clean(r.clone());await c.put(req.url.split(/[?#]/)[0],k)}return req.mode==='navigate'?clean(r):r}
catch(e){r=await caches.match(req,o);if(r)return r;
if(req.mode==='navigate'){const u=new URL(req.url);if(!/\.\w+$|\/$/.test(u.pathname)){r=await caches.match(u.pathname+'.html',o);if(r)return r}r=await caches.match(new URL('index.html',self.registration.scope).href,o);if(r)return r}
return Response.error()}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(answer(e.request))});
