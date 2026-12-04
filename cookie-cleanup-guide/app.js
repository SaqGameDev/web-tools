
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cookieSteps(browser){
  return [
   'Open '+browser+' settings',
   'Go to Privacy and security',
   'Open Cookies and site data',
   'Clear cookies for sites you do not use',
   'Block third-party cookies, then restart '+browser,
  ];
}
function showCookieSteps(){
  var browser=document.getElementById('browser').value;
  var steps=cookieSteps(browser);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COOKIE CLEANUP — '+browser+'</h3><ol><li>'+steps.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
