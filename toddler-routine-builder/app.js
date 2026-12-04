
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TR(){try{return JSON.parse(localStorage.getItem('wt_toddlerroutine')||'[]');}catch(e){return [];}}
function addRoutine(){var activity=document.getElementById('activity').value.trim();
  var time=document.getElementById('time').value;
  if(!activity||!time){alert('Enter a time and an activity.');return;}
  var a=TR(); a.push({time:time, activity:activity});
  localStorage.setItem('wt_toddlerroutine', JSON.stringify(a));
  document.getElementById('activity').value=''; renderRoutine();}
function clearRoutine(){if(confirm('Clear the routine?')){localStorage.removeItem('wt_toddlerroutine'); renderRoutine();}}
function renderRoutine(){var a=TR().sort(function(x,y){return x.time<y.time?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TODDLER ROUTINE — '+a.length+' block(s)</h3>'
    +a.map(function(r){return '<p><b>'+r.time+':</b> '+r.activity+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRoutine();
