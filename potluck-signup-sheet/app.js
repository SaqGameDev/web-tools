
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PL(){try{return JSON.parse(localStorage.getItem('wt_potluck')||'[]');}catch(e){return [];}}
function addPotluck(){var person=document.getElementById('person').value.trim();
  var dish=document.getElementById('dish').value.trim();
  if(!person||!dish){alert('Enter a person and a dish.');return;}
  var a=PL(); a.push({person:person, dish:dish, cat:document.getElementById('cat').value});
  localStorage.setItem('wt_potluck', JSON.stringify(a));
  document.getElementById('person').value=''; document.getElementById('dish').value=''; renderPotluck();}
function clearPotluck(){if(confirm('Clear the sheet?')){localStorage.removeItem('wt_potluck'); renderPotluck();}}
function renderPotluck(){var a=PL();
  var mains=a.filter(function(d){return d.cat==='Main';}).length;
  var desserts=a.filter(function(d){return d.cat==='Dessert';}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">POTLUCK — '+a.length+' dish(es): '+mains+' main(s), '+desserts+' dessert(s)</h3>'
    +a.map(function(d){return '<p>['+d.cat+'] '+d.dish+' — '+d.person+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPotluck();
