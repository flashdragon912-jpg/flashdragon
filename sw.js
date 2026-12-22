const shell='flashdragon-pwa-1';
const items=['./index.html','./style.css','./main.js','./icon.png','./plate.svg','./app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(shell);await c.addAll(items);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return;
 const url=r.mode==='navigate'?'./index.html':r.url;
 e.respondWith(caches.open(shell).then(async c=>await c.match(url)||fetch(r)))
});