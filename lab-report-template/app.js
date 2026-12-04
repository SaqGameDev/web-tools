
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildLabReport(){
  var title=document.getElementById('title').value.trim()||'Lab Report';
  var parts=[['Aim','aim'],['Method','method'],['Results','results'],['Conclusion','conclusion']];
  var html='<h3 style="font-size:24px">LAB REPORT — '+title+'</h3>';
  parts.forEach(function(p){var v=document.getElementById(p[1]).value.trim(); if(v)html+='<p><b>'+p[0]+':</b> '+v+'</p>';});
  document.getElementById('preview').innerHTML=html;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
