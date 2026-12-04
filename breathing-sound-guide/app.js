
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function breathCycle(inhale, exhale){return inhale+exhale;}
function breathsPerMinute(inhale, exhale){return Math.round(60/(inhale+exhale)*10)/10;}
function calcBreathing(){
  var inhale=parseFloat(document.getElementById('inhale').value);
  var exhale=parseFloat(document.getElementById('exhale').value);
  if(isNaN(inhale)||isNaN(exhale)||inhale<=0||exhale<=0){alert('Enter an inhale and exhale time.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BREATHING PACE</h3><p>One breath takes '+breathCycle(inhale, exhale)+' seconds — about <b>'+breathsPerMinute(inhale, exhale)+' breaths per minute</b>.</p><p>Breathe in for '+inhale+'s, out for '+exhale+'s, and let the shoulders drop.</p>';
  document.getElementById('out').style.display='block';
}
