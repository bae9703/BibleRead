const C="guyak-gh1",F=["app.html","index.html","manifest.json","guyak-icon.png"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||u.pathname.endsWith(".apk"))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("app.html"))))});
