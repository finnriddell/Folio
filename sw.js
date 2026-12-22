const C='folio-7f62140683',PRE=["./", "apple-touch-icon.png", "manifest.webmanifest", "vendor/fonts/fonts.css", "vendor/npm/pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs", "vendor/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(/\/vendor\/npm\/(tesseract|@tesseract)/.test(u.pathname))return; /* OCR files live in Folio's own storage (checked once, kept for offline use), so the cache doesn't keep a second copy */
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
