
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CC(){try{return JSON.parse(localStorage.getItem('wt_calendar')||'[]');}catch(e){return [];}}
function addVideo(){var video=document.getElementById('video').value.trim();
  var date=document.getElementById('date').value;
  if(!video||!date){alert('Enter a video title and a date.');return;}
  var a=CC(); a.push({video:video, date:date});
  localStorage.setItem('wt_calendar', JSON.stringify(a));
  document.getElementById('video').value=''; document.getElementById('date').value=''; renderCalendar();}
function clearCalendar(){if(confirm('Clear the whole calendar?')){localStorage.removeItem('wt_calendar'); renderCalendar();}}
function renderCalendar(){var a=CC().sort(function(x,y){return x.date<y.date?-1:1;});
  var month=document.getElementById('month').value||'';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CONTENT CALENDAR — '+month+' ('+a.length+' video(s))</h3>'
    +a.map(function(v){return '<p>'+v.date+': '+v.video+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderCalendar();
