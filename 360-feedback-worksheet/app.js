
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeFeedback(){
  var giver=document.getElementById('giver').value.trim();
  var subject=document.getElementById('subject').value.trim();
  var strengths=document.getElementById('strengths').value.trim();
  var improve=document.getElementById('improve').value.trim();
  if(!giver||!subject||!strengths||!improve){alert('Fill in giver, subject, strengths and improvements.');return;}
  document.getElementById('out').innerHTML='<h3>360 FEEDBACK WORKSHEET</h3><p style="font-size:24px">From <b>'+giver+'</b> about <b>'+subject+'</b>.</p><p>Strengths: '+strengths+'.</p><p>To improve: '+improve+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
