(function(){
AR.chrome('games');
var main=AR.$('#main'), T=0, timer=null;
var GAMES=[['match','طابق الكلمة بمعناها','كلمات «أضف إلى معجمك» من الكتاب','⇄','var(--tqL)'],['sort','صنّف بسرعة','ضع كل مثال في مكانه الصحيح','▦','var(--sfL)'],['tf','صح أم خطأ؟','عبارات من دروس الموضوع','✓✗','var(--pgL)'],['race','سباق النجوم','أجب عن أكبر عدد في 60 ثانية','★','var(--plL)']];
function topics(){ return T? [AR.topic(T)] : AR.topics; }
function home(){
  clearInterval(timer);
  main.innerHTML='<section class="phead" style="--c:var(--tq)"><div class="gl">ل</div><div class="wrap"><div><h1>الألعاب</h1><p>العب وتعلّم: الإجابات تُخلط في كل مرة، وتجمع النجوم مع كل جولة.</p></div><img class="ic" src="assets/img/t_games.webp" alt=""></div></section><div class="wrap">'+
   '<div class="filters"><span class="lbl">اختر الموضوع:</span><button class="fbtn'+(T?'':' on')+'" data-t="0">كل المواضيع</button>'+AR.topics.map(function(x){return '<button class="fbtn'+(T===x.id?' on':'')+'" data-t="'+x.id+'">'+x.letter+' · '+AR.esc(x.short)+'</button>';}).join('')+'</div>'+
   '<div class="gpick">'+GAMES.map(function(g){ var st=AR.state.game[g[0]+'-'+T]||0; return '<button class="gcard" data-g="'+g[0]+'" style="background:'+g[4]+'"><span class="e">'+g[3]+'</span><h3>'+g[1]+'</h3><p>'+g[2]+'</p><span class="stars" style="color:var(--pg)">'+'★★★'.slice(0,st)+'<span style="opacity:.25">'+'★★★'.slice(0,3-st)+'</span></span></button>'; }).join('')+'</div></div>';
  AR.$$('[data-t]').forEach(function(b){ b.onclick=function(){ T=+b.dataset.t; home(); }; });
  AR.$$('[data-g]').forEach(function(b){ b.onclick=function(){ ({match:match,sort:sort,tf:tf,race:race})[b.dataset.g](); }; });
}
function stage(title,body){
  main.innerHTML='<div class="wrap"><div class="gstage"><div class="ghead"><button class="btn s sm" id="back">→ الألعاب</button><h2>'+title+'</h2><div class="sc" id="sc"></div></div><div id="gb">'+body+'</div></div></div>';
  AR.$('#back').onclick=home; window.scrollTo(0,0);
}
function over(key,score,total,again){
  var pct=total?score/total:0, st=pct>=.9?3:pct>=.7?2:pct>=.4?1:0;
  AR.state.game[key+'-'+T]=Math.max(AR.state.game[key+'-'+T]||0,st); AR.save();
  AR.$('#gb').innerHTML='<div class="gover"><img src="assets/img/t_medal.webp" alt=""><h3>'+(st===3?'رائع! أنت بطل':st>=2?'أحسنت!':st?'جيد، حاول مرة أخرى':'لا بأس، العب مرة أخرى')+'</h3><div class="stars" style="font-size:2.4rem">'+'★★★'.slice(0,st)+'<span style="opacity:.25">'+'★★★'.slice(0,3-st)+'</span></div><p style="font-size:1.3rem;font-weight:800;margin:.5rem 0 1rem">النتيجة: <span class="n">'+score+' / '+total+'</span></p><div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap"><button class="btn a" id="ag">جولة جديدة ↻</button><button class="btn s" id="bk2">كل الألعاب</button></div></div>';
  AR.$('#ag').onclick=again; AR.$('#bk2').onclick=home;
}
function match(){
  var all=[]; topics().forEach(function(x){ all=all.concat(x.vocab); });
  var set=AR.shuffle(all).slice(0,5), L=AR.shuffle(set), R=AR.shuffle(set), sel=null, ok=0, err=0;
  stage('طابق الكلمة بمعناها','<p class="muted" style="margin-bottom:.8rem">اضغط الكلمة، ثم اضغط معناها.</p><div class="mcols"><div>'+L.map(function(p,i){return '<button class="mt w" data-k="'+AR.esc(p[0])+'">'+AR.esc(p[0])+'</button>';}).join('')+'</div><div>'+R.map(function(p){return '<button class="mt m" data-k="'+AR.esc(p[0])+'">'+AR.esc(p[1])+'</button>';}).join('')+'</div></div>');
  function sc(){ AR.$('#sc').innerHTML='<span class="chip">صحيح <b class="n">'+ok+'</b></span><span class="chip">أخطاء <b class="n">'+err+'</b></span>'; } sc();
  AR.$$('.mt.w').forEach(function(b){ b.onclick=function(){ AR.$$('.mt.w').forEach(function(x){x.classList.remove('sel');}); b.classList.add('sel'); sel=b; }; });
  AR.$$('.mt.m').forEach(function(b){ b.onclick=function(){ if(!sel){ AR.toast('اختر الكلمة أولًا'); return; } if(b.dataset.k===sel.dataset.k){ b.classList.add('done'); sel.classList.add('done'); sel.classList.remove('sel'); sel=null; ok++; sc(); if(ok===set.length) setTimeout(function(){ over('match',set.length-Math.min(err,set.length),set.length,match); },500); } else { err++; sc(); b.classList.add('bad'); setTimeout(function(){b.classList.remove('bad');},400); } }; });
}
function sort(){
  var tps=topics(), x=T? tps[0] : tps[Math.floor(Math.random()*tps.length)], S=x.sort, items=AR.shuffle(S.items).slice(0,8), i=0, ok=0;
  var cols=['var(--tq)','var(--pg)','var(--sea)','var(--pl)','#a56a0a'];
  stage(AR.esc(S.title),'<div class="sortq" id="sq"></div><div class="bins">'+S.bins.map(function(b,j){return '<button data-b="'+j+'" style="background:'+cols[j]+'">'+AR.esc(b)+'</button>';}).join('')+'</div><div id="sfb" class="fb" hidden></div>');
  function sc(){ AR.$('#sc').innerHTML='<span class="chip">السؤال <b class="n">'+Math.min(i+1,items.length)+'/'+items.length+'</b></span><span class="chip">صحيح <b class="n">'+ok+'</b></span>'; }
  function next(){ if(i>=items.length){ over('sort',ok,items.length,sort); return; } AR.$('#sq').textContent=items[i][0]; sc(); }
  AR.$$('.bins button').forEach(function(b){ b.onclick=function(){ if(i>=items.length) return; var right=items[i][1], f=AR.$('#sfb'); f.hidden=false; if(+b.dataset.b===right){ ok++; f.className='fb ok'; f.textContent='✓ صحيح'; } else { f.className='fb no'; f.textContent='✗ الصحيح: '+S.bins[right]; } i++; setTimeout(next,700); }; });
  next();
}
function tf(){
  var all=[]; topics().forEach(function(x){ x.lessons.forEach(function(l){ (l.tf||[]).forEach(function(s){ all.push(s); }); }); });
  var items=AR.shuffle(all).slice(0,10), i=0, ok=0;
  stage('صح أم خطأ؟','<div class="sortq" id="sq" style="font-family:Tajawal;font-weight:800;font-size:1.6rem"></div><div class="tfbtns"><button data-v="1" style="background:var(--ok);color:#fff">صح ✓</button><button data-v="0" style="background:var(--bad);color:#fff">خطأ ✗</button></div><div id="sfb" class="fb" hidden></div>');
  function sc(){ AR.$('#sc').innerHTML='<span class="chip">العبارة <b class="n">'+Math.min(i+1,items.length)+'/'+items.length+'</b></span><span class="chip">صحيح <b class="n">'+ok+'</b></span>'; }
  function next(){ if(i>=items.length){ over('tf',ok,items.length,tf); return; } AR.$('#sq').textContent=items[i][0]; sc(); }
  AR.$$('.tfbtns button').forEach(function(b){ b.onclick=function(){ if(i>=items.length) return; var r=items[i][1], f=AR.$('#sfb'); f.hidden=false; if((b.dataset.v==='1')===r){ ok++; f.className='fb ok'; f.textContent='✓ أحسنت'; } else { f.className='fb no'; f.textContent='✗ العبارة '+(r?'صحيحة':'خاطئة'); } i++; setTimeout(next,700); }; });
  next();
}
function race(){
  var all=[]; topics().forEach(function(x){ x.lessons.forEach(function(l){ l.q.forEach(function(q){ all.push(q); }); }); });
  var items=AR.shuffle(all), i=0, ok=0, tot=0, end=Date.now()+60000;
  stage('سباق النجوم','<div class="qcard" id="rq"></div>');
  function sc(){ var left=Math.max(0,Math.ceil((end-Date.now())/1000)); AR.$('#sc').innerHTML='<span class="chip" style="background:var(--pg)">⏱ <b class="n">'+left+'</b></span><span class="chip">★ <b class="n">'+ok+'</b></span>'; if(left<=0){ clearInterval(timer); over('race',ok,Math.max(tot,1),race); } }
  function next(){ var q=items[i%items.length], o=AR.shuffle(q.a); AR.$('#rq').innerHTML='<div class="qh"><span>'+AR.esc(q.q)+'</span></div><div class="opts">'+o.map(function(x,j){return '<button class="opt" data-v="'+AR.esc(x)+'"><span class="l">'+AR.LET[j]+'</span><span>'+AR.esc(x)+'</span></button>';}).join('')+'</div>';
    AR.$$('#rq .opt').forEach(function(b){ b.onclick=function(){ if(AR.$('#rq').dataset.l) return; AR.$('#rq').dataset.l=1; tot++; var r=b.dataset.v===q.a[0]; if(r) ok++; AR.$$('#rq .opt').forEach(function(x){ if(x.dataset.v===q.a[0]) x.classList.add('ok'); }); if(!r) b.classList.add('no'); i++; setTimeout(function(){ var rq=AR.$('#rq'); if(!rq) return; delete rq.dataset.l; if(Date.now()<end) next(); },550); }; }); }
  next(); sc(); timer=setInterval(sc,500);
}
home();
})();
