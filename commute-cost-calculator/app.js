
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function monthlyCommute(miles, cost, days){return Math.round(miles*cost*days*4*100)/100;}
function makeCommuteCost(){
  var miles=parseFloat(document.getElementById('miles').value);
  var cost=parseFloat(document.getElementById('cost').value);
  var days=parseFloat(document.getElementById('days').value);
  if(isNaN(miles)||isNaN(cost)||isNaN(days)){alert('Fill in miles, cost and days.');return;}
  document.getElementById('out').innerHTML='<h3>COMMUTE COST</h3><p>'+miles+' miles a day at '+cost+' a mile, '+days+' days a week — about <b>'+monthlyCommute(miles, cost, days)+'</b> a month.</p>';
  document.getElementById('out').style.display='block';
}
