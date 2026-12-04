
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
function buildDispute(){
  var company=document.getElementById('company').value.trim()||'the company';
  var account=document.getElementById('account').value.trim()||'';
  var charge=document.getElementById('charge').value.trim()||'the charge';
  var amount=document.getElementById('amount').value||'';
  var why=document.getElementById('why').value.trim()||'';
  var name=document.getElementById('name').value.trim()||'Your Name';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">DISPUTE LETTER</h3>'
    +'<p>Dear '+company+',</p>'
    +'<p>I am writing to dispute '+charge+(amount?' of '+m(amount,0):'')+(account?' on account '+account:'')+'.</p>'
    +(why?'<p>'+why+'.</p>':'')
    +'<p>Please correct this and confirm in writing. I have attached my records.</p>'
    +'<p>Yours sincerely,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
