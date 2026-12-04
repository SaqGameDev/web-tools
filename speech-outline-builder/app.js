
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildSpeech(){
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var hook=document.getElementById('hook').value.trim();
  var points=[1,2,3].map(function(i){return document.getElementById('p'+i).value.trim();}).filter(function(x){return x;});
  var close=document.getElementById('close').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">SPEECH OUTLINE — '+topic+'</h3>'
    +'<p><b>Opening:</b> '+(hook||'greet the audience and state the topic.')+'</p>'
    +points.map(function(p,i){return '<p><b>Point '+(i+1)+':</b> '+p+'</p>';}).join('')
    +'<p><b>Close:</b> '+(close||'end with a clear call to action.')+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
