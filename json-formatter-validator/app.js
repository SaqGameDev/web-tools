
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function formatJson(s){
  return JSON.stringify(JSON.parse(s), null, 2);
}
function formatJsonUI(){
  var s=document.getElementById('input').value.trim();
  if(!s){alert('Paste some JSON.');return;}
  try{
    var pretty=formatJson(s);
    document.getElementById('out').innerHTML=heroH('VALID JSON')+'<pre>'+pretty+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML=heroH('INVALID JSON')+'<p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
