
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PS(){try{return JSON.parse(localStorage.getItem('wt_shots')||'[]');}catch(e){return [];}}
function addShot(){var place=document.getElementById('place').value.trim();
  var shot=document.getElementById('shot').value.trim();
  if(!place||!shot){alert('Enter a place and a shot.');return;}
  var a=PS(); a.push({place:place, shot:shot});
  localStorage.setItem('wt_shots', JSON.stringify(a));
  document.getElementById('place').value=''; document.getElementById('shot').value=''; renderShots();}
function clearShots(){if(confirm('Clear the shot list?')){localStorage.removeItem('wt_shots'); renderShots();}}
function renderShots(){var a=PS();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHOT LIST — '+a.length+' shot(s)</h3>'
    +a.map(function(s){return '<p>'+s.place+' — '+s.shot+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderShots();
