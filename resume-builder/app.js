
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function buildResume(){
  var name=document.getElementById('rname').value.trim()||'Your Name';
  var jobs=document.getElementById('rexp').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return '<p><b>'+esc(p[0]||'')+'</b> — '+esc(p[1]||'')+' <span class="muted">('+esc(p[2]||'')+')</span><br>'+esc(p[3]||'')+'</p>';}).join('');
  var skills=document.getElementById('rskills').value.split(',').map(function(s){return esc(s.trim());}).filter(Boolean).join(' • ');
  document.getElementById('preview').innerHTML='<h2 style="margin:0">'+esc(name)+'</h2><p class="muted">'+esc(document.getElementById('rtitle').value)+' | '+esc(document.getElementById('remail').value)+' | '+esc(document.getElementById('rphone').value)+'</p><h3>Summary</h3><p>'+esc(document.getElementById('rsum').value)+'</p><h3>Experience</h3>'+(jobs||'<p class="muted">Add jobs above.</p>')+'<h3>Skills</h3><p>'+skills+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
