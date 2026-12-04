
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function surveyQuestions(topic){
  return [
   'How often do you play '+topic+'?',
   'What do you like most about '+topic+'?',
   'What would make '+topic+' better for you?',
   'How much would you pay for a good '+topic+'?',
   'Would you recommend '+topic+' to a friend? Why?',
  ];
}
function makeSurveyQuestions(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var questions=surveyQuestions(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SURVEY QUESTIONS — '+topic+'</h3><ol><li>'+questions.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
