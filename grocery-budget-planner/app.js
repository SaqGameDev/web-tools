
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function remainingBudget(budget, spent){return Math.round((budget-spent)*100)/100;}
function calcGroceryBudget(){
  var budget=parseFloat(document.getElementById('budget').value);
  var spent=parseFloat(document.getElementById('spent').value)||0;
  if(isNaN(budget)){alert('Enter a weekly budget.');return;}
  var left=remainingBudget(budget, spent);
  document.getElementById('out').innerHTML='<h3>GROCERY BUDGET</h3><p>Budget '+m(budget,2)+', spent '+m(spent,2)+'.</p><p style="font-size:24px">'+(left>=0?'<b>'+m(left,2)+' left</b> this week.':'<b>Over budget by '+m(Math.abs(left),2)+'</b> — stop shopping.')+'</p>';
  document.getElementById('out').style.display='block';
}
