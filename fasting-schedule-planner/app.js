
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planWeek(){
  var plan=document.getElementById('plan').value;
  var busy=(document.getElementById('busy').value||'').toLowerCase();
  var days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  var rows=days.map(function(d){
    var isBusy=busy.indexOf(d.toLowerCase())>=0;
    var what=plan==='16:8'?'16:8 fast':plan==='5:2'?(isBusy?'Eat normally':'Low-calorie day (~500 cal)'):plan==='OMAD'?'One meal':'Fast day';
    if(plan==='alt'){what=(days.indexOf(d)%2===0)?'Fast day':'Eat normally';}
    return '<p><b>'+d+':</b> '+what+(isBusy&&plan!=='16:8'?' — busy day, keep it simple':'')+'</p>';
  }).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Your '+plan+' week</h3>'+rows+'<p class="muted">Start with 2 fast days a week and build up — do not jump to daily fasting.</p>';
  document.getElementById('out').style.display='block';
}
