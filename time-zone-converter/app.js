
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convertHour(hour, offset){
  var h=(hour+offset)%24;
  if(h<0){h+=24;}
  return h;
}
function showConverted(){
  var hour=parseInt(document.getElementById('hour').value,10);
  var offset=parseInt(document.getElementById('offset').value,10);
  if(isNaN(hour)||hour<0||hour>23){alert('Enter an hour from 0 to 23.');return;}
  document.getElementById('out').innerHTML='<h3>TIME ZONE CONVERTER</h3><p style="font-size:24px">'+hour+':00 UTC is <b>'+convertHour(hour, offset)+':00</b> in the chosen zone.</p>';
  document.getElementById('out').style.display='block';
}
