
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
function makeGiftLetter(){
  var donor=document.getElementById('donor').value.trim();
  var recipient=document.getElementById('recipient').value.trim();
  var amount=document.getElementById('amount').value;
  var purpose=document.getElementById('purpose').value.trim();
  if(!donor||!recipient||!amount||!purpose){alert('Fill in donor, recipient, amount and purpose.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GIFT LETTER (DRAFT)</h3><p>I, <b>'+donor+'</b>, confirm I have given <b>'+recipient+'</b> the sum of '+m(amount,2)+' as a gift for '+purpose+'. This is not a loan and does not need to be repaid.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
