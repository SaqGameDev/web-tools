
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
function buildAcceptance(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var role=document.getElementById('role').value.trim()||'the role';
  var company=document.getElementById('company').value.trim()||'the company';
  var date=document.getElementById('date').value||'';
  var salary=document.getElementById('salary').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">JOB OFFER ACCEPTANCE</h3>'
    +'<p>Dear '+company+' Hiring Team,</p>'
    +'<p>I am delighted to accept the offer for the '+role+' position'+(salary?' at a salary of '+m(salary,0):'')+(date?', starting on '+date:'')+'.</p>'
    +'<p>I look forward to joining the team. Please confirm the next steps.</p>'
    +'<p>Best regards,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
