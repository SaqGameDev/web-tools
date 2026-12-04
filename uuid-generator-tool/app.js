
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function generateUuid(){
  if(typeof crypto!=='undefined' && crypto.randomUUID){return crypto.randomUUID();}
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){
    var r=Math.random()*16|0;
    return (c==='x'?r:(r&0x3|0x8)).toString(16);
  });
}
function makeUuid(){
  var id=generateUuid();
  document.getElementById('out').innerHTML='<h3>UUID</h3><p style="font-size:24px">'+id+'</p>';
  document.getElementById('out').style.display='block';
}
