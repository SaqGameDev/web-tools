
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function ST(){try{return JSON.parse(localStorage.getItem('wt_screentime')||'[]');}catch(e){return [];}}
function addScreenTime(){var minutes=parseFloat(document.getElementById('minutes').value);
  if(isNaN(minutes)){alert('Enter minutes.');return;}
  var a=ST(); a.push({day:document.getElementById('day').value, minutes:minutes});
  localStorage.setItem('wt_screentime', JSON.stringify(a)); renderScreenTime();}
function clearScreenTime(){if(confirm('Clear the week?')){localStorage.removeItem('wt_screentime'); renderScreenTime();}}
function renderScreenTime(){var a=ST();
  var total=a.reduce(function(n,d){return n+d.minutes;},0);
  var avg=a.length?Math.round(total/a.length):0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SCREEN TIME — '+a.length+' day(s), '+m(total,0)+' minutes total, '+m(avg,0)+' minutes a day on average</h3>'
    +a.map(function(d){return '<p>'+d.day+' — '+m(d.minutes,0)+' minutes</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderScreenTime();
