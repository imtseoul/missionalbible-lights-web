const name='missionalbible-lights-shell-26'
const root=new URL('./',self.location.href).href
const page=new URL('index.html',root).href
const offline=['site.webmanifest?v=10','dark.webmanifest?v=1','icon-192.png?v=7','icon-512.png?v=7','apple-touch-icon.png?v=7','favicon.svg?v=7','favicon.png?v=7']
 .map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 const response=await fetch(page+'?shell=26',{cache:'reload'})
 if(!response.ok||!(await response.clone().text()).includes('name="lights-release" content="1.0.11"'))throw Error('Missing release')
 await cache.put(page,response)
 await Promise.allSettled(offline.map(url=>cache.add(new Request(url,{cache:'reload'}))))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys()){
  if(/^missionalbible-lights-shell-\d+$/.test(k)&&k!==name)await caches.delete(k)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin)return
 if(offline.includes(url.href)){
  event.respondWith(caches.match(req,{cacheName:name}).then(hit=>hit||fetch(req)))
  return
 }
 if(req.mode!=='navigate'||![root,page].includes(url.origin+url.pathname))return
 const live=fetch(req,{cache:'no-cache',signal:AbortSignal.timeout(8000)})
 event.waitUntil(live.then(async r=>{
  if(r.ok&&r.headers.get('content-type')?.includes('text/html')){
   const copy=r.clone()
   if((await r.clone().text()).includes('name="lights-release"'))await (await caches.open(name)).put(page,copy)
  }
 }).catch(()=>{}))
 event.respondWith((async()=>{
  try{
   const response=await live
   if(response.ok)return response
   return (await caches.match(page,{cacheName:name}))||response
  }catch{return (await caches.match(page,{cacheName:name}))||Response.error()}
 })())
})
