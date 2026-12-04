
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCard(){
  var occasion=document.getElementById('occasion').value;
  var to=document.getElementById('to').value.trim()||'Friend';
  var message=document.getElementById('message').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GREETING CARD — '+occasion+'</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:10px;padding:32px;max-width:360px;text-align:center">'
    +'<p style="font-size:24px;font-weight:bold;margin:0">Happy '+occasion+'!</p>'
    +'<p style="font-size:18px">Dear '+to+',</p>'
    +(message?'<p>'+message+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
