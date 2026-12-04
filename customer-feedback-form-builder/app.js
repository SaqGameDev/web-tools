
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var QS=['How was your experience today?','Was our price fair?','Would you recommend us to a friend?','What should we do better?'];
(function(){document.getElementById('qs').innerHTML=QS.map(function(q){
  return '<label><input type="checkbox" class="fbq" style="width:auto" checked aria-label="Include question: '+q+'"> '+q+'</label>';}).join('');})();
function FB(){try{return JSON.parse(localStorage.getItem('wt_feedback')||'[]');}catch(e){return [];}}
function buildForm(){
  document.getElementById('formTitle').innerText='Feedback — '+(document.getElementById('biz').value||'your business');
  document.getElementById('formWrap').style.display='block'; renderFB();}
function submitFB(){var r=+document.getElementById('rating').value||0;
  if(r<1||r>5){alert('Give a rating from 1 to 5.');return;}
  var f=FB(); f.push({r:r, c:document.getElementById('comment').value.trim()}); localStorage.setItem('wt_feedback', JSON.stringify(f));
  document.getElementById('comment').value=''; renderFB();}
function renderFB(){var f=FB();
  var avg=f.length?(f.reduce(function(s,x){return s+x.r;},0)/f.length).toFixed(1):'—';
  document.getElementById('summary').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+f.length+' response(s) — average rating '+avg+'/5</b></p>'+f.map(function(x){return '<p>'+x.r+'/5 — '+x.c+'</p>';}).join('');
  document.getElementById('summary').style.display='block';}
