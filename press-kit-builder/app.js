
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePressKit(){
  var brand=document.getElementById('brand').value.trim();
  var contact=document.getElementById('contact').value.trim();
  var tagline=document.getElementById('tagline').value.trim();
  if(!brand||!contact||!tagline){alert('Fill in brand, contact and tagline.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PRESS KIT — '+brand+'</h3><p>'+tagline+'.</p><p>Press contact: '+contact+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
