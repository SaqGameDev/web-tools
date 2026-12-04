
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GC(){try{return JSON.parse(localStorage.getItem('wt_groupcost')||'[]');}catch(e){return [];}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function splitCost(amount, people){return Math.round(amount/people*100)/100;}
function groupTotal(costs){return costs.reduce(function(n,c){return n+c.amount;},0);}
function addGroupCost(){var item=document.getElementById('item').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!item||isNaN(amount)){alert('Enter a cost and an amount.');return;}
  var a=GC(); a.push({item:item, amount:amount});
  localStorage.setItem('wt_groupcost', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('amount').value=''; renderGroup();}
function clearGroupCosts(){if(confirm('Clear all costs?')){localStorage.removeItem('wt_groupcost'); renderGroup();}}
function renderGroup(){var a=GC();
  var people=parseInt(document.getElementById('people').value,10)||1;
  var total=groupTotal(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GROUP TRIP — total '+m(total,2)+', '+m(splitCost(total, people),2)+' each across '+people+' people</h3>'
    +a.map(function(c){return '<p>'+c.item+' — '+m(c.amount,2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGroup();
