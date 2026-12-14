
importScripts('./station-icons.js');

const CACHE = 'ceska-radia-1.9.16-tapety';
const path = name => new URL(name, self.registration.scope).href;
const shell = ['./','./index.html','./manifest.webmanifest','./radio-icon-192.png','./radio-icon-512.png','./radio-icon-apple.png','./radio-icon-maskable.png','./station-icons.js','./station-artwork.json','./season-spring.jpg','./season-summer.jpg','./season-autumn.jpg','./season-winter.jpg','./season-christmas.jpg','./season-newyear.jpg',...Object.values(stationIcons),"./assets/station-icons/chrom-beat.webp","./assets/station-icons/chrom-blanik.webp","./assets/station-icons/chrom-cas.webp","./assets/station-icons/chrom-casrock.webp","./assets/station-icons/chrom-country.webp","./assets/station-icons/chrom-ddur.webp","./assets/station-icons/chrom-dvojka.webp","./assets/station-icons/chrom-evropa2.webp","./assets/station-icons/chrom-fajn.webp","./assets/station-icons/chrom-frekvence1.webp","./assets/station-icons/chrom-impuls.webp","./assets/station-icons/chrom-jih.webp","./assets/station-icons/chrom-kiss.webp","./assets/station-icons/chrom-orion.webp","./assets/station-icons/chrom-ostrava.webp","./assets/station-icons/chrom-plus.webp","./assets/station-icons/chrom-radiozurnal.webp","./assets/station-icons/chrom-rockradio.webp","./assets/station-icons/chrom-spin.webp","./assets/station-icons/chrom-vltava.webp","./assets/station-icons/chrom-vysocina.webp","./assets/station-icons/chrom-zlin.webp","./assets/station-icons/classic3d-beat.webp","./assets/station-icons/classic3d-blanik.webp","./assets/station-icons/classic3d-cas.webp","./assets/station-icons/classic3d-casrock.webp","./assets/station-icons/classic3d-country.webp","./assets/station-icons/classic3d-ddur.webp","./assets/station-icons/classic3d-dvojka.webp","./assets/station-icons/classic3d-evropa2.webp","./assets/station-icons/classic3d-fajn.webp","./assets/station-icons/classic3d-frekvence1.webp","./assets/station-icons/classic3d-impuls.webp","./assets/station-icons/classic3d-jih.webp","./assets/station-icons/classic3d-kiss.webp","./assets/station-icons/classic3d-orion.webp","./assets/station-icons/classic3d-ostrava.webp","./assets/station-icons/classic3d-plus.webp","./assets/station-icons/classic3d-radiozurnal.webp","./assets/station-icons/classic3d-rockradio.webp","./assets/station-icons/classic3d-spin.webp","./assets/station-icons/classic3d-vltava.webp","./assets/station-icons/classic3d-vysocina.webp","./assets/station-icons/classic3d-zlin.webp","./assets/station-icons/neon-beat.webp","./assets/station-icons/neon-blanik.webp","./assets/station-icons/neon-cas.webp","./assets/station-icons/neon-casrock.webp","./assets/station-icons/neon-country.webp","./assets/station-icons/neon-ddur.webp","./assets/station-icons/neon-dvojka.webp","./assets/station-icons/neon-evropa2.webp","./assets/station-icons/neon-fajn.webp","./assets/station-icons/neon-frekvence1.webp","./assets/station-icons/neon-impuls.webp","./assets/station-icons/neon-jih.webp","./assets/station-icons/neon-kiss.webp","./assets/station-icons/neon-orion.webp","./assets/station-icons/neon-ostrava.webp","./assets/station-icons/neon-plus.webp","./assets/station-icons/neon-radiozurnal.webp","./assets/station-icons/neon-rockradio.webp","./assets/station-icons/neon-spin.webp","./assets/station-icons/neon-vltava.webp","./assets/station-icons/neon-vysocina.webp","./assets/station-icons/neon-zlin.webp","./assets/station-icons/spatial3d-beat.webp","./assets/station-icons/spatial3d-blanik.webp","./assets/station-icons/spatial3d-cas.webp","./assets/station-icons/spatial3d-casrock.webp","./assets/station-icons/spatial3d-country.webp","./assets/station-icons/spatial3d-ddur.webp","./assets/station-icons/spatial3d-dvojka.webp","./assets/station-icons/spatial3d-evropa2.webp","./assets/station-icons/spatial3d-fajn.webp","./assets/station-icons/spatial3d-frekvence1.webp","./assets/station-icons/spatial3d-impuls.webp","./assets/station-icons/spatial3d-jih.webp","./assets/station-icons/spatial3d-kiss.webp","./assets/station-icons/spatial3d-orion.webp","./assets/station-icons/spatial3d-ostrava.webp","./assets/station-icons/spatial3d-plus.webp","./assets/station-icons/spatial3d-radiozurnal.webp","./assets/station-icons/spatial3d-rockradio.webp","./assets/station-icons/spatial3d-spin.webp","./assets/station-icons/spatial3d-vltava.webp","./assets/station-icons/spatial3d-vysocina.webp","./assets/station-icons/spatial3d-zlin.webp","./assets/season-phases/christmas.svg","./assets/season-phases/frost.svg","./assets/season-phases/spring-day.webp","./assets/season-phases/spring-dusk.webp","./assets/season-phases/spring-morning.webp","./assets/season-phases/spring-night.webp","./assets/season-phases/summer-day.webp","./assets/season-phases/summer-dusk.webp","./assets/season-phases/summer-morning.webp","./assets/season-phases/summer-night.webp",
  "./assets/season-phases/winter-morning.jpg",
  "./assets/season-phases/winter-day.jpg",
  "./assets/season-phases/winter-dusk.jpg",
  "./assets/season-phases/winter-night.jpg",
  "./assets/season-phases/autumn-morning.jpg",
  "./assets/season-phases/autumn-day.jpg",
  "./assets/season-phases/autumn-dusk.jpg",
  "./assets/season-phases/autumn-night.jpg",
  "./assets/season-phases/christmas-morning.jpg",
  "./assets/season-phases/christmas-day.jpg",
  "./assets/season-phases/christmas-dusk.jpg",
  "./assets/season-phases/christmas-night.jpg",
  "./assets/season-phases/newyear-morning.jpg",
  "./assets/season-phases/newyear-day.jpg",
  "./assets/season-phases/newyear-dusk.jpg",
  "./assets/season-phases/newyear-night.jpg",
  "./assets/season-phases/alpine-morning.webp",
  "./assets/season-phases/alpine-day.webp",
  "./assets/season-phases/alpine-dusk.webp",
  "./assets/season-phases/alpine-night.webp",
  "./assets/season-phases/festive-morning.webp",
  "./assets/season-phases/festive-day.webp",
  "./assets/season-phases/festive-dusk.webp",
  "./assets/season-phases/festive-night.webp",
  "./assets/season-phases/alpine-morning-portrait.jpg",
  "./assets/season-phases/alpine-day-portrait.jpg",
  "./assets/season-phases/alpine-dusk-portrait.jpg",
  "./assets/season-phases/alpine-night-portrait.jpg",
  "./assets/season-phases/festive-morning-portrait.jpg",
  "./assets/season-phases/festive-day-portrait.jpg",
  "./assets/season-phases/festive-dusk-portrait.jpg",
  "./assets/season-phases/festive-night-portrait.jpg",
  "./assets/season-phases/christmas-morning-wide.jpg",
  "./assets/season-phases/christmas-day-wide.jpg",
  "./assets/season-phases/christmas-dusk-wide.jpg",
  "./assets/season-phases/christmas-night-wide.jpg",
  "./assets/season-phases/alpine-day-wide.jpg"];
