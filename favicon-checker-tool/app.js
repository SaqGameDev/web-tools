
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function faviconChecks(site){
  return [
   site+'/favicon.ico loads (16x16 and 32x32)',
   'apple-touch-icon 180x180 exists for iOS',
   '192x192 icon exists for Android',
   '512x512 icon exists for install prompts',
   'All icons are the same design, just different sizes',
  ];
}
function showFaviconChecks(){
  var site=document.getElementById('site').value.trim();
  if(!site){alert('Fill in the site URL.');return;}
  var checks=faviconChecks(site);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAVICON CHECKLIST — '+site+'</h3><ol><li>'+checks.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
