
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildReference(){
  var name=document.getElementById('name').value.trim()||'the candidate';
  var role=document.getElementById('role').value.trim()||'their role';
  var rel=document.getElementById('rel').value.trim()||'I have worked with them';
  var strength=document.getElementById('strength').value.trim()||'their work';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">REFERENCE LETTER</h3>'
    +'<p>To whom it may concern,</p>'
    +'<p>I am pleased to recommend '+name+' for any role they pursue. '+rel+', during which time they worked as '+role+'.</p>'
    +'<p>Their greatest strength is '+strength+'. I recommend them without hesitation.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
