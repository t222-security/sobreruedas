/* Para volver a una pagina sin esta cache: copiar este archivo como /sw.js. Borra lo guardado y se quita solo. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.registration.unregister();for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url)})()));
