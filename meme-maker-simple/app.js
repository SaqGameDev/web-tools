
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMeme(){
  var top=document.getElementById('top').value.trim()||'';
  var bottom=document.getElementById('bottom').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEME</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:8px;padding:24px;max-width:360px;text-align:center">'
    +'<p style="font-size:20px;font-weight:bold;margin:8px 0">'+top+'</p>'
    +'<p style="font-size:20px;font-weight:bold;margin:8px 0">'+bottom+'</p></div>';
  document.getElementById('out').style.display='block';
}
