
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCareerPlan(){
  var current=document.getElementById('current').value.trim();
  var target=document.getElementById('target').value.trim();
  var months=parseInt(document.getElementById('months').value,10);
  if(!current||!target||isNaN(months)){alert('Fill in current role, target role and months.');return;}
  document.getElementById('out').innerHTML='<h3>CAREER CHANGE PLAN</h3><p style="font-size:24px">From '+current+' to '+target+' in '+months+' months.</p><p>Month 1: learn the core skill. Month '+Math.ceil(months/2)+': build a small project. Final month: apply for jobs.</p>';
  document.getElementById('out').style.display='block';
}
