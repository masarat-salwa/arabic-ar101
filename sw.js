/* عامل الخدمة: يحفظ ملفات موقع AR 101 ليعمل دون إنترنت بعد أول فتح */
var VERSION='ar101-v3-2026-12-16';
var CORE=["privacy.html", "privacy.js", "./", "assets/css/home.css", "assets/css/lesson.css", "assets/css/pages.css", "assets/css/site.css", "assets/css/worksheet.css", "assets/fonts/Amiri-Regular.woff2", "assets/fonts/Changa.woff2", "assets/fonts/ReemKufi.woff2", "assets/fonts/Tajawal-Black.woff2", "assets/fonts/Tajawal-Bold.woff2", "assets/fonts/Tajawal-Regular.woff2", "assets/img/audio.webp", "assets/img/crop_ink.webp", "assets/img/hero.webp", "assets/img/logo.png", "assets/img/logo.webp", "assets/img/quran_kahf_13-16.webp", "assets/img/quran_qasas_1-13.webp", "assets/img/t_audio.webp", "assets/img/t_games.webp", "assets/img/t_medal.webp", "assets/img/t_print.webp", "assets/img/t_quiz.webp", "assets/img/t_test.webp", "assets/img/u1.webp", "assets/img/u2.webp", "assets/img/u3.webp", "assets/img/u4.webp", "assets/js/app.js", "assets/js/audio.js", "assets/js/bank.js", "assets/js/book.js", "assets/js/bookqs.js", "assets/js/data-book.js", "assets/js/data1.js", "assets/js/data2.js", "assets/js/exam.js", "assets/js/games.js", "assets/js/home.js", "assets/js/lesson.js", "assets/js/progress.js", "assets/js/review.js", "assets/js/worksheet.js", "assets/js/worksheets.js", "bank.html", "book.html", "exam.html", "games.html", "index.html", "lesson.html", "progress.html", "review.html", "worksheet.html", "worksheets.html"];
var BULK=["audio/t1-about.mp3", "audio/t1-l1.mp3", "audio/t1-l2.mp3", "audio/t1-l3.mp3", "audio/t1-l4.mp3", "audio/t1-l5.mp3", "audio/t1-l6.mp3", "audio/t1-l7.mp3", "audio/t1-l8.mp3", "audio/t1-l9.mp3", "audio/t2-about.mp3", "audio/t2-l1.mp3", "audio/t2-l2.mp3", "audio/t2-l3.mp3", "audio/t2-l4.mp3", "audio/t2-l5.mp3", "audio/t2-l6.mp3", "audio/t2-l7.mp3", "audio/t2-l8.mp3", "audio/t2-l9.mp3", "audio/t3-about.mp3", "audio/t3-l1.mp3", "audio/t3-l2.mp3", "audio/t3-l3.mp3", "audio/t3-l4.mp3", "audio/t3-l5.mp3", "audio/t3-l6.mp3", "audio/t3-l7.mp3", "audio/t3-l8.mp3", "audio/t3-l9.mp3", "audio/t4-about.mp3", "audio/t4-l1.mp3", "audio/t4-l2.mp3", "audio/t4-l3.mp3", "audio/t4-l4.mp3", "audio/t4-l5.mp3", "audio/t4-l6.mp3", "audio/t4-l7.mp3", "audio/t4-l8.mp3", "audio/t4-l9.mp3", "book/000.webp", "book/001.webp", "book/002.webp", "book/003.webp", "book/004.webp", "book/005.webp", "book/006.webp", "book/007.webp", "book/008.webp", "book/009.webp", "book/010.webp", "book/011.webp", "book/012.webp", "book/013.webp", "book/014.webp", "book/015.webp", "book/016.webp", "book/017.webp", "book/018.webp", "book/019.webp", "book/020.webp", "book/021.webp", "book/022.webp", "book/023.webp", "book/024.webp", "book/025.webp", "book/026.webp", "book/027.webp", "book/028.webp", "book/029.webp", "book/030.webp", "book/031.webp", "book/032.webp", "book/033.webp", "book/034.webp", "book/035.webp", "book/036.webp", "book/037.webp", "book/038.webp", "book/039.webp", "book/040.webp", "book/041.webp", "book/042.webp", "book/043.webp", "book/044.webp", "book/045.webp", "book/046.webp", "book/047.webp", "book/048.webp", "book/049.webp", "book/050.webp", "book/051.webp", "book/052.webp", "book/053.webp", "book/054.webp", "book/055.webp", "book/056.webp", "book/057.webp", "book/058.webp", "book/059.webp", "book/060.webp", "book/061.webp", "book/062.webp", "book/063.webp", "book/064.webp", "book/065.webp", "book/066.webp", "book/067.webp", "book/068.webp", "book/069.webp", "book/070.webp", "book/071.webp", "book/072.webp", "book/073.webp", "book/074.webp", "book/075.webp", "book/076.webp", "book/077.webp", "book/078.webp", "book/079.webp", "book/080.webp", "book/081.webp", "book/082.webp", "book/083.webp", "book/084.webp", "book/085.webp", "book/086.webp", "book/087.webp", "book/088.webp", "book/089.webp", "book/090.webp", "book/091.webp", "book/092.webp", "book/093.webp", "book/094.webp", "book/095.webp", "book/096.webp", "book/097.webp", "book/098.webp", "book/099.webp", "book/100.webp", "book/101.webp", "book/102.webp", "book/103.webp", "book/104.webp", "book/105.webp", "book/106.webp", "book/107.webp", "book/108.webp", "book/109.webp", "book/110.webp", "book/111.webp", "book/112.webp", "book/113.webp", "book/114.webp", "book/115.webp", "book/116.webp", "book/117.webp", "book/118.webp", "book/119.webp", "book/120.webp", "book/121.webp", "book/122.webp", "book/123.webp", "book/124.webp", "book/125.webp", "book/126.webp", "book/127.webp", "book/128.webp", "book/129.webp", "book/130.webp", "book/131.webp", "book/132.webp", "book/133.webp", "book/134.webp", "book/135.webp", "book/136.webp", "book/137.webp", "book/138.webp", "book/139.webp", "book/140.webp", "book/141.webp", "book/142.webp", "book/143.webp", "book/144.webp", "book/145.webp", "book/146.webp", "book/147.webp", "book/148.webp", "book/149.webp", "book/150.webp", "book/151.webp", "book/152.webp", "book/153.webp", "book/154.webp", "book/155.webp", "book/156.webp", "book/157.webp", "book/158.webp", "book/159.webp", "book/160.webp", "book/161.webp", "book/162.webp", "book/163.webp", "book/164.webp", "book/165.webp", "book/166.webp", "book/167.webp", "book/168.webp", "book/169.webp", "book/170.webp", "book/171.webp", "book/172.webp", "book/173.webp", "book/174.webp"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(CORE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==VERSION; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
function cacheAll(){
  return caches.open(VERSION).then(function(c){
    var i=0;
    function next(){
      if(i>=BULK.length) return Promise.resolve();
      var batch=BULK.slice(i,i+6); i+=6;
      return Promise.all(batch.map(function(u){ return c.match(u).then(function(r){ return r||c.add(u).catch(function(){}); }); })).then(next);
    }
    return next();
  });
}
self.addEventListener('message',function(e){ if(e.data==='cache-all'){ var p=cacheAll(); if(e.waitUntil) e.waitUntil(p); } });
self.addEventListener('fetch',function(e){
  var req=e.request; if(req.method!=='GET') return;
  var url=new URL(req.url); if(url.origin!==location.origin) return;
  var rng=req.headers.has('range');
  e.respondWith(caches.open(VERSION).then(function(c){
    return c.match(req,{ignoreSearch:true}).then(function(hit){
      if(hit) return hit;
      if(rng) return fetch(req);
      return fetch(req).then(function(res){ if(res && res.status===200 && res.type==='basic') c.put(req,res.clone()); return res; })
        .catch(function(){ return req.mode==='navigate' ? c.match('index.html') : Response.error(); });
    });
  }));
});
