
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planSteps(){
  var now=+document.getElementById('now').value||0, target=+document.getElementById('target').value||0;
  var weeks=+document.getElementById('weeks').value||0;
  if(now<=0||target<=now||weeks<=0){alert('Enter a current level below your target, and weeks to reach it.');return;}
  var inc=(target-now)/weeks;
  var rows='';
  for(var w=1;w<=weeks;w++){rows+='<p>Week '+w+': <b>'+Math.round(now+inc*w).toLocaleString()+' steps/day</b></p>';}
  document.getElementById('out').innerHTML='<h3>Add about '+Math.round(inc).toLocaleString()+' steps a day each week</h3>'+rows+'<p class="muted">That is roughly '+Math.round(inc/1000*0.8*10)/10+' extra km of walking a day by the end — build it up slowly.</p>';
  document.getElementById('out').style.display='block';
}
