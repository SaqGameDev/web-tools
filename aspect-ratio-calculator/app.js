
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gcd(a, b){return b?gcd(b, a%b):a;}
function simplifyRatio(w, h){var g=gcd(w, h); return w/g+':'+h/g;}
function calcRatio(){
  var w=parseInt(document.getElementById('w').value,10), h=parseInt(document.getElementById('h').value,10);
  if(!w||!h){alert('Enter a width and a height.');return;}
  document.getElementById('out').innerHTML='<h3>ASPECT RATIO</h3><p style="font-size:24px">'+w+' x '+h+' = <b>'+simplifyRatio(w, h)+'</b></p>';
  document.getElementById('out').style.display='block';
}
