(function(){
AR.chrome('bank');
var B=AR.bank(), ft=0, fk='', pg=0, PER=10;
var KINDS=[['','كل المهارات'],['fikr','البناء الفكري'],['mojam','المعجم والدلالة'],['loghawi','البناء اللغوي'],['balagha','البلاغة'],['nahw','النحو'],['tabeer','التعبير'],['tadreeb','التدريب']];
AR.$('#main').innerHTML='<section class="phead" style="--c:var(--pl)"><div class="gl">س</div><div class="wrap"><div><h1>بنك الأسئلة</h1><p>'+B.length+' سؤالًا من دروس المقرر. اختر الموضوع والمهارة، واضغط الإجابة لترى التصحيح فورًا.</p></div><img class="ic" src="assets/img/t_quiz.webp" alt=""></div></section><div class="wrap">'+
 '<div class="filters"><span class="lbl">الموضوع:</span><button class="fbtn on" data-t="0">الكل</button>'+AR.topics.map(function(T){return '<button class="fbtn" data-t="'+T.id+'">'+T.letter+' · '+AR.esc(T.short)+'</button>';}).join('')+'</div>'+
 '<div class="filters"><span class="lbl">المهارة:</span>'+KINDS.map(function(k,i){return '<button class="fbtn'+(i===0?' on':'')+'" data-k="'+k[0]+'">'+k[1]+'</button>';}).join('')+'</div>'+
 '<div id="cnt" class="muted" style="margin-bottom:.8rem"></div><div id="list" class="bkl"></div><div class="pager" id="pager"></div></div>';
AR.$$('[data-t]').forEach(function(b){ b.onclick=function(){ ft=+b.dataset.t; pg=0; AR.$$('[data-t]').forEach(function(x){x.classList.toggle('on',x===b);}); draw(); }; });
AR.$$('[data-k]').forEach(function(b){ b.onclick=function(){ fk=b.dataset.k; pg=0; AR.$$('[data-k]').forEach(function(x){x.classList.toggle('on',x===b);}); draw(); }; });
function draw(){
  var L=B.filter(function(q){ return (!ft||q.t===ft)&&(!fk||q.kind===fk); });
  var pages=Math.max(1,Math.ceil(L.length/PER)); if(pg>=pages) pg=0;
  AR.$('#cnt').innerHTML='<span class="n">'+L.length+'</span> سؤالًا · الصفحة <span class="n">'+(pg+1)+'</span> من <span class="n">'+pages+'</span>';
  var part=L.slice(pg*PER,pg*PER+PER);
  AR.$('#list').innerHTML=part.map(function(q,i){ var o=AR.shuffle(q.a); return '<div class="qcard" data-r="'+AR.esc(q.a[0])+'"><div class="qh"><span class="qn">'+(pg*PER+i+1)+'</span><span>'+AR.esc(q.q)+'<br><span class="tag src">'+AR.esc(q.src)+'</span></span></div><div class="opts">'+o.map(function(x,j){return '<button class="opt" data-v="'+AR.esc(x)+'"><span class="l">'+AR.LET[j]+'</span><span>'+AR.esc(x)+'</span></button>';}).join('')+'</div>'+(q.h?'<div class="fb ok" hidden>'+AR.esc(q.h)+'</div>':'')+'</div>'; }).join('')||'<div class="empty">لا أسئلة بهذا الاختيار.</div>';
  AR.$$('#list .qcard').forEach(function(c){ AR.$$('.opt',c).forEach(function(b){ b.onclick=function(){ if(c.dataset.d) return; c.dataset.d=1; var ok=b.dataset.v===c.dataset.r; AR.$$('.opt',c).forEach(function(x){ if(x.dataset.v===c.dataset.r) x.classList.add('ok'); }); if(!ok) b.classList.add('no'); var f=AR.$('.fb',c); if(f){ f.hidden=false; f.className='fb '+(ok?'ok':'no'); f.textContent=(ok?'✓ صحيح. ':'✗ الصحيح: '+c.dataset.r+'. ')+f.textContent; } else { var d=document.createElement('div'); d.className='fb '+(ok?'ok':'no'); d.textContent=ok?'✓ صحيح.':'✗ الصحيح: '+c.dataset.r; c.appendChild(d);} }; }); });
  AR.$('#pager').innerHTML='<button class="btn s sm" id="pp"'+(pg?'':' disabled')+'>→ السابق</button><span class="n">'+(pg+1)+' / '+pages+'</span><button class="btn a sm" id="pn"'+(pg<pages-1?'':' disabled')+'>التالي ←</button>';
  AR.$('#pp').onclick=function(){ pg--; draw(); AR.$('#cnt').scrollIntoView(); };
  AR.$('#pn').onclick=function(){ pg++; draw(); AR.$('#cnt').scrollIntoView(); };
}
draw();
})();
