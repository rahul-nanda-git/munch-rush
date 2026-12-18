// Munch Rush © 2026 Rahul Nanda. Powered by Nearbuystore.in.
// Caches the game shell so it opens fast and works with a weak connection.
const CACHE='munch-rush-v2';
const SHELL=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&(e.request.url.startsWith(self.location.origin)||/jsdelivr|mediapipe-models|gstatic|googleapis/.test(e.request.url))){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  })));
});
