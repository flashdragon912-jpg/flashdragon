const shell='flashdragon-pwa-14';
const items=['./index.html','./style.css?v=13','./main.js?v=14','./ui.js?v=13','./icon.png?v=3','./apple-touch-icon.png','./fd-mask.png','./app.webmanifest?v=3','./manrope.ttf','./oswald.ttf','./0.jpg','./1.jpg','./2.jpg','./3.jpg','./4.jpg','./m00.jpg','./m01.jpg','./m10.jpg','./m11.jpg','./m20.jpg','./m21.jpg','./m30.jpg','./m31.jpg','./m40.jpg','./m41.jpg','./m50.jpg','./m51.jpg','./m60.jpg','./m61.jpg','./m70.jpg','./m71.jpg','./m80.jpg','./m81.jpg','./m260.jpg','./m261.jpg','./m100.jpg','./m101.jpg','./m110.jpg','./m111.jpg','./m120.jpg','./m121.jpg','./m130.jpg','./m131.jpg','./m140.jpg','./m141.jpg','./m150.jpg','./m151.jpg','./m160.jpg','./m161.jpg','./m270.jpg','./m271.jpg','./m170.jpg','./m171.jpg','./m240.jpg','./m241.jpg','./m190.jpg','./m191.jpg','./m200.jpg','./m201.jpg','./m210.jpg','./m211.jpg'];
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
