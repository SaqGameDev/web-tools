
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function fileSize(bytes){
  if(bytes<1024){return m(bytes,0,0)+' B';}
  if(bytes<1048576){return m(Math.round(bytes/1024*100)/100,0,2)+' KB';}
  if(bytes<1073741824){return m(Math.round(bytes/1048576*100)/100,0,2)+' MB';}
  return m(Math.round(bytes/1073741824*100)/100,0,2)+' GB';
}
function convertFileSize(){
  var bytes=parseFloat(document.getElementById('bytes').value);
  if(isNaN(bytes)||bytes<0){alert('Fill in the size in bytes.');return;}
  document.getElementById('out').innerHTML='<h3>FILE SIZE</h3><p style="font-size:24px">'+m(bytes,0,0)+' bytes = <b>'+fileSize(bytes)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
