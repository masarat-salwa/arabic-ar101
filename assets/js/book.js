(function(){
AR.chrome('book');
var MIN=0, MAX=174, EXTRA=[];
var tocH='<h3>البداية</h3><a href="#0" data-p="0"><span>الغلاف</span></a><a href="#9" data-p="9"><span>المحتوى (1)</span><span class="n">9</span></a><a href="#10" data-p="10"><span>المحتوى (2)</span><span class="n">10</span></a><a href="#11" data-p="11"><span>المقدمة</span><span class="n">11</span></a><a href="#13" data-p="13"><span>نواتج التعلّم</span><span class="n">13</span></a>';
AR.topics.forEach(function(T){
  tocH+='<h3>'+T.letter+' · '+AR.esc(T.title)+'</h3><a href="#'+T.start+'" data-p="'+T.start+'"><span>مدخل الموضوع</span><span class="n">'+T.start+'</span></a><a href="#'+T.text[0]+'" data-p="'+T.text[0]+'"><span>النص</span><span class="n">'+T.text[0]+'</span></a>';
  T.lessons.forEach(function(L){ tocH+='<a href="#'+L.pages[0]+'" data-p="'+L.pages[0]+'"><span>'+L.n+'. '+AR.esc(L.title)+'</span><span class="n">'+L.pages[0]+'</span></a>'; });
});
tocH+='<h3>الملحق</h3><a href="#172" data-p="172"><span>المصادر والمراجع</span><span class="n">172</span></a><a href="#174" data-p="174"><span>الغلاف الأخير</span><span class="n">174</span></a>';
AR.$('#main').innerHTML='<section class="phead" style="--c:var(--sea)"><div class="gl">ك</div><div class="wrap"><div><h1>كتاب الطالب</h1><p>اللغة العربية · مقرر AR 101 · الفصل الأول · نظام المسارات. الصفحات كما هي في الكتاب، والآيات تظهر كما وردت فيه.</p></div><img class="ic" src="assets/img/t_test.webp" alt=""></div></section>'+
 '<div class="wrap"><div class="bk"><aside class="toc" id="toc" aria-label="فهرس الكتاب">'+tocH+'</aside><div class="bview"><div class="vbar"><button class="vbtn" id="prev" aria-label="الصفحة السابقة">→</button><label class="lbl" for="pin">ص</label><input id="pin" type="number" inputmode="numeric" min="0" max="174"><button class="vbtn" id="next" aria-label="الصفحة التالية">←</button><button class="vbtn" id="tocb" style="display:none">الفهرس</button><span class="sp"></span><button class="vbtn" id="fit">صفحة كاملة</button><button class="vbtn" id="zoom">تكبير</button><a class="vbtn" id="lesson" style="display:grid;place-items:center">افتح الدرس</a></div><div class="pagebox" id="pbox"><img id="img" alt="صفحة من الكتاب" width="1000" height="1286"></div></div></div></div>';
var all=EXTRA.concat((function(){var a=[];for(var i=MIN;i<=MAX;i++)a.push(i);return a;})());
function cur(){ var p=parseInt((location.hash||'#17').slice(1),10); return all.indexOf(p)<0?17:p; }
function lessonOf(p){ for(var i=0;i<AR.topics.length;i++){ var T=AR.topics[i]; for(var j=0;j<T.lessons.length;j++){ var L=T.lessons[j]; if(p>=L.pages[0]&&p<=L.pages[1]) return T.id+'-'+L.n; } if(p>=T.start&&p<T.lessons[0].pages[0]) return T.id+'-1'; } return null; }
function show(){
  var p=cur(); AR.$('#img').src=AR.page(p); AR.$('#pin').value=p;
  var k=all.indexOf(p); AR.$('#prev').disabled=k<=0; AR.$('#next').disabled=k>=all.length-1;
  var ls=lessonOf(p), a=AR.$('#lesson'); if(ls){a.href='lesson.html#'+ls;a.style.display='grid';} else a.style.display='none';
  AR.$$('#toc a').forEach(function(x){ x.classList.toggle('on', +x.dataset.p===p); });
  var nx=all[k+1]; if(nx!=null){ var im=new Image(); im.src=AR.page(nx); }
  AR.$('#pbox').scrollTop=0;
}
function go(d){ var k=all.indexOf(cur())+d; if(k>=0&&k<all.length) location.hash='#'+all[k]; }
AR.$('#prev').onclick=function(){go(-1);}; AR.$('#next').onclick=function(){go(1);};
AR.$('#pin').onchange=function(){ var v=parseInt(this.value,10); if(all.indexOf(v)>=0) location.hash='#'+v; else AR.toast('اكتب رقم صفحة بين 0 و174'); };
AR.$('#zoom').onclick=function(){ var b=AR.$('#pbox'); b.classList.remove('fit'); b.classList.toggle('zoom'); this.textContent=b.classList.contains('zoom')?'ملاءمة':'تكبير'; };
AR.$('#fit').onclick=function(){ var b=AR.$('#pbox'); b.classList.remove('zoom'); b.classList.toggle('fit'); };
if(window.innerWidth<=1000){ var tb=AR.$('#tocb'); tb.style.display=''; tb.onclick=function(){ AR.$('#toc').classList.toggle('show'); }; }
document.addEventListener('keydown',function(e){ if(e.target.tagName==='INPUT') return; if(e.key==='ArrowLeft') go(1); if(e.key==='ArrowRight') go(-1); });
var sx=null, box=AR.$('#pbox');
box.addEventListener('touchstart',function(e){ if(e.touches.length===1) sx=e.touches[0].clientX; },{passive:true});
box.addEventListener('touchend',function(e){ if(sx==null||box.classList.contains('zoom')) return; var dx=e.changedTouches[0].clientX-sx; sx=null; if(Math.abs(dx)>70) go(dx>0?1:-1); });
window.addEventListener('hashchange',show); show();
})();
