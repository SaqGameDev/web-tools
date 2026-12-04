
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
function dailyWaterLitres(showerMins, flushes, tapMins, people){return Math.round((showerMins*9+flushes*6+tapMins*6)*people);}
function calcWater(){
  var shower=parseFloat(document.getElementById('shower').value)||0;
  var flushes=parseFloat(document.getElementById('flushes').value)||0;
  var tap=parseFloat(document.getElementById('tap').value)||0;
  var people=parseFloat(document.getElementById('people').value)||1;
  var litres=dailyWaterLitres(shower, flushes, tap, people);
  document.getElementById('out').innerHTML='<h3>WATER USAGE</h3><p style="font-size:24px">About <b>'+m(litres,0,0)+' litres</b> per day for '+people+' people.</p><p>That is about '+m(Math.round(litres/people),0,0)+' litres per person per day.</p>';
  document.getElementById('out').style.display='block';
}
