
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
function increasePct(oldRent, newRent){return Math.round((newRent-oldRent)/oldRent*100*10)/10;}
function makeRentIncrease(){
  var landlord=document.getElementById('landlord').value.trim();
  var tenant=document.getElementById('tenant').value.trim();
  var oldRent=parseFloat(document.getElementById('oldRent').value);
  var newRent=parseFloat(document.getElementById('newRent').value);
  var from=document.getElementById('from').value;
  if(!landlord||!tenant||isNaN(oldRent)||isNaN(newRent)||!from){alert('Fill in landlord, tenant, rents and date.');return;}
  document.getElementById('out').innerHTML='<h3>RENT INCREASE NOTICE (DRAFT)</h3><p>Dear '+tenant+',</p><p style="font-size:26px;font-weight:700;margin:12px 0 4px">I, <b>'+landlord+'</b>, give notice that the rent rises from '+m(oldRent,2)+' to '+m(newRent,2)+' ('+increasePct(oldRent, newRent)+'% increase) from '+from+'.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
