var V='mi-rutina-v57',FILES=['./','./index.html','./style.css','./app.js','./fx.js','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon.png','./fonts/big-shoulders-display-latin-800-normal.woff2','./fonts/big-shoulders-display-latin-900-normal.woff2','./fonts/barlow-latin-400-normal.woff2','./fonts/barlow-latin-500-normal.woff2','./fonts/barlow-latin-600-normal.woff2','./fonts/barlow-latin-700-normal.woff2','./fonts/barlow-condensed-latin-700-normal.woff2','./fonts/barlow-condensed-latin-800-normal.woff2','./alefit/alefit.css','./alefit/alefit.js','./alefit/arte/heroe.webp','./alefit/arte/gym.webp','./alefit/arte/cara.webp','./alefit/arte/musc_pecho.webp','./alefit/arte/musc_pierna.webp','./alefit/arte/musc_espalda.webp','./alefit/arte/logo.webp','./alefit/2d/asoma.webp','./alefit/2d/pulgar.webp','./alefit/2d/dominada.webp','./alefit/2d/sentadilla.webp','./alefit/2d/escribe.webp'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;
if(r.method!=='GET')return;
var u=new URL(r.url);
if(u.origin!==location.origin)return;
/* AleFit: imágenes y bucles de cabecera primero de caché; las demostraciones mp4 van por la red para que el móvil las pida por partes */
if(u.pathname.indexOf('/alefit/')>-1&&/\.(webp|webm)$/.test(u.pathname)){e.respondWith(caches.match(u.href).then(function(m){return m||fetch(u.href).then(function(n){if(n&&n.status===200&&n.type==='basic'){var c=n.clone();caches.open(V).then(function(h){h.put(u.href,c)})}return n})}));return}
/* las fuentes no cambian: primero caché */
if(u.pathname.indexOf('/fonts/')>-1){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(n){if(n&&n.ok&&n.type==='basic'){var c=n.clone();caches.open(V).then(function(h){h.put(r,c)})}return n})}));return}
var known=r.mode==='navigate'||FILES.some(function(f){return new URL(f,self.registration.scope).pathname===u.pathname});
if(!known)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(function(n){if(n&&n.ok&&n.type==='basic'){var c=n.clone();caches.open(V).then(function(h){h.put(r,c)})}return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./index.html')})}))});
