
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genRefund(){
  var biz=document.getElementById('biz').value.trim()||'We';
  var days=+document.getElementById('days').value||30;
  var ship=document.getElementById('ship').value==='us'?'We cover return shipping.':'Return shipping is paid by the customer.';
  var method=document.getElementById('method').value;
  var methodTxt=method==='original'?'refunded to your original payment method within 7 days of us receiving the return.':method==='store'?'given as store credit to use on your next order.':'exchanged for another item of the same value.';
  var cond=document.getElementById('cond').value;
  var condTxt=cond==='unused'?'Items must be unused and in their original packaging.':cond==='any'?'Items can be returned in any condition.':'This policy covers faulty or damaged items only.';
  document.getElementById('preview').innerHTML='<h3>REFUND POLICY — '+biz+'</h3><p style="font-size:24px;margin:0 0 8px"><b>Returns within '+days+' days</b></p><p>You can return items within '+days+' days of delivery. '+condTxt+'</p><p>'+ship+'</p><p>Approved returns are '+methodTxt+'</p><p>To start a return, contact us with your order number.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
