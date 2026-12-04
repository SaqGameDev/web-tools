
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EB(){try{return JSON.parse(localStorage.getItem('wt_energy')||'[]');}catch(e){return [];}}
function m(v){return Number(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function averageCost(bills){if(!bills.length)return 0; return Math.round(bills.reduce(function(n,b){return n+b.cost;},0)/bills.length*100)/100;}
function addBill(){var month=document.getElementById('month').value;
  var kwh=parseFloat(document.getElementById('kwh').value);
  var cost=parseFloat(document.getElementById('cost').value);
  if(!month||isNaN(kwh)||isNaN(cost)){alert('Enter a month, usage and cost.');return;}
  var a=EB(); a.push({month:month, kwh:kwh, cost:cost});
  localStorage.setItem('wt_energy', JSON.stringify(a));
  renderBills();}
function clearBills(){if(confirm('Clear all bills?')){localStorage.removeItem('wt_energy'); renderBills();}}
function renderBills(){var a=EB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ENERGY BILLS — '+a.length+' month(s), average cost '+m(averageCost(a))+'</h3>'
    +a.map(function(b){return '<p>'+b.month+': '+b.kwh+' kWh, '+m(b.cost)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBills();
