
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var qrObj=null;
function makeQR(){
  var txt=document.getElementById('qrtext').value.trim();
  if(!txt){alert('Enter a link or text first.');return;}
  var box=document.getElementById('qrbox'); box.style.display='block';
  function render(){
    box.innerHTML='';
    qrObj=new QRCode(box,{text:txt,width:+document.getElementById('qrsize').value,height:+document.getElementById('qrsize').value,correctLevel:QRCode.CorrectLevel.M});
    document.getElementById('dlBtn').style.display='inline-block';
  }
  if(window.QRCode){render();return;}
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
  s.onload=render; s.onerror=function(){box.innerHTML='<p>Could not load the QR library — check your connection and try again.</p>';};
  document.head.appendChild(s);
}
function dlQR(){var img=document.querySelector('#qrbox img');if(!img){alert('Generate a code first.');return;}
  var c=document.createElement('canvas');c.width=img.naturalWidth||200;c.height=img.naturalHeight||200;
  c.getContext('2d').drawImage(img,0,0);var a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='qr-code.png';a.click();}
