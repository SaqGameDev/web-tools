
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMemo(){
  var to=document.getElementById('to').value.trim()||'All staff';
  var from=document.getElementById('from').value.trim()||'';
  var subject=document.getElementById('subject').value.trim()||'Memo';
  var action=document.getElementById('action').value.trim()||'';
  var deadline=document.getElementById('deadline').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">MEMORANDUM</h3>'
    +'<p><b>To:</b> '+to+'</p><p><b>From:</b> '+from+'</p><p><b>Subject:</b> '+subject+'</p>'
    +(action?'<p><b>Action needed:</b> '+action+'</p>':'')
    +(deadline?'<p><b>Deadline:</b> '+deadline+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
