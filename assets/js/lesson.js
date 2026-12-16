(function(){
AR.chrome('');
var main=AR.$('#main');
var SECN={'تدريب':'التدريب','تقويم':'التقويم'};
/* مهام القراءة كما وردت في رأس كل درس نصي بالكتاب */
var TILAWA='اتلُ النص القرآني السابق تلاوة صحيحة مراعيًا أحكام التجويد.';
var READ={'1-1':[20,TILAWA],'1-2':[22,TILAWA],'1-3':[24,TILAWA],'1-4':[26,TILAWA],
 '2-1':[56,'ألقِ القصيدة إلقاءً معبّرًا، مراعيًا الضبط الصحيح لكلماتها.'],
 '2-2':[58,'ألقِ القصيدة إلقاءً معبّرًا، مراعيًا ضبط الكلمات.'],
 '2-3':[61,'ألقِ القصيدة إلقاءً مراعيًا سلامة الضبط، وحسن الإلقاء، وتمثيل المعنى.'],
 '2-4':[63,'ألقِ القصيدة إلقاءً معبّرًا مراعيًا سلامة الضبط، وحسن الإلقاء، وتمثيل المعنى.'],
 '3-1':[95,'اقرأ النص قراءة صامتة، متأمّلًا ما ورد في مدخل الموضوع.'],
 '3-2':[97,'اقرأ من أول النص إلى قوله: «ولو قطعها الناس» قراءة جهرية، مراعيًا الضبط الصحيح للكلمات بنيةً وآخرًا.'],
 '3-3':[99,'اقرأ من قول الكاتب: «وشيء آخر»... إلى قوله: «خير الناس»، قراءة جهرية، مراعيًا السرعة المناسبة والفصل والوصل.'],
 '3-4':[101,'اقرأ من قول الكاتب: «لقد غلونا في جدّنا»... إلى آخر النص، مراعيًا مهارات القراءة الجهرية.'],
 '4-1':[138,'اقرأ النص قراءة متأنية مراعيًا الضبط الصحيح لكلماته.'],
 '4-2':[140,'اقرأ النص قراءة صحيحة مراعيًا سلامة الضبط، وحسن الإلقاء.'],
 '4-3':[142,'اقرأ النص قراءة صحيحة مراعيًا سلامة الضبط، وحسن الإلقاء، وتمثيل المعنى.'],
 '4-4':[144,'اقرأ النص قراءة صحيحة مراعيًا سلامة الضبط، وحسن الإلقاء، وتمثيل المعنى.']};

function parse(){ var h=(location.hash||'#1-1').slice(1).split('/'); var p=h[0].split('-'); var t=+p[0]||1, n=+p[1]||1; if(!AR.lesson(t,n)){t=1;n=1;} return {t:t,n:n,go:h[1]}; }

function render(){
  var r=parse(), T=AR.topic(r.t), L=AR.lesson(r.t,r.n), key=r.t+'-'+r.n;
  AR.state.last=key; AR.state.visited[key]=Date.now(); AR.save();
  document.title='الدرس '+AR.ORD[L.n-1]+': '+L.title+' · '+T.short+' · AR 101';
  var pr=L.pages[0]===L.pages[1]?'ص <span class="n">'+L.pages[0]+'</span>':'ص <span class="n">'+L.pages[0]+'–'+L.pages[1]+'</span>';
  var steps=T.lessons.map(function(x){ var k=T.id+'-'+x.n, q=AR.state.quiz[k]; return '<a href="#'+k+'" title="'+AR.esc(x.title)+'" class="'+(x.n===L.n?'on':'')+(q&&q.best>=80?' dn':'')+'">'+x.n+'</a>'; }).join('');
  var isText = L.n<=5;
  var qcard='';
  if(L.quran){
    qcard=(L.note?'<div class="note">'+AR.esc(L.note)+'</div>':'')+'<div class="qr"><div class="tg"><b>النص القرآني</b>كما ورد في صفحة الكتاب</div><div class="sc"><img src="assets/img/'+L.quran.img+'" alt="صورة الآيات كما وردت في صفحة الكتاب"></div><small>'+AR.esc(L.quran.cap)+' · صورة مطابقة لصفحة الكتاب، ولا يُعاد كتابة الآيات.</small></div>';
  } else if(T.quran && L.n<=4){
    qcard='<div class="qr"><div class="tg"><b>النص القرآني</b>كما ورد في الكتاب</div><div class="sc"><img src="assets/img/'+T.quran.img+'" alt="صورة الآيات كما وردت في صفحة الكتاب" loading="lazy"></div><small>'+AR.esc(T.quran.cap)+' · صورة مطابقة لصفحة الكتاب، ولا يُعاد كتابة الآيات.</small></div>';
  }
  var vocab = (L.n===3||L.n===1) ? '<h3 class="h-reem" style="font-size:1.6rem;margin-top:1.4rem;color:#fff">أضف إلى معجمك <span class="muted" style="font-family:Tajawal;font-size:.9rem">من جدول الكتاب ص <span class="n">'+T.text[1]+'</span></span></h3><div class="vocab">'+T.vocab.map(function(v){return '<div><b>'+AR.esc(v[0])+'</b><span>'+AR.esc(v[1])+'</span></div>';}).join('')+'</div>' : '';
  main.innerHTML=
  '<section class="band" style="--c:'+T.dark+'"><div class="gl" aria-hidden="true">'+T.letter+'</div><div class="wrap">'+
   '<div class="crumb"><a href="index.html">الرئيسية</a> › الموضوع '+AR.ORD[T.id-1]+': '+AR.esc(T.title)+'</div>'+
   '<h1>الدرس '+AR.ORD[L.n-1]+': '+AR.esc(L.title)+'</h1>'+
   '<div class="meta"><span class="chip">'+AR.esc(T.sub)+'</span><span class="chip">'+pr+'</span><span class="chip">'+AR.KIND[L.kind]+'</span>'+AR.audioBtn('t'+T.id+'-l'+L.n,'استمع للشرح')+'</div>'+
   '<nav class="steps" aria-label="دروس الموضوع">'+steps+'</nav></div></section>'+
  '<nav class="ltabs no-print" aria-label="أقسام الدرس"><div class="wrap"><a href="#" data-to="s1"><b>1</b>الكتاب وحلّ الأسئلة</a><a href="#" data-to="s2"><b>2</b>شرح وأمثلة</a><a href="#" data-to="s3"><b>3</b>اختبار الدرس</a><a href="#" data-to="s4"><b>4</b>ورقة العمل</a></div></nav>'+
  '<div class="wrap">'+
   (READ[key]?'<section class="lsec rtask" id="s0"><h2><span class="k">ق</span>مهمة القراءة <span class="chip" style="font-family:Tajawal;font-size:.9rem">من الكتاب ص <span class="n">'+READ[key][0]+'</span></span></h2><div class="rt"><p>'+AR.esc(READ[key][1])+'</p><button class="btn a sm" id="rtgo">افتح النص واقرأ ←</button></div></section>':'')+
   '<section class="lsec" id="s1"><h2><span class="k">1</span>صفحة الكتاب وحلّ أسئلته</h2>'+
    '<div class="solve"><div class="viewer"><div class="vbar"><button class="vbtn" id="vprev" aria-label="الصفحة السابقة">→</button><span class="pg" id="vpg"></span><button class="vbtn" id="vnext" aria-label="الصفحة التالية">←</button>'+
      (isText?'<button class="vbtn" id="vtext">النص</button>':'')+'<span class="sp"></span><button class="vbtn" id="vzoom">تكبير</button><a class="vbtn" id="vfull" style="display:grid;place-items:center">افتح في الكتاب</a></div>'+
      '<div class="pagebox" id="pbox"><img id="vimg" alt="صفحة من كتاب اللغة العربية" width="1000" height="1286"></div></div>'+
     '<div>'+qcard+'<div class="nb"><h3>دفتر الحلّ <span class="tag" id="nbpg"></span></h3><p class="hint">اكتب إجابة كل سؤال من الصفحة المعروضة. تُحفظ إجاباتك تلقائيًا على هذا الجهاز.</p><div id="nbq"></div><div class="saved" id="saved" aria-live="polite"></div></div></div></div></section>'+
   '<section class="lsec" id="s2"><h2><span class="k">2</span>شرح وأمثلة</h2><div class="ex"><div>'+L.ex.map(function(p){return '<p>'+AR.esc(p)+'</p>';}).join('')+'</div><div><ul class="pts">'+L.pts.map(function(p){return '<li>'+AR.esc(p)+'</li>';}).join('')+'</ul>'+
     (L.eg?'<div class="egs">'+L.eg.map(function(e){return '<div class="eg"><b>'+AR.esc(e.t)+'</b><small>'+AR.esc(e.n)+'</small></div>';}).join('')+'</div>':'')+
     '<div class="val">قيمة الدرس: '+AR.esc(L.val)+'</div></div></div>'+vocab+'</section>'+
   '<section class="lsec" id="s3"><h2><span class="k">3</span>اختبار الدرس <span class="chip" style="font-family:Tajawal;font-size:.9rem">نتيجة فورية · إعادة المحاولة</span></h2><div id="quiz"></div></section>'+
   '<section class="lsec" id="s4"><h2><span class="k">4</span>ورقة العمل</h2><div class="wsprev"><img src="assets/img/t_print.webp" alt=""><div><h3>ورقة عمل: '+AR.esc(L.title)+'</h3><p>بعناوين تعليمات الكتاب، وبأسئلة مختلفة عن تدريباته. تُحلّ على الشاشة أو تُطبع نسختين في ورقة A4.</p></div><div class="b"><a class="btn d" href="worksheet.html#'+key+'">حلّ على الشاشة</a><a class="btn a" href="worksheet.html#'+key+'/print">اطبع (نسختان A4)</a></div></div></section>'+
   '<div class="lnav">'+navBtn(T,L,-1)+navBtn(T,L,1)+'</div>'+
  '</div>';
  AR.$$('.ltabs a').forEach(function(a){ a.onclick=function(e){ e.preventDefault(); document.getElementById(a.dataset.to).scrollIntoView({behavior:'smooth'}); }; });
  viewer(T,L);
  var rg=AR.$('#rtgo'); if(rg) rg.onclick=function(){ var vt=AR.$('#vtext'); if(vt&&vt.textContent==='النص') vt.click(); AR.$('#s1').scrollIntoView({behavior:'smooth'}); };
  AR.quiz(AR.$('#quiz'), L.q, {key:key, after:'<a class="btn s" href="#" id="toEx">راجع الشرح</a>', onDone:function(){ var b=AR.$('#toEx'); if(b) b.onclick=function(e){e.preventDefault();AR.$('#s2').scrollIntoView({behavior:'smooth'});}; }});
  if(r.go==='quiz') setTimeout(function(){ AR.$('#s3').scrollIntoView(); },50); else window.scrollTo(0,0);
}
function navBtn(T,L,d){
  var t=T.id,n=L.n+d; if(n<1){t--;n=9;} if(n>9){t++;n=1;}
  if(t<1||t>4) return '<span></span>';
  var X=AR.lesson(t,n);
  return '<a class="btn '+(d>0?'a':'s')+'" href="#'+t+'-'+n+'">'+(d>0?'الدرس التالي: '+AR.esc(X.title)+' ←':'→ الدرس السابق: '+AR.esc(X.title))+'</a>';
}
function viewer(T,L){
  var list=[], i; for(i=L.pages[0];i<=L.pages[1];i++) list.push(i);
  var textList=[]; for(i=T.text[0];i<=T.text[1];i++) textList.push(i);
  var cur=list, idx=0;
  var img=AR.$('#vimg'), box=AR.$('#pbox');
  function show(){
    var p=cur[idx];
    img.src=AR.page(p);
    AR.$('#vpg').innerHTML='ص <span class="n">'+p+'</span>'+(cur===textList?' (النص)':' · <span class="n">'+(idx+1)+'</span> من <span class="n">'+cur.length+'</span>');
    AR.$('#vprev').disabled=idx===0; AR.$('#vnext').disabled=idx===cur.length-1;
    AR.$('#vfull').href='book.html#'+p;
    notebook(p);
  }
  AR.$('#vprev').onclick=function(){ if(idx>0){idx--;show();} };
  AR.$('#vnext').onclick=function(){ if(idx<cur.length-1){idx++;show();} };
  var vt=AR.$('#vtext'); if(vt) vt.onclick=function(){ if(cur===textList){cur=list;vt.textContent='النص';} else {cur=textList;vt.textContent='صفحات الدرس';} idx=0; show(); };
  AR.$('#vzoom').onclick=function(){ box.classList.toggle('zoom'); this.textContent=box.classList.contains('zoom')?'ملاءمة':'تكبير'; };
  var sx=null; box.addEventListener('touchstart',function(e){ if(e.touches.length===1) sx=e.touches[0].clientX; },{passive:true});
  box.addEventListener('touchend',function(e){ if(sx==null||box.classList.contains('zoom')) return; var dx=e.changedTouches[0].clientX-sx; sx=null; if(Math.abs(dx)>70){ if(dx>0&&idx<cur.length-1){idx++;show();} else if(dx<0&&idx>0){idx--;show();} } });
  show();
}
function notebook(p){
  AR.$('#nbpg').innerHTML='ص <span class="n">'+p+'</span>';
  var qs=(window.BOOKQ&&BOOKQ[p])||[], sec='';
  var prev=(window.BOOKQ&&BOOKQ[p-1])||[]; if(prev.length && SECN[prev[prev.length-1][0]]) sec=prev[prev.length-1][0];
  var html='';
  if(!qs.length){
    html='<p class="hint">لا أسئلة مرقّمة في هذه الصفحة؛ اقرأها جيدًا، واكتب ملاحظاتك هنا.</p>'+box('p'+p+'-notes','ملاحظاتي');
  } else {
    qs.forEach(function(q){ if(q[0]) sec=q[0]; var lab=(SECN[sec]||sec||'سؤال')+' · '+(q[2]||('س'+q[1])); html+=box('p'+p+'-'+(sec||'q')+'-'+q[1], lab); });
  }
  var nbq=AR.$('#nbq'); nbq.innerHTML=html;
  AR.$$('textarea',nbq).forEach(function(ta){
    var t; ta.oninput=function(){ clearTimeout(t); t=setTimeout(function(){ AR.state.notes[ta.dataset.k]=ta.value; AR.save(); AR.$('#saved').textContent='✓ حُفظت إجابتك'; setTimeout(function(){AR.$('#saved').textContent='';},1500); },400); };
  });
}
function box(k,lab){ var v=AR.state.notes[k]||''; var id='n_'+k.replace(/[^a-z0-9]/gi,'_')+Math.random().toString(36).slice(2,6); return '<div class="nq"><label for="'+id+'"><span class="tag">'+lab.split(' · ')[0]+'</span>'+(lab.split(' · ')[1]||'')+'</label><textarea id="'+id+'" data-k="'+k+'" placeholder="اكتب إجابتك هنا...">'+AR.esc(v)+'</textarea></div>'; }
window.addEventListener('hashchange',render);
render();
})();
