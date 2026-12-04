
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPost(){
  var text=document.getElementById('text').value.trim()||'Your post';
  var color=document.getElementById('color').value;
  var textcolor=document.getElementById('textcolor').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SOCIAL POST (1:1)</h3>'
    +'<div style="background:'+color+';color:'+textcolor+';border-radius:10px;padding:32px;max-width:320px;aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center">'
    +'<p style="font-size:20px;font-weight:bold">'+text+'</p></div>';
  document.getElementById('out').style.display='block';
}
