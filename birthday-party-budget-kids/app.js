
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PC(){try{return JSON.parse(localStorage.getItem('wt_partycosts')||'[]');}catch(e){return [];}}
function budgetRemaining(budget, costs){return Math.round((budget-costs)*100)/100;}
function addPartyCost(){var item=document.getElementById('item').value.trim();
  var cost=parseFloat(document.getElementById('cost').value);
  if(!item||isNaN(cost)){alert('Enter an item and a cost.');return;}
  var a=PC(); a.push({item:item, cost:cost});
  localStorage.setItem('wt_partycosts', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('cost').value=''; renderPartyCosts();}
function clearPartyCosts(){if(confirm('Clear the budget?')){localStorage.removeItem('wt_partycosts'); renderPartyCosts();}}
function renderPartyCosts(){var a=PC();
  var total=a.reduce(function(n,i){return n+i.cost;},0);
  var budget=parseFloat(document.getElementById('budget').value)||0;
  document.getElementById('out').innerHTML='<h3>PARTY BUDGET — spent '+total+' of '+budget+', '+budgetRemaining(budget, total)+' left</h3>'
    +a.map(function(i){return '<p>'+i.item+' — '+i.cost+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPartyCosts();
