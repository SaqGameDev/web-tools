
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MP(){try{return JSON.parse(localStorage.getItem('wt_mealprep')||'[]');}catch(e){return [];}}
function addPrep(){var meal=document.getElementById('meal').value.trim();
  if(!meal){alert('Enter a prepped meal.');return;}
  var a=MP(); a.push({day:document.getElementById('day').value, meal:meal});
  localStorage.setItem('wt_mealprep', JSON.stringify(a));
  document.getElementById('meal').value=''; renderPrep();}
function clearPrep(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_mealprep'); renderPrep();}}
function renderPrep(){var a=MP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEAL PREP — '+a.length+' meal(s) prepped</h3>'
    +a.map(function(m){return '<p><b>'+m.day+':</b> '+m.meal+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPrep();
