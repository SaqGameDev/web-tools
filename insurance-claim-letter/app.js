
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function makeInsuranceClaim(){
  var name=document.getElementById('name').value.trim();
  var insurer=document.getElementById('insurer').value.trim();
  var policy=document.getElementById('policy').value.trim();
  var amount=document.getElementById('amount').value;
  var incident=document.getElementById('incident').value.trim();
  if(!name||!insurer||!policy||!amount||!incident){alert('Fill in all fields.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INSURANCE CLAIM LETTER (DRAFT)</h3><p>Dear '+insurer+',</p><p>I, <b>'+name+'</b>, claim '+m(amount,2)+' under policy '+policy+' for: '+incident+'.</p><p>Please confirm the claim in writing within 14 days.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
