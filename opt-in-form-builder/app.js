
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeOptInForm(){
  var site=document.getElementById('site').value.trim();
  var offer=document.getElementById('offer').value.trim();
  if(!site||!offer){alert('Fill in site name and free offer.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">OPT-IN FORM</h3><p>Join the '+site+' list and get: '+offer+'.</p><p>Email: [your email] — Button: Get it free</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
