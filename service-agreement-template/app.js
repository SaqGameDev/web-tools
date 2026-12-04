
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
function makeService(){
  var provider=document.getElementById('provider').value.trim();
  var client=document.getElementById('client').value.trim();
  var service=document.getElementById('service').value.trim();
  var price=document.getElementById('price').value;
  if(!provider||!client||!service||!price){alert('Fill in provider, client, service and price.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SERVICE AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+provider+'</b> (provider) and <b>'+client+'</b> (client).</p><p>Service: '+service+'. Price: '+m(price,2)+', payable 50% upfront and 50% on delivery.</p><p>Work outside the agreed service is charged separately.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
