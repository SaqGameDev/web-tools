
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PB(){try{return JSON.parse(localStorage.getItem('wt_phrasebook')||'[]');}catch(e){return [];}}
function addPhrase(){var phrase=document.getElementById('phrase').value.trim();
  var translation=document.getElementById('translation').value.trim();
  if(!phrase||!translation){alert('Enter a phrase and its translation.');return;}
  var a=PB(); a.push({phrase:phrase, translation:translation});
  localStorage.setItem('wt_phrasebook', JSON.stringify(a));
  document.getElementById('phrase').value=''; document.getElementById('translation').value=''; renderPhrasebook();}
function clearPhrasebook(){if(confirm('Clear the whole phrasebook?')){localStorage.removeItem('wt_phrasebook'); renderPhrasebook();}}
function renderPhrasebook(){var a=PB();
  var trip=document.getElementById('trip').value.trim()||'Trip';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHRASEBOOK — '+trip+' ('+a.length+' phrase(s))</h3>'
    +a.map(function(p){return '<p><b>'+p.phrase+':</b> '+p.translation+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPhrasebook();
