
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function wallpaperRolls(area, coverage){return Math.ceil(area/coverage);}
function calcWallpaper(){
  var area=parseFloat(document.getElementById('area').value);
  var coverage=parseFloat(document.getElementById('coverage').value);
  if(isNaN(area)||isNaN(coverage)||coverage<=0){alert('Enter an area and coverage per roll.');return;}
  var rolls=wallpaperRolls(area, coverage);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WALLPAPER QUANTITY</h3><p>'+area+' m² at '+coverage+' m² per roll = <b>'+rolls+' roll(s)</b>.</p>';
  document.getElementById('out').style.display='block';
}
