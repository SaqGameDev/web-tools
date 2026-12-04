
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function LB(){try{return JSON.parse(localStorage.getItem('wt_lunchbox')||'[]');}catch(e){return [];}}
function addLunchbox(){var lunch=document.getElementById('lunch').value.trim();
  if(!lunch){alert('Enter a lunchbox.');return;}
  var a=LB(); a.push({day:document.getElementById('day').value, lunch:lunch});
  localStorage.setItem('wt_lunchbox', JSON.stringify(a));
  document.getElementById('lunch').value=''; renderLunchbox();}
function clearLunchbox(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_lunchbox'); renderLunchbox();}}
function renderLunchbox(){var a=LB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LUNCHBOX PLAN — '+a.length+' day(s)</h3>'
    +a.map(function(l){return '<p><b>'+l.day+':</b> '+l.lunch+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLunchbox();
