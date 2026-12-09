(function(){
AR.chrome('exam');
var main=AR.$('#main'), timerId=null;
function setup(){
  clearInterval(timerId);
  var hist=AR.state.exam.slice(-5).reverse();
  main.innerHTML='<section class="phead" style="--c:var(--pg)"><div class="gl">ز</div><div class="wrap"><div><h1>محاكاة الاختبار</h1><p>اختبار بزمن حقيقي وأسئلة عشوائية من دروس المقرر. عند انتهاء الوقت يُصحَّح الاختبار تلقائيًا، ثم يمكنك المراجعة وإعادة المحاولة.</p></div><img class="ic" src="assets/img/t_quiz.webp" alt=""></div></section>'+
  '<div class="wrap"><div class="exsetup"><div class="card"><h3>1. المواضيع</h3>'+AR.topics.map(function(T){return '<label class="chk"><input type="checkbox" value="'+T.id+'" checked> '+T.letter+' · '+AR.esc(T.title)+'</label>';}).join('')+'</div>'+
  '<div class="card"><h3>2. عدد الأسئلة</h3>'+[10,20,30].map(function(n,i){return '<label class="chk"><input type="radio" name="n" value="'+n+'"'+(i===1?' checked':'')+'> <span class="n">'+n+'</span> سؤالًا</label>';}).join('')+'</div>'+
  '<div class="card"><h3>3. الزمن</h3>'+[10,20,30].map(function(n,i){return '<label class="chk"><input type="radio" name="m" value="'+n+'"'+(i===1?' checked':'')+'> <span class="n">'+n+'</span> دقيقة</label>';}).join('')+'</div></div>'+
  '<div style="margin-top:1.4rem;display:flex;gap:1rem;flex-wrap:wrap"><button class="btn a" id="go" style="font-size:1.4rem;padding:1rem 2.2rem">ابدأ الاختبار ⏱</button></div>'+
  (hist.length?'<div class="card" style="margin-top:1.6rem"><h3 class="h-reem" style="font-size:1.4rem;color:var(--sf);margin-bottom:.5rem">آخر المحاولات</h3>'+hist.map(function(h){return '<div style="display:flex;gap:1rem;padding:.3rem 0;border-bottom:1px dashed #ffffff22"><span class="n">'+h.s+'/'+h.n+'</span><span class="n">'+Math.round(h.s/h.n*100)+'%</span><span class="muted">'+new Date(h.d).toLocaleDateString('ar-KW-u-nu-latn')+'</span></div>';}).join('')+'</div>':'')+'</div>';
  AR.$('#go').onclick=function(){
    var ts=AR.$$('.exsetup input[type=checkbox]:checked').map(function(x){return +x.value;});
    if(!ts.length){ AR.toast('اختر موضوعًا واحدًا على الأقل'); return; }
    run(ts, +AR.$('input[name=n]:checked').value, +AR.$('input[name=m]:checked').value);
  };
}
function run(ts,n,m){
  var pool=AR.bank().filter(function(q){return ts.indexOf(q.t)>=0;});
  n=Math.min(n,pool.length);
  main.innerHTML='<section class="phead" style="--c:var(--pg)"><div class="wrap"><div><h1>محاكاة الاختبار</h1><p><span class="n">'+n+'</span> سؤالًا · <span class="n">'+m+'</span> دقيقة</p></div></div></section><div class="wrap"><div class="timer" id="tm"><span>الوقت المتبقي</span><span class="t" id="tt"></span><span id="ta"></span><span class="grid"><button class="btn s sm" id="quit">إنهاء والعودة</button></span></div><div id="ex"></div></div>';
  var end=Date.now()+m*60000, box=AR.$('#ex');
  AR.quiz(box,pool,{pick:n,after:'<button class="btn s" id="again">اختبار جديد</button>',onDone:function(s,t){ clearInterval(timerId); AR.$('#tm').style.background='var(--tq)'; AR.$('#tt').textContent='انتهى'; AR.state.exam.push({s:s,n:t,d:Date.now()}); AR.save(); var a=AR.$('#again'); if(a) a.onclick=setup; }});
  function tick(){
    var left=Math.max(0,end-Date.now()), mm=Math.floor(left/60000), ss=Math.floor(left%60000/1000);
    AR.$('#tt').textContent=(mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss;
    var done=AR.$$('.qcard .opt.sel',box).length; AR.$('#ta').innerHTML='أجبت <span class="n">'+done+'/'+n+'</span>';
    if(left<=0){ clearInterval(timerId); var b=AR.$('.qsubmit',box); if(b&&!b.hidden){ AR.toast('انتهى الوقت! يتم التصحيح الآن'); b.click(); } }
  }
  tick(); timerId=setInterval(tick,1000);
  AR.$('#quit').onclick=setup;
  window.scrollTo(0,0);
}
setup();
})();
