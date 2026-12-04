
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function migrationSteps(){
  return [
   'Pick a password manager and install it',
   'Import passwords from your browser',
   'Change your email password first, then banking',
   'Change one batch of passwords a day — ten at a time',
   'Turn on two-factor everywhere the manager supports it',
  ];
}
function showMigrationSteps(){
  var steps=migrationSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PASSWORD MANAGER MIGRATION PLAN</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
