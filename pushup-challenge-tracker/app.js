
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pushTarget(day){return Math.round(5+(day-1)*(95/29));}
function PU(){try{return JSON.parse(localStorage.getItem('wt_pushup')||'{}');}catch(e){return {};}}
function logPush(){var d=+document.getElementById('day').value||1, n=+document.getElementById('done').value||0;
  if(d<1||d>30||!n){alert('Enter a day from 1 to 30 and pushups done.');return;}
  var p=PU(); p[d]=n; localStorage.setItem('wt_pushup', JSON.stringify(p)); renderPush();}
function clearPush(){if(confirm('Restart the 30-day challenge?')){localStorage.removeItem('wt_pushup'); renderPush();}}
function renderPush(){var p=PU(), days=Object.keys(p).length;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:0});};
  var done=Object.keys(p).filter(function(d){return p[d]>=pushTarget(+d);}).length;
  var d=+document.getElementById('day').value||1;
  var total=Object.keys(p).reduce(function(s,x){return s+p[x];},0);
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Day '+d+' target: <b>'+pushTarget(d)+' pushups</b></p><p>Logged '+days+' day(s) — '+done+' on target — '+m(total)+' total pushups.</p>'
    +Object.keys(p).sort(function(a,b){return a-b;}).map(function(x){return '<p>Day '+x+': '+p[x]+' (target '+pushTarget(+x)+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPush();
