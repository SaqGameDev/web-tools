
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRent(){
  var inc=+document.getElementById('income').value||0, rent=+document.getElementById('rent').value||0;
  var debts=+document.getElementById('debts').value||0;
  if(inc<=0){alert('Enter your monthly take-home pay.');return;}
  var max30=inc*0.30, pct=rent/inc*100, left=inc-rent-debts;
  var verdict=pct<=30?'Affordable — within the 30% rule.':pct<=40?'Stretch — over 30%, tight but possible if other spending is low.':'Too much — over 40% of take-home. You will struggle.';
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+verdict+'</b></p>30% rule max rent: <b>$'+Number(max30.toFixed(0)).toLocaleString()+'</b><br>This rent is <b>'+pct.toFixed(1)+'%</b> of your take-home.<br>Left after rent + debts: <b>$'+Number(left.toFixed(0)).toLocaleString()+'/month</b> for everything else.';
  document.getElementById('out').style.display='block';
}
