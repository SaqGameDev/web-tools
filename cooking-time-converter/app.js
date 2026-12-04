
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function adjustTime(minutes, ratio){return Math.round(minutes*ratio);}
function convertCookTime(){
  var time=parseFloat(document.getElementById('time').value);
  var ratio=parseFloat(document.getElementById('ratio').value);
  if(isNaN(time)||isNaN(ratio)||ratio<=0){alert('Enter a time and a size ratio.');return;}
  var adjusted=adjustTime(time, ratio);
  document.getElementById('out').innerHTML='<h3>COOKING TIME</h3><p style="font-size:24px">'+time+' minutes at ×'+ratio+' size = <b>'+adjusted+' minutes</b>.</p>';
  document.getElementById('out').style.display='block';
}
