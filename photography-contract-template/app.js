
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
function makePhoto(){
  var photographer=document.getElementById('photographer').value.trim();
  var client=document.getElementById('client').value.trim();
  var fee=document.getElementById('fee').value;
  var usage=document.getElementById('usage').value.trim();
  if(!photographer||!client||!fee||!usage){alert('Fill in photographer, client, fee and usage.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHOTOGRAPHY CONTRACT (DRAFT)</h3><p>This contract is between <b>'+photographer+'</b> (photographer) and <b>'+client+'</b> (client).</p><p>Fee: '+m(fee,2)+', payable 50% upfront and 50% on delivery. Usage: '+usage+'. Use beyond that needs a new fee.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
