
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function heatingCost(kw, hoursPerDay, days, rate){return Math.round(kw*hoursPerDay*days*rate*100)/100;}
function calcHeating(){
  var kw=parseFloat(document.getElementById('kw').value);
  var hours=parseFloat(document.getElementById('hours').value);
  var days=parseFloat(document.getElementById('days').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(isNaN(kw)||isNaN(hours)||isNaN(days)||isNaN(rate)){alert('Enter power, hours, days and a rate.');return;}
  var cost=heatingCost(kw, hours, days, rate);
  document.getElementById('out').innerHTML='<h3>HEATING COST</h3><p style="font-size:24px">'+kw+' kW for '+hours+' hours a day over '+days+' days = <b>'+m(cost,2,2)+'</b> for the season.</p>';
  document.getElementById('out').style.display='block';
}
