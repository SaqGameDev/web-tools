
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
function addPhrase(){var english=document.getElementById('english').value.trim();
  var local=document.getElementById('local').value.trim();
  if(!english||!local){alert('Enter an English phrase and the local phrase.');return;}
  var a=PB(); a.push({english:english, local:local});
  localStorage.setItem('wt_phrasebook', JSON.stringify(a));
  document.getElementById('english').value=''; document.getElementById('local').value=''; renderPhrases();}
function clearPhrases(){if(confirm('Clear the phrasebook?')){localStorage.removeItem('wt_phrasebook'); renderPhrases();}}
function renderPhrases(){var a=PB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHRASEBOOK — '+a.length+' phrase(s)</h3>'
    +a.map(function(p){return '<p>'+p.english+' — <b>'+p.local+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPhrases();
