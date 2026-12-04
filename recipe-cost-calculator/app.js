
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RC(){try{return JSON.parse(localStorage.getItem('wt_recipecost')||'[]');}catch(e){return [];}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function perServing(total, servings){return Math.round(total/servings*100)/100;}
function addCost(){var ingredient=document.getElementById('ingredient').value.trim();
  var cost=parseFloat(document.getElementById('cost').value);
  if(!ingredient||isNaN(cost)){alert('Enter an ingredient and a cost.');return;}
  var a=RC(); a.push({ingredient:ingredient, cost:cost});
  localStorage.setItem('wt_recipecost', JSON.stringify(a));
  document.getElementById('ingredient').value=''; document.getElementById('cost').value=''; renderCosts();}
function clearCosts(){if(confirm('Clear the recipe?')){localStorage.removeItem('wt_recipecost'); renderCosts();}}
function renderCosts(){var a=RC();
  var total=a.reduce(function(n,i){return n+i.cost;},0);
  var servings=parseInt(document.getElementById('servings').value,10)||1;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RECIPE COST — total '+m(total,2)+', '+m(perServing(total, servings),2)+' per serving ('+servings+' servings)</h3>'
    +a.map(function(i){return '<p>'+i.ingredient+' — '+m(i.cost,2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCosts();
