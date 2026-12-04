
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildNotice(){
  var from=document.getElementById('from').value.trim()||'';
  var to=document.getElementById('to').value.trim()||'';
  var type=document.getElementById('type').value;
  var date=document.getElementById('date').value||'';
  var effective=document.getElementById('effective').value||'';
  var details=document.getElementById('details').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">'+type.toUpperCase()+'</h3>'
    +'<p><b>From:</b> '+from+'</p><p><b>To:</b> '+to+'</p>'
    +(date?'<p><b>Date:</b> '+date+'</p>':'')
    +(effective?'<p><b>Effective:</b> '+effective+'</p>':'')
    +(details?'<p>'+details+'.</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
