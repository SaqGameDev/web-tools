
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mergePlan(files){
  return files.map(function(f,i){return (i+1)+'. '+f;});
}
function makeMergePlan(){
  var files=document.getElementById('files').value.split('\n').map(function(f){return f.trim();}).filter(function(f){return f;});
  if(!files.length){alert('List at least one PDF file.');return;}
  var plan=mergePlan(files);
  document.getElementById('out').innerHTML='<h3>MERGE PLAN</h3><p style="font-size:24px">'+files.length+' file(s), in this order:</p><ol><li>'+plan.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
