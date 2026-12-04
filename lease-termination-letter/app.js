
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeTermination(){
  var from=document.getElementById('from').value.trim();
  var to=document.getElementById('to').value.trim();
  var property=document.getElementById('property').value.trim();
  var end=document.getElementById('end').value;
  if(!from||!to||!property||!end){alert('Fill in from, to, property and end date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">LEASE TERMINATION LETTER (DRAFT)</h3><p>Dear '+to+',</p><p>I, <b>'+from+'</b>, give notice to end the lease for '+property+' on '+end+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
