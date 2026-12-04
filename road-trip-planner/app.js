
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function RT(){try{return JSON.parse(localStorage.getItem('wt_roadtrip')||'[]');}catch(e){return [];}}
function totalDistance(stops){return stops.reduce(function(n,s){return n+s.distance;},0);}
function addStop(){var stop=document.getElementById('stop').value.trim();
  var distance=parseFloat(document.getElementById('distance').value);
  if(!stop||isNaN(distance)){alert('Enter a stop and a distance.');return;}
  var a=RT(); a.push({stop:stop, distance:distance});
  localStorage.setItem('wt_roadtrip', JSON.stringify(a));
  document.getElementById('stop').value=''; document.getElementById('distance').value=''; renderStops();}
function clearStops(){if(confirm('Clear the trip?')){localStorage.removeItem('wt_roadtrip'); renderStops();}}
function renderStops(){var a=RT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ROAD TRIP — '+a.length+' stop(s), '+m(totalDistance(a),0)+' miles total</h3>'
    +a.map(function(s){return '<p>'+s.stop+' — '+m(s.distance,0)+' miles</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderStops();
