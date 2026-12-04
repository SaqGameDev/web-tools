
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function hikeTime(distance, speed, elevationFeet){return Math.round((distance/speed+elevationFeet/1000)*100)/100;}
function calcHike(){
  var distance=parseFloat(document.getElementById('distance').value);
  var speed=parseFloat(document.getElementById('speed').value);
  var elevation=parseFloat(document.getElementById('elevation').value)||0;
  if(isNaN(distance)||isNaN(speed)||speed<=0){alert('Enter a distance and a speed.');return;}
  var hours=hikeTime(distance, speed, elevation);
  document.getElementById('out').innerHTML='<h3>HIKING TIME</h3><p style="font-size:24px">'+distance+' miles at '+speed+' mph with '+elevation+' feet of climb = <b>'+m(hours,2,2)+' hour(s)</b>.</p><p>Start early — finish before dark.</p>';
  document.getElementById('out').style.display='block';
}
