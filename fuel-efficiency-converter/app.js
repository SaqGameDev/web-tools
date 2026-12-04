
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mpgToL100(mpg){return Math.round(235.214/mpg*100)/100;}
function showFuel(){
  var mpg=parseFloat(document.getElementById('mpg').value);
  if(isNaN(mpg)||mpg<=0){alert('Enter a positive mpg number.');return;}
  document.getElementById('out').innerHTML='<h3>FUEL EFFICIENCY</h3><p style="font-size:24px">'+mpg+' mpg = <b>'+mpgToL100(mpg)+' L/100 km</b>.</p>';
  document.getElementById('out').style.display='block';
}
