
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
function showSmartAudit(){
  var boxes=document.querySelectorAll('.sd');
  var done=0; boxes.forEach(function(b){if(b.checked)done++;});
  var total=boxes.length;
  var pct=checkProgress(done, total);
  var verdict=pct>=75 ? 'Well protected.' : (pct>=50 ? 'Partly exposed — fix the gaps.' : 'Exposed — your devices are listening too much.');
  document.getElementById('out').innerHTML='<h3>SMART DEVICE PRIVACY AUDIT</h3><p style="font-size:26px">'+done+' of '+total+' checks done — '+pct+'%.</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
