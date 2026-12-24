var C="mose-2026.12.23.1330-xc1224";var SH=["./","index.html","manifest.json","data/bible.js","data/songs.js","data/uitr.js","data/torah.js","pron321.js","img/cover.jpg","img/icon192.png","img/icon512.png"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(SH)}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("mose-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=e.request.url;if(e.request.method!=="GET"||u.indexOf("/audio/")>-1||u.indexOf("version.json")>-1||e.request.headers.get("range"))return;
e.respondWith(fetch(e.request,{cache:"no-store"}).then(function(r){var c=r.clone();caches.open(C).then(function(ca){ca.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});
