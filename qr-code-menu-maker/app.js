
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeQrMenu(){
  var name=document.getElementById('name').value.trim();
  var url=document.getElementById('url').value.trim();
  if(!name||!url){alert('Fill in restaurant and menu URL.');return;}
  var qr='https://api.qrserver.com/v1/create-qr-code/?size=200x200&data='+encodeURIComponent(url);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">QR MENU — '+name+'</h3><p>Scan to see the menu: '+url+'</p><p><img src="'+qr+'" alt="QR code for the menu"></p>';
  document.getElementById('out').style.display='block';
}
