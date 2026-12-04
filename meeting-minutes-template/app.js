
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMinutes(){
  var title=document.getElementById('title').value.trim()||'Meeting';
  var date=document.getElementById('date').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">MEETING MINUTES — '+title+' ('+date+')</h3>'
    +'<p><b>Attendees:</b> '+document.getElementById('attendees').value+'</p>'
    +'<p><b>Decisions:</b> '+document.getElementById('decisions').value+'</p>'
    +'<p><b>Actions:</b> '+document.getElementById('actions').value+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
