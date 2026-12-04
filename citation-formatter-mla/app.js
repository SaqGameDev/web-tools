
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function formatMLA(){
  var author=document.getElementById('author').value.trim()||'Author';
  var year=document.getElementById('year').value||'n.d.';
  var title=document.getElementById('title').value.trim()||'Title';
  var source=document.getElementById('source').value.trim()||'Source';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MLA citation</h3><p>'+author+'. "'+title+'." <i>'+source+'</i>, '+year+'.</p>';
  document.getElementById('out').style.display='block';
}
