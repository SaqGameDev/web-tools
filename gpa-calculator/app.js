
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GP(){try{return JSON.parse(localStorage.getItem('wt_gpa')||'[]');}catch(e){return [];}}
function calcGpa(courses){var pts=0, cr=0; courses.forEach(function(c){pts+=c.grade*c.credits; cr+=c.credits;}); return cr?Math.round(pts/cr*100)/100:0;}
function addCourse(){var course=document.getElementById('course').value.trim();
  var credits=parseFloat(document.getElementById('credits').value);
  if(!course||!credits){alert('Enter a course and credits.');return;}
  var a=GP(); a.push({course:course, grade:parseFloat(document.getElementById('grade').value), credits:credits});
  localStorage.setItem('wt_gpa', JSON.stringify(a));
  document.getElementById('course').value=''; renderGpa();}
function clearGpa(){if(confirm('Clear all courses?')){localStorage.removeItem('wt_gpa'); renderGpa();}}
function renderGpa(){var a=GP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GPA — '+calcGpa(a)+'</h3>'
    +'<p>'+a.length+' course(s).</p>'
    +a.map(function(c){return '<p>'+c.course+' — grade '+c.grade+', '+c.credits+' credits</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGpa();
