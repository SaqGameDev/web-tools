
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysToNext(month, day, todayStr){
  var t=new Date(todayStr+'T00:00:00');
  var next=new Date(t.getFullYear(), month-1, day);
  if(next<t){next=new Date(t.getFullYear()+1, month-1, day);}
  return Math.round((next-t)/86400000);
}
function showAnniversary(){
  var month=parseInt(document.getElementById('month').value,10);
  var day=parseInt(document.getElementById('day').value,10);
  if(isNaN(month)||isNaN(day)||month<1||month>12||day<1||day>31){alert('Enter a valid month and day.');return;}
  var today=new Date();
  var todayStr=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  document.getElementById('out').innerHTML='<h3>ANNIVERSARY COUNTDOWN</h3><p style="font-size:24px"><b>'+daysToNext(month, day, todayStr)+' day(s)</b> until the next anniversary.</p>';
  document.getElementById('out').style.display='block';
}
