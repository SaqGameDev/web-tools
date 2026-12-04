
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cityTime(offset, hour){
  var h=(hour+offset)%24;
  if(h<0){h+=24;}
  return h+':00';
}
function showWorldClock(){
  var hour=parseInt(document.getElementById('hour').value,10);
  if(isNaN(hour)||hour<0||hour>23){alert('Enter an hour from 0 to 23.');return;}
  var cities=[['Pakistan',5],['London',0],['Berlin',1],['US East',-5],['Sydney',10]];
  var rows=cities.map(function(c){return c[0]+': '+cityTime(c[1], hour);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WORLD CLOCK — '+hour+':00 UTC</h3><p>'+rows.join('<br>')+'</p>';
  document.getElementById('out').style.display='block';
}
