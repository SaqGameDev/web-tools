
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function slugify(s){
  return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
}
function makeSlug(){
  var s=document.getElementById('title').value.trim();
  if(!s){alert('Fill in the title.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SLUG</h3><p>'+slugify(s)+'</p>';
  document.getElementById('out').style.display='block';
}
