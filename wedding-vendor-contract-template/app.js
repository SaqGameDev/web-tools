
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
function depositAmount(fee){return Math.round(fee*0.5*100)/100;}
function makeWedding(){
  var vendor=document.getElementById('vendor').value.trim();
  var couple=document.getElementById('couple').value.trim();
  var service=document.getElementById('service').value.trim();
  var fee=parseFloat(document.getElementById('fee').value);
  if(!vendor||!couple||!service||isNaN(fee)){alert('Fill in vendor, couple, service and fee.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEDDING VENDOR CONTRACT (DRAFT)</h3><p>This contract is between <b>'+vendor+'</b> (vendor) and <b>'+couple+'</b>.</p><p>Service: '+service+'. Fee: '+m(fee,2)+', deposit '+m(depositAmount(fee),2)+' (50%), balance due 7 days before the wedding. If the vendor cancels, the deposit is returned in full.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
