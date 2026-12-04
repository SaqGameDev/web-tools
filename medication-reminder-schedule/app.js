
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MD(){try{return JSON.parse(localStorage.getItem('wt_meds')||'[]');}catch(e){return [];}}
function addMed(){var m=document.getElementById('med').value.trim();
  if(!m){alert('Enter a medication name.');return;}
  var d=MD(); d.push({m:m, t:+document.getElementById('times').value||1, c:document.getElementById('clock').value});
  localStorage.setItem('wt_meds', JSON.stringify(d));
  document.getElementById('med').value=''; renderMD();}
function clearMeds(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_meds'); renderMD();}}
function renderMD(){var d=MD();
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+d.length+' medication(s) on schedule</p>'
    +d.map(function(x){return '<p><label><input type="checkbox" style="width:auto" aria-label="Medication taken: '+x.m+'"> <b>'+x.m+'</b> — '+x.t+'× a day at '+x.c+'</label></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMD();
