
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function renameFiles(base, count, ext){
  var names=[];
  for(var i=1;i<=count;i++){names.push(base+'-'+i+'.'+ext);}
  return names;
}
function renameFilesUI(){
  var base=document.getElementById('base').value.trim();
  var count=parseInt(document.getElementById('count').value,10);
  var ext=document.getElementById('ext').value.trim()||'jpg';
  if(!base||isNaN(count)||count<1){alert('Fill in base name and count.');return;}
  var names=renameFiles(base, count, ext);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">NEW NAMES</h3><ol><li>'+names.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
