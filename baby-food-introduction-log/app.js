
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BF(){try{return JSON.parse(localStorage.getItem('wt_babyfood')||'[]');}catch(e){return [];}}
function addBabyFood(){var food=document.getElementById('food').value.trim();
  if(!food){alert('Enter a food.');return;}
  var a=BF(); a.push({food:food, reaction:document.getElementById('reaction').value, date:new Date().toISOString().slice(0,10)});
  localStorage.setItem('wt_babyfood', JSON.stringify(a));
  document.getElementById('food').value=''; renderBabyFood();}
function clearBabyFood(){if(confirm('Clear the log?')){localStorage.removeItem('wt_babyfood'); renderBabyFood();}}
function renderBabyFood(){var a=BF();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BABY FOOD LOG — '+a.length+' food(s) tried</h3>'
    +a.map(function(f){return '<p>'+f.food+' — '+f.reaction+' ('+f.date+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBabyFood();
