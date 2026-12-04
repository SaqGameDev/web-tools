
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function kidRules(){
  return [
   'Ask a parent before visiting a new site',
   'Never share your name, school or photos online',
   'Only talk to people you know in real life',
   'Tell a parent if anything feels strange or scary',
   'Take breaks — screens off at mealtimes',
   'If a site asks for a password, ask a parent first',
  ];
}
function showKidRules(){
  var rules=kidRules();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SAFE BROWSING RULES FOR KIDS</h3><ol><li>'+rules.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
