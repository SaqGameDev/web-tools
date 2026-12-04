
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SD(){try{return JSON.parse(localStorage.getItem('wt_devices')||'[]');}catch(e){return [];}}
function addDevice(){var device=document.getElementById('device').value.trim();
  var room=document.getElementById('room').value.trim();
  if(!device||!room){alert('Enter a device and a room.');return;}
  var a=SD(); a.push({device:device, room:room, app:document.getElementById('app').value.trim()});
  localStorage.setItem('wt_devices', JSON.stringify(a));
  document.getElementById('device').value=''; document.getElementById('room').value=''; document.getElementById('app').value=''; renderDevices();}
function clearDevices(){if(confirm('Clear all devices?')){localStorage.removeItem('wt_devices'); renderDevices();}}
function renderDevices(){var a=SD();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SMART HOME — '+a.length+' device(s)</h3>'
    +a.map(function(d){return '<p>'+d.device+' ('+d.room+')'+(d.app?' — app: '+d.app:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDevices();
