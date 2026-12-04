
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function plan5k(){
  var level=+document.getElementById('level').value||0;
  var start=[1,5,10][level];
  var rows='';
  for(var w=1;w<=8;w++){var run=Math.round(start+(30-start)*w/8); var walk=Math.max(0, 10-w);
    rows+='<p>Week '+w+': run <b>'+run+' min</b> with '+walk+' min walking, 3 times</p>';}
  document.getElementById('out').innerHTML='<h3>Your 8-week plan to 5K</h3>'+rows+'<p style="font-size:24px;font-weight:700;margin:12px 0 4px"><b>Week 8: run 30 minutes non-stop — that is your 5K.</b></p>';
  document.getElementById('out').style.display='block';
}
