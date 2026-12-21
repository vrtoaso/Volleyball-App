const V='rot62-v0.38.1';
const FILES=['./','index.html','jspdf.umd.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/barlow-semi-condensed-latin-600-normal.woff2','fonts/barlow-semi-condensed-latin-700-normal.woff2','fonts/barlow-semi-condensed-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* network first so updates arrive when online; cache when offline */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});
 const slow=new Promise(r=>setTimeout(r,2500)).then(()=>caches.match(e.request,{ignoreSearch:true}));
 const cached=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'));
 /* bad gym signal: use the saved copy if the network takes more than 2.5 s */
 e.respondWith(Promise.race([net.catch(cached),slow.then(r=>r||net.catch(cached))]))});
