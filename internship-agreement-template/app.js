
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
function monthlyPay(weekly){return Math.round(weekly*4*100)/100;}
function makeInternship(){
  var intern=document.getElementById('intern').value.trim();
  var employer=document.getElementById('employer').value.trim();
  var role=document.getElementById('role').value.trim();
  var pay=parseFloat(document.getElementById('pay').value);
  var hours=document.getElementById('hours').value;
  if(!intern||!employer||!role||isNaN(pay)||!hours){alert('Fill in intern, employer, role, pay and hours.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INTERNSHIP AGREEMENT (DRAFT)</h3><p>This agreement is between <b>'+employer+'</b> and <b>'+intern+'</b>.</p><p>Role: '+role+', '+hours+' hours a week, pay '+m(pay,2)+' a week ('+m(monthlyPay(pay),2)+' a month).</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
