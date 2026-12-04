
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function timestampToDate(ms){return new Date(ms).toISOString();}
function convertTimestamp(){
  var ms=parseFloat(document.getElementById('ts').value);
  if(isNaN(ms)){alert('Fill in the timestamp.');return;}
  document.getElementById('out').innerHTML='<h3>DATE</h3><p style="font-size:24px">'+timestampToDate(ms)+'</p>';
  document.getElementById('out').style.display='block';
}
