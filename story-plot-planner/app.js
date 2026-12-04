
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPlot(){
  var title=document.getElementById('title').value.trim()||'Story';
  var hero=document.getElementById('hero').value.trim()||'the hero';
  var goal=document.getElementById('goal').value.trim();
  var obstacle=document.getElementById('obstacle').value.trim();
  var climax=document.getElementById('climax').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">PLOT — '+title+'</h3>'
    +'<p><b>Act 1 — Setup:</b> meet '+hero+'. '+(goal?'Their goal: '+goal+'.':'')+'</p>'
    +'<p><b>Act 2 — Conflict:</b> '+(obstacle?'the obstacle: '+obstacle+'.':'things get harder.')+'</p>'
    +'<p><b>Act 3 — Climax:</b> '+(climax?climax:'the hero faces the final test.')+'</p>'
    +'<p><b>Ending:</b> show how '+hero+' has changed.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
