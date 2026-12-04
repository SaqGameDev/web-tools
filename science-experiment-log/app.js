
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EL(){try{return JSON.parse(localStorage.getItem('wt_experiments')||'[]');}catch(e){return [];}}
function addExperiment(){var title=document.getElementById('title').value.trim();
  if(!title){alert('Enter a title.');return;}
  var a=EL(); a.push({title:title, hypothesis:document.getElementById('hypothesis').value.trim(), result:document.getElementById('result').value.trim()});
  localStorage.setItem('wt_experiments', JSON.stringify(a));
  document.getElementById('title').value=''; document.getElementById('hypothesis').value=''; document.getElementById('result').value=''; renderExperiments();}
function clearExperiments(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_experiments'); renderExperiments();}}
function renderExperiments(){var a=EL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SCIENCE EXPERIMENTS — '+a.length+' logged</h3>'
    +a.map(function(e){return '<p><b>'+e.title+'</b><br>Hypothesis: '+e.hypothesis+'<br>Result: '+e.result+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderExperiments();
