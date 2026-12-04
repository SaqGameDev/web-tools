
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FM(){try{return JSON.parse(localStorage.getItem('wt_freezermeals')||'[]');}catch(e){return [];}}
function useBy(frozenDate, days){var d=new Date(frozenDate); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function addFreezerMeal(){var meal=document.getElementById('meal').value.trim();
  var frozen=document.getElementById('frozen').value;
  var days=parseInt(document.getElementById('days').value,10);
  if(!meal||!frozen||isNaN(days)){alert('Enter a meal, a date and how many days it keeps.');return;}
  var a=FM(); a.push({meal:meal, frozen:frozen, days:days});
  localStorage.setItem('wt_freezermeals', JSON.stringify(a));
  document.getElementById('meal').value=''; renderFreezerMeals();}
function clearFreezerMeals(){if(confirm('Clear all meals?')){localStorage.removeItem('wt_freezermeals'); renderFreezerMeals();}}
function renderFreezerMeals(){var a=FM().sort(function(x,y){return useBy(x.frozen,x.days)<useBy(y.frozen,y.days)?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FREEZER MEALS — '+a.length+' meal(s), eat soonest first</h3>'
    +a.map(function(m){return '<p>'+m.meal+' — frozen '+m.frozen+', use by '+useBy(m.frozen, m.days)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFreezerMeals();
