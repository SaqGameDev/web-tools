
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BT(){try{return JSON.parse(localStorage.getItem('wt_bus')||'[]');}catch(e){return [];}}
function addBusStop(){var stop=document.getElementById('stop').value.trim();
  var time=document.getElementById('time').value;
  if(!stop||!time){alert('Enter a stop and a time.');return;}
  var a=BT(); a.push({stop:stop, time:time});
  localStorage.setItem('wt_bus', JSON.stringify(a));
  document.getElementById('stop').value=''; renderBus();}
function clearBusStops(){if(confirm('Clear the trip?')){localStorage.removeItem('wt_bus'); renderBus();}}
function renderBus(){var a=BT().sort(function(x,y){return x.time<y.time?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BUS TRIP — '+a.length+' stop(s)</h3>'
    +a.map(function(s){return '<p>'+s.time+' — '+s.stop+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderBus();
