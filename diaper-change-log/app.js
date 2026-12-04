
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function DL(){try{return JSON.parse(localStorage.getItem('wt_diapers')||'[]');}catch(e){return [];}}
function addDiaper(){var a=DL(); a.push({type:document.getElementById('type').value, date:new Date().toISOString().slice(0,10)});
  localStorage.setItem('wt_diapers', JSON.stringify(a)); renderDiapers();}
function clearDiapers(){if(confirm('Clear the log?')){localStorage.removeItem('wt_diapers'); renderDiapers();}}
function renderDiapers(){var a=DL();
  var wet=a.filter(function(d){return d.type==='Wet'||d.type==='Both';}).length;
  var dirty=a.filter(function(d){return d.type==='Dirty'||d.type==='Both';}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DIAPER LOG — '+a.length+' change(s) today</h3><p>Wet: '+wet+'. Dirty: '+dirty+'.</p>';
  document.getElementById('out').style.display='block';}
renderDiapers();
