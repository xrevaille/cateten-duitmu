const V="cateten-v2",FONTS="cateten-fonts",CORE=["index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==FONTS).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);
 if(r.mode==="navigate"){
  e.respondWith(Promise.race([fetch(r.url,{cache:"no-cache"}),new Promise((_,j)=>setTimeout(j,4000))]).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("index.html",cp))}return res}).catch(()=>caches.match("index.html")));
  return}
 const own=u.origin===location.origin,font=u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
 if(own||font){
  e.respondWith(caches.open(own?V:FONTS).then(c=>c.match(r).then(m=>{
   const f=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>m);
   return m||f})))}
});
