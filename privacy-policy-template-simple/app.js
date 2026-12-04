
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePrivacy(){
  var site=document.getElementById('site').value.trim();
  var email=document.getElementById('email').value.trim();
  var data=document.getElementById('data').value.trim();
  if(!site||!email||!data){alert('Fill in site, email and data collected.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PRIVACY POLICY (DRAFT)</h3><p><b>'+site+'</b> collects: '+data+'. Contact: '+email+'.</p><p>We never sell your data. Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
