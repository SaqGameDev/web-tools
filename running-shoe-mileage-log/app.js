
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RN(){try{return JSON.parse(localStorage.getItem('wt_runs')||'[]');}catch(e){return [];}}
function addRun(){var km=+document.getElementById('km').value||0, shoe=document.getElementById('shoe').value.trim();
  if(!km||!shoe){alert('Enter a shoe name and distance.');return;}
  var r=RN(); r.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), shoe:shoe, km:km});
  localStorage.setItem('wt_runs', JSON.stringify(r));
  document.getElementById('km').value=''; renderRN();}
function clearRuns(){if(confirm('Clear the whole run log?')){localStorage.removeItem('wt_runs'); renderRN();}}
function renderRN(){var r=RN();
  var byShoe={}; r.forEach(function(x){byShoe[x.shoe]=(byShoe[x.shoe]||0)+x.km;});
  var totals=Object.keys(byShoe).map(function(s){var warn=byShoe[s]>=500?' — RETIRE SOON (500km+)':byShoe[s]>=400?' — getting close to retirement':''; return '<p style="font-size:24px"><b>'+s+': '+byShoe[s].toFixed(1)+' km</b>'+warn+'</p>';}).join('');
  document.getElementById('out').innerHTML='<h3>'+r.length+' run(s) logged</h3>'+totals
    +r.slice(-5).reverse().map(function(x){return '<p>'+x.d+' — '+x.shoe+' — '+x.km+' km</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRN();
