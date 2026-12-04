
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planMarathon(){
  var now=+document.getElementById('now').value||0, weeks=+document.getElementById('weeks').value||0;
  if(now<=0||weeks<6){alert('Enter current mileage and at least 6 weeks to race day.');return;}
  var buildWeeks=weeks-3, peak=now;
  var rows='', miles=now;
  for(var w=1;w<=buildWeeks;w++){miles=Math.min(miles*1.1, 80); rows+='<p>Week '+w+': <b>'+miles.toFixed(1)+' km</b></p>'; if(w===buildWeeks)peak=miles;}
  for(var t=1;t<=3;t++){var taper=peak*(t===1?0.75:t===2?0.5:0.3); rows+='<p>Week '+(buildWeeks+t)+': <b>'+taper.toFixed(1)+' km</b> (taper)</p>';}
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Peak week: <b>'+peak.toFixed(1)+' km</b></p>'+rows+'<p><b>Race day: week '+weeks+' — 42.2 km.</b></p>';
  document.getElementById('out').style.display='block';
}
