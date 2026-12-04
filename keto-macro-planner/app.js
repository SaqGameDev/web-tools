
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fmt(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function ketoMacros(calories){return {fat:Math.round(calories*0.7/9), protein:Math.round(calories*0.2/4), carbs:Math.round(calories*0.1/4)};}
function calcKeto(){
  var calories=parseFloat(document.getElementById('calories').value);
  if(isNaN(calories)||calories<=0){alert('Enter daily calories.');return;}
  var m=ketoMacros(calories);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">KETO MACROS — '+fmt(calories,0)+' kcal</h3><p>Fat: <b>'+fmt(m.fat,0)+' g</b> (70%).</p><p>Protein: <b>'+fmt(m.protein,0)+' g</b> (20%).</p><p>Carbs: <b>'+fmt(m.carbs,0)+' g</b> (10%).</p>';
  document.getElementById('out').style.display='block';
}
