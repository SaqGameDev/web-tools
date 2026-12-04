
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function QQ(){try{return JSON.parse(localStorage.getItem('wt_quiz')||'[]');}catch(e){return [];}}
function addQuestion(){var q=document.getElementById('q').value.trim();
  var opts=['a','b','c','d'].map(function(id){return document.getElementById(id).value.trim();});
  if(!q||opts.some(function(o){return !o;})){alert('Enter a question and all 4 options.');return;}
  var a=QQ(); a.push({q:q, opts:opts, correct:parseInt(document.getElementById('correct').value,10)});
  localStorage.setItem('wt_quiz', JSON.stringify(a));
  document.getElementById('q').value=''; ['a','b','c','d'].forEach(function(id){document.getElementById(id).value='';});
  renderQuizCount();}
function clearQuiz(){if(confirm('Clear the whole quiz?')){localStorage.removeItem('wt_quiz'); renderQuizCount();}}
function renderQuizCount(){var a=QQ();
  document.getElementById('out').innerHTML='<h3>'+a.length+' question(s) saved</h3>'+a.map(function(x,i){return '<p>'+(i+1)+'. '+x.q+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
function startQuiz(){var a=QQ(); if(!a.length){alert('Add at least one question first.');return;}
  var score=0; a.forEach(function(x){var ans=prompt(x.q+'\n'+x.opts.map(function(o,i){return 'ABCD'[i]+'. '+o;}).join('\n')); if(ans&&ans.trim().toUpperCase()[0]==='ABCD'[x.correct])score++;});
  document.getElementById('out').innerHTML='<h3>QUIZ RESULT</h3><p style="font-size:24px;font-weight:700">You scored '+score+' out of '+a.length+'.</p>';
  document.getElementById('out').style.display='block';}
renderQuizCount();
