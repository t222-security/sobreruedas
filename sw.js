/* Sobre Ruedas: guarda la pagina en el telefono. Se genera con build.sh, no editar a mano.
   Cada archivo lleva su huella (?v=), asi que una vez guardado no se vuelve a bajar hasta que cambie de verdad. */
const BASE=["/app.js?v=2a75d566","/patin-base.bin?v=d59b436c","/f/archivo-black.woff2?v=807f9487","/f/archivo.woff2?v=dc3ccde3"],TODO=new Set(["/app.js?v=2a75d566","/casco.bin?v=e293f503","/f/archivo-black.woff2?v=807f9487","/f/archivo.woff2?v=dc3ccde3","/f/lata.woff2?v=4b454c5a","/f/marker.woff2?v=dd5a9726","/img/caida.webp?v=45884bba","/img/g-caida.webp?v=61258225","/img/g-equipo-xv.webp?v=86dd32d2","/img/g-escalinata.webp?v=6fd44da6","/img/g-iglesia.webp?v=d6f48a94","/img/g-salto-arbol.webp?v=c65da531","/img/g-salto.webp?v=e9ef2710","/img/g-tanque.webp?v=2ae86147","/img/h-animal.webp?v=41c2ed21","/img/h-arcoiris.webp?v=a71f8d3c","/img/h-azotea.webp?v=69fbc1cf","/img/h-campo.webp?v=53c734a1","/img/h-cuabas.webp?v=9363fac3","/img/h-ferrocarril.webp?v=bff1cc60","/img/h-flip.webp?v=a720b08a","/img/h-glorieta.webp?v=a468eb13","/img/h-helicoptero.webp?v=5e605316","/img/h-lago.webp?v=06da42f1","/img/h-lagosuenos.webp?v=987cf594","/img/h-minas.webp?v=3d8e43ab","/img/h-mortal.webp?v=f93775e8","/img/h-multitud.webp?v=085e1b1a","/img/h-najasa.webp?v=dd75cf32","/img/h-rio.webp?v=d807fd73","/img/h-ruta.webp?v=d09018be","/img/h-sueno.webp?v=72cb3452","/img/h-torre.webp?v=b712b709","/img/h-vuelo.webp?v=dacc60c5","/img/patin.webp?v=1a2cf13d","/img/piso.webp?v=c94097d3","/img/t-caida.webp?v=ac36a09c","/img/t-equipo-xv.webp?v=688e5075","/img/t-escalinata.webp?v=a3f95488","/img/t-iglesia.webp?v=2ed1643d","/img/t-salto-arbol.webp?v=e3ee7967","/img/t-salto.webp?v=1db7d26b","/img/t-tanque.webp?v=7e727786","/img/v-animal.webp?v=85cb216f","/img/v-arcoiris.webp?v=115660f5","/img/v-azotea.webp?v=a4c7cee5","/img/v-campo.webp?v=5ec6e2a9","/img/v-cuabas.webp?v=a745f51f","/img/v-ferrocarril.webp?v=fe834b02","/img/v-flip.webp?v=a54b4f0e","/img/v-glorieta.webp?v=fbc15307","/img/v-helicoptero.webp?v=1c5c4231","/img/v-lago.webp?v=e6ca7693","/img/v-lagosuenos.webp?v=f50f163c","/img/v-minas.webp?v=520ab853","/img/v-mortal.webp?v=90f97373","/img/v-multitud.webp?v=82b74b25","/img/v-najasa.webp?v=4ae84429","/img/v-rio.webp?v=cae2ee7b","/img/v-ruta.webp?v=1c387968","/img/v-sueno.webp?v=56cb4bed","/img/v-torre.webp?v=0d56c3c1","/img/v-vuelo.webp?v=c3705b98","/img/vuelo.webp?v=56d8dbe8","/img/xvoltage.webp?v=c795fe94","/img/yojaner-xv.webp?v=4079f3d3","/patin-base.bin?v=d59b436c","/patin-fino.bin?v=8059cbc2"]),CASA='/',N='sobreruedas';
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
