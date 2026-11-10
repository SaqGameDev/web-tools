
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function travelTime(distance, speed){return Math.round(distance/speed*100)/100;}
function calcTravelTime(){
  var distance=parseFloat(document.getElementById('distance').value);
  var speed=parseFloat(document.getElementById('speed').value);
  if(isNaN(distance)||isNaN(speed)||speed<=0){alert('Enter a distance and a speed.');return;}
  var hours=travelTime(distance, speed);
  document.getElementById('out').innerHTML='<h3>TRAVEL TIME</h3><p>'+distance+' miles at '+speed+' mph = <b>'+hours+' hour(s)</b>.</p><p>Add at least 30 minutes for stops and delays.</p>';
  document.getElementById('out').style.display='block';
}
