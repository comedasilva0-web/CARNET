// Carnet : la page s'ouvre même sans réseau (dernière version téléchargée)
const C='carnet-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{
      const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),3000);
      const r=await fetch(e.request,{signal:ctl.signal,cache:'no-cache'});clearTimeout(t);
      if(r.ok)c.put(e.request,r.clone());return r;
    }catch(err){
      return (await c.match(e.request,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error();
    }
  })());
});
