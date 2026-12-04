
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeConsent(){
  var parent=document.getElementById('parent').value.trim();
  var child=document.getElementById('child').value.trim();
  var traveller=document.getElementById('traveller').value.trim();
  var destination=document.getElementById('destination').value.trim();
  var dates=document.getElementById('dates').value.trim();
  if(!parent||!child||!traveller||!destination||!dates){alert('Fill in all fields.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHILD TRAVEL CONSENT LETTER (DRAFT)</h3><p>I, <b>'+parent+'</b>, give consent for my child <b>'+child+'</b> to travel with <b>'+traveller+'</b> to '+destination+' on '+dates+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
