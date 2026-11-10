
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FE(){try{return JSON.parse(localStorage.getItem('wt_familyexpenses')||'[]');}catch(e){return [];}}
function balance(income, expenses){return Math.round((income-expenses)*100)/100;}
function addFamilyExpense(){var expense=document.getElementById('expense').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!expense||isNaN(amount)){alert('Enter an expense and an amount.');return;}
  var a=FE(); a.push({expense:expense, amount:amount});
  localStorage.setItem('wt_familyexpenses', JSON.stringify(a));
  document.getElementById('expense').value=''; document.getElementById('amount').value=''; renderFamilyBudget();}
function clearFamilyExpenses(){if(confirm('Clear the sheet?')){localStorage.removeItem('wt_familyexpenses'); renderFamilyBudget();}}
function renderFamilyBudget(){var a=FE();
  var total=a.reduce(function(n,e){return n+e.amount;},0);
  var income=parseFloat(document.getElementById('income').value)||0;
  document.getElementById('out').innerHTML='<h3>FAMILY BUDGET — income '+income+', expenses '+total+', balance '+balance(income, total)+'</h3>'
    +a.map(function(e){return '<p>'+e.expense+' — '+e.amount+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFamilyBudget();
