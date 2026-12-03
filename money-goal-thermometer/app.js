
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function showThermo(){
  var goal=+document.getElementById('goal').value||0, saved=+document.getElementById('saved').value||0;
  if(goal<=0){alert('Enter a goal amount.');return;}
  var pct=Math.min(100, saved/goal*100), left=Math.max(0, goal-saved);
  var mark=pct>=100?'Goal reached — celebrate!':pct>=75?'Almost there — final stretch!':pct>=50?'Halfway — keep going!':pct>=25?'A quarter done — momentum is real.':'Started — every dollar counts.';
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+pct.toFixed(1)+'% — $'+saved.toLocaleString()+' of $'+goal.toLocaleString()+'</b></p>'+(left>0?'Still to save: $'+left.toLocaleString():'Goal complete!')+'<br>'+mark;
  document.getElementById('out').style.display='block';
  document.getElementById('thermo').style.display='block';
  document.getElementById('fill').style.width=pct+'%';
}
