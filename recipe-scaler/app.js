
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RS(){try{return JSON.parse(localStorage.getItem('wt_recipe')||'[]');}catch(e){return [];}}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function scaleAmount(amount, factor){return Math.round(amount*factor*100)/100;}
function addScaled(){var ingredient=document.getElementById('ingredient').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!ingredient||isNaN(amount)){alert('Enter an ingredient and an amount.');return;}
  var a=RS(); a.push({ingredient:ingredient, amount:amount, unit:document.getElementById('unit').value.trim()});
  localStorage.setItem('wt_recipe', JSON.stringify(a));
  document.getElementById('ingredient').value=''; document.getElementById('amount').value=''; renderScaled();}
function clearScaled(){if(confirm('Clear the recipe?')){localStorage.removeItem('wt_recipe'); renderScaled();}}
function renderScaled(){var a=RS();
  var factor=parseFloat(document.getElementById('scale').value)||1;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RECIPE SCALED ×'+factor+'</h3>'
    +a.map(function(i){return '<p>'+i.ingredient+' — '+m(scaleAmount(i.amount, factor),2)+' '+i.unit+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderScaled();
