
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeBill(){
  var seller=document.getElementById('seller').value.trim();
  var buyer=document.getElementById('buyer').value.trim();
  var item=document.getElementById('item').value.trim();
  var price=document.getElementById('price').value;
  if(!seller||!buyer||!item||!price){alert('Fill in seller, buyer, item and price.');return;}
  document.getElementById('out').innerHTML='<h3>BILL OF SALE (DRAFT)</h3><p><b>'+seller+'</b> sells <b>'+item+'</b> to <b>'+buyer+'</b> for '+price+'.</p><p>The item is sold as seen. Signed by the seller and the buyer.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
