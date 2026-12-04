
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TE(){try{return JSON.parse(localStorage.getItem('wt_travelexp')||'[]');}catch(e){return [];}}
function expenseTotal(expenses){return expenses.reduce(function(n,e){return n+e.amount;},0);}
function addExpense(){var expense=document.getElementById('expense').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!expense||isNaN(amount)){alert('Enter an expense and an amount.');return;}
  var a=TE(); a.push({expense:expense, amount:amount, cat:document.getElementById('cat').value});
  localStorage.setItem('wt_travelexp', JSON.stringify(a));
  document.getElementById('expense').value=''; document.getElementById('amount').value=''; renderExpenses();}
function clearExpenses(){if(confirm('Clear all expenses?')){localStorage.removeItem('wt_travelexp'); renderExpenses();}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function renderExpenses(){var a=TE();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAVEL EXPENSES — '+a.length+' logged, total '+m(expenseTotal(a),2)+'</h3>'
    +a.map(function(e){return '<p>['+e.cat+'] '+e.expense+' — '+m(e.amount,2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderExpenses();
