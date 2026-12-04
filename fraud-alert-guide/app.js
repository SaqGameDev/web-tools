
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fraudSteps(){
  return [
   'Call your bank first and report the fraud',
   'Place a fraud alert with one credit bureau — it tells the others',
   'Change passwords on the affected accounts',
   'Check statements for other charges',
   'Report the fraud to the police if money was taken',
  ];
}
function showFraudSteps(){
  var steps=fraudSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FRAUD ALERT GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
