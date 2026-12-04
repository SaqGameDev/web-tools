
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeAlias(email, purpose){
  var parts=email.split('@');
  if(parts.length!==2||!purpose){return '';}
  var tag=purpose.toLowerCase().replace(/[^a-z0-9]+/g, '');
  return parts[0]+'+'+tag+'@'+parts[1];
}
function makeAliasUI(){
  var email=document.getElementById('email').value.trim();
  var purpose=document.getElementById('purpose').value.trim();
  var alias=makeAlias(email, purpose);
  if(!alias){alert('Enter a valid email and a purpose.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EMAIL ALIAS</h3><p>Use <b>'+alias+'</b> for '+purpose+'.</p><p>If that alias ever leaks, only that account is exposed.</p>';
  document.getElementById('out').style.display='block';
}
