
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function incognitoFacts(){
  return [
   'Private browsing hides history on your device only',
   'Your ISP can still see the sites you visit',
   'Websites can still track you with your IP address',
   'Downloads and bookmarks are still saved',
   'For real privacy, use a VPN plus private browsing',
  ];
}
function showIncognitoFacts(){
  var facts=incognitoFacts();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PRIVATE BROWSING — THE TRUTH</h3><ol><li>'+facts.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
