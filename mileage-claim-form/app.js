
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function mileageClaim(miles, rate){return Math.round(miles*rate*100)/100;}
function makeMileageClaim(){
  var miles=parseFloat(document.getElementById('miles').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(isNaN(miles)||isNaN(rate)){alert('Fill in miles and rate.');return;}
  document.getElementById('out').innerHTML='<h3>MILEAGE CLAIM</h3><p style="font-size:24px">'+m(miles,0,2)+' miles at '+rate+' a mile — claim <b>'+m(mileageClaim(miles, rate),2)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
