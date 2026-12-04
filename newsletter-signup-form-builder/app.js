
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeSignupForm(){
  var site=document.getElementById('site').value.trim();
  var button=document.getElementById('button').value.trim();
  if(!site||!button){alert('Fill in site name and button text.');return;}
  document.getElementById('out').innerHTML='<h3>NEWSLETTER SIGNUP FORM</h3><p style="font-size:24px">Join the '+site+' newsletter.</p><p>Email: [your email] — Button: '+button+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
