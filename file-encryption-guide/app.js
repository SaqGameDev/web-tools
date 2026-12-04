
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fileSteps(){
  return [
   'Turn on full-disk encryption on your laptop',
   'Encrypt sensitive folders with a password',
   'Use a strong, unique password for the encrypted files',
   'Keep the password in a password manager, not a text file',
   'Back up the encrypted files, not plain copies',
  ];
}
function showFileSteps(){
  var steps=fileSteps();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FILE ENCRYPTION GUIDE</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
