const C='seoultrip-v1';const A=['./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(n=>{const cc=n.clone();caches.open(C).then(c=>c.put(e.request,cc)).catch(()=>{});return n;}).catch(()=>caches.match('./index.html')));return;}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cc=n.clone();caches.open(C).then(c=>c.put(e.request,cc)).catch(()=>{});return n;}).catch(()=>caches.match('./index.html'))));});
