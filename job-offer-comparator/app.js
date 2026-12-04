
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
function totalComp(salary, benefits){return Math.round((salary+benefits)*100)/100;}
function compareOffers(){
  var a=totalComp(parseFloat(document.getElementById('salaryA').value)||0, parseFloat(document.getElementById('benefitsA').value)||0);
  var b=totalComp(parseFloat(document.getElementById('salaryB').value)||0, parseFloat(document.getElementById('benefitsB').value)||0);
  var winner=a>b?'Offer A':(b>a?'Offer B':'Both equal');
  document.getElementById('out').innerHTML='<h3>JOB OFFERS</h3><p style="font-size:24px">Offer A total: '+m(a,2)+'. Offer B total: '+m(b,2)+'. Best: <b>'+winner+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
