
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SC(){try{return JSON.parse(localStorage.getItem('wt_seating')||'[]');}catch(e){return [];}}
function addTable(){var t=document.getElementById('table').value.trim();
  var guests=document.getElementById('guests').value.split(',').map(function(x){return x.trim();}).filter(Boolean);
  if(!t||!guests.length){alert('Enter a table name and at least one guest.');return;}
  var a=SC(); a.push({t:t, guests:guests});
  localStorage.setItem('wt_seating', JSON.stringify(a));
  document.getElementById('table').value=''; document.getElementById('guests').value=''; renderChart();}
function clearChart(){if(confirm('Clear the whole chart?')){localStorage.removeItem('wt_seating'); renderChart();}}
function renderChart(){var a=SC();
  var total=a.reduce(function(n,t){return n+t.guests.length;},0);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SEATING CHART — '+a.length+' table(s), '+total+' guest(s)</h3>'
    +a.map(function(t){return '<p><b>'+t.t+':</b> '+t.guests.join(', ')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderChart();
