
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeNinetyDayPlan(){
  var name=document.getElementById('name').value.trim();
  var role=document.getElementById('role').value.trim();
  var goal30=document.getElementById('goal30').value.trim();
  var goal60=document.getElementById('goal60').value.trim();
  var goal90=document.getElementById('goal90').value.trim();
  if(!name||!role||!goal30||!goal60||!goal90){alert('Fill in name, role and all three goals.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FIRST 90 DAYS — '+name+' ('+role+')</h3><p>Day 30: '+goal30+'.</p><p>Day 60: '+goal60+'.</p><p>Day 90: '+goal90+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
