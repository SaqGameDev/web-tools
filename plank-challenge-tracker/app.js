
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function plankTarget(day){return 20+(day-1)*10;}
function PL(){try{return JSON.parse(localStorage.getItem('wt_plank')||'{}');}catch(e){return {};}}
function logPlank(){var d=+document.getElementById('day').value||1, h=+document.getElementById('held').value||0;
  if(d<1||d>30||!h){alert('Enter a day from 1 to 30 and seconds held.');return;}
  var p=PL(); p[d]=h; localStorage.setItem('wt_plank', JSON.stringify(p)); renderPlank();}
function clearPlank(){if(confirm('Restart the 30-day challenge?')){localStorage.removeItem('wt_plank'); renderPlank();}}
function renderPlank(){var p=PL(), days=Object.keys(p).length;
  var done=Object.keys(p).filter(function(d){return p[d]>=plankTarget(+d);}).length;
  var d=+document.getElementById('day').value||1;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Day '+d+' target: <b>'+plankTarget(d)+' seconds</b></p><p>Logged '+days+' day(s) — '+done+' on target.</p>'
    +Object.keys(p).sort(function(a,b){return a-b;}).map(function(x){return '<p>Day '+x+': '+p[x]+'s (target '+plankTarget(+x)+'s)</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPlank();
