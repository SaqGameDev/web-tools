
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeGuardian(){
  var parent=document.getElementById('parent').value.trim();
  var guardian=document.getElementById('guardian').value.trim();
  var child=document.getElementById('child').value.trim();
  var dates=document.getElementById('dates').value.trim();
  if(!parent||!guardian||!child||!dates){alert('Fill in parent, guardian, child and dates.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GUARDIANSHIP LETTER (DRAFT)</h3><p>I, <b>'+parent+'</b>, name <b>'+guardian+'</b> as temporary guardian for my child <b>'+child+'</b> for '+dates+'.</p><p>The guardian may make medical and school decisions in that time.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
