
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WK(){try{return JSON.parse(localStorage.getItem('wt_week')||{});}catch(e){return {};}}
function addPlan(){var p=document.getElementById('plan').value.trim();
  if(!p){alert('Enter a plan.');return;}
  var w=WK(), d=document.getElementById('day').value;
  w[d]=w[d]||[]; w[d].push(p); localStorage.setItem('wt_week', JSON.stringify(w));
  document.getElementById('plan').value=''; renderWK();}
function clearWeek(){if(confirm('Clear the whole week?')){localStorage.removeItem('wt_week'); renderWK();}}
function renderWK(){var w=WK();
  var days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  var total=days.reduce(function(s,d){return s+(w[d]?w[d].length:0);},0);
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">THIS WEEK — '+total+' plan(s)</h3>'
    +days.map(function(d){return '<p><b>'+d+':</b> '+(w[d]?w[d].join(' • '):'—')+'</p>';}).join('');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=total?'inline-block':'none';}
renderWK();
