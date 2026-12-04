
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GB(){try{return JSON.parse(localStorage.getItem('wt_gradebook')||'[]');}catch(e){return [];}}
function classAverage(grades){if(!grades.length)return 0; return Math.round(grades.reduce(function(n,g){return n+g.score;},0)/grades.length*10)/10;}
function addGrade(){var student=document.getElementById('student').value.trim();
  var score=parseFloat(document.getElementById('score').value);
  if(!student||isNaN(score)){alert('Enter a student and a score.');return;}
  var a=GB(); a.push({student:student, score:score});
  localStorage.setItem('wt_gradebook', JSON.stringify(a));
  document.getElementById('student').value=''; document.getElementById('score').value=''; renderGrades();}
function clearGrades(){if(confirm('Clear the whole gradebook?')){localStorage.removeItem('wt_gradebook'); renderGrades();}}
function renderGrades(){var a=GB();
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">GRADEBOOK — class average '+classAverage(a)+'%</h3>'
    +a.map(function(g){return '<p>'+g.student+' — '+g.score+'%</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderGrades();
