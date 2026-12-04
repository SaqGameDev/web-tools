
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeReferralPlan(){
  var product=document.getElementById('product').value.trim();
  var reward=document.getElementById('reward').value.trim();
  if(!product||!reward){alert('Fill in product and reward.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">REFERRAL PROGRAM</h3><p>Share '+product+' with a friend — you both get '+reward+' when they join.</p><p>Step 1: give every customer a link. Step 2: track the signups. Step 3: pay the reward.</p>';
  document.getElementById('out').style.display='block';
}
