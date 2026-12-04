
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VI(){try{return JSON.parse(localStorage.getItem('wt_vision')||'[]');}catch(e){return [];}}
function addVision(){var date=document.getElementById('date').value;
  if(!date){alert('Enter a date.');return;}
  var a=VI(); a.push({date:date, result:document.getElementById('result').value});
  localStorage.setItem('wt_vision', JSON.stringify(a)); renderVision();}
function clearVision(){if(confirm('Clear the log?')){localStorage.removeItem('wt_vision'); renderVision();}}
function renderVision(){var a=VI();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VISION — '+a.length+' check(s)</h3>'
    +a.map(function(v){return '<p>'+v.date+' — '+v.result+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderVision();
