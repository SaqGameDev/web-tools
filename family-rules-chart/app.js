
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RU(){try{return JSON.parse(localStorage.getItem('wt_familyrules')||'[]');}catch(e){return [];}}
function addRule(){var rule=document.getElementById('rule').value.trim();
  var consequence=document.getElementById('consequence').value.trim();
  if(!rule){alert('Enter a rule.');return;}
  var a=RU(); a.push({rule:rule, consequence:consequence});
  localStorage.setItem('wt_familyrules', JSON.stringify(a));
  document.getElementById('rule').value=''; document.getElementById('consequence').value=''; renderRules();}
function clearRules(){if(confirm('Clear the chart?')){localStorage.removeItem('wt_familyrules'); renderRules();}}
function renderRules(){var a=RU();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY RULES — '+a.length+' rule(s)</h3>'
    +a.map(function(r){return '<p><b>'+r.rule+'</b>'+(r.consequence?' — if broken: '+r.consequence:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRules();
