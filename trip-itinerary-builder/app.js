
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TI(){try{return JSON.parse(localStorage.getItem('wt_itinerary')||'[]');}catch(e){return [];}}
function addItinerary(){var day=parseInt(document.getElementById('day').value,10);
  var activity=document.getElementById('activity').value.trim();
  if(isNaN(day)||!activity){alert('Enter a day and an activity.');return;}
  var a=TI(); a.push({day:day, activity:activity});
  localStorage.setItem('wt_itinerary', JSON.stringify(a));
  document.getElementById('activity').value=''; renderItinerary();}
function clearItinerary(){if(confirm('Clear the itinerary?')){localStorage.removeItem('wt_itinerary'); renderItinerary();}}
function renderItinerary(){var a=TI().sort(function(x,y){return x.day-y.day;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRIP ITINERARY — '+a.length+' activit(ies)</h3>'
    +a.map(function(i){return '<p><b>Day '+i.day+':</b> '+i.activity+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderItinerary();
