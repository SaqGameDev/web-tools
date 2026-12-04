
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function makeOffer(){
  var employer=document.getElementById('employer').value.trim();
  var candidate=document.getElementById('candidate').value.trim();
  var role=document.getElementById('role').value.trim();
  var salary=document.getElementById('salary').value;
  var start=document.getElementById('start').value;
  if(!employer||!candidate||!role||!salary||!start){alert('Fill in employer, candidate, role, salary and start date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EMPLOYMENT OFFER LETTER (DRAFT)</h3><p><b>'+employer+'</b> offers <b>'+candidate+'</b> the role of '+role+' at a salary of '+m(salary,0)+', starting '+start+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
