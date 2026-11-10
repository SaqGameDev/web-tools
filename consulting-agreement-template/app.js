
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function consultingTotal(rate, days){return Math.round(rate*days*100)/100;}
function makeConsulting(){
  var consultant=document.getElementById('consultant').value.trim();
  var client=document.getElementById('client').value.trim();
  var rate=parseFloat(document.getElementById('rate').value);
  var days=parseFloat(document.getElementById('days').value);
  if(!consultant||!client||isNaN(rate)||isNaN(days)){alert('Fill in consultant, client, rate and days.');return;}
  document.getElementById('out').innerHTML='<h3>CONSULTING AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+consultant+'</b> (consultant) and <b>'+client+'</b> (client).</p><p>Daily rate: '+rate+' for '+days+' days — total '+consultingTotal(rate, days)+'.</p><p>Either side may end the engagement with 14 days notice. Work outside the agreed scope is charged separately.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
