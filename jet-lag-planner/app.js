
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function tzShift(homeOffset, destOffset){return Math.abs(destOffset-homeOffset);}
function planJetLag(){
  var home=parseFloat(document.getElementById('home').value);
  var dest=parseFloat(document.getElementById('dest').value);
  var flight=parseFloat(document.getElementById('flight').value);
  if(isNaN(home)||isNaN(dest)||isNaN(flight)){alert('Enter both time zones and the flight duration.');return;}
  var shift=tzShift(home, dest);
  var days=Math.ceil(shift/2);
  document.getElementById('out').innerHTML='<h3>JET LAG PLAN</h3><p style="font-size:24px">Time shift: <b>'+shift+' hour(s)</b> across a '+flight+'-hour flight.</p><p>Shift your sleep by 1 hour a day for '+shift+' days before flying, and allow about '+days+' day(s) to adjust after landing.</p><p>Fly east: sleep earlier. Fly west: sleep later.</p>';
  document.getElementById('out').style.display='block';
}
