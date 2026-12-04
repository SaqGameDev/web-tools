
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function htmlEscape(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function encodeHtml(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ESCAPED</h3><p>'+htmlEscape(s)+'</p>';
  document.getElementById('out').style.display='block';
}
