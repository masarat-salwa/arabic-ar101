/* الوظائف المشتركة لموقع اللغة العربية AR 101 — بلا مكتبات خارجية، ويعمل دون إنترنت */
(function(){
var AR = window.AR;
AR.SCHOOL = 'ثانوية سلوى - نظام المسارات';
AR.KIND = {fikr:'البناء الفكري',mojam:'المعجم والدلالة',loghawi:'البناء اللغوي',tadreeb:'التدريب',balagha:'البلاغة',nahw:'النحو',tabeer:'التعبير'};
AR.ORD = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'];
AR.topic = function(t){ return AR.topics[t-1]; };
AR.lesson = function(t,n){ var T=AR.topic(t); return T && T.lessons[n-1]; };
AR.allLessons = function(){ var r=[]; AR.topics.forEach(function(T){T.lessons.forEach(function(L){r.push([T,L]);});}); return r; };
AR.esc = function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
AR.shuffle = function(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;} return a; };
AR.pad = function(p){ return ('00'+p).slice(-3); };
AR.page = function(p){ return 'book/'+AR.pad(p)+'.webp'; };
AR.$ = function(s,el){ return (el||document).querySelector(s); };
AR.$$ = function(s,el){ return Array.prototype.slice.call((el||document).querySelectorAll(s)); };
AR.LET = ['أ','ب','ج','د','هـ'];

/* ---------- التخزين المحلي ---------- */
var KEY='ar101-v1';
AR.state = (function(){ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } })();
['visited','quiz','ws','notes','pdone','game','exam'].forEach(function(k){ if(!AR.state[k]) AR.state[k]= k==='exam'?[]:{}; });
AR.save = function(){ try{ localStorage.setItem(KEY, JSON.stringify(AR.state)); }catch(e){} };
AR.stars = function(){ var s=0; for(var k in AR.state.quiz){ var b=AR.state.quiz[k].best||0; s+= b>=100?3:b>=80?2:b>=50?1:0; } for(var g in AR.state.game){ s+=AR.state.game[g]||0; } return s; };
AR.stats = function(){
  var done=0, sum=0, cnt=0, total=0;
  AR.allLessons().forEach(function(x){ total++; var k=x[0].id+'-'+x[1].n, q=AR.state.quiz[k]; if(q){ cnt++; sum+=q.best; if(q.best>=80) done++; } });
  var solved=0; for(var n in AR.state.notes){ if(AR.state.notes[n] && AR.state.notes[n].trim()) solved++; }
  return {done:done,total:total,avg:cnt?Math.round(sum/cnt):0,solved:solved,stars:AR.stars()};
};
AR.topicProgress = function(T){ var d=0; T.lessons.forEach(function(L){ var q=AR.state.quiz[T.id+'-'+L.n]; if(q&&q.best>=80) d++; }); return Math.round(d/T.lessons.length*100); };

/* ---------- حجم الخط ---------- */
AR.applyFs = function(){ document.documentElement.style.setProperty('--fs', AR.state.fs||1); };
AR.applyFs();

