
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function milesToKm(miles){return Math.round(miles*1.60934*100)/100;}
function showDistance(){
  var miles=parseFloat(document.getElementById('miles').value);
  if(isNaN(miles)){alert('Enter a distance in miles.');return;}
  document.getElementById('out').innerHTML='<h3>DISTANCE</h3><p style="font-size:24px">'+miles+' miles = <b>'+milesToKm(miles)+' km</b>.</p>';
  document.getElementById('out').style.display='block';
}
