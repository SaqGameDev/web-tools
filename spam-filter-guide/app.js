
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function spamSteps(){
  return [
   'Mark spam as spam — never just delete it',
   'Unsubscribe from newsletters you never read',
   'Create a filter that moves known spam to a folder',
   'Block the worst repeat senders',
   'Turn on your provider spam filter if it is off',
   'Never click unsubscribe on obvious scams — just report them',
  ];
}
function showSpamSteps(){
  var steps=spamSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SPAM FILTER GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