/* ---------- الرأس والتذييل ---------- */
var NAV=[['index.html','الرئيسية','⌂','home'],['book.html','الكتاب','▤','book'],['bank.html','بنك الأسئلة','✎','bank'],['exam.html','محاكاة الاختبار','⏱','exam'],['games.html','الألعاب','★','games'],['worksheets.html','أوراق العمل','⎙','ws'],['progress.html','تقدّمي','✓','progress']];
AR.chrome = function(active){
  var top=document.getElementById('top');
  if(top){
    top.className='top no-print';
    top.innerHTML='<a class="skip" href="#main">انتقل إلى المحتوى</a><div class="wrap"><a class="brand" href="index.html"><span class="lg"><img src="assets/img/logo.webp" alt="شعار المدرسة" width="120" height="120"></span><span><b>'+AR.SCHOOL+'</b><span class="sub">قسم اللغة العربية · مقرر AR 101</span></span></a>'+
      '<nav class="nav" aria-label="التنقل الرئيسي">'+NAV.map(function(n){return '<a href="'+n[0]+'"'+(n[3]===active?' class="on" aria-current="page"':'')+'>'+n[1]+'</a>';}).join('')+'</nav>'+
      '<div class="tools"><button class="fsb" data-fs="-1" aria-label="تصغير الخط">أ−</button><button class="fsb" data-fs="1" aria-label="تكبير الخط">أ+</button></div></div>';
    AR.$$('.fsb',top).forEach(function(b){ b.onclick=function(){ var v=(AR.state.fs||1)+(+b.dataset.fs)*0.1; v=Math.max(0.8,Math.min(1.6,Math.round(v*10)/10)); AR.state.fs=v; AR.save(); AR.applyFs(); }; });
    var tb=document.createElement('nav'); tb.className='tabbar no-print'; tb.setAttribute('aria-label','التنقل السفلي');
    tb.innerHTML=[NAV[0],NAV[1],NAV[2],NAV[4],NAV[6]].map(function(n){return '<a href="'+n[0]+'"'+(n[3]===active?' class="on"':'')+'><i aria-hidden="true">'+n[2]+'</i>'+n[1].replace('بنك الأسئلة','الأسئلة')+'</a>';}).join('');
    document.body.appendChild(tb);
  }
  var f=document.getElementById('foot');
  if(f){ f.className='foot no-print'; f.innerHTML='<div class="wrap"><span class="lg"><img src="assets/img/logo.webp" alt="" width="120" height="120"></span><div><b>'+AR.SCHOOL+'</b><span>اللغة العربية · مقرر AR 101 · الفصل الأول · نظام المسارات</span></div><div class="cr"><div class="m">المديرة: أ. شريفة عبدالعزيز سعود الصقر</div><div class="m">المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص</div><div>تصميم وإعداد: أ. بروج شعيب</div></div></div>'; }
};

AR.toast = function(msg){ var t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); setTimeout(function(){t.style.opacity=0;},1800); setTimeout(function(){t.remove();},2200); };

/* ---------- الصوت (اختياري، صوت رجالي مسجّل مسبقًا) ---------- */
AR.audioBtn = function(key, label){
  if(!window.AUDIO || !AUDIO[key]) return '';
  return '<button class="snd" data-audio="audio/'+key+'.mp3" aria-label="'+(label||'استمع للشرح')+' بصوت رجالي"><img src="assets/img/t_audio.webp" alt="" width="60" height="60"><span>'+(label||'استمع للشرح')+' · صوت رجالي</span></button>';
};
var player=null, playingBtn=null;
document.addEventListener('click', function(e){
  var b=e.target.closest && e.target.closest('[data-audio]'); if(!b) return;
  if(playingBtn===b && player && !player.paused){ player.pause(); b.classList.remove('play'); playingBtn=null; return; }
  if(player){ player.pause(); if(playingBtn) playingBtn.classList.remove('play'); }
  player=new Audio(b.dataset.audio); playingBtn=b; b.classList.add('play');
  player.onended=function(){ b.classList.remove('play'); playingBtn=null; };
  player.onerror=function(){ b.classList.remove('play'); b.hidden=true; };
  player.play().catch(function(){ b.classList.remove('play'); });
});

