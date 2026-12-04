
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PF(){try{return JSON.parse(localStorage.getItem('wt_feedings')||'[]');}catch(e){return [];}}
function addFeeding(){var pet=document.getElementById('pet').value.trim();
  var time=document.getElementById('time').value;
  var who=document.getElementById('who').value.trim();
  if(!pet||!time){alert('Enter a pet and a meal time.');return;}
  var a=PF(); a.push({pet:pet, time:time, who:who});
  localStorage.setItem('wt_feedings', JSON.stringify(a));
  renderFeedings();}
function clearFeedings(){if(confirm('Clear the feeding log?')){localStorage.removeItem('wt_feedings'); renderFeedings();}}
function renderFeedings(){var a=PF();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FEEDING LOG — '+a.length+' meal(s) logged</h3>'
    +a.map(function(f){return '<p>'+f.pet+' — '+f.time+(f.who?' (fed by '+f.who+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFeedings();
