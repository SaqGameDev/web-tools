
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildApology(){
  var to=document.getElementById('to').value.trim()||'Friend';
  var what=document.getElementById('what').value.trim()||'what happened';
  var fix=document.getElementById('fix').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">APOLOGY</h3>'
    +'<p>Dear '+to+',</p>'
    +'<p>I am sorry that '+what+'. It was my fault, and I understand why it hurt.</p>'
    +(fix?'<p>To make it right, '+fix+'.</p>':'')
    +'<p>I hope you can forgive me.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
