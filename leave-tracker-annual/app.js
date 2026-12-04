
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysLeft(allowance, taken){return Math.round((allowance-taken)*100)/100;}
function showLeave(){
  var allowance=parseFloat(document.getElementById('allowance').value);
  var taken=parseFloat(document.getElementById('taken').value);
  if(isNaN(allowance)||isNaN(taken)){alert('Fill in allowance and days taken.');return;}
  document.getElementById('out').innerHTML='<h3>ANNUAL LEAVE</h3><p style="font-size:24px">Allowance: '+allowance+' days. Taken: '+taken+' days. Left: <b>'+daysLeft(allowance, taken)+'</b> days.</p>';
  document.getElementById('out').style.display='block';
}
