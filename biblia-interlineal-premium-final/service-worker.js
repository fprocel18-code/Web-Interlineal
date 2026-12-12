const SHELL_CACHE='bip-shell-v4';
const DATA_CACHE='bip-data-v4';
const SHELL=['./','./index.html','./css/styles.css','./js/app.js','./js/data.js','./js/research.js','./js/philology.js','./js/advanced-search.js','./js/translations.js','./manifest.json','./assets/icon.svg','./offline-assets.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>![SHELL_CACHE,DATA_CACHE].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{
 if(event.data?.type!=='CACHE_ALL_DATA')return;
 const port=event.ports?.[0];
 event.waitUntil((async()=>{
  try{
   const res=await fetch('./offline-assets.json');
   if(!res.ok)throw Error('No se pudo leer el manifiesto de recursos');
   const paths=await res.json(); const cache=await caches.open(DATA_CACHE); let cached=0;
   for(let i=0;i<paths.length;i++){
    const path=paths[i];
    try{const request=new Request(path,{cache:'reload'});const response=await fetch(request);if(response.ok){await cache.put(request,response.clone());cached++}}catch(e){}
    port?.postMessage({type:'progress',done:i+1,total:paths.length,file:path});
   }
   port?.postMessage({type:'complete',cached,total:paths.length});
  }catch(e){port?.postMessage({type:'error',message:e.message})}
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 const url=new URL(req.url); const isData=/\.(json|gz)$/.test(url.pathname);
 if(isData){
  event.respondWith((async()=>{
   const cache=await caches.open(DATA_CACHE); const hit=await cache.match(req); if(hit)return hit;
   try{const response=await fetch(req);if(response.ok)cache.put(req,response.clone());return response}
   catch(e){return new Response('Recurso no disponible sin conexión. Conéctate y usa “Preparar todos los corpus para uso sin conexión”.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  })()); return;
 }
 event.respondWith((async()=>{
  const hit=await caches.match(req); if(hit)return hit;
  try{const res=await fetch(req);if(res.ok)(await caches.open(SHELL_CACHE)).put(req,res.clone());return res}
  catch(e){return (await caches.match('./index.html'))||new Response('Sin conexión',{status:503})}
 })());
});
