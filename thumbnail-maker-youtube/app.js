
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildThumbnail(){
  var title=document.getElementById('title').value.trim()||'Video title';
  var subtitle=document.getElementById('subtitle').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">THUMBNAIL — 1280 x 720</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:8px;padding:24px;max-width:480px;aspect-ratio:16/9;display:flex;flex-direction:column;justify-content:center;text-align:center">'
    +'<p style="font-size:26px;font-weight:bold;margin:0">'+title+'</p>'
    +(subtitle?'<p style="font-size:16px">'+subtitle+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
}
