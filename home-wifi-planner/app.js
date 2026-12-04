
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WR(){try{return JSON.parse(localStorage.getItem('wt_wifi')||'[]');}catch(e){return [];}}
function signalAt(distance){if(distance<=5)return 'strong'; if(distance<=10)return 'ok'; return 'weak — consider an extender';}
function addRoom(){var room=document.getElementById('room').value.trim();
  var distance=parseFloat(document.getElementById('distance').value);
  if(!room||isNaN(distance)){alert('Enter a room and a distance.');return;}
  var a=WR(); a.push({room:room, distance:distance});
  localStorage.setItem('wt_wifi', JSON.stringify(a));
  document.getElementById('room').value=''; renderRooms();}
function clearRooms(){if(confirm('Clear all rooms?')){localStorage.removeItem('wt_wifi'); renderRooms();}}
function renderRooms(){var a=WR();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WIFI PLAN — '+a.length+' room(s)</h3>'
    +a.map(function(r){return '<p>'+r.room+' ('+r.distance+' m): signal '+signalAt(r.distance)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRooms();
