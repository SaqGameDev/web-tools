
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildFlyer(){
  var headline=document.getElementById('headline').value.trim()||'Event';
  var date=document.getElementById('date').value||'';
  var venue=document.getElementById('venue').value.trim()||'';
  var contact=document.getElementById('contact').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLYER</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:10px;padding:24px;max-width:360px;text-align:center">'
    +'<p style="font-size:24px;font-weight:bold;margin:0">'+headline+'</p>'
    +(date?'<p>'+date+'</p>':'')
    +(venue?'<p>'+venue+'</p>':'')
    +(contact?'<p>Contact: '+contact+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
