
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PW(){try{return JSON.parse(localStorage.getItem('wt_plants')||'[]');}catch(e){return [];}}
function nextWater(lastDate, intervalDays){var d=new Date(lastDate); d.setDate(d.getDate()+intervalDays); return d.toISOString().slice(0,10);}
function addPlant(){var plant=document.getElementById('plant').value.trim();
  var interval=parseInt(document.getElementById('interval').value,10);
  var last=document.getElementById('last').value;
  if(!plant||!interval||!last){alert('Enter a plant, an interval and the last watered date.');return;}
  var a=PW(); a.push({plant:plant, interval:interval, last:last});
  localStorage.setItem('wt_plants', JSON.stringify(a));
  document.getElementById('plant').value=''; renderPlants();}
function clearPlants(){if(confirm('Clear all plants?')){localStorage.removeItem('wt_plants'); renderPlants();}}
function renderPlants(){var a=PW();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PLANT WATERING — '+a.length+' plant(s)</h3>'
    +a.map(function(p){return '<p>'+p.plant+' — every '+p.interval+' day(s), next water '+nextWater(p.last, p.interval)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPlants();
