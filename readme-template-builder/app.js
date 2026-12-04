
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildReadme(name, desc){
  return '# '+name+'\n\n'+desc+'\n\n## Install\n\nClone the repo and run the build.\n\n## Use\n\nOpen the app and start playing.\n\n## Licence\n\nMIT';
}
function buildReadmeUI(){
  var name=document.getElementById('name').value.trim();
  var desc=document.getElementById('desc').value.trim();
  if(!name||!desc){alert('Fill in project name and description.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">README</h3><pre>'+buildReadme(name, desc)+'</pre>';
  document.getElementById('out').style.display='block';
}
