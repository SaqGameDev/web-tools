
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var VCARD='';
function makeQR(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var title=document.getElementById('title').value.trim();
  var phone=document.getElementById('phone').value.trim();
  var email=document.getElementById('email').value.trim();
  var web=document.getElementById('web').value.trim();
  VCARD='BEGIN:VCARD\nVERSION:3.0\nFN:'+name+'\nTITLE:'+title+'\nTEL:'+phone+'\nEMAIL:'+email+'\nURL:'+web+'\nEND:VCARD';
  var url='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(VCARD);
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px;margin:0 0 8px">'+name+'</h3><p>'+title+'<br>'+phone+'<br>'+email+'<br>'+web+'</p><img src="'+url+'" alt="QR code with contact details" width="220" height="220"><p class="muted">Scan with a phone camera to save the contact.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('vcfBtn').style.display='inline-block';
}
function downloadVCF(){
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([VCARD],{type:'text/vcard'})); a.download='contact.vcf'; a.click();
}
