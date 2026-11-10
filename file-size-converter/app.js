
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fileSize(bytes){
  if(bytes<1024){return bytes+' B';}
  if(bytes<1048576){return (Math.round(bytes/1024*100)/100)+' KB';}
  if(bytes<1073741824){return (Math.round(bytes/1048576*100)/100)+' MB';}
  return (Math.round(bytes/1073741824*100)/100)+' GB';
}
function convertFileSize(){
  var bytes=parseFloat(document.getElementById('bytes').value);
  if(isNaN(bytes)||bytes<0){alert('Fill in the size in bytes.');return;}
  document.getElementById('out').innerHTML='<h3>FILE SIZE</h3><p>'+bytes+' bytes = <b>'+fileSize(bytes)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
