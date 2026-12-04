
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RT(){try{return JSON.parse(localStorage.getItem('wt_revision')||'[]');}catch(e){return [];}}
function revisionTotal(rows){return rows.reduce(function(n,r){return n+r.hours;},0);}
function addRevision(){var subject=document.getElementById('subject').value.trim();
  var hours=parseFloat(document.getElementById('hours').value);
  if(!subject||!hours){alert('Enter a subject and hours.');return;}
  var a=RT(); a.push({subject:subject, day:document.getElementById('day').value, hours:hours});
  localStorage.setItem('wt_revision', JSON.stringify(a));
  document.getElementById('subject').value=''; document.getElementById('hours').value=''; renderRevision();}
function clearRevision(){if(confirm('Clear the whole timetable?')){localStorage.removeItem('wt_revision'); renderRevision();}}
function renderRevision(){var a=RT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">REVISION TIMETABLE — '+revisionTotal(a)+' hours per week</h3>'
    +a.map(function(r){return '<p>'+r.day+': '+r.subject+' — '+r.hours+' hours</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderRevision();
