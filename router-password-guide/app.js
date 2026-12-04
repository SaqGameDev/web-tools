
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function routerSteps(){
  return [
   'Find your router admin page — usually 192.168.1.1',
   'Log in with the factory password printed on the router',
   'Change the admin password to a strong, unique one',
   'Change the wifi password too, and use WPA3 or WPA2',
   'Write the new passwords down somewhere safe — not on the router',
  ];
}
function showRouterSteps(){
  var steps=routerSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ROUTER PASSWORD GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
