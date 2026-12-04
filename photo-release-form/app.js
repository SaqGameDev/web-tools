
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makePhotoRelease(){
  var photographer=document.getElementById('photographer').value.trim();
  var subject=document.getElementById('subject').value.trim();
  var event=document.getElementById('event').value.trim();
  var date=document.getElementById('date').value;
  if(!photographer||!subject||!event||!date){alert('Fill in photographer, subject, event and date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHOTO RELEASE FORM (DRAFT)</h3><p>I, <b>'+subject+'</b>, give <b>'+photographer+'</b> permission to use photos of me from '+event+' on '+date+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
