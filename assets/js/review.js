(function(){
AR.chrome('review');
/* التدريبات العامة الختامية: الأسبوع الثالث عشر في خطة توزيع المنهج (تدريبات عامة على ما سبق دراسته: نحو وبلاغة) */
function pool(n){ var r=[]; AR.topics.forEach(function(T){ var L=AR.lesson(T.id,n); L.q.forEach(function(q){ r.push({q:q.q,a:q.a,h:q.h,src:T.short+' · '+L.title}); }); }); return r; }
function list(n){ return AR.topics.map(function(T){ var L=AR.lesson(T.id,n); return '<a href="lesson.html#'+T.id+'-'+n+'">'+AR.esc(L.title)+'</a>'; }).join(' · '); }
AR.$('#main').innerHTML='<section class="phead" style="--c:var(--tq)"><div class="gl">خ</div><div class="wrap"><div><h1>التدريبات العامة الختامية</h1><p>كما في خطة توزيع المنهج (الأسبوع الثالث عشر): تدريبات عامة على ما سبق دراسته في النحو والبلاغة، من دروس المواضيع الأربعة. في كل محاولة 10 أسئلة بترتيب جديد.</p></div><img class="ic" src="assets/img/t_quiz.webp" alt=""></div></section>'+
 '<div class="wrap"><section class="rvsec"><h2 class="h-reem">1. تدريبات عامة في النحو</h2><p class="muted">'+list(7)+'</p><div id="qn"></div></section>'+
 '<section class="rvsec"><h2 class="h-reem">2. تدريبات عامة في البلاغة</h2><p class="muted">'+list(6)+'</p><div id="qb"></div></section></div>';
AR.quiz(AR.$('#qn'), pool(7), {key:'review-nahw', pick:10});
AR.quiz(AR.$('#qb'), pool(6), {key:'review-bal', pick:10});
})();
