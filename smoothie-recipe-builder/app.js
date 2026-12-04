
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
function SM(){try{return JSON.parse(localStorage.getItem('wt_smoothie')||'[]');}catch(e){return [];}}
function smoothieTotal(items){return items.reduce(function(n,i){return n+i.grams;},0);}
function addSmoothie(){var ingredient=document.getElementById('ingredient').value.trim();
  var grams=parseFloat(document.getElementById('grams').value);
  if(!ingredient||isNaN(grams)){alert('Enter an ingredient and grams.');return;}
  var a=SM(); a.push({ingredient:ingredient, grams:grams});
  localStorage.setItem('wt_smoothie', JSON.stringify(a));
  document.getElementById('ingredient').value=''; document.getElementById('grams').value=''; renderSmoothie();}
function clearSmoothie(){if(confirm('Clear the recipe?')){localStorage.removeItem('wt_smoothie'); renderSmoothie();}}
function renderSmoothie(){var a=SM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SMOOTHIE — '+m(smoothieTotal(a),0)+' g total</h3>'
    +a.map(function(i){return '<p>'+i.ingredient+' — '+m(i.grams,0)+' g</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSmoothie();
