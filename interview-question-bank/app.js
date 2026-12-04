
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function QB(){try{return JSON.parse(localStorage.getItem('wt_qbank')||'[]');}catch(e){return [];}}
function pickQuestion(bank, topic){var list=bank.filter(function(q){return q.topic===topic;}); return list.length?list[0].q:null;}
function addQuestion(){var q=document.getElementById('q').value.trim();
  if(!q){alert('Enter a question.');return;}
  var a=QB(); a.push({q:q, topic:document.getElementById('topic').value});
  localStorage.setItem('wt_qbank', JSON.stringify(a));
  document.getElementById('q').value=''; renderBank();}
function pickQuestionUI(){var a=QB();
  var topic=document.getElementById('pickTopic').value;
  var q=pickQuestion(a, topic);
  document.getElementById('out').innerHTML='<h3>QUESTION — '+topic+'</h3><p>'+(q||'No questions in this topic yet — add one above.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearQuestions(){if(confirm('Clear the whole bank?')){localStorage.removeItem('wt_qbank'); renderBank();}}
function renderBank(){var a=QB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">QUESTION BANK — '+a.length+' question(s)</h3>'
    +a.map(function(q){return '<p>['+q.topic+'] '+q.q+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBank();
