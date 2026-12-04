
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var VISA={UAE:'Many nationalities get a visa on arrival; check your passport type first.', UK:'Most visitors need a Standard Visitor visa applied for in advance.', USA:'Most visitors need a B1/B2 visa and an interview.', Turkey:'Many nationalities get an e-Visa online before travel.', Thailand:'Many nationalities get visa-free entry for 30 days.'};
function visaReq(dest){return VISA[dest];}
function showVisa(){
  var dest=document.getElementById('dest').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VISA — '+dest+'</h3><p>'+visaReq(dest)+'</p><p>Check the embassy site for your nationality before booking.</p>';
  document.getElementById('out').style.display='block';
}
