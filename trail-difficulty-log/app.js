
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TR(){try{return JSON.parse(localStorage.getItem('wt_trails')||'[]');}catch(e){return [];}}
function difficultyRank(d){return {easy:1, moderate:2, hard:3}[d]||0;}
function addTrail(){var trail=document.getElementById('trail').value.trim();
  var distance=parseFloat(document.getElementById('distance').value);
  if(!trail||isNaN(distance)){alert('Enter a trail and a distance.');return;}
  var a=TR(); a.push({trail:trail, difficulty:document.getElementById('difficulty').value, distance:distance});
  localStorage.setItem('wt_trails', JSON.stringify(a));
  document.getElementById('trail').value=''; renderTrails();}
function clearTrails(){if(confirm('Clear the trail log?')){localStorage.removeItem('wt_trails'); renderTrails();}}
function renderTrails(){var a=TR().sort(function(x,y){return difficultyRank(x.difficulty)-difficultyRank(y.difficulty);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAILS — easiest first, '+a.length+' logged</h3>'
    +a.map(function(t){return '<p>'+t.trail+' — '+t.difficulty+', '+t.distance+' miles</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderTrails();
