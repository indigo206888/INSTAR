// cache simplu: aplicația merge și offline
const V='instar-v10',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','fonts/jost-latin-200-normal.woff2','fonts/jost-latin-300-normal.woff2','fonts/jost-latin-400-normal.woff2','fonts/jost-latin-500-normal.woff2','fonts/doto-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
