
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var QUESTIONS=[
 {q:'Tell me about yourself.', tip:'Keep it to 60 seconds: present role, key skill, why this job.'},
 {q:'Why do you want this job?', tip:'Name something real about the company and the role.'},
 {q:'What is your biggest strength?', tip:'Name one strength and give a real example.'},
 {q:'What is your biggest weakness?', tip:'Name a real weakness and what you do about it.'},
 {q:'Where do you see yourself in 5 years?', tip:'Show growth in this field, not a different career.'},
 {q:'Why should we hire you?', tip:'Match your best skill to the job in one sentence.'},
 {q:'Tell me about a hard problem you solved.', tip:'Use STAR: situation, task, action, result.'},
 {q:'How do you handle pressure?', tip:'Give a real example, not a claim.'},
];
function questionAt(i){return QUESTIONS[i%QUESTIONS.length];}
function showQuestion(){
  var i=parseInt(document.getElementById('qIndex').value,10);
  var item=questionAt(i);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">QUESTION</h3><p><b>'+item.q+'</b></p><p>Tip: '+item.tip+'</p>';
  document.getElementById('out').style.display='block';
}
