
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function formatJson(s){
  return JSON.stringify(JSON.parse(s), null, 2);
}
function formatJsonUI(){
  var s=document.getElementById('input').value.trim();
  if(!s){alert('Paste some JSON.');return;}
  try{
    var pretty=formatJson(s);
    document.getElementById('out').innerHTML='<h3>VALID JSON</h3><pre>'+pretty+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>INVALID JSON</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
