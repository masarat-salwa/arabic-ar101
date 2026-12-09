(function(){
AR.chrome('ws');
var h='<section class="phead" style="--c:var(--pl)"><div class="gl">ع</div><div class="wrap"><div><h1>أوراق العمل الأساسية</h1><p>ورقة لكل درس (<span class="n">36</span> ورقة): بعناوين تعليمات الكتاب وبأسئلة مختلفة عن تدريباته. تُحلّ على الشاشة بتصحيح فوري، أو تُطبع نسختين في ورقة A4 مع خط قص وشعار المدرسة وخانات الاسم والصف والتاريخ.</p></div><img class="ic" src="assets/img/t_print.webp" alt=""></div></section><div class="wrap">';
AR.topics.forEach(function(T){
  h+='<h2 class="h-reem" style="font-size:2rem;margin:1.8rem 0 .8rem;color:#fff"><span style="color:var(--'+T.color+')">'+T.letter+'</span> '+AR.esc(T.title)+'</h2><div class="wsl">'+T.lessons.map(function(L){ var k=T.id+'-'+L.n, w=AR.state.ws[k];
    return '<div class="wsi" style="--c:var(--'+T.color+')"><span class="muted">الدرس '+AR.ORD[L.n-1]+' · ص <span class="n">'+L.pages[0]+'</span></span><b>'+AR.esc(L.title)+'</b>'+(w?'<span class="pill g">حُلّت · <span class="n">'+w.s+'%</span></span>':'')+'<div class="a"><a class="btn a sm" href="worksheet.html#'+k+'">حلّ على الشاشة</a><a class="btn s sm" href="worksheet.html#'+k+'/print">اطبع ⎙</a></div></div>'; }).join('')+'</div>';
});
AR.$('#main').innerHTML=h+'</div>';
})();