shell.push(
  './assets/season-phases/autumn-day-portrait.jpg',
  './assets/season-phases/autumn-day-wide.jpg',
  './assets/season-phases/autumn-dusk-portrait.jpg',
  './assets/season-phases/autumn-dusk-wide.jpg',
  './assets/season-phases/autumn-morning-portrait.jpg',
  './assets/season-phases/autumn-morning-wide.jpg',
  './assets/season-phases/autumn-night-portrait.jpg',
  './assets/season-phases/autumn-night-wide.jpg',
  './assets/season-phases/christmas-day-portrait.jpg',
  './assets/season-phases/christmas-dusk-portrait.jpg',
  './assets/season-phases/christmas-morning-portrait.jpg',
  './assets/season-phases/christmas-night-portrait.jpg',
  './assets/season-phases/newyear-day-portrait.jpg',
  './assets/season-phases/newyear-day-wide.jpg',
  './assets/season-phases/newyear-dusk-portrait.jpg',
  './assets/season-phases/newyear-dusk-wide.jpg',
  './assets/season-phases/newyear-morning-portrait.jpg',
  './assets/season-phases/newyear-morning-wide.jpg',
  './assets/season-phases/newyear-night-portrait.jpg',
  './assets/season-phases/newyear-night-wide.jpg',
  './assets/season-phases/spring-day-portrait.jpg',
  './assets/season-phases/spring-day-wide.jpg',
  './assets/season-phases/spring-dusk-portrait.jpg',
  './assets/season-phases/spring-morning-portrait.jpg',
  './assets/season-phases/spring-night-portrait.jpg',
  './assets/season-phases/summer-day-portrait.jpg',
  './assets/season-phases/summer-dusk-portrait.jpg',
  './assets/season-phases/summer-morning-portrait.jpg',
  './assets/season-phases/summer-night-portrait.jpg',
  './assets/season-phases/winter-day-portrait.jpg',
  './assets/season-phases/winter-day-wide.jpg',
  './assets/season-phases/winter-dusk-portrait.jpg',
  './assets/season-phases/winter-dusk-wide.jpg',
  './assets/season-phases/winter-morning-portrait.jpg',
  './assets/season-phases/winter-morning-wide.jpg',
  './assets/season-phases/winter-night-portrait.jpg',
  './assets/season-phases/winter-night-hd.webp',
  './assets/season-phases/winter-night-wide.jpg'
);
const shellUrls = new Set(shell.map(path));
const core=['./index.html','./station-icons.js','./manifest.webmanifest'].map(path);
const artworkManifest=path('./station-artwork.json');
const assets=path('./assets/');
const isImage=url=>/\.(?:png|webp|jpg|svg)$/.test(url);
function usable(url,response){
  if(!response?.ok || response.status===206)return false;
  const type=response.headers.get('content-type')||'';
  if(isImage(url))return type.startsWith('image/');
  if(url===artworkManifest)return type.includes('json');
  return true;
}
async function remember(cache,url,response){
  if(usable(url,response)){
    try{await cache.put(url,response.clone())}catch{/* Storage pressure must not hide a valid download. */}
  }
  return response;
}
async function installRadio(){
  const cache=await caches.open(CACHE);
  await cache.addAll(core.map(url=>new Request(url,{cache:'reload'})));
  // Never let one unavailable optional image prevent the application update.
  const queue=[...shellUrls].filter(url=>!core.includes(url)&&url!==path('./'));
  async function worker(){
    while(queue.length){
      const url=queue.shift();
      try{
        const cached=isImage(url)&&await caches.match(url);
        if(usable(url,cached)){await cache.put(url,cached);continue}
        const response=await fetch(url,{cache:'reload',signal:AbortSignal.timeout(8000)});
        await remember(cache,url,response);
      }catch{/* Retry on demand when online. */}
    }
  }
  await Promise.all(Array.from({length:6},worker));
  await self.skipWaiting();
}
self.addEventListener('install',event=>event.waitUntil(installRadio()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('ceska-radia-')&&k!==CACHE).map(k=>caches.delete(k)));
})()));
async function serve(request,url,force){
  const cache=await caches.open(CACHE);
  const old=await cache.match(url).catch(()=>undefined);
  if(!force&&usable(url,old))return old;
  try{
    const response=await fetch(request,{cache:force?'reload':'no-cache'});
    if(usable(url,response))return remember(cache,url,response);
    if(!usable(url,old))return response;
  }catch(error){if(!usable(url,old))throw error}
  return old;
}
self.addEventListener('fetch',event=>{
  const request=event.request,u=new URL(request.url);
  if(request.method!=='GET'||u.origin!==self.location.origin||request.destination==='audio'||request.headers.has('range'))return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{const response=await fetch(request,{cache:'no-cache'});if(response.ok)return response}catch{}
      return (await caches.match(path('./index.html')))||Response.error();
    })());
    return;
  }
  const repair=u.search==='?repair=1'&&u.href.startsWith(assets);
  if(repair)u.search='';
  if(shellUrls.has(u.href)||u.href.startsWith(assets)){
    event.respondWith(serve(request,u.href,repair||u.href===artworkManifest));
  }
});
