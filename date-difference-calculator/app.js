
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysBetween(fromStr, toStr){
  var a=new Date(fromStr+'T00:00:00');
  var b=new Date(toStr+'T00:00:00');
  return Math.round((b-a)/86400000);
}
function showDifference(){
  var from=document.getElementById('from').value;
  var to=document.getElementById('to').value;
  if(!from||!to){alert('Pick both dates.');return;}
  document.getElementById('out').innerHTML='<h3>DATE DIFFERENCE</h3><p style="font-size:24px"><b>'+daysBetween(from, to)+' day(s)</b> between '+from+' and '+to+'.</p>';
  document.getElementById('out').style.display='block';
}
