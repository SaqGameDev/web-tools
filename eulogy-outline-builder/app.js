
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildEulogy(){
  var name=document.getElementById('name').value.trim()||'our loved one';
  var rel=document.getElementById('rel').value.trim();
  var quality=document.getElementById('quality').value.trim();
  var memory=document.getElementById('memory').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">EULOGY OUTLINE — '+name+'</h3>'
    +'<p><b>Opening:</b> introduce yourself'+(rel?' — '+rel:'')+' and thank everyone for coming.</p>'
    +(quality?'<p><b>Who they were:</b> '+name+' will be remembered for '+quality+'.</p>':'')
    +(memory?'<p><b>A memory:</b> '+memory+'.</p>':'')
    +'<p><b>Closing:</b> say what they meant to you, and goodbye.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
