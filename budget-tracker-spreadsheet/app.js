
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
function budgetBalance(income, expenses){
  var total=0;
  expenses.forEach(function(e){total+=e;});
  return income-total;
}
function showBudgetTracker(){
  var income=parseFloat(document.getElementById('income').value);
  var expenses=document.getElementById('expenses').value.split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
  if(isNaN(income)){alert('Fill in monthly income.');return;}
  var left=budgetBalance(income, expenses);
  document.getElementById('out').innerHTML='<h3>BUDGET</h3><p style="font-size:24px">Income '+m(income,2)+' — expenses '+m(income-left,2)+' — <b>'+m(left,2)+' left</b>.</p>';
  document.getElementById('out').style.display='block';
}
