const CACHE='philip-finance-hub-v27.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./fonts/google-sans-latin-400-normal.woff2','./fonts/google-sans-latin-500-normal.woff2','./fonts/material-symbols-rounded-subset.woff2','./fonts/figtree-latin-wght-normal.woff2','./fonts/inter-latin-ext-wght-normal.woff2','./icons/f-coins.webp','./icons/f-card.webp','./icons/f-jar.webp','./icons/f-receipt.webp','./icons/f-lock.webp','./icons/f-box.webp','./icons/f-calc.webp','./icons/f-bag.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
