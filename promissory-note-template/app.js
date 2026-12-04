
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
function makeNote(){
  var borrower=document.getElementById('borrower').value.trim();
  var lender=document.getElementById('lender').value.trim();
  var amount=document.getElementById('amount').value;
  var due=document.getElementById('due').value;
  if(!borrower||!lender||!amount||!due){alert('Fill in borrower, lender, amount and due date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PROMISSORY NOTE (DRAFT)</h3><p>I, <b>'+borrower+'</b>, promise to pay <b>'+lender+'</b> the sum of '+m(amount,2)+' by '+due+'.</p><p>Signed by the borrower and the lender.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
