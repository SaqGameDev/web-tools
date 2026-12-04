
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function heightConvert(cm){
  var inches=Math.round(cm/2.54);
  return {ft: Math.floor(inches/12), inch: inches%12};
}
function showHeight(){
  var cm=parseFloat(document.getElementById('cm').value);
  if(isNaN(cm)){alert('Enter a height in cm.');return;}
  var h=heightConvert(cm);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HEIGHT</h3><p>'+cm+' cm = <b>'+h.ft+' ft '+h.inch+' in</b>.</p>';
  document.getElementById('out').style.display='block';
}
