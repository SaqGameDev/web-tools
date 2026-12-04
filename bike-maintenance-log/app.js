
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BK(){try{return JSON.parse(localStorage.getItem('wt_bike')||'[]');}catch(e){return [];}}
function nextCheck(dateStr, days){var d=new Date(dateStr); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function addBikeCheck(){var check=document.getElementById('check').value.trim();
  var date=document.getElementById('date').value;
  if(!check||!date){alert('Enter a check and a date.');return;}
  var a=BK(); a.push({check:check, date:date});
  localStorage.setItem('wt_bike', JSON.stringify(a));
  document.getElementById('check').value=''; renderBike();}
function clearBikeChecks(){if(confirm('Clear the bike log?')){localStorage.removeItem('wt_bike'); renderBike();}}
function renderBike(){var a=BK();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BIKE MAINTENANCE — '+a.length+' check(s)</h3>'
    +a.map(function(c){return '<p>'+c.check+' — '+c.date+', next check '+nextCheck(c.date, 30)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBike();
