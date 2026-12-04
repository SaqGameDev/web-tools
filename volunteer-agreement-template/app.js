
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeVolunteer(){
  var volunteer=document.getElementById('volunteer').value.trim();
  var charity=document.getElementById('charity').value.trim();
  var role=document.getElementById('role').value.trim();
  var hours=document.getElementById('hours').value;
  if(!volunteer||!charity||!role||!hours){alert('Fill in volunteer, charity, role and hours.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VOLUNTEER AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+charity+'</b> and <b>'+volunteer+'</b>.</p><p>Role: '+role+', '+hours+' hours a week. The volunteer is unpaid and can end this at any time.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
