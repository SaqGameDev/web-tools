
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function totalExpenses(list){return Math.round(list.reduce(function(a,b){return a+b;},0)*100)/100;}
function loadTravelExpenses(){try{return JSON.parse(localStorage.getItem('wt_travelexpenses')||'[]');}catch(e){return [];}}
function addTravelExpense(){
  var trip=document.getElementById('trip').value.trim();
  var item=document.getElementById('item').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!trip||!item||isNaN(amount)){alert('Fill in trip, item and amount.');return;}
  var list=loadTravelExpenses(); list.push(amount);
  localStorage.setItem('wt_travelexpenses', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>TRAVEL EXPENSE CLAIM — '+trip+'</h3><p style="font-size:24px">'+list.length+' item(s) — total '+m(totalExpenses(list),2)+'.</p><p>Latest: '+item+' ('+m(amount,2)+').</p>';
  document.getElementById('out').style.display='block';
}
