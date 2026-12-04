
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildResignation(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var role=document.getElementById('role').value.trim()||'my role';
  var manager=document.getElementById('manager').value.trim()||'Manager';
  var last=document.getElementById('last').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">RESIGNATION LETTER</h3>'
    +'<p>Dear '+manager+',</p>'
    +'<p>Please accept this letter as formal notice of my resignation from my position as '+role+'.'+(last?' My last working day will be '+last+'.':'')+'</p>'
    +'<p>Thank you for the opportunity to work here. I am happy to help with the handover.</p>'
    +'<p>Best regards,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
