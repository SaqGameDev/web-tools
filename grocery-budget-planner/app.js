
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function remainingBudget(budget, spent){return Math.round((budget-spent)*100)/100;}
function calcGroceryBudget(){
  var budget=parseFloat(document.getElementById('budget').value);
  var spent=parseFloat(document.getElementById('spent').value)||0;
  if(isNaN(budget)){alert('Enter a weekly budget.');return;}
  var left=remainingBudget(budget, spent);
  document.getElementById('out').innerHTML='<h3>GROCERY BUDGET</h3><p>Budget '+budget+', spent '+spent+'.</p><p>'+(left>=0?'<b>'+left+' left</b> this week.':'<b>Over budget by '+Math.abs(left)+'</b> — stop shopping.')+'</p>';
  document.getElementById('out').style.display='block';
}
