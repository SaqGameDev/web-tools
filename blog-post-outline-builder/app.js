
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildBlogOutline(){
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var audience=document.getElementById('audience').value.trim()||'readers';
  var points=[1,2,3].map(function(i){return document.getElementById('p'+i).value.trim();}).filter(function(x){return x;});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">BLOG OUTLINE — '+topic+'</h3>'
    +'<p><b>Title idea:</b> How to '+topic+' — A Guide for '+audience+'</p>'
    +'<p><b>Hook:</b> open with a problem '+audience+' know well.</p>'
    +points.map(function(p,i){return '<p><b>Point '+(i+1)+':</b> '+p+'</p>';}).join('')
    +'<p><b>Call to action:</b> ask readers to try one point this week.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
