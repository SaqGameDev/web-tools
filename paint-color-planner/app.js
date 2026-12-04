
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PP(){try{return JSON.parse(localStorage.getItem('wt_paintplan')||'[]');}catch(e){return [];}}
function addPaintPlan(){var room=document.getElementById('room').value.trim();
  if(!room){alert('Enter a room.');return;}
  var a=PP(); a.push({room:room, color:document.getElementById('color').value, accent:document.getElementById('accent').value});
  localStorage.setItem('wt_paintplan', JSON.stringify(a));
  document.getElementById('room').value=''; renderPaintPlan();}
function clearPaintPlan(){if(confirm('Clear the paint plan?')){localStorage.removeItem('wt_paintplan'); renderPaintPlan();}}
function renderPaintPlan(){var a=PP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PAINT PLAN — '+a.length+' room(s)</h3>'
    +a.map(function(p){return '<p>'+p.room+': walls '+p.color+', accent '+p.accent+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPaintPlan();
