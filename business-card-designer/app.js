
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
  var name=document.getElementById('name').value.trim()||'Your Name';
  var role=document.getElementById('role').value.trim()||'';
  var phone=document.getElementById('phone').value.trim()||'';
  var email=document.getElementById('email').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BUSINESS CARD</h3>'
    +'<div style="background:'+color+';color:#fff;border-radius:10px;padding:20px;max-width:340px">'
    +'<p style="font-size:20px;font-weight:bold;margin:0">'+name+'</p>'
    +(role?'<p style="margin:4px 0">'+role+'</p>':'')
    +(phone?'<p style="margin:4px 0">'+phone+'</p>':'')
    +(email?'<p style="margin:4px 0">'+email+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
