
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CF(){try{return JSON.parse(localStorage.getItem('wt_codecards')||'[]');}catch(e){return [];}}
function addConcept(){var concept=document.getElementById('concept').value.trim();
  var meaning=document.getElementById('meaning').value.trim();
  if(!concept||!meaning){alert('Enter a concept and its meaning.');return;}
  var a=CF(); a.push({concept:concept, meaning:meaning});
  localStorage.setItem('wt_codecards', JSON.stringify(a));
  document.getElementById('concept').value=''; document.getElementById('meaning').value=''; renderConcepts();}
function clearConcepts(){if(confirm('Clear the whole deck?')){localStorage.removeItem('wt_codecards'); renderConcepts();}}
function renderConcepts(){var a=CF();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CODING CONCEPTS — '+a.length+' card(s)</h3>'
    +a.map(function(c){return '<p><b>'+c.concept+':</b> '+c.meaning+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderConcepts();
