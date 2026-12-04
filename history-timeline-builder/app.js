
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HT(){try{return JSON.parse(localStorage.getItem('wt_timeline')||'[]');}catch(e){return [];}}
function sortEvents(events){return events.slice().sort(function(a,b){return a.year-b.year;});}
function addEvent(){var year=parseInt(document.getElementById('year').value,10);
  var event=document.getElementById('event').value.trim();
  if(!year||!event){alert('Enter a year and an event.');return;}
  var a=HT(); a.push({year:year, event:event});
  localStorage.setItem('wt_timeline', JSON.stringify(a));
  document.getElementById('year').value=''; document.getElementById('event').value=''; renderTimeline();}
function clearTimeline(){if(confirm('Clear the whole timeline?')){localStorage.removeItem('wt_timeline'); renderTimeline();}}
function renderTimeline(){var a=sortEvents(HT());
  var title=document.getElementById('title').value.trim()||'Timeline';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TIMELINE — '+title+' ('+a.length+' event(s))</h3>'
    +a.map(function(e){return '<p><b>'+e.year+':</b> '+e.event+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderTimeline();
