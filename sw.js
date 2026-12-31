const C='folio-1d301fb260',PRE=["./", "apple-touch-icon.png", "manifest.webmanifest", "vendor/fonts/fonts.css", "vendor/npm/pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs", "vendor/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs"],FONTS=["vendor/fonts/01817351be3e.woff2", "vendor/fonts/04e865409d6f.woff2", "vendor/fonts/0c930dc2267b.woff2", "vendor/fonts/24ae3a0414fa.woff2", "vendor/fonts/2c67ea3faf60.woff2", "vendor/fonts/33b49c485e21.woff2", "vendor/fonts/3c299662298b.woff2", "vendor/fonts/3f1abb335494.woff2", "vendor/fonts/4a89b86d992e.woff2", "vendor/fonts/620a3d45177d.woff2", "vendor/fonts/67b5c3cea0f6.woff2", "vendor/fonts/68ef9a14f146.woff2", "vendor/fonts/6b6c1cde5140.woff2", "vendor/fonts/6c8fa1c9b00c.woff2", "vendor/fonts/800b84f58013.woff2", "vendor/fonts/83d548cd73ef.woff2", "vendor/fonts/8520ad8b9611.woff2", "vendor/fonts/9023f2c5cdba.woff2", "vendor/fonts/a7d477748e49.woff2", "vendor/fonts/a9d0b1f392b1.woff2", "vendor/fonts/c0963cb295d7.woff2", "vendor/fonts/c4ec4a6f2621.woff2", "vendor/fonts/c753c7f9f2dc.woff2", "vendor/fonts/cbca00118885.woff2"];
/* install: the page and the PDF reader must all arrive; the fonts are fetched too but a missing one never blocks the update */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(PRE).then(()=>Promise.all(FONTS.map(f=>c.add(f).catch(()=>0))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const put=(r,res)=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(/\/vendor\/npm\/(tesseract|@tesseract)/.test(u.pathname))return; /* OCR files live in Folio's own storage (checked once, kept for offline use), so the cache doesn't keep a second copy */
 /* fonts and the PDF reader never change under the same name: saved copy first, the network only if it is missing */
 if(/\/vendor\//.test(u.pathname)){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>put(r,res)).catch(()=>caches.match('./'))));return}
 /* the app itself: the newest copy if the network answers within 3 seconds, otherwise the saved copy (the network keeps going and saves the new copy for next time) */
 const net=fetch(r).then(res=>put(r,res));e.waitUntil(net.catch(()=>0));
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
  if(!m)return net.catch(()=>caches.match('./'));
  return Promise.race([net.then(res=>res.ok?res:m,()=>m),new Promise(ok=>setTimeout(()=>ok(m),3000))])}))});
