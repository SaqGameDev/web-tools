
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function freezeSteps(){
  return [
   'Freeze at Equifax — online or by phone',
   'Freeze at Experian — online or by phone',
   'Freeze at TransUnion — online or by phone',
   'Save each PIN somewhere safe — you need it to lift a freeze',
  ];
}
function showFreezeSteps(){
  var steps=freezeSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CREDIT FREEZE GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol><p>Freezing is free and does not hurt your credit score.</p>';
  document.getElementById('out').style.display='block';
}
