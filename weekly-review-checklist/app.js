
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function saveReview(){
  var win=document.getElementById('win').value.trim(), lesson=document.getElementById('lesson').value.trim(), next=document.getElementById('next').value.trim();
  if(!win&&!lesson&&!next){alert('Write at least one thing.');return;}
  localStorage.setItem('wt_review', JSON.stringify({win:win, lesson:lesson, next:next, d:new Date().toLocaleDateString()}));
  renderReview();
}
function renderReview(){var raw=localStorage.getItem('wt_review');
  if(!raw)return;
  var r=JSON.parse(raw);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Weekly review — '+r.d+'</h3><p><b>Win:</b> '+r.win+'</p><p><b>Lesson:</b> '+r.lesson+'</p><p><b>Next week:</b> '+r.next+'</p>';
  document.getElementById('out').style.display='block';}
renderReview();
