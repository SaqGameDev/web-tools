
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
function makeRental(){
  var landlord=document.getElementById('landlord').value.trim();
  var tenant=document.getElementById('tenant').value.trim();
  var rent=document.getElementById('rent').value;
  var term=document.getElementById('term').value;
  if(!landlord||!tenant||!rent||!term){alert('Fill in landlord, tenant, rent and term.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RENTAL AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+landlord+'</b> (landlord) and <b>'+tenant+'</b> (tenant).</p><p>Monthly rent: '+m(rent,2)+'. Term: '+term+' months.</p><p>The tenant will pay rent by the 5th of each month and keep the property in good condition. The landlord will keep the property fit to live in.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
