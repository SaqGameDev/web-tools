
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gcd(x, y){return y===0 ? x : gcd(y, x%y);}
function simplifyRatio(a, b){
  var g=gcd(a, b);
  return (a/g)+':'+(b/g);
}
function showRatio(){
  var a=parseInt(document.getElementById('a').value,10);
  var b=parseInt(document.getElementById('b').value,10);
  if(isNaN(a)||isNaN(b)||a<=0||b<=0){alert('Enter two positive numbers.');return;}
  document.getElementById('out').innerHTML='<h3>RATIO</h3><p style="font-size:24px">'+a+':'+b+' simplifies to <b>'+simplifyRatio(a, b)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
