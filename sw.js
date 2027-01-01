const CACHE='philip-finance-hub-v31.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./fonts/google-sans-latin-400-normal.woff2','./fonts/google-sans-latin-500-normal.woff2','./fonts/material-symbols-rounded-subset.woff2','./fonts/figtree-latin-wght-normal.woff2','./fonts/inter-latin-ext-wght-normal.woff2','./icons/f-coins.webp','./icons/f-card.webp','./icons/f-jar.webp','./icons/f-receipt.webp','./icons/f-lock.webp','./icons/f-box.webp','./icons/f-calc.webp','./icons/f-bag.webp','./icons/q-in.png','./icons/q-out.png','./icons/q-pay.png','./icons/q-save.png'];
// All of Philip's apps share one address. Only this app's own old copies are removed, never another app's.
const MINE=k=>k.indexOf('philip-finance-hub-')===0;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>MINE(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const keep=(q,r)=>{if(r&&r.ok){const c=r.clone();return caches.open(CACHE).then(x=>x.put(q,c)).catch(()=>{}).then(()=>r);}return r;};
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url);if(u.origin!==self.location.origin||/version\.json$/.test(u.pathname))return; // the version check always asks the internet
  // pictures and letters: straight from the phone
  if(/\/(icons|fonts)\//.test(u.pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(q)).then(m=>m||fetch(q).then(r=>keep(q,r))));return;}
  // the app itself: the saved one at once, and the newest one is fetched behind it for next time (stale-while-revalidate)
  const nav=q.mode==='navigate',key=nav?'./index.html':q;
  e.respondWith(caches.open(CACHE).then(c=>c.match(key,{ignoreSearch:true})).then(m=>{
    const net=fetch(nav?new Request('./index.html',{cache:'no-cache',credentials:'same-origin'}):q).then(r=>keep(key,r));
    if(m){e.waitUntil(net.catch(()=>{}));return m;}
    return net.catch(()=>Response.error());}));
});
