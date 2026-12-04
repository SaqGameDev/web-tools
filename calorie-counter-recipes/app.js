
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function CC(){try{return JSON.parse(localStorage.getItem('wt_calories')||'[]');}catch(e){return [];}}
function perServing(total, servings){return Math.round(total/servings);}
function addCalorie(){var ingredient=document.getElementById('ingredient').value.trim();
  var calories=parseFloat(document.getElementById('calories').value);
  if(!ingredient||isNaN(calories)){alert('Enter an ingredient and calories.');return;}
  var a=CC(); a.push({ingredient:ingredient, calories:calories});
  localStorage.setItem('wt_calories', JSON.stringify(a));
  document.getElementById('ingredient').value=''; document.getElementById('calories').value=''; renderCalories();}
function clearCalories(){if(confirm('Clear the recipe?')){localStorage.removeItem('wt_calories'); renderCalories();}}
function renderCalories(){var a=CC();
  var total=a.reduce(function(n,i){return n+i.calories;},0);
  var servings=parseInt(document.getElementById('servings').value,10)||1;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CALORIES — total '+m(total,0)+', '+m(perServing(total, servings),0)+' per serving ('+servings+' servings)</h3>'
    +a.map(function(i){return '<p>'+i.ingredient+' — '+m(i.calories,0)+' kcal</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCalories();
