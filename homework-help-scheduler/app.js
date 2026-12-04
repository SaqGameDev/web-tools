
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HW(){try{return JSON.parse(localStorage.getItem('wt_homework')||'[]');}catch(e){return [];}}
function addHomework(){var subject=document.getElementById('subject').value.trim();
  var time=document.getElementById('time').value;
  if(!subject||!time){alert('Enter a subject and a time.');return;}
  var a=HW(); a.push({day:document.getElementById('day').value, subject:subject, time:time});
  localStorage.setItem('wt_homework', JSON.stringify(a));
  document.getElementById('subject').value=''; renderHomework();}
function clearHomework(){if(confirm('Clear the schedule?')){localStorage.removeItem('wt_homework'); renderHomework();}}
function renderHomework(){var a=HW();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOMEWORK SCHEDULE — '+a.length+' slot(s)</h3>'
    +a.map(function(h){return '<p><b>'+h.day+' '+h.time+':</b> '+h.subject+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHomework();
