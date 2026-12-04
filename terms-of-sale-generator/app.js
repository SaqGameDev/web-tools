
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genTerms(){
  var biz=document.getElementById('biz').value.trim()||'We';
  var pay=document.getElementById('pay').value;
  var payTxt=pay==='upfront'?'Payment is due in full before we ship your order.':pay==='delivery'?'Payment is due when your order is delivered.':'Payment is due within 14 days of the invoice date.';
  var ret=document.getElementById('ret').value;
  var retTxt=ret==='none'?'All sales are final — no returns or refunds except for faulty goods.':'You can return unused items within '+ret+' days of delivery for a refund.';
  document.getElementById('preview').innerHTML='<h3>TERMS OF SALE — '+biz+'</h3><p style="font-size:24px;margin:0 0 8px"><b>'+(ret==='none'?'All sales final — no returns':'Returns within '+ret+' days')+'</b></p><p><b>Payment.</b> '+payTxt+'</p><p><b>Delivery.</b> Orders are delivered within '+(document.getElementById('deliv').value||'the time shown at checkout')+'. Delivery dates are estimates, not guarantees.</p><p><b>Returns.</b> '+retTxt+'</p><p><b>Ownership.</b> Goods remain our property until paid for in full.</p><p><b>Law.</b> These terms are governed by the law of the country where '+biz+' is based.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
