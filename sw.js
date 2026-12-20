// Tapajós Stay — service worker (funciona offline)
const CACHE='tapajos-stay-v14';
const ASSETS=['./','./index.html','./manifest.json','./img/hero.jpeg','./fonts/cinzel-700.woff2','./fonts/cinzel-900.woff2','./img/rio.jpg','./img/rodape.jpg','./img/folhas-esq.webp','./img/folhas-dir.webp','./img/folha-praia.webp','./img/costela.webp','./img/heliconia.webp','./img/icon-192.png','./img/icon-512.png','./img/icon-maskable.png','./img/apple-touch-icon.png','./img/mapa-suites.jpg','./img/acesso.jpg','./qrcode.min.js','./vendor/leaflet.js','./vendor/leaflet.css'];
// guarda cada arquivo separado: se um faltar, os outros continuam funcionando offline
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const same=u.origin===self.location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font)return; // Firebase e demais serviços passam direto
  // página: rede primeiro (pega atualizações), cache se estiver offline
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')||u.pathname.endsWith('firebase-config.js')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
