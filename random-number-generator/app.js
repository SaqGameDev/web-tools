
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function randomInRange(min, max){
  return Math.floor(Math.random()*(max-min+1))+min;
}
function showRandom(){
  var min=parseInt(document.getElementById('min').value,10);
  var max=parseInt(document.getElementById('max').value,10);
  if(isNaN(min)||isNaN(max)||max<min){alert('Enter a valid range.');return;}
  document.getElementById('out').innerHTML='<h3>RANDOM NUMBER</h3><p style="font-size:24px">Your number is <b>'+randomInRange(min, max)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
