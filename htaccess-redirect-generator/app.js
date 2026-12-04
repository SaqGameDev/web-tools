
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function redirectRule(oldPath, newPath, type){return 'Redirect '+type+' '+oldPath+' '+newPath;}
function makeRedirect(){
  var oldPath=document.getElementById('old').value.trim();
  var newPath=document.getElementById('new').value.trim();
  var type=document.getElementById('type').value;
  if(!oldPath||!newPath){alert('Fill in old and new paths.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HTACCESS REDIRECT</h3><pre>'+redirectRule(oldPath, newPath, type)+'</pre>';
  document.getElementById('out').style.display='block';
}
