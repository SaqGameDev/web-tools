
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCover(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var role=document.getElementById('role').value.trim()||'the role';
  var company=document.getElementById('company').value.trim()||'your company';
  var strength=document.getElementById('strength').value.trim()||'my experience';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">COVER LETTER — '+role+' at '+company+'</h3>'
    +'<p>Dear Hiring Manager,</p>'
    +'<p>I am writing to apply for the '+role+' position at '+company+'. With '+strength+', I believe I can contribute from day one.</p>'
    +'<p>I would welcome the chance to discuss how I can help '+company+' succeed.</p>'
    +'<p>Thank you for your time and consideration.</p>'
    +'<p>Best regards,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
