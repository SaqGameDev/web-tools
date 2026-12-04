
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CT(){try{return JSON.parse(localStorage.getItem('wt_colleges')||'[]');}catch(e){return [];}}
function daysUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000);}
function addCollege(){var college=document.getElementById('college').value.trim();
  var deadline=document.getElementById('deadline').value;
  if(!college||!deadline){alert('Enter a college and a deadline.');return;}
  var a=CT(); a.push({college:college, deadline:deadline, status:document.getElementById('status').value});
  localStorage.setItem('wt_colleges', JSON.stringify(a));
  document.getElementById('college').value=''; renderColleges();}
function clearColleges(){if(confirm('Clear all colleges?')){localStorage.removeItem('wt_colleges'); renderColleges();}}
function renderColleges(){var a=CT();
  var submitted=a.filter(function(c){return c.status==='Submitted';}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COLLEGE APPLICATIONS — '+a.length+' college(s), '+submitted+' submitted</h3>'
    +a.map(function(c){return '<p><b>'+c.college+'</b> — deadline '+c.deadline+' ('+daysUntil(c.deadline)+' days left), '+c.status+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderColleges();
