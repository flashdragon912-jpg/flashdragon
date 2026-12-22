const shell='flashdragon-pwa-3';
const items=['./index.html','./style.css?v=2','./main.js?v=3','./icon.png?v=3','./apple-touch-icon.png','./fd-mask.png','./app.webmanifest?v=3','./oswald.ttf','./0.jpg','./1.jpg','./2.jpg','./3.jpg','./4.jpg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(shell);
 await c.addAll(items.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return;
 const url=r.mode==='navigate'?'./index.html':r.url;
 e.respondWith(caches.open(shell).then(async c=>await c.match(url)||fetch(r)))
});
