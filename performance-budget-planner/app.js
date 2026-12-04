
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
function budgetCheck(budget, current){
  if(current<=budget){return 'Inside budget — '+m(current,0,2)+' KB of '+m(budget,0,2)+' KB.';}
  return 'Over budget by '+m(current-budget,0,2)+' KB.';
}
function showBudget(){
  var budget=parseFloat(document.getElementById('budget').value);
  var current=parseFloat(document.getElementById('current').value);
  if(isNaN(budget)||isNaN(current)){alert('Fill in budget and current weight.');return;}
  document.getElementById('out').innerHTML='<h3>PERFORMANCE BUDGET</h3><p style="font-size:24px">'+budgetCheck(budget, current)+'</p>';
  document.getElementById('out').style.display='block';
}
