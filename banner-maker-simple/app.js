
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildBanner(){
  var text=document.getElementById('text').value.trim()||'Banner';
  var size=document.getElementById('size').value;
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BANNER — '+size+'</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:8px;padding:24px;text-align:center">'
    +'<p style="font-size:22px;font-weight:bold;margin:0">'+text+'</p></div>';
  document.getElementById('out').style.display='block';
}
