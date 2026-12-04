
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HM(){try{return JSON.parse(localStorage.getItem('wt_maintenance')||'[]');}catch(e){return [];}}
function nextDue(lastDone, intervalMonths){var d=new Date(lastDone); d.setMonth(d.getMonth()+intervalMonths); return d.toISOString().slice(0,10);}
function addMaintenance(){var task=document.getElementById('task').value.trim();
  var interval=parseInt(document.getElementById('interval').value,10);
  var last=document.getElementById('last').value;
  if(!task||!interval||!last){alert('Enter a task, an interval and the last done date.');return;}
  var a=HM(); a.push({task:task, interval:interval, last:last});
  localStorage.setItem('wt_maintenance', JSON.stringify(a));
  document.getElementById('task').value=''; renderMaintenance();}
function clearMaintenance(){if(confirm('Clear all tasks?')){localStorage.removeItem('wt_maintenance'); renderMaintenance();}}
function renderMaintenance(){var a=HM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOME MAINTENANCE — '+a.length+' task(s)</h3>'
    +a.map(function(t){return '<p>'+t.task+' — every '+t.interval+' months, next due '+nextDue(t.last, t.interval)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMaintenance();
