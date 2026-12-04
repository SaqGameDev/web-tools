
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){var n=parseFloat(v);return isNaN(n)?v:n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function buildNegotiation(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var role=document.getElementById('role').value.trim()||'the role';
  var offered=document.getElementById('offered').value||'';
  var counter=document.getElementById('counter').value||'';
  var why=document.getElementById('why').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">SALARY NEGOTIATION</h3>'
    +'<p>Dear Hiring Team,</p>'
    +'<p>Thank you for offering me the '+role+' position'+(offered?' at '+m(offered,0):'')+'. I am excited about the role.</p>'
    +(counter?'<p>Based on my experience and the market rate, I would like to discuss a salary of '+m(counter,0)+'.</p>':'')
    +(why?'<p>'+why+'.</p>':'')
    +'<p>I am keen to reach an agreement that works for us both.</p>'
    +'<p>Best regards,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
