const CACHE='bebzthai-v4.7';const FILES=['./','./index.html','./manifest.webmanifest','./icon.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bebzthai-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(e.request,{cache:'no-cache'});if(response.ok){await cache.put(e.request,response.clone());return response}return await cache.match(e.request)||await cache.match('./index.html')||response}catch{return await cache.match(e.request)||await cache.match('./index.html')||Response.error()}})());return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
