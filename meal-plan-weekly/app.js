
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MP(){try{return JSON.parse(localStorage.getItem('wt_meals')||'[]');}catch(e){return [];}}
function addMeal(){var dinner=document.getElementById('dinner').value.trim();
  if(!dinner){alert('Enter a dinner.');return;}
  var a=MP(); a.push({day:document.getElementById('day').value, dinner:dinner});
  localStorage.setItem('wt_meals', JSON.stringify(a));
  document.getElementById('dinner').value=''; renderMeals();}
function clearMeals(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_meals'); renderMeals();}}
function renderMeals(){var a=MP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEAL PLAN — '+a.length+' dinner(s) planned</h3>'
    +a.map(function(m){return '<p><b>'+m.day+':</b> '+m.dinner+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderMeals();
