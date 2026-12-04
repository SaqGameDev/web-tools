
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TM(){try{return JSON.parse(localStorage.getItem('wt_toddlermeals')||'[]');}catch(e){return [];}}
function addToddlerMeal(){var meal=document.getElementById('meal').value.trim();
  if(!meal){alert('Enter a meal.');return;}
  var a=TM(); a.push({day:document.getElementById('day').value, meal:meal});
  localStorage.setItem('wt_toddlermeals', JSON.stringify(a));
  document.getElementById('meal').value=''; renderToddler();}
function clearToddler(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_toddlermeals'); renderToddler();}}
function renderToddler(){var a=TM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TODDLER MEAL PLAN — '+a.length+' meal(s)</h3>'
    +a.map(function(m){return '<p><b>'+m.day+':</b> '+m.meal+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderToddler();
