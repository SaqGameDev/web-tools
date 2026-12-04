
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function DM(){try{return JSON.parse(localStorage.getItem('wt_diabeticmeals')||'[]');}catch(e){return [];}}
function carbsTotal(meals){return meals.reduce(function(n,m){return n+m.carbs;},0);}
function addDiabeticMeal(){var meal=document.getElementById('meal').value.trim();
  var carbs=parseFloat(document.getElementById('carbs').value);
  if(!meal||isNaN(carbs)){alert('Enter a meal and carbs.');return;}
  var a=DM(); a.push({meal:meal, carbs:carbs});
  localStorage.setItem('wt_diabeticmeals', JSON.stringify(a));
  document.getElementById('meal').value=''; document.getElementById('carbs').value=''; renderDiabetic();}
function clearDiabetic(){if(confirm('Clear the day?')){localStorage.removeItem('wt_diabeticmeals'); renderDiabetic();}}
function renderDiabetic(){var a=DM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DIABETIC MEAL PLAN — '+carbsTotal(a)+' g carbs today</h3>'
    +a.map(function(m){return '<p>'+m.meal+' — '+m.carbs+' g carbs</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDiabetic();
