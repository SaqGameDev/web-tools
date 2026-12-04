
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function makeDemand(){
  var creditor=document.getElementById('creditor').value.trim();
  var debtor=document.getElementById('debtor').value.trim();
  var amount=document.getElementById('amount').value;
  var due=document.getElementById('due').value;
  if(!creditor||!debtor||!amount||!due){alert('Fill in creditor, debtor, amount and due date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">DEMAND LETTER (DRAFT)</h3><p>Dear '+debtor+',</p><p>I, <b>'+creditor+'</b>, demand payment of '+m(amount,2)+' owed to me, by '+due+'.</p><p>If I do not receive payment by then, I will take further action.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
