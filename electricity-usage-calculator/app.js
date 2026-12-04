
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
function monthlyKwh(watts, hoursPerDay){return Math.round(watts*hoursPerDay*30/1000*100)/100;}
function calcElectricity(){
  var appliance=document.getElementById('appliance').value.trim()||'Appliance';
  var watts=parseFloat(document.getElementById('watts').value);
  var hours=parseFloat(document.getElementById('hours').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(isNaN(watts)||isNaN(hours)||isNaN(rate)){alert('Enter watts, hours and a rate.');return;}
  var kwh=monthlyKwh(watts, hours);
  var cost=Math.round(kwh*rate*100)/100;
  document.getElementById('out').innerHTML='<h3>ELECTRICITY — '+appliance+'</h3><p>'+m(kwh,0,2)+' kWh per month.</p><p style="font-size:24px">Cost: <b>'+m(cost,2,2)+'</b> per month at '+rate+' per kWh.</p>';
  document.getElementById('out').style.display='block';
}
