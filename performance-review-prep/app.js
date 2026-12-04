
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeReviewPrep(){
  var name=document.getElementById('name').value.trim();
  var period=document.getElementById('period').value.trim();
  var achievements=document.getElementById('achievements').value.trim();
  if(!name||!period||!achievements){alert('Fill in name, period and achievements.');return;}
  document.getElementById('out').innerHTML='<h3>PERFORMANCE REVIEW PREP</h3><p style="font-size:24px"><b>'+name+'</b> — '+period+'.</p><p>Achievements: '+achievements+'</p><p>Also prepare: one goal for next year and one thing you want to learn.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
