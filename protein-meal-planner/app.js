
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fmt(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function PM(){try{return JSON.parse(localStorage.getItem('wt_proteinmeals')||'[]');}catch(e){return [];}}
function proteinTotal(meals){return meals.reduce(function(n,m){return n+m.protein;},0);}
function addProteinMeal(){var meal=document.getElementById('meal').value.trim();
  var protein=parseFloat(document.getElementById('protein').value);
  if(!meal||isNaN(protein)){alert('Enter a meal and protein grams.');return;}
  var a=PM(); a.push({meal:meal, protein:protein});
  localStorage.setItem('wt_proteinmeals', JSON.stringify(a));
  document.getElementById('meal').value=''; document.getElementById('protein').value=''; renderProtein();}
function clearProtein(){if(confirm('Clear the day?')){localStorage.removeItem('wt_proteinmeals'); renderProtein();}}
function renderProtein(){var a=PM();
  var total=proteinTotal(a);
  var target=parseFloat(document.getElementById('target').value)||0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PROTEIN — '+fmt(total,0)+' g of '+fmt(target,0)+' g target</h3>'
    +a.map(function(m){return '<p>'+m.meal+' — '+fmt(m.protein,0)+' g protein</p>';}).join('')
    +(target?'<p>'+(total>=target?'Target hit.':'Still need '+fmt(target-total,0)+' g.')+'</p>':'');
  document.getElementById('out').style.display='block';}
renderProtein();
