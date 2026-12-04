
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function attendancePct(present, total){return total?Math.round(present/total*100):0;}
function calcAttendance(){
  var present=parseInt(document.getElementById('present').value,10);
  var total=parseInt(document.getElementById('total').value,10);
  if(isNaN(present)||isNaN(total)||total<=0||present>total){alert('Enter a present count and a total — present cannot be more than total.');return;}
  document.getElementById('out').innerHTML='<h3>ATTENDANCE</h3><p style="font-size:26px">'+present+' of '+total+' present = <b>'+attendancePct(present, total)+'%</b>.</p><p>'+(total-present)+' absent.</p>';
  document.getElementById('out').style.display='block';
}
