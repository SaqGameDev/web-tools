
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function commission(sales, rate){return Math.round(sales*rate/100*100)/100;}
function makeCommission(){
  var sales=parseFloat(document.getElementById('sales').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(isNaN(sales)||isNaN(rate)){alert('Fill in sales amount and rate.');return;}
  document.getElementById('out').innerHTML='<h3>COMMISSION</h3><p>Sales: '+sales+' at '+rate+'% — commission <b>'+commission(sales, rate)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
