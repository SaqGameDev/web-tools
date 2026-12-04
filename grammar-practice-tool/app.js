
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GR(){try{return JSON.parse(localStorage.getItem('wt_grammar')||'[]');}catch(e){return [];}}
function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function grammarScore(attempt, correct){return attempt.trim().toLowerCase()===correct.trim().toLowerCase();}
function addGrammar(){var s=document.getElementById('sentence').value.trim();
  var c=document.getElementById('correct').value.trim();
  if(!s||!c){alert('Enter a sentence and its correction.');return;}
  var a=GR(); a.push({s:s, c:c});
  localStorage.setItem('wt_grammar', JSON.stringify(a));
  document.getElementById('sentence').value=''; document.getElementById('correct').value=''; renderGrammar();}
function checkGrammarUI(){var attempt=document.getElementById('attempt').value.trim();
  var a=GR();
  if(!attempt||!a.length){alert('Add a practice item and type your correction first.');return;}
  var correct=a[a.length-1].c;
  document.getElementById('out').innerHTML=heroH('GRAMMAR')+'<p>You wrote: '+attempt+'</p><p>'+(grammarScore(attempt, correct)?'Correct!':'Not yet — the correction is <b>'+correct+'</b>.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearGrammar(){if(confirm('Clear all items?')){localStorage.removeItem('wt_grammar'); renderGrammar();}}
function renderGrammar(){var a=GR();
  document.getElementById('out').innerHTML=heroH('GRAMMAR PRACTICE — '+a.length+' item(s)')
    +a.map(function(g){return '<p>'+g.s+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGrammar();
