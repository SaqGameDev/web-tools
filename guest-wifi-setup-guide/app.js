
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function guestSteps(){
  return [
   'Open your router admin page',
   'Turn on the guest network',
   'Give it a different name and password from your main wifi',
   'Block guest access to your devices and files',
   'Change the guest password after visitors leave',
  ];
}
function showGuestSteps(){
  var steps=guestSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GUEST WIFI SETUP GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