/* ---------- محرك الاختبار: نتيجة فورية وإعادة المحاولة ---------- */
AR.quiz = function(box, items, opt){
  opt=opt||{};
  var att=0;
  function start(){
    att++;
    var qs=(opt.pick? AR.shuffle(items).slice(0,opt.pick) : AR.shuffle(items)).map(function(q){ return {q:q.q, h:q.h, src:q.src, right:q.a[0], opts:AR.shuffle(q.a)}; });
    var html=qs.map(function(q,i){
      return '<div class="qcard" data-i="'+i+'"><div class="qh"><span class="qn">'+(i+1)+'</span><span>'+AR.esc(q.q)+(q.src?' <span class="tag" style="font-size:.72rem">'+AR.esc(q.src)+'</span>':'')+'</span></div><div class="opts">'+
        q.opts.map(function(o,j){return '<button class="opt" data-j="'+j+'"><span class="l">'+AR.LET[j]+'</span><span>'+AR.esc(o)+'</span></button>';}).join('')+'</div></div>';
    }).join('');
    box.innerHTML='<div class="qwrap">'+html+'</div><div style="display:flex;gap:.8rem;flex-wrap:wrap;align-items:center;margin-top:.5rem"><button class="btn a qsubmit">صحّح إجاباتي</button><span class="muted qleft"></span></div><div class="qres" style="margin-top:1rem"></div>';
    var ans={};
    function left(){ var n=qs.length-Object.keys(ans).length; AR.$('.qleft',box).textContent= n? ('بقي '+n+' من '+qs.length):'أجبت عن كل الأسئلة'; }
    left();
    AR.$$('.qcard',box).forEach(function(c){
      AR.$$('.opt',c).forEach(function(b){ b.onclick=function(){ if(c.dataset.done) return; AR.$$('.opt',c).forEach(function(x){x.classList.remove('sel');}); b.classList.add('sel'); ans[c.dataset.i]=+b.dataset.j; left(); }; });
    });
    AR.$('.qsubmit',box).onclick=function(){
      var score=0;
      qs.forEach(function(q,i){
        var c=AR.$('.qcard[data-i="'+i+'"]',box); c.dataset.done=1;
        var bs=AR.$$('.opt',c), ri=q.opts.indexOf(q.right), a=ans[i];
        bs[ri].classList.add('ok'); if(a!=null && a!==ri) bs[a].classList.add('no');
        if(a===ri) score++;
        var fb=document.createElement('div'); fb.className='fb '+(a===ri?'ok':'no');
        fb.textContent=(a===ri?'✓ إجابة صحيحة. ':(a==null?'لم تُجب. ':'✗ الإجابة الصحيحة: '+q.right+'. '))+(q.h||'');
        c.appendChild(fb);
      });
      var pct=Math.round(score/qs.length*100);
      var st= pct>=100?3:pct>=80?2:pct>=50?1:0;
      AR.$('.qsubmit',box).hidden=true; AR.$('.qleft',box).hidden=true;
      var r=AR.$('.qres',box);
      r.innerHTML='<div class="result"><div class="ring" style="--p:'+pct+';--c:'+(pct>=80?'var(--tq)':pct>=50?'var(--sf)':'var(--pg)')+'"><div><span><b>'+score+'/'+qs.length+'</b><small class="n">'+pct+'%</small></span></div></div>'+
        '<div style="flex:1;min-width:14rem"><h3>'+(pct>=80?'أحسنت! أداء ممتاز':pct>=50?'جيد، ويمكنك أفضل':'لا بأس، راجع الشرح وأعد المحاولة')+'</h3><div class="stars" aria-label="'+st+' نجوم">'+'★★★'.slice(0,st)+'<span style="opacity:.25">'+'★★★'.slice(0,3-st)+'</span></div><div class="muted">المحاولة رقم <span class="n">'+att+'</span>'+(opt.key&&AR.state.quiz[opt.key]?' · أفضل نتيجة سابقة <span class="n">'+AR.state.quiz[opt.key].best+'%</span>':'')+'</div></div>'+
        '<div style="display:flex;gap:.6rem;flex-wrap:wrap"><button class="btn t qretry">أعد المحاولة ↻</button>'+(opt.after||'')+'</div></div>';
      if(opt.key){ var o=AR.state.quiz[opt.key]||{best:0,att:0}; o.att++; o.last=pct; o.best=Math.max(o.best,pct); o.t=Date.now(); AR.state.quiz[opt.key]=o; AR.save(); }
      if(opt.onDone) opt.onDone(score,qs.length);
      AR.$('.qretry',box).onclick=function(){ start(); box.scrollIntoView({behavior:'smooth'}); };
      r.scrollIntoView({behavior:'smooth',block:'center'});
    };
  }
  start();
};

/* بنك كل الأسئلة */
AR.bank = function(){
  var r=[];
  AR.topics.forEach(function(T){ T.lessons.forEach(function(L){
    L.q.forEach(function(q){ r.push({q:q.q,a:q.a,h:q.h,t:T.id,n:L.n,kind:L.kind,src:T.short+' · الدرس '+AR.ORD[L.n-1]}); });
    (L.ws||[]).forEach(function(s){ if(s.t==='mc') s.items.forEach(function(it){ if(it.a.length>=2 && it.q.length>8) r.push({q:it.q,a:it.a,h:'',t:T.id,n:L.n,kind:L.kind,src:T.short+' · ورقة عمل'}); }); });
  }); });
  return r;
};
})();

/* العمل دون إنترنت: عامل خدمة يحفظ ملفات الموقع كلها بعد أول فتح (لا يعمل من file:// ولا يحتاجه) */
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js').then(function(reg){
      function bulk(){ var w=reg.active||navigator.serviceWorker.controller; if(w) w.postMessage('cache-all'); }
      if(reg.active) bulk(); else navigator.serviceWorker.addEventListener('controllerchange',bulk);
    }).catch(function(){});
  });
}
