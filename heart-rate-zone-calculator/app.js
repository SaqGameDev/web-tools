
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcZones(){
  var age=+document.getElementById('age').value||0, rest=+document.getElementById('rest').value||0;
  if(age<=0||rest<=0){alert('Enter age and resting heart rate.');return;}
  var max=220-age, hrr=max-rest;
  var zones=[[50,60,'Recovery — easy, can talk'],[60,70,'Fat burn — steady, comfortable'],[70,80,'Cardio — breathing hard'],[80,90,'Hard — short efforts'],[90,100,'Maximum — sprints only']];
  var rows=zones.map(function(z,i){var lo=Math.round(rest+hrr*z[0]/100), hi=Math.round(rest+hrr*z[1]/100);
    return '<p><b>Zone '+(i+1)+' ('+z[0]+'–'+z[1]+'%): '+lo+'–'+hi+' bpm</b> — '+z[2]+'</p>';}).join('');
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Max heart rate: '+max+' bpm (estimated)</p>'+rows;
  document.getElementById('out').style.display='block';
}
