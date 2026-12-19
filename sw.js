// Munch Rush © 2026 Rahul Nanda. Powered by Nearbuystore.in.
// Network first: players always get the newest version when online; the saved copy is only used offline.
const CACHE='munch-rush-v3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&(e.request.url.startsWith(self.location.origin)||/jsdelivr|mediapipe-models|gstatic|googleapis/.test(e.request.url))){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match(e.request)));
});
