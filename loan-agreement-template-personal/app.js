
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
function monthsToRepay(amount, monthly){return Math.ceil(amount/monthly);}
function makeLoan(){
  var lender=document.getElementById('lender').value.trim();
  var borrower=document.getElementById('borrower').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  var monthly=parseFloat(document.getElementById('monthly').value);
  if(!lender||!borrower||isNaN(amount)||isNaN(monthly)||monthly<=0){alert('Fill in lender, borrower, amount and monthly repayment.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LOAN AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+lender+'</b> (lender) and <b>'+borrower+'</b> (borrower).</p><p>Loan: '+m(amount,2)+', repaid at '+m(monthly,2)+' a month — about '+monthsToRepay(amount, monthly)+' month(s) in total.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
