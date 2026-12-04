
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildForm(question){
  return 'ANONYMOUS FEEDBACK FORM\n\nQuestion: '+question+'\n\nYour answer (no name needed): ______________________\n\nThis form is anonymous — no names, emails or IPs are collected.';
}
function buildFeedbackForm(){
  var question=document.getElementById('question').value.trim();
  if(!question){alert('Type a feedback question.');return;}
  var form=buildForm(question);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ANONYMOUS FEEDBACK FORM</h3><p>'+form.replace(/\n/g, '<br>')+'</p>';
  document.getElementById('out').style.display='block';
}
