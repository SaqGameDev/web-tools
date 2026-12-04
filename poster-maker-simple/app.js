
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPoster(){
  var title=document.getElementById('title').value.trim()||'Poster';
  var date=document.getElementById('date').value||'';
  var subtitle=document.getElementById('subtitle').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">POSTER</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:10px;padding:32px;max-width:360px;text-align:center">'
    +'<p style="font-size:28px;font-weight:bold;margin:0">'+title+'</p>'
    +(subtitle?'<p>'+subtitle+'</p>':'')
    +(date?'<p>'+date+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
