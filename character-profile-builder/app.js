
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCharacter(){
  var name=document.getElementById('name').value.trim()||'Character';
  var age=document.getElementById('age').value||'?';
  var role=document.getElementById('role').value.trim()||'';
  var goal=document.getElementById('goal').value.trim()||'';
  var flaw=document.getElementById('flaw').value.trim()||'';
  var back=document.getElementById('backstory').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">CHARACTER — '+name+', '+age+'</h3>'
    +(role?'<p><b>Role:</b> '+role+'</p>':'')
    +(goal?'<p><b>Goal:</b> '+goal+'</p>':'')
    +(flaw?'<p><b>Flaw:</b> '+flaw+'</p>':'')
    +(back?'<p><b>Backstory:</b> '+back+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
