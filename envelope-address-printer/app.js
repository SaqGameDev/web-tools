
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function envelopeText(from, to){
  return 'From: '+from+'\nTo: '+to;
}
function makeEnvelope(){
  var from=document.getElementById('from').value.trim();
  var to=document.getElementById('to').value.trim();
  if(!from||!to){alert('Fill in sender and recipient.');return;}
  document.getElementById('out').innerHTML='<h3>ENVELOPE</h3><p style="font-size:24px">'+envelopeText(from, to).replace(/\n/g,'<br>')+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
