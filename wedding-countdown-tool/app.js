
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysUntil(targetStr, todayStr){
  var a=new Date(todayStr+'T00:00:00');
  var b=new Date(targetStr+'T00:00:00');
  return Math.round((b-a)/86400000);
}
function showWedding(){
  var date=document.getElementById('date').value;
  if(!date){alert('Pick a wedding date.');return;}
  var today=new Date();
  var todayStr=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  document.getElementById('out').innerHTML='<h3>WEDDING COUNTDOWN</h3><p style="font-size:24px"><b>'+daysUntil(date, todayStr)+' day(s)</b> until the wedding.</p>';
  document.getElementById('out').style.display='block';
}
