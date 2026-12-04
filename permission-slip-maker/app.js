
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildSlip(){
  var student=document.getElementById('student').value.trim()||'Student';
  var trip=document.getElementById('trip').value.trim()||'the trip';
  var date=document.getElementById('date').value||'';
  var time=document.getElementById('time').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">PERMISSION SLIP</h3>'
    +'<p>I give permission for <b>'+student+'</b> to attend <b>'+trip+'</b> on <b>'+date+'</b>, returning at <b>'+time+'</b>.</p>'
    +'<p>Parent / Guardian signature: ______________________</p>'
    +'<p>Date: ______________________</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
