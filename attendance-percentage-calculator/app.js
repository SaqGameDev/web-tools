
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function attendancePct(attended, total){return Math.round(attended/total*100*100)/100;}
function showAttendance(){
  var attended=parseFloat(document.getElementById('attended').value);
  var total=parseFloat(document.getElementById('total').value);
  if(isNaN(attended)||isNaN(total)||total===0){alert('Fill in days attended and total days.');return;}
  document.getElementById('out').innerHTML='<h3>ATTENDANCE</h3><p style="font-size:26px">'+attended+' of '+total+' days — <b>'+attendancePct(attended, total)+'%</b>.</p>';
  document.getElementById('out').style.display='block';
}
