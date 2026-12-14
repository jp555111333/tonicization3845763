/* Solfège Ear Trainer offline copy. Saved copy first, refreshed behind, so an upload shows on the second open. */
const CACHE="solfege-ear-v1";
const FILES=["./","index.html","piano.js","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("solfege-ear-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
    const fresh=fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||fresh;
  })));
});
