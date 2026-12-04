
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function backupSteps(){
  return [
   'Pick a backup tool that supports encryption',
   'Set a strong passphrase — not the same as your login',
   'Turn encryption on before the first backup',
   'Test restoring a file from the encrypted backup',
   'Store the passphrase somewhere safe and separate',
  ];
}
function showBackupSteps(){
  var steps=backupSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BACKUP ENCRYPTION GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
