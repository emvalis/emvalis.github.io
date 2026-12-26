const V='emvalis-v32.0',SHELL=['./','index.html','manifest.webmanifest','css/style.css','js/app.js','icons/favicon.svg','icons/icon-192.png','icons/icon-512.png','fonts/sora-latin-wght-normal.woff2','fonts/sora-latin-ext-wght-normal.woff2','fonts/jetbrains-mono-latin-wght-normal.woff2','fonts/jetbrains-mono-latin-ext-wght-normal.woff2'];
const scope=new URL(self.registration.scope).pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const own=u.pathname===scope||u.pathname===scope+'index.html'||SHELL.some(p=>p!=='./'&&u.pathname===scope+p);
  if(!own)return; /* modül sayfalarına (fazla-mesai vb.) karışma */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(h=>{
    const n=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>h);
    return h||n}));
});
