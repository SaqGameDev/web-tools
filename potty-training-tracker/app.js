
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PT(){try{return JSON.parse(localStorage.getItem('wt_potty')||'[]');}catch(e){return [];}}
function successRate(successes, total){return total?Math.round(successes/total*100):0;}
function addPotty(){var a=PT(); a.push({result:document.getElementById('result').value, date:new Date().toISOString().slice(0,10)});
  localStorage.setItem('wt_potty', JSON.stringify(a)); renderPotty();}
function clearPotty(){if(confirm('Clear the log?')){localStorage.removeItem('wt_potty'); renderPotty();}}
function renderPotty(){var a=PT();
  var successes=a.filter(function(p){return p.result==='Success';}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">POTTY TRAINING — '+a.length+' attempt(s), '+successes+' success(es), '+successRate(successes, a.length)+'%</h3>'
    +a.map(function(p){return '<p>'+p.date+' — '+p.result+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPotty();
