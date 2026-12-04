
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPodcastScript(){
  var show=document.getElementById('show').value.trim()||'Podcast';
  var host=document.getElementById('host').value.trim()||'Host';
  var intro=document.getElementById('intro').value.trim()||'';
  var points=[1,2,3].map(function(i){return document.getElementById('p'+i).value.trim();}).filter(function(x){return x;});
  var outro=document.getElementById('outro').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">PODCAST SCRIPT — '+show+'</h3>'
    +'<p><b>Host:</b> '+host+'</p>'
    +(intro?'<p><b>Intro:</b> '+intro+'</p>':'')
    +points.map(function(p,i){return '<p><b>Point '+(i+1)+':</b> '+p+'</p>';}).join('')
    +(outro?'<p><b>Outro:</b> '+outro+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
