
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildInfographic(){
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var stats=[1,2,3].map(function(i){return document.getElementById('s'+i).value.trim();}).filter(function(x){return x;});
  var conclusion=document.getElementById('conclusion').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">INFOGRAPHIC OUTLINE — '+topic+'</h3>'
    +'<p><b>Title:</b> '+topic+'</p>'
    +stats.map(function(s,i){return '<p><b>Stat '+(i+1)+':</b> '+s+'</p>';}).join('')
    +(conclusion?'<p><b>Conclusion:</b> '+conclusion+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
