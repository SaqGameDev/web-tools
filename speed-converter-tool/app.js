
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mphToKmh(mph){return Math.round(mph*1.60934*10)/10;}
function showSpeed(){
  var mph=parseFloat(document.getElementById('mph').value);
  if(isNaN(mph)){alert('Enter a speed in mph.');return;}
  document.getElementById('out').innerHTML='<h3>SPEED</h3><p style="font-size:24px">'+mph+' mph = <b>'+mphToKmh(mph)+' km/h</b>.</p>';
  document.getElementById('out').style.display='block';
}
