
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function formatApiResponse(s){
  return JSON.stringify(JSON.parse(s), null, 2);
}
function formatApiUI(){
  var s=document.getElementById('input').value.trim();
  if(!s){alert('Paste an API response.');return;}
  try{
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">FORMATTED RESPONSE</h3><pre>'+formatApiResponse(s)+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>INVALID JSON</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
