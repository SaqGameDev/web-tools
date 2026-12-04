
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WO(){try{return JSON.parse(localStorage.getItem('wt_workout')||'[]');}catch(e){return [];}}
function workoutTotal(phases){return phases.reduce(function(n,p){return n+p.mins;},0);}
function addPhase(){var mins=parseFloat(document.getElementById('mins').value);
  if(!mins){alert('Enter minutes.');return;}
  var a=WO(); a.push({phase:document.getElementById('phase').value, mins:mins, music:document.getElementById('music').value.trim()});
  localStorage.setItem('wt_workout', JSON.stringify(a));
  document.getElementById('mins').value=''; document.getElementById('music').value=''; renderWorkout();}
function clearWorkout(){if(confirm('Clear the whole workout?')){localStorage.removeItem('wt_workout'); renderWorkout();}}
function renderWorkout(){var a=WO();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WORKOUT — '+workoutTotal(a)+' min total</h3>'
    +a.map(function(p,i){return '<p>'+(i+1)+'. '+p.phase+' — '+p.mins+' min'+(p.music?': '+p.music:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderWorkout();
