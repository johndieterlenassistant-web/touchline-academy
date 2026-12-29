const PREFIX='touchline-'+new URL(self.registration.scope).pathname+'-';
const CACHE=PREFIX+'0adb05edf4a7f3da';const FILES=["./index.html","./app.js","./data.js","./extended.js","./formations.js","./stats.js","./stat-ui.js","./vendor/papaparse.min.js","./vendor/PAPAPARSE-LICENSE.txt","./style.css","./fonts.css","./logo.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./',...FILES]))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='ACTIVATE')self.skipWaiting();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;try{return await fetch(e.request);}catch{if(e.request.mode==='navigate')return c.match('./index.html');throw Error('Offline');}})());});
