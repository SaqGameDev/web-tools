
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CR(){try{return JSON.parse(localStorage.getItem('wt_cocktail')||'[]');}catch(e){return [];}}
function scaleAmount(amount, factor){return Math.round(amount*factor*100)/100;}
function addCocktail(){var ingredient=document.getElementById('ingredient').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!ingredient||isNaN(amount)){alert('Enter an ingredient and an amount.');return;}
  var a=CR(); a.push({ingredient:ingredient, amount:amount});
  localStorage.setItem('wt_cocktail', JSON.stringify(a));
  document.getElementById('ingredient').value=''; document.getElementById('amount').value=''; renderCocktail();}
function clearCocktail(){if(confirm('Clear the recipe?')){localStorage.removeItem('wt_cocktail'); renderCocktail();}}
function renderCocktail(){var a=CR();
  var drinks=parseFloat(document.getElementById('drinks').value)||1;
  document.getElementById('out').innerHTML='<h3>COCKTAIL — '+drinks+' drink(s)</h3>'
    +a.map(function(i){return '<p>'+i.ingredient+' — '+scaleAmount(i.amount, drinks)+' ml</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCocktail();
