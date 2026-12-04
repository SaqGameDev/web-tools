
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RB(){try{return JSON.parse(localStorage.getItem('wt_recipebook')||'[]');}catch(e){return [];}}
function addRecipe(){var recipe=document.getElementById('recipe').value.trim();
  var author=document.getElementById('author').value.trim();
  if(!recipe){alert('Enter a recipe.');return;}
  var a=RB(); a.push({recipe:recipe, author:author});
  localStorage.setItem('wt_recipebook', JSON.stringify(a));
  document.getElementById('recipe').value=''; document.getElementById('author').value=''; renderRecipes();}
function clearRecipes(){if(confirm('Clear the book?')){localStorage.removeItem('wt_recipebook'); renderRecipes();}}
function renderRecipes(){var a=RB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY RECIPE BOOK — '+a.length+' recipe(s)</h3>'
    +a.map(function(r){return '<p>'+r.recipe+(r.author?' — from '+r.author:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderRecipes();
