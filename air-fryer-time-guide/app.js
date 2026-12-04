
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function airFryTime(ovenMinutes){return Math.round(ovenMinutes*0.8);}
function airFryTemp(ovenTemp){return ovenTemp-20;}
function convertAirFryer(){
  var time=parseFloat(document.getElementById('time').value);
  var temp=parseFloat(document.getElementById('temp').value);
  if(isNaN(time)||isNaN(temp)){alert('Enter an oven time and temperature.');return;}
  document.getElementById('out').innerHTML='<h3>AIR FRYER</h3><p style="font-size:24px">'+time+' minutes at '+temp+'°C in the oven = <b>'+airFryTime(time)+' minutes at '+airFryTemp(temp)+'°C</b> in the air fryer.</p>';
  document.getElementById('out').style.display='block';
}
