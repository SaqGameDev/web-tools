
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FC(){try{return JSON.parse(localStorage.getItem('wt_familycal')||'[]');}catch(e){return [];}}
function addEvent(){var date=document.getElementById('date').value;
  var event=document.getElementById('event').value.trim();
  if(!date||!event){alert('Enter a date and an event.');return;}
  var a=FC(); a.push({date:date, event:event, who:document.getElementById('who').value.trim()});
  localStorage.setItem('wt_familycal', JSON.stringify(a));
  document.getElementById('event').value=''; document.getElementById('who').value=''; renderEvents();}
function clearEvents(){if(confirm('Clear the calendar?')){localStorage.removeItem('wt_familycal'); renderEvents();}}
function renderEvents(){var a=FC().sort(function(x,y){return x.date<y.date?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY CALENDAR — '+a.length+' event(s)</h3>'
    +a.map(function(e){return '<p>'+e.date+': '+e.event+(e.who?' ('+e.who+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderEvents();
