
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildNotes(){
  var course=document.getElementById('course').value.trim()||'Lecture';
  var topic=document.getElementById('topic').value.trim()||'';
  var points=document.getElementById('points').value.split('\n').filter(function(x){return x.trim();});
  var summary=document.getElementById('summary').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">'+course+(topic?' — '+topic:'')+'</h3>'
    +'<p><b>Key points:</b></p>'+points.map(function(x){return '<p>• '+x.trim()+'</p>';}).join('')
    +(summary?'<p><b>Summary:</b> '+summary+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
