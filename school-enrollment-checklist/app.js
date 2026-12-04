
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function checkProgress(done, total){return Math.round(done/total*100);}
function daysBetween(fromDate, toDate){return Math.round((new Date(toDate)-new Date(fromDate))/86400000);}
function showEnrollment(){
  var boxes=document.querySelectorAll('.se');
  var done=0; boxes.forEach(function(b){if(b.checked)done++;});
  var total=boxes.length;
  var deadline=document.getElementById('deadline').value;
  var today=new Date().toISOString().slice(0,10);
  var left=deadline?daysBetween(today, deadline):null;
  document.getElementById('out').innerHTML='<h3>ENROLLMENT</h3><p style="font-size:26px">'+done+' of '+total+' steps done — '+checkProgress(done, total)+'%.'+(left!==null?' '+(left<0?'Deadline passed '+Math.abs(left)+' day(s) ago.':left===0?'Deadline is today.':left+' day(s) left.'):'')+'</p>';
  document.getElementById('out').style.display='block';
}
