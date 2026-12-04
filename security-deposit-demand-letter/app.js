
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
function makeDepositDemand(){
  var tenant=document.getElementById('tenant').value.trim();
  var landlord=document.getElementById('landlord').value.trim();
  var deposit=document.getElementById('deposit').value;
  var moved=document.getElementById('moved').value;
  if(!tenant||!landlord||!deposit||!moved){alert('Fill in tenant, landlord, deposit and move-out date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">SECURITY DEPOSIT DEMAND LETTER (DRAFT)</h3><p>Dear '+landlord+',</p><p>I, <b>'+tenant+'</b>, moved out on '+moved+' and ask for the return of my security deposit of '+m(deposit,2)+' within 14 days.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
