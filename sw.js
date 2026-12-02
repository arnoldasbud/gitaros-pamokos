/* Darbas be interneto: pirmiausia bandomas tinklas (kad atnaujinimai ateitų iškart), nepavykus rodoma išsaugota kopija. */
const C="gitara-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon.svg"])).catch(()=>{}));});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;const u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  const page=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html");
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(page?"./":u.pathname,cp)).catch(()=>{});}return res;})
    .catch(()=>caches.match(page?"./":u.pathname).then(m=>m||caches.match("./"))));});
