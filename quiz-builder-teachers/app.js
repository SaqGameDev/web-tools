
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function QZ(){try{return JSON.parse(localStorage.getItem('wt_quiz')||'[]');}catch(e){return [];}}
function scoreQuiz(answers, correct){var n=0; answers.forEach(function(a,i){if(a===correct[i])n++;}); return Math.round(n/correct.length*100);}
function addQuizQ(){var q=document.getElementById('q').value.trim();
  var opts={A:document.getElementById('optA').value.trim(), B:document.getElementById('optB').value.trim(), C:document.getElementById('optC').value.trim(), D:document.getElementById('optD').value.trim()};
  if(!q||!opts.A||!opts.B||!opts.C||!opts.D){alert('Enter a question and all four options.');return;}
  var a=QZ(); a.push({q:q, opts:opts, correct:document.getElementById('correct').value});
  localStorage.setItem('wt_quiz', JSON.stringify(a));
  document.getElementById('q').value=''; renderQuiz();}
function clearQuiz(){if(confirm('Clear the whole quiz?')){localStorage.removeItem('wt_quiz'); renderQuiz();}}
function renderQuiz(){var a=QZ();
  var title=document.getElementById('title').value.trim()||'Quiz';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">QUIZ — '+title+' ('+a.length+' question(s))</h3>'
    +a.map(function(q,i){return '<p>'+(i+1)+'. '+q.q+'<br>A) '+q.opts.A+' B) '+q.opts.B+' C) '+q.opts.C+' D) '+q.opts.D+' <b>[Answer: '+q.correct+']</b></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderQuiz();
