
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function percentOf(value, pct){return Math.round(value*pct/100*100)/100;}
function m(v,min,max){return v.toLocaleString('en-US',{minimumFractionDigits:min,maximumFractionDigits:max});}
function showPercent(){
  var value=parseFloat(document.getElementById('value').value);
  var pct=parseFloat(document.getElementById('pct').value);
  if(isNaN(value)||isNaN(pct)){alert('Enter a value and a percent.');return;}
  document.getElementById('out').innerHTML='<h3>PERCENTAGE</h3><p style="font-size:24px">'+m(pct,0,2)+'% of '+m(value,0,2)+' = <b>'+m(percentOf(value, pct),0,2)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
