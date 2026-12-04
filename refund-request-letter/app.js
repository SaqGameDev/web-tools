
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
function buildRefund(){
  var store=document.getElementById('store').value.trim()||'the store';
  var product=document.getElementById('product').value.trim()||'the product';
  var date=document.getElementById('date').value||'';
  var amount=document.getElementById('amount').value||'';
  var reason=document.getElementById('reason').value.trim()||'';
  var name=document.getElementById('name').value.trim()||'Your Name';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">REFUND REQUEST</h3>'
    +'<p>Dear '+store+' Customer Service,</p>'
    +'<p>I am writing to request a refund for the '+product+' I purchased'+(date?' on '+date:'')+(amount?' for '+m(amount,0):'')+'.</p>'
    +(reason?'<p>The reason is: '+reason+'.</p>':'')
    +'<p>Please confirm the refund in writing. I have attached my receipt.</p>'
    +'<p>Yours sincerely,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
