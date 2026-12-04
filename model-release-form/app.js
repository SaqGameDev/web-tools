
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeModelRelease(){
  var model=document.getElementById('model').value.trim();
  var photographer=document.getElementById('photographer').value.trim();
  var date=document.getElementById('date').value;
  var usage=document.getElementById('usage').value.trim();
  if(!model||!photographer||!date||!usage){alert('Fill in model, photographer, date and usage.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MODEL RELEASE FORM (DRAFT)</h3><p>I, <b>'+model+'</b>, give <b>'+photographer+'</b> permission to use photos from the shoot on '+date+' for '+usage+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
