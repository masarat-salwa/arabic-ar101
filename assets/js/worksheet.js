(function(){
AR.chrome('ws');
var main=AR.$('#main');
function parse(){ var h=(location.hash||'#1-1').slice(1).split('/'), p=h[0].split('-'), t=+p[0]||1, n=+p[1]||1; if(!AR.lesson(t,n)){t=1;n=1;} return {t:t,n:n,print:h[1]==='print'}; }
/* خلط ثابت حتى تتطابق النسختان المطبوعتان */
function seeded(a,seed){ a=a.slice(); var s=seed; for(var i=a.length-1;i>0;i--){ s=(s*9301+49297)%233280; var j=Math.floor(s/233280*(i+1)); var x=a[i];a[i]=a[j];a[j]=x; } return a; }
function norm(s){ return String(s).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim(); }
function render(){
  var r=parse(), T=AR.topic(r.t), L=AR.lesson(r.t,r.n), key=r.t+'-'+r.n, seed=r.t*100+r.n+Math.floor(Math.random()*1000);
  document.title='ورقة عمل: '+L.title+' · '+T.short;
  var head='<section class="phead no-print" style="--c:'+T.dark+'"><div class="gl">'+T.letter+'</div><div class="wrap"><div><div class="crumb" style="font-weight:700"><a href="worksheets.html" style="text-decoration:underline">أوراق العمل</a> › '+AR.esc(T.title)+'</div><h1>ورقة عمل: '+AR.esc(L.title)+'</h1><p>الدرس '+AR.ORD[L.n-1]+' · ص <span class="n">'+L.pages[0]+(L.pages[1]!==L.pages[0]?'–'+L.pages[1]:'')+'</span> · أسئلة مختلفة عن تدريبات الكتاب، بعناوين تعليماته.</p></div><div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-right:auto">'+
    (r.print?'<a class="btn s" href="#'+key+'">حلّ على الشاشة</a><button class="btn a" id="pr">اطبع الآن ⎙</button>':'<a class="btn a" href="#'+key+'/print">اطبع (نسختان A4) ⎙</a><a class="btn s" href="lesson.html#'+key+'">العودة إلى الدرس</a>')+'</div></div></section>';
  var secs=L.ws.map(function(s){ var c={h:s.h,t:s.t,items:s.items};
    if(s.t==='mc') c.items=s.items.map(function(it){ return {q:it.q,a:it.a,o:seeded(it.a,seed+it.q.length)}; });
    if(s.t==='match'){ c.right=seeded(s.items.map(function(x){return x[1];}).filter(function(v,i,a){return a.indexOf(v)===i;}),seed+3); }
    if(s.t==='order'){ c.shown=seeded(s.items,seed+7); if(c.shown.join()===s.items.join()) c.shown=s.items.slice().reverse(); }
    return c; });
  if(r.print){ main.innerHTML=head+'<div class="wrap" style="padding-top:1.2rem"><p class="muted no-print" style="margin-bottom:.8rem">معاينة الطباعة: نسختان متطابقتان في ورقة A4 بينهما خط قص. اضغط «اطبع الآن» واختر الورق A4.</p><div class="sheetwrap"><div class="sheet">'+copy(T,L,secs)+'<div class="cut"><span>✂</span></div>'+copy(T,L,secs)+'</div></div></div>';
    AR.$('#pr').onclick=function(){ window.print(); }; fit(); window.scrollTo(0,0); return; }
  var k=0;
  main.innerHTML=head+'<div class="wrap wsbody" style="padding-top:1.4rem">'+secs.map(function(s,si){
    var h='<div class="sec2" data-s="'+si+'"><h3><span class="k">'+(si+1)+'</span>'+AR.esc(s.h)+'</h3>';
    if(s.t==='mc') h+=s.items.map(function(it,ii){ return '<div class="wit" data-r="'+AR.esc(it.a[0])+'"><div class="q">'+AR.esc(it.q)+'</div><div class="opts">'+it.o.map(function(o,j){return '<button class="opt" data-v="'+AR.esc(o)+'"><span class="l">'+AR.LET[j]+'</span><span>'+AR.esc(o)+'</span></button>';}).join('')+'</div></div>'; }).join('');
    if(s.t==='tf') h+=s.items.map(function(it){ return '<div class="tfrow" data-r="'+(it[1]?1:0)+'"><button class="tb" data-v="1" aria-label="صح">✓</button><button class="tb" data-v="0" aria-label="خطأ">✗</button><span style="font-weight:800;font-size:1.08rem">'+AR.esc(it[0])+'</span></div>'; }).join('');
    if(s.t==='match') h+=s.items.map(function(it){ return '<div class="mrow" data-r="'+AR.esc(it[1])+'"><b>'+AR.esc(it[0])+'</b><select aria-label="اختر ما يناسب '+AR.esc(it[0])+'"><option value="">اختر...</option>'+s.right.map(function(x){return '<option>'+AR.esc(x)+'</option>';}).join('')+'</select></div>'; }).join('');
    if(s.t==='order') h+=s.shown.map(function(it){ var pos=s.items.indexOf(it)+1; return '<div class="mrow" data-r="'+pos+'"><select aria-label="الترتيب"><option value="">رقم</option>'+s.items.map(function(x,i){return '<option>'+(i+1)+'</option>';}).join('')+'</select><b style="min-width:0">'+AR.esc(it)+'</b></div>'; }).join('');
    if(s.t==='fill') h+=s.items.map(function(it){ return '<div class="wit" data-r="'+AR.esc(it.a)+'"><div class="q">'+AR.esc(it.q)+'</div><input type="text" aria-label="الإجابة" placeholder="اكتب الكلمة"></div>'; }).join('');
    if(s.t==='open') h+=s.items.map(function(it){ var id='o'+(k++); var sk='ws-'+key+'-'+id; return '<div class="wit open">'+(it.q?'<div class="q">'+AR.esc(it.q)+'</div>':'')+'<textarea data-k="'+sk+'" aria-label="إجابتك" placeholder="اكتب إجابتك...">'+AR.esc(AR.state.notes[sk]||'')+'</textarea><div class="model" hidden>نموذج إجابة: '+AR.esc(it.m)+'</div></div>'; }).join('');
    return h+'</div>';
  }).join('')+'<div style="display:flex;gap:.8rem;flex-wrap:wrap;align-items:center"><button class="btn a" id="chk">صحّح ورقتي</button><button class="btn s" id="again">ابدأ من جديد ↻</button></div><div id="wres" style="margin-top:1rem"></div></div>';
  AR.$$('.wit .opt').forEach(function(b){ b.onclick=function(){ var w=b.closest('.wit'); AR.$$('.opt',w).forEach(function(x){x.classList.remove('sel');}); b.classList.add('sel'); }; });
  AR.$$('.tfrow .tb').forEach(function(b){ b.onclick=function(){ var w=b.closest('.tfrow'); AR.$$('.tb',w).forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); }; });
  AR.$$('textarea[data-k]').forEach(function(ta){ ta.oninput=function(){ AR.state.notes[ta.dataset.k]=ta.value; AR.save(); }; });
  AR.$('#again').onclick=render;
  AR.$('#chk').onclick=function(){
    var tot=0, ok=0;
    function mark(el,good){ tot++; if(good) ok++; el.classList.remove('ok','no'); el.classList.add(good?'ok':'no'); }
    AR.$$('.wit[data-r]').forEach(function(w){ var sel=AR.$('.opt.sel',w), inp=AR.$('input',w);
      if(AR.$('.opt',w)){ AR.$$('.opt',w).forEach(function(x){ if(x.dataset.v===w.dataset.r) x.classList.add('ok'); }); if(sel&&sel.dataset.v!==w.dataset.r) sel.classList.add('no'); mark(w, sel&&sel.dataset.v===w.dataset.r); }
      else if(inp){ var g=norm(inp.value)===norm(w.dataset.r); mark(w,g); if(!g){ var d=document.createElement('div'); d.className='model'; d.textContent='الإجابة: '+w.dataset.r; w.appendChild(d);} } });
    AR.$$('.tfrow').forEach(function(w){ var on=AR.$('.tb.on',w); mark(w, on&&on.dataset.v===w.dataset.r); });
    AR.$$('.mrow').forEach(function(w){ var v=AR.$('select',w).value; mark(w, v===w.dataset.r); });
    AR.$$('.model[hidden]').forEach(function(m){ m.hidden=false; });
    var pct=tot?Math.round(ok/tot*100):100;
    AR.state.ws[key]={s:pct,t:Date.now()}; AR.save();
    AR.$('#wres').innerHTML='<div class="result"><div class="ring" style="--p:'+pct+'"><div><span><b>'+ok+'/'+tot+'</b><small class="n">'+pct+'%</small></span></div></div><div><h3>'+(pct>=80?'ممتاز!':'راجع الإجابات المعلّمة')+'</h3><p class="muted">الأسئلة المفتوحة لا تُصحَّح آليًا؛ قارن إجابتك بنموذج الإجابة الظاهر تحتها.</p></div></div>';
    AR.$('#chk').disabled=true;
  };
  window.scrollTo(0,0);
}
/* تصغير الخط تلقائيًا حتى تتسع كل نسخة لنصف الورقة */
function fit(){ var cs=AR.$$('.copy'), fs=11.6; function over(){ return cs.some(function(c){ return c.scrollHeight>c.clientHeight+1; }); }
  while(over() && fs>7.4){ fs-=0.3; cs.forEach(function(c){ c.style.fontSize=fs+'pt'; }); }
  document.body.setAttribute('data-fit', (over()?'overflow-':'ok-')+fs.toFixed(1)); }
function copy(T,L,secs){
  var h='<div class="copy"><div class="ch"><img src="assets/img/logo.png" alt=""><div class="t"><b>'+AR.SCHOOL+'</b><span>اللغة العربية · AR 101 · '+AR.esc(T.short)+' · الدرس '+AR.ORD[L.n-1]+'</span></div><div class="f"><span>الاسم:</span><i></i><span>الصف:</span><i></i><span>التاريخ:</span><i></i></div></div><div class="tit">ورقة عمل: '+AR.esc(L.title)+'</div>';
  secs.forEach(function(s,si){
    h+='<h4><span class="k">'+(si+1)+'</span>'+AR.esc(s.h)+'</h4>';
    if(s.t==='mc') s.items.forEach(function(it,ii){ h+='<div class="pi">'+(ii+1)+'. '+AR.esc(it.q)+'<div class="po">'+it.o.map(function(o){return '<span>'+AR.esc(o)+'</span>';}).join('')+'</div></div>'; });
    if(s.t==='tf') s.items.forEach(function(it,ii){ h+='<div class="pi">(   ) '+AR.esc(it[0])+'</div>'; });
    if(s.t==='match'){ if(s.right.length<s.items.length) h+='<div class="mt2">'+s.items.map(function(it,ii){ return '<div>'+(ii+1)+'. '+AR.esc(it[0])+'</div><div>........................</div>'; }).join('')+'</div>';
      else h+='<div class="mt2">'+s.items.map(function(it,ii){ return '<div>'+(ii+1)+'. '+AR.esc(it[0])+'</div><div>(  ) '+AR.esc(s.right[ii]||'')+'</div>'; }).join('')+'</div>'; }
    if(s.t==='order') s.shown.forEach(function(it){ h+='<div class="pi">(   ) '+AR.esc(it)+'</div>'; });
    if(s.t==='fill') s.items.forEach(function(it,ii){ h+='<div class="pi">'+(ii+1)+'. '+AR.esc(it.q).replace('ـــــ','..................')+'</div>'; });
    if(s.t==='open') s.items.forEach(function(it,ii){ if(it.q) h+='<div class="pi">'+AR.esc(it.q)+'</div>'; h+='<div class="ln"></div>'+(s.items.length===1?'<div class="ln"></div>':''); });
  });
  return h+'<div class="foot2"><span>تصميم وإعداد: أ. بروج شعيب</span><span>المديرة: أ. شريفة عبدالعزيز سعود الصقر</span><span>المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص</span></div></div>';
}
window.addEventListener('hashchange',render);
render();
})();
