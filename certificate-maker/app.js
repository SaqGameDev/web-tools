
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCertificate(){
  var name=document.getElementById('name').value.trim()||'Recipient';
  var course=document.getElementById('course').value.trim()||'';
  var date=document.getElementById('date').value||'';
  var issuer=document.getElementById('issuer').value.trim()||'';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CERTIFICATE</h3>'
    +'<div style="border:4px double #b8860b;border-radius:8px;padding:32px;max-width:480px;text-align:center">'
    +'<p style="font-size:22px;font-weight:bold;margin:0">Certificate of Completion</p>'
    +'<p>This is to certify that</p>'
    +'<p style="font-size:24px;font-weight:bold;margin:8px 0">'+name+'</p>'
    +(course?'<p>has completed '+course+'</p>':'')
    +(date?'<p>'+date+'</p>':'')
    +(issuer?'<p>'+issuer+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
