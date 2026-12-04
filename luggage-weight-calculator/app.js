
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function LG(){try{return JSON.parse(localStorage.getItem('wt_luggage')||'[]');}catch(e){return [];}}
function totalWeight(bags){return bags.reduce(function(n,b){return n+b.weight;},0);}
function addBag(){var bag=document.getElementById('bag').value.trim();
  var weight=parseFloat(document.getElementById('weight').value);
  if(!bag||isNaN(weight)){alert('Enter a bag and a weight.');return;}
  var a=LG(); a.push({bag:bag, weight:weight});
  localStorage.setItem('wt_luggage', JSON.stringify(a));
  document.getElementById('bag').value=''; renderBags();}
function clearBags(){if(confirm('Clear all bags?')){localStorage.removeItem('wt_luggage'); renderBags();}}
function renderBags(){var a=LG();
  var allowance=parseFloat(document.getElementById('allowance').value)||23;
  var total=totalWeight(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LUGGAGE — '+a.length+' bag(s), '+total+' kg total</h3>'
    +a.map(function(b){return '<p>'+b.bag+' — '+b.weight+' kg</p>';}).join('')
    +'<p>'+(total>allowance?'<b>Over the '+allowance+' kg allowance by '+(Math.round((total-allowance)*100)/100)+' kg — move items or pay excess.</b>':'Within the '+allowance+' kg allowance.')+'</p>';
  document.getElementById('out').style.display='block';}
renderBags();
