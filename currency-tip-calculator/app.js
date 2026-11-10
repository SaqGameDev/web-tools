
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function tipCalc(bill, pct){
  var tip=Math.round(bill*pct/100*100)/100;
  return {tip: tip, total: Math.round((bill+tip)*100)/100};
}
function showTip(){
  var bill=parseFloat(document.getElementById('bill').value);
  var pct=parseFloat(document.getElementById('pct').value);
  if(isNaN(bill)||isNaN(pct)){alert('Enter a bill amount and a tip percent.');return;}
  var r=tipCalc(bill, pct);
  document.getElementById('out').innerHTML='<h3>TIP</h3><p>Tip <b>'+r.tip+'</b>, total to pay <b>'+r.total+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
