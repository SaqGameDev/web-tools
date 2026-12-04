
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildOutline(){
  var topic=document.getElementById('topic').value.trim()||'Essay';
  var thesis=document.getElementById('thesis').value.trim();
  var points=[1,2,3].map(function(i){return document.getElementById('p'+i).value.trim();}).filter(function(x){return x;});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">ESSAY OUTLINE — '+topic+'</h3>'
    +'<p><b>Introduction:</b> introduce the topic.</p>'
    +(thesis?'<p><b>Thesis:</b> '+thesis+'</p>':'')
    +points.map(function(p,i){return '<p><b>Body '+(i+1)+':</b> '+p+'</p>';}).join('')
    +'<p><b>Conclusion:</b> restate the thesis and end with a final thought.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
