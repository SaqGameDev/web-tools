
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function textureCSS(type, color){
  if(type==='paper')return 'background-color:'+color+';background-image:radial-gradient(#00000010 1px, transparent 1px);background-size:6px 6px;';
  if(type==='fabric')return 'background-color:'+color+';background-image:repeating-linear-gradient(0deg,#00000008 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#00000008 0 1px,transparent 1px 4px);';
  if(type==='grid')return 'background-color:'+color+';background-image:linear-gradient(#00000015 1px,transparent 1px),linear-gradient(90deg,#00000015 1px,transparent 1px);background-size:24px 24px;';
  return 'background-color:'+color+';background-image:radial-gradient(#00000020 1px, transparent 1px),radial-gradient(#ffffff30 1px, transparent 1px);background-size:8px 8px;background-position:0 0,4px 4px;';
}
function genTexture(){
  var type=document.getElementById('texture').value;
  var color=document.getElementById('color').value;
  var css=textureCSS(type, color);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TEXTURE — '+type+'</h3>'
    +'<div style="height:120px;border-radius:8px;'+css+'"></div>'
    +'<p><code>'+css.replace(/</g,'&lt;')+'</code></p>';
  document.getElementById('out').style.display='block';
}
