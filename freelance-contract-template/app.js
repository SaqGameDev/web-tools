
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
function makeFreelance(){
  var freelancer=document.getElementById('freelancer').value.trim();
  var client=document.getElementById('client').value.trim();
  var scope=document.getElementById('scope').value.trim();
  var fee=document.getElementById('fee').value;
  if(!freelancer||!client||!scope||!fee){alert('Fill in freelancer, client, scope and fee.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FREELANCE CONTRACT (DRAFT)</h3><p>This contract is between <b>'+freelancer+'</b> (freelancer) and <b>'+client+'</b> (client).</p><p>Scope: '+scope+'. Fee: '+m(fee,2)+', payable on delivery.</p><p>Work outside the scope is charged separately. Either side may end the contract with 7 days notice.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
