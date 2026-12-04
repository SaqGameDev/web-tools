
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePromotionCase(){
  var name=document.getElementById('name').value.trim();
  var role=document.getElementById('role').value.trim();
  var achievements=document.getElementById('achievements').value.trim();
  if(!name||!role||!achievements){alert('Fill in name, role and achievements.');return;}
  document.getElementById('out').innerHTML='<h3>PROMOTION CASE</h3><p style="font-size:24px">I, <b>'+name+'</b>, ask for promotion to '+role+'.</p><p>My achievements: '+achievements+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
