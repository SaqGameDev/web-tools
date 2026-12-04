
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildEmail(){
  var to=document.getElementById('to').value.trim()||'Recipient';
  var subject=document.getElementById('subject').value.trim()||'';
  var purpose=document.getElementById('purpose').value.trim()||'';
  var closing=document.getElementById('closing').value;
  var name=document.getElementById('name').value.trim()||'Your Name';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">FORMAL EMAIL</h3>'
    +'<p><b>To:</b> '+to+'</p><p><b>Subject:</b> '+subject+'</p>'
    +'<p>Dear Sir / Madam,</p>'
    +(purpose?'<p>'+purpose+'.</p>':'')
    +'<p>Thank you for your time and consideration.</p>'
    +'<p>'+closing+',<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
