
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function videoHooks(topic){
  return [
   'Stop scrolling — this '+topic+' trick changes everything',
   'Nobody tells you this about '+topic,
   'I spent 30 days on '+topic+' — here is the truth',
   'The biggest '+topic+' mistake (and how to fix it)',
   '3 '+topic+' secrets in 60 seconds',
  ];
}
function makeVideoHooks(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var hooks=videoHooks(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VIDEO HOOKS — '+topic+'</h3><ol><li>'+hooks.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
