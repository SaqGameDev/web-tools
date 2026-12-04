
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function b64urlDecode(s){
  s=s.replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4){s+='=';}
  return decodeURIComponent(escape(atob(s)));
}
function decodeJwtPayload(token){
  var parts=token.split('.');
  if(parts.length!==3){throw new Error('Not a JWT — needs three parts.');}
  return JSON.parse(b64urlDecode(parts[1]));
}
function decodeJwtUI(){
  var token=document.getElementById('token').value.trim();
  if(!token){alert('Paste a JWT.');return;}
  try{
    var header=JSON.parse(b64urlDecode(token.split('.')[0]));
    var payload=decodeJwtPayload(token);
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">JWT DECODED</h3><p>Header: '+JSON.stringify(header)+'</p><pre>'+JSON.stringify(payload, null, 2)+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
