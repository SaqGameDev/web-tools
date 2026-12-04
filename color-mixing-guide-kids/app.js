
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mixColors(a, b){var key=[a,b].sort().join('+'); var map={'blue+red':'purple','red+yellow':'orange','blue+yellow':'green','blue+blue':'blue','red+red':'red','yellow+yellow':'yellow'}; return map[key]||'a muddy colour — try two different colours';}
function mixColorsUI(){
  var a=document.getElementById('c1').value, b=document.getElementById('c2').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COLOUR MIXING</h3><p>'+a+' + '+b+' = <b>'+mixColors(a, b)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
