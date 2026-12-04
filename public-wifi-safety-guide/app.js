
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function wifiSteps(){
  return [
   'Use a VPN on public wifi',
   'Do not log in to banking on public wifi',
   'Check the network name with staff first',
   'Turn off auto-connect and file sharing',
   'Use sites with https only',
   'Forget the network when you leave',
  ];
}
function showPublicWifi(){
  var steps=wifiSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PUBLIC WIFI SAFETY</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
