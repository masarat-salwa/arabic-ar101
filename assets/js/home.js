(function(){
AR.chrome('home');
var last=AR.state.last||'1-1', lt=+last.split('-')[0];
AR.$('#resume').href='lesson.html#'+last;
AR.$('#t-solve').href='lesson.html#'+last; AR.$('#t-quiz').href='lesson.html#'+last+'/quiz';
var acc=AR.$('#acc'), open=lt;
function render(){
  acc.innerHTML=AR.topics.map(function(T){
    var ex=T.id===open, p=AR.topicProgress(T);
    return '<div class="pn'+(ex?' ex':'')+'" style="--c:'+T.dark+'" data-t="'+T.id+'"'+(ex?'':' role="button" tabindex="0" aria-label="افتح موضوع '+AR.esc(T.title)+'"')+'>'+
      '<img src="assets/img/'+T.img+'.webp" alt="" loading="lazy"><span class="gl" aria-hidden="true">'+T.letter+'</span><span class="no">الموضوع '+AR.ORD[T.id-1]+' · ص <span class="n">'+T.start+'</span></span>'+
      '<div class="in"><h3>'+AR.esc(T.title)+'</h3><span class="sub">'+AR.esc(T.sub)+'</span>'+
      '<div class="more"><div class="ls">'+T.lessons.map(function(L){ var k=T.id+'-'+L.n, q=AR.state.quiz[k];
        return '<a href="lesson.html#'+k+'"'+(k===last?' class="cur"':'')+'><b>'+L.n+'</b>'+AR.esc(L.title)+(q&&q.best>=80?'<span class="ck">✓</span>':'')+'</a>'; }).join('')+'</div>'+
      (T.quran?'<div class="mush"><b>المصحف</b>الآيات تُعرض كما وردت: صورة من صفحة الكتاب، بلا إعادة كتابة</div>':'')+
      '<div class="val">قيمة الموضوع: '+AR.esc(T.value)+'</div>'+
      '<div class="acts"><a class="btn a sm" href="lesson.html#'+T.id+'-1">ابدأ الموضوع ←</a><a class="btn s sm" href="book.html#'+T.text[0]+'">النص في الكتاب</a>'+AR.audioBtn('t'+T.id+'-about','نبذة عن الموضوع')+'</div>'+
      '<div class="bar" aria-label="التقدم '+p+'%"><i style="width:'+p+'%"></i></div></div></div></div>';
  }).join('');
  AR.$$('.pn:not(.ex)',acc).forEach(function(el){
    var go=function(){ open=+el.dataset.t; render(); };
    el.onclick=go; el.onkeydown=function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } };
  });
}
render();
var s=AR.stats();
AR.$('#pr').innerHTML='<div><b class="n">'+s.done+'</b><span>درسًا منجزًا من <span class="n">'+s.total+'</span></span></div><div><b class="n">'+s.avg+'%</b><span>متوسط الاختبارات</span></div><div><b class="n">'+s.solved+'</b><span>إجابة في دفتر الحل</span></div><div><b class="n">'+s.stars+'</b><span>نجمة</span></div>'+
 '<div class="md"><img src="assets/img/t_medal.webp" alt="">'+(s.done? 'أحسنت! تابع من حيث توقفت':'ابدأ أول درس واجمع نجومك')+'</div>';
})();
