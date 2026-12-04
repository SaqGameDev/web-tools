
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function resolutionText(w, h){return w+' x '+h+' px';}
function showResolution(){
  var w=window.screen.width, h=window.screen.height;
  document.getElementById('out').innerHTML='<h3>SCREEN RESOLUTION</h3><p style="font-size:24px"><b>'+resolutionText(w, h)+'</b></p>';
  document.getElementById('out').style.display='block';
}
