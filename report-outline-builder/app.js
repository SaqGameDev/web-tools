
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildReport(){
  var title=document.getElementById('title').value.trim()||'Report';
  var problem=document.getElementById('problem').value.trim();
  var f1=document.getElementById('f1').value.trim(), f2=document.getElementById('f2').value.trim();
  var rec=document.getElementById('rec').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">REPORT OUTLINE — '+title+'</h3>'
    +'<p><b>1. Introduction:</b> what this report covers.</p>'
    +(problem?'<p><b>2. The problem:</b> '+problem+'</p>':'')
    +'<p><b>3. Findings:</b></p>'
    +(f1?'<p>• '+f1+'</p>':'')+(f2?'<p>• '+f2+'</p>':'')
    +(rec?'<p><b>4. Recommendation:</b> '+rec+'</p>':'')
    +'<p><b>5. Conclusion:</b> summary and next steps.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
