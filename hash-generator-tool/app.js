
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
async function hashTextUI(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  try{
    var hex=await sha256Hex(s);
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHA-256</h3><p>'+hex+'</p>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>Hashing needs a secure page (https or localhost).</p>';
  }
  document.getElementById('out').style.display='block';
}
