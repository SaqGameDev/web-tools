
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function phishingRisk(signs){
  if(signs===0){return 'Low risk — but stay alert.';}
  if(signs<=2){return 'Medium risk — check the sender before you click anything.';}
  return 'High risk — do not click anything or reply.';
}
function showPhishingRisk(){
  var boxes=document.querySelectorAll('.ph');
  var signs=0; boxes.forEach(function(b){if(b.checked)signs++;});
  document.getElementById('out').innerHTML='<h3>PHISHING CHECK</h3><p style="font-size:24px">'+signs+' warning sign(s) — '+phishingRisk(signs)+'</p>';
  document.getElementById('out').style.display='block';
}
