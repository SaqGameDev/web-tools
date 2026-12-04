
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function US(){try{return JSON.parse(localStorage.getItem('wt_uploads')||'[]');}catch(e){return [];}}
function addSlot(){var day=document.getElementById('day').value;
  var time=document.getElementById('time').value;
  var a=US(); a.push({day:day, time:time});
  localStorage.setItem('wt_uploads', JSON.stringify(a));
  renderSchedule();}
function clearSchedule(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_uploads'); renderSchedule();}}
function renderSchedule(){var a=US();
  var channel=document.getElementById('channel').value.trim()||'Channel';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">UPLOAD SCHEDULE — '+channel+' ('+a.length+' upload(s) per week)</h3>'
    +a.map(function(s){return '<p>'+s.day+' at '+s.time+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSchedule();
