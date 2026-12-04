
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CL(){try{return JSON.parse(localStorage.getItem('wt_cleaning')||'[]');}catch(e){return [];}}
function addJob(){var job=document.getElementById('job').value.trim();
  if(!job){alert('Enter a job.');return;}
  var a=CL(); a.push({job:job, day:document.getElementById('day').value});
  localStorage.setItem('wt_cleaning', JSON.stringify(a));
  document.getElementById('job').value=''; renderCleaning();}
function clearCleaning(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_cleaning'); renderCleaning();}}
function renderCleaning(){var a=CL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CLEANING SCHEDULE — '+a.length+' job(s) per week</h3>'
    +a.map(function(j){return '<p>'+j.day+': '+j.job+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderCleaning();
