const C="hayfa-shop-v23";
const SHELL=["./","./index.html","./manifest.json","./catalog.json","./logo-wide.png","./logo-stack.png","./icon-v5-192.png","./icon-v5-512.png","./qr-youtube.jpg","./qr-instagram.jpg","./qr-whatsapp.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(f=>fetch(f,{cache:"reload"}).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("hayfa-shop-")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin!==location.origin){if(/googleapis|gstatic/.test(u.hostname)){e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x}).catch(()=>h))))}return}
 const isCat=u.pathname.endsWith("catalog.json");
 const key=r.mode==="navigate"?"./index.html":isCat?"catalog.json":r;
 if(isCat){e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put("catalog.json",y))}return x}).catch(()=>caches.match("catalog.json").then(h=>h||new Response("{}",{status:503}))));return}
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(key);const net=fetch(r).then(x=>{if(x&&x.ok)c.put(key,x.clone());return x}).catch(()=>null);return h||(await net)||new Response("Offline",{status:503})}))});
