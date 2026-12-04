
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
function contractorTotal(rate, hours){return Math.round(rate*hours*100)/100;}
function makeContractor(){
  var business=document.getElementById('business').value.trim();
  var contractor=document.getElementById('contractor').value.trim();
  var rate=parseFloat(document.getElementById('rate').value);
  var hours=parseFloat(document.getElementById('hours').value);
  var scope=document.getElementById('scope').value.trim();
  if(!business||!contractor||isNaN(rate)||isNaN(hours)||!scope){alert('Fill in business, contractor, rate, hours and scope.');return;}
  document.getElementById('out').innerHTML='<h3>INDEPENDENT CONTRACTOR AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+business+'</b> and <b>'+contractor+'</b>.</p><p style="font-size:24px">Scope: '+scope+'. Rate: '+m(rate,2)+' an hour for '+hours+' hours — total '+m(contractorTotal(rate, hours),2)+'.</p><p>The contractor owns no rights to the work; all work belongs to the business.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
