
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BR(){try{return JSON.parse(localStorage.getItem('wt_bedtimeroutine')||'[]');}catch(e){return [];}}
function addBedtime(){var step=document.getElementById('step').value.trim();
  var time=document.getElementById('time').value;
  if(!step||!time){alert('Enter a time and a step.');return;}
  var a=BR(); a.push({time:time, step:step});
  localStorage.setItem('wt_bedtimeroutine', JSON.stringify(a));
  document.getElementById('step').value=''; renderBedtime();}
function clearBedtime(){if(confirm('Clear the routine?')){localStorage.removeItem('wt_bedtimeroutine'); renderBedtime();}}
function renderBedtime(){var a=BR().sort(function(x,y){return x.time<y.time?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BEDTIME ROUTINE — '+a.length+' step(s)</h3>'
    +a.map(function(s){return '<p><b>'+s.time+':</b> '+s.step+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBedtime();
