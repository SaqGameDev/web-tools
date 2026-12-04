
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function growthPct(start, now){return Math.round((now-start)/start*100*100)/100;}
function showGrowth(){
  var start=parseFloat(document.getElementById('start').value);
  var now=parseFloat(document.getElementById('now').value);
  if(isNaN(start)||isNaN(now)||start===0){alert('Fill in followers at start and now.');return;}
  document.getElementById('out').innerHTML='<h3>FOLLOWER GROWTH</h3><p style="font-size:26px">From '+m(start,0)+' to '+m(now,0)+' — growth <b>'+growthPct(start, now)+'%</b>.</p>';
  document.getElementById('out').style.display='block';
}
