
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildVideoScript(){
  var topic=document.getElementById('topic').value.trim()||'Video';
  var hook=document.getElementById('hook').value.trim()||'';
  var beats=[1,2,3].map(function(i){return document.getElementById('b'+i).value.trim();}).filter(function(x){return x;});
  var cta=document.getElementById('cta').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">VIDEO SCRIPT — '+topic+'</h3>'
    +(hook?'<p><b>Hook:</b> '+hook+'</p>':'')
    +beats.map(function(b,i){return '<p><b>Beat '+(i+1)+':</b> '+b+'</p>';}).join('')
    +(cta?'<p><b>Call to action:</b> '+cta+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
