(function(){
AR.chrome('progress');
var s=AR.stats();
function pill(q){ if(!q) return '<span class="pill x">لم يبدأ</span>'; var c=q.best>=80?'g':q.best>=50?'y':'r'; return '<span class="pill '+c+'"><span class="n">'+q.best+'%</span></span>'; }
var html='<section class="phead" style="--c:var(--sea)"><div class="gl">ت</div><div class="wrap"><div><h1>تقدّمي</h1><p>درجاتك ونجومك محفوظة على هذا الجهاز فقط. الدرس يُعدّ منجزًا عند الحصول على <span class="n">80%</span> أو أكثر في اختباره.</p></div><img class="ic" src="assets/img/t_medal.webp" alt=""></div></section><div class="wrap">'+
 '<div class="filters" style="gap:1rem"><span class="chip" style="font-size:1.1rem">دروس منجزة: <b class="n">'+s.done+'/'+s.total+'</b></span><span class="chip" style="font-size:1.1rem">متوسط الاختبارات: <b class="n">'+s.avg+'%</b></span><span class="chip" style="font-size:1.1rem">إجابات في دفتر الحل: <b class="n">'+s.solved+'</b></span><span class="chip" style="font-size:1.1rem">النجوم: <b class="n">'+s.stars+'</b> ★</span></div>';
AR.topics.forEach(function(T){
  html+='<h2 class="h-reem" style="font-size:2rem;margin:1.6rem 0 .4rem;color:#fff"><span style="color:var(--'+T.color+')">'+T.letter+'</span> '+AR.esc(T.title)+' <span class="n muted" style="font-size:1.1rem">'+AR.topicProgress(T)+'%</span></h2><table class="ptab"><thead><tr><th>الدرس</th><th>أفضل نتيجة</th><th class="hm">المحاولات</th><th class="hm">ورقة العمل</th><th></th></tr></thead><tbody>'+
   T.lessons.map(function(L){ var k=T.id+'-'+L.n, q=AR.state.quiz[k], w=AR.state.ws[k];
     return '<tr><td><span class="n">'+L.n+'</span>. '+AR.esc(L.title)+'</td><td>'+pill(q)+'</td><td class="hm"><span class="n">'+(q?q.att:0)+'</span></td><td class="hm">'+(w?'<span class="pill g">حُلّت <span class="n">'+(w.s!=null?w.s+'%':'')+'</span></span>':'<span class="pill x">—</span>')+'</td><td><a class="btn sm '+(q&&q.best>=80?'s':'a')+'" href="lesson.html#'+k+'">'+(q?'راجع':'ابدأ')+'</a></td></tr>'; }).join('')+'</tbody></table>';
});
html+='<div style="margin-top:2rem"><button class="btn p sm" id="reset">مسح تقدّمي من هذا الجهاز</button></div></div>';
AR.$('#main').innerHTML=html;
AR.$('#reset').onclick=function(){ if(confirm('سيُمسح كل تقدّمك وإجاباتك المحفوظة على هذا الجهاز. هل أنت متأكد؟')){ var fs=AR.state.fs; localStorage.removeItem('ar101-v1'); AR.state={fs:fs}; AR.save(); location.reload(); } };
})();
