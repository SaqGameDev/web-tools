
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ML(){try{return JSON.parse(localStorage.getItem('wt_meals')||'[]');}catch(e){return [];}}
function addMeal(){var f=document.getElementById('food').value.trim(), c=+document.getElementById('cal').value||0;
  if(!f||!c){alert('Enter food and calories.');return;}
  var m=ML(); m.push({f:f,c:c}); localStorage.setItem('wt_meals', JSON.stringify(m));
  document.getElementById('food').value=''; document.getElementById('cal').value=''; renderML();}
function clearMeals(){if(confirm('Clear the whole day?')){localStorage.removeItem('wt_meals'); renderML();}}
function renderML(){var m=ML(), total=m.reduce(function(s,x){return s+x.c;},0);
  var target=+document.getElementById('target').value||0;
  document.getElementById('out').innerHTML='<h3>Today: <b>'+total+' calories</b> of '+target+' target</h3>'
    +m.map(function(x){return '<p>'+x.f+' — '+x.c+' cal</p>';}).join('')
    +(target>0?'<p>'+(total<=target?'<b>'+(target-total)+' calories left today.</b>':'<b>'+(total-target)+' calories over target.</b>')+'</p>':'');
  document.getElementById('out').style.display='block';}
renderML();
