
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SP(){try{return JSON.parse(localStorage.getItem('wt_studyplan')||'[]');}catch(e){return [];}}
function daysUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000);}
function studyTotal(subjects){return subjects.reduce(function(n,s){return n+s.hours;},0);}
function addSubject(){var subject=document.getElementById('subject').value.trim();
  var hours=parseFloat(document.getElementById('hours').value);
  if(!subject||!hours){alert('Enter a subject and hours.');return;}
  var a=SP(); a.push({subject:subject, hours:hours});
  localStorage.setItem('wt_studyplan', JSON.stringify(a));
  document.getElementById('subject').value=''; document.getElementById('hours').value=''; renderStudy();}
function clearStudy(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_studyplan'); renderStudy();}}
function renderStudy(){var a=SP();
  var days=daysUntil(document.getElementById('exam').value);
  var total=studyTotal(a);
  var perDay=days>0?Math.round(total/days*10)/10:total;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STUDY PLAN — '+total+' hours over '+days+' days</h3>'
    +'<p>About '+perDay+' hours per day.</p>'
    +a.map(function(s){return '<p>'+s.subject+' — '+s.hours+' hours</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderStudy();
