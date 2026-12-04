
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
function showSmallClaims(){
  var boxes=document.querySelectorAll('.sc');
  var done=0; boxes.forEach(function(b){if(b.checked)done++;});
  var total=boxes.length;
  document.getElementById('out').innerHTML='<h3>SMALL CLAIMS</h3><p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+total+' steps done — '+checkProgress(done, total)+'%.</p>';
  document.getElementById('out').style.display='block';
}
