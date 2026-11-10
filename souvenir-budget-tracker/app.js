
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SB(){try{return JSON.parse(localStorage.getItem('wt_souvenirs')||'[]');}catch(e){return [];}}
function remainingBudget(budget, spent){return Math.round((budget-spent)*100)/100;}
function addSouvenir(){var person=document.getElementById('person').value.trim();
  var budget=parseFloat(document.getElementById('budget').value);
  var spent=parseFloat(document.getElementById('spent').value)||0;
  if(!person||isNaN(budget)){alert('Enter a person and a budget.');return;}
  var a=SB(); a.push({person:person, budget:budget, spent:spent});
  localStorage.setItem('wt_souvenirs', JSON.stringify(a));
  document.getElementById('person').value=''; renderSouvenirs();}
function clearSouvenirs(){if(confirm('Clear all budgets?')){localStorage.removeItem('wt_souvenirs'); renderSouvenirs();}}
function renderSouvenirs(){var a=SB();
  document.getElementById('out').innerHTML='<h3>SOUVENIR BUDGETS — '+a.length+' person(s)</h3>'
    +a.map(function(s){return '<p>'+s.person+' — budget '+s.budget+', spent '+s.spent+', <b>'+remainingBudget(s.budget, s.spent)+' left</b></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSouvenirs();
