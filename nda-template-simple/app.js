
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeNda(){
  var party1=document.getElementById('party1').value.trim();
  var party2=document.getElementById('party2').value.trim();
  var purpose=document.getElementById('purpose').value.trim();
  if(!party1||!party2||!purpose){alert('Fill in both parties and the purpose.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">NON-DISCLOSURE AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+party1+'</b> and <b>'+party2+'</b>.</p><p>Purpose: '+purpose+'. The receiving party will keep shared information confidential for 2 years and use it only for the stated purpose.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
