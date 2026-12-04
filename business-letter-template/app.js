
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildBusinessLetter(){
  var sender=document.getElementById('sender').value.trim()||'Your Name';
  var recipient=document.getElementById('recipient').value.trim()||'Recipient';
  var subject=document.getElementById('subject').value.trim()||'';
  var body=document.getElementById('body').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">BUSINESS LETTER</h3>'
    +'<p>'+sender+'</p><p>Dear '+recipient+',</p>'
    +(subject?'<p><b>Re:</b> '+subject+'</p>':'')
    +(body?'<p>'+body+'</p>':'')
    +'<p>Yours sincerely,<br>'+sender+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
