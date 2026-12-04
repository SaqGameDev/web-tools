
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pxToRem(px, base){return Math.round(px/base*10000)/10000;}
function convertPxRem(){
  var px=parseFloat(document.getElementById('px').value);
  var base=parseFloat(document.getElementById('base').value);
  if(isNaN(px)||isNaN(base)||base===0){alert('Fill in pixels and base size.');return;}
  document.getElementById('out').innerHTML='<h3>PX TO REM</h3><p style="font-size:24px">'+px+'px = <b>'+pxToRem(px, base)+'rem</b> at a '+base+'px base.</p>';
  document.getElementById('out').style.display='block';
}
