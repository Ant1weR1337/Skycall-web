// The whole game is kept as one complete copy per version, so it never mixes old and new files.
const V='bd3dc86d4e',C='skycall-'+V,FILES=["./","game.bin","manifest.webmanifest","icon-192.png","icon-512.png","icon-mask.png"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 await Promise.all(FILES.map(async f=>{const r=await fetch(f+(f.includes('?')?'&':'?')+'v='+V,{cache:'reload'});if(!r.ok)throw new Error(f);await c.put(new URL(f,self.registration.scope).href,r)}));
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('skycall-')&&k!=C)await caches.delete(k);
 await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C);return await c.match(e.request.mode=='navigate'?self.registration.scope:u.origin+u.pathname)||fetch(e.request)})())});
