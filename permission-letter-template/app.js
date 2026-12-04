
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePermission(){
  var parent=document.getElementById('parent').value.trim();
  var child=document.getElementById('child').value.trim();
  var activity=document.getElementById('activity').value.trim();
  var date=document.getElementById('date').value;
  if(!parent||!child||!activity||!date){alert('Fill in parent, child, activity and date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PERMISSION LETTER (DRAFT)</h3><p>I, <b>'+parent+'</b>, give permission for my child <b>'+child+'</b> to take part in '+activity+' on '+date+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
