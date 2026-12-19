const cacheName='missionalbible-lights-shell-14'
const root=new URL('./',self.location.href).href
const page=new URL('index.html',root).href
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(async cache=>{
  const response=await fetch(page+'?shell=14',{cache:'reload'})
  if(!response.ok||!(await response.clone().text()).includes('id="toOld"'))throw Error('Unavailable')
  await cache.put(page,response)
  await self.skipWaiting()
 }))
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await caches.delete('missionalbible-lights-shell-1')
 await caches.delete('missionalbible-lights-shell-2')
 await caches.delete('missionalbible-lights-shell-3')
 await caches.delete('missionalbible-lights-shell-4')
 await caches.delete('missionalbible-lights-shell-5')
 await caches.delete('missionalbible-lights-shell-6')
 await caches.delete('missionalbible-lights-shell-7')
 await caches.delete('missionalbible-lights-shell-8')
 await caches.delete('missionalbible-lights-shell-9')
 await caches.delete('missionalbible-lights-shell-10')
 await caches.delete('missionalbible-lights-shell-11')
 await caches.delete('missionalbible-lights-shell-12')
 await caches.delete('missionalbible-lights-shell-13')
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url)
 const canonical=url.origin+url.pathname
 if(request.method!=='GET'||request.mode!=='navigate'||![root,page].includes(canonical))return
 const live=fetch(request)
 event.waitUntil(live.then(async response=>{
  if(response.ok&&response.headers.get('content-type')?.includes('text/html')){
   const copy=response.clone()
   const cache=await caches.open(cacheName)
   await cache.put(page,copy)
  }
 }).catch(()=>{}))
 event.respondWith(live.catch(async()=>await caches.match(page,{cacheName})||Response.error()))
})
