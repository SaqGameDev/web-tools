
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildStickers(){
  var text=document.getElementById('text').value.trim()||'Sticker';
  var shape=document.getElementById('shape').value;
  var color=document.getElementById('color').value;
  var radius=shape==='circle'?'50%':shape==='star'?'20%':'50% 50% 0 0';
  var cells='';
  for(var i=0;i<6;i++){cells+='<div style="background:'+color+';color:#fff;border-radius:'+radius+';aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;font-weight:bold">'+text+'</div>';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STICKERS — '+shape+' (6 per sheet)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:360px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
