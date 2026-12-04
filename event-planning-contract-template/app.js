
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
function makeEvent(){
  var planner=document.getElementById('planner').value.trim();
  var client=document.getElementById('client').value.trim();
  var date=document.getElementById('date').value;
  var fee=document.getElementById('fee').value;
  if(!planner||!client||!date||!fee){alert('Fill in planner, client, date and fee.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EVENT PLANNING CONTRACT (DRAFT)</h3><p>This contract is between <b>'+planner+'</b> (planner) and <b>'+client+'</b> (client).</p><p>Event date: '+date+'. Fee: '+m(fee,2)+', payable 50% upfront and 50% on the day. Cancellation within 14 days keeps the deposit.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
