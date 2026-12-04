
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AL(){try{return JSON.parse(localStorage.getItem('wt_allergy')||'[]');}catch(e){return [];}}
function addAllergy(){var f=document.getElementById('food').value.trim();
  if(!f){alert('Enter the food eaten.');return;}
  var a=AL(); a.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), f:f, r:document.getElementById('reaction').value});
  localStorage.setItem('wt_allergy', JSON.stringify(a));
  document.getElementById('food').value=''; renderAL();}
function clearAllergy(){if(confirm('Clear the whole allergy log?')){localStorage.removeItem('wt_allergy'); renderAL();}}
function renderAL(){var a=AL();
  var reactions=a.filter(function(x){return x.r!=='None';});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' meal(s) logged — '+reactions.length+' with a reaction</h3>'
    +a.map(function(x){return '<p>'+x.d+' — '+x.f+' — '+x.r+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderAL();
