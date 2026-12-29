// Offline revision: the page is fetched fresh when online (so updates show), saved copy when not.
const C="rh2";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["/","manifest.json","icons/app2-192.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!="GET"||u.origin!=location.origin||q.headers.has("range"))return;
 const page=q.mode=="navigate";if(page&&u.pathname!="/"&&u.pathname!="/index.html")return;
 const key=page?"/":q,net=fetch(q).then(r=>{if(r.status==200){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,x)))}return r});
 e.waitUntil(net.catch(()=>{}));
 const saved=()=>caches.match(key);
 e.respondWith(u.pathname.startsWith("/media/")?saved().then(h=>h||net)
  :Promise.race([net,new Promise((_,no)=>setTimeout(no,5000))]).catch(()=>saved().then(h=>h||net)))});
