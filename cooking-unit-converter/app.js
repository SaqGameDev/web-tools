
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cupsToMl(cups){return Math.round(cups*236.588);}
function showCooking(){
  var cups=parseFloat(document.getElementById('cups').value);
  if(isNaN(cups)){alert('Enter an amount in cups.');return;}
  document.getElementById('out').innerHTML='<h3>COOKING UNITS</h3><p style="font-size:24px">'+cups+' cups = <b>'+cupsToMl(cups)+' ml</b>.</p>';
  document.getElementById('out').style.display='block';
}
