
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VB(){try{return JSON.parse(localStorage.getItem('wt_vocab')||'[]');}catch(e){return [];}}
function addVocab(){var word=document.getElementById('word').value.trim();
  var meaning=document.getElementById('meaning').value.trim();
  if(!word||!meaning){alert('Enter a word and its meaning.');return;}
  var a=VB(); a.push({word:word, meaning:meaning, example:document.getElementById('example').value.trim()});
  localStorage.setItem('wt_vocab', JSON.stringify(a));
  document.getElementById('word').value=''; document.getElementById('meaning').value=''; document.getElementById('example').value=''; renderVocab();}
function clearVocab(){if(confirm('Clear the whole deck?')){localStorage.removeItem('wt_vocab'); renderVocab();}}
function renderVocab(){var a=VB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VOCABULARY — '+a.length+' word(s)</h3>'
    +a.map(function(w){return '<p><b>'+w.word+':</b> '+w.meaning+(w.example?' — "'+w.example+'"':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderVocab();
