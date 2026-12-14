self.addEventListener('install',e=>{e.waitUntil(caches.open('promo-v1').then(c=>c.addAll(['./','index.html','logo.png','manifest.json'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('promo-v1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))) });
