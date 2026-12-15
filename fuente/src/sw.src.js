/* Sobre Ruedas: guarda la pagina en el telefono. Se genera con build.sh, no editar a mano.
   Cada archivo lleva su huella (?v=), asi que una vez guardado no se vuelve a bajar hasta que cambie de verdad. */
const BASE=%%BASE%%,TODO=new Set(%%TODO%%),CASA='/',N='sobreruedas';
const abre=()=>caches.open(N);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await abre();
  /* lo basico: si algo falla, se queda la version anterior completa */
  await Promise.all(BASE.map(async u=>{if(await c.match(u))return;const r=await fetch(u,{cache:'force-cache'});if(!r.ok)throw new Error(u);await c.put(u,r)}));
  const h=await fetch(CASA,{cache:'no-cache'});if(!h.ok)throw new Error('casa');const t=await h.clone().text();if(!BASE.every(u=>t.includes(u.slice(u.indexOf('?v=')+3))))throw new Error('version a medias');
  await c.put(CASA,h);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const c=await abre();for(const q of await c.keys()){const u=new URL(q.url);if(u.search.startsWith('?v=')&&!TODO.has(u.pathname+u.search))await c.delete(q)}
  await self.clients.claim();
  /* lo que esta visita ya bajo tambien queda guardado, sin gastar datos otra vez */
  for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('lista')})()));
self.addEventListener('message',e=>{if(Array.isArray(e.data))e.waitUntil((async()=>{const c=await abre();for(const u of e.data){const q=new URL(u,location.href);if(q.origin===location.origin&&TODO.has(q.pathname+q.search)&&!await c.match(q.href))try{const r=await fetch(q.href,{cache:'force-cache'});if(r.ok)await c.put(q.href,r)}catch(x){}}})())});
const lento=()=>{const k=self.navigator.connection||{};return!!k.saveData||/[23]g/.test(k.effectiveType||'')||k.downlink<1.4};
const tope=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(n,ms,new Error('lento')))]);
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  /* la pagina: con buena señal, la mas nueva; con mala señal, la guardada al instante */
  if(q.mode==='navigate'){if(u.pathname!==CASA&&u.pathname!=='/index.html')return;
    return e.respondWith((async()=>{const g=await(await abre()).match(CASA);if(!g)return fetch(q);if(lento())return g;try{const r=await tope(fetch(q),2500);return r.ok?r:g}catch(x){return g}})())}
  /* archivos con huella: de una vez y para siempre */
  if(u.search.startsWith('?v='))return e.respondWith((async()=>{const c=await abre(),g=await c.match(q.url);if(g)return g;const r=await fetch(q);if(r.ok&&r.status===200&&TODO.has(u.pathname+u.search))e.waitUntil(c.put(q.url,r.clone()).catch(()=>{}));return r})());
  /* numeros y videos: lo nuevo si llega rapido, si no lo ultimo guardado */
  if(u.pathname==='/data.json')return e.respondWith((async()=>{const c=await abre(),red=fetch(q).then(async r=>{if(r.ok)await c.put('/data.json',r.clone());return r});e.waitUntil(red.catch(()=>{}));const g=await c.match('/data.json');if(!g)return red;try{return await tope(red,lento()?600:1500)}catch(x){return g}})());
});
