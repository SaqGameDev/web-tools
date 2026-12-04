
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GRILL={'chicken breast':6, burger:4, steak:3, sausage:5, 'fish fillet':3};
function grillTime(meat, thicknessCm){return Math.round(GRILL[meat]*thicknessCm/2);}
function showGrillTime(){
  var meat=document.getElementById('meat').value;
  var thickness=parseFloat(document.getElementById('thickness').value);
  if(isNaN(thickness)||thickness<=0){alert('Enter a thickness.');return;}
  var mins=grillTime(meat, thickness);
  document.getElementById('out').innerHTML='<h3>GRILLING — '+meat+', '+thickness+' cm</h3><p style="font-size:24px">About <b>'+mins+' minutes per side</b>.</p>';
  document.getElementById('out').style.display='block';
}
