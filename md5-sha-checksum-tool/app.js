
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


async function sha256Hex(s){
  var data=new TextEncoder().encode(s);
  var buf=await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,'0');}).join('');
}
async function checksumFileUI(){
  var input=document.getElementById('file');
  var file=input.files && input.files[0];
  if(!file){alert('Pick a file first.');return;}
  try{
    var text=await file.text();
    var hex=await sha256Hex(text);
    var expected=document.getElementById('expected').value.trim().toLowerCase();
    var verdict='';
    if(expected){verdict=expected===hex ? 'MATCH — the file is verified.' : 'NO MATCH — the file differs from the expected checksum.';}
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHECKSUM (SHA-256)</h3><p>'+hex+'</p><p>'+verdict+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>Checksum needs a secure page (https or localhost).</p>';
  }
  document.getElementById('out').style.display='block';
}
