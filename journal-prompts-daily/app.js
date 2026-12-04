
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PROMPTS=[
 'What went well today, and why?',
 'What is one thing you are avoiding, and what is the smallest first step?',
 'Describe a perfect day, hour by hour.',
 'What did you learn this week?',
 'Who helped you recently, and how will you thank them?',
 'What would you do if you knew you could not fail?',
 'Write about a place that feels like home.',
 'What is draining your energy right now?',
 'What are you most looking forward to?',
 'What would your future self tell you today?'];
function showPrompt(){
  var day=Math.floor(Date.now()/86400000);
  var p=PROMPTS[day%PROMPTS.length];
  document.getElementById('out').innerHTML='<h3>Prompt for today</h3><p style="font-size:24px"><b>'+p+'</b></p>';
  document.getElementById('out').style.display='block';
}
function saveEntry(){var e=document.getElementById('entry').value.trim();
  if(!e){alert('Write something first.');return;}
  localStorage.setItem('wt_journal_'+new Date().toISOString().slice(0,10), e);
  document.getElementById('saved').innerHTML='<p>Saved for today.</p>';
  document.getElementById('saved').style.display='block';}
