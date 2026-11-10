
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function totalValue(salary, benefits){return Math.round((salary+benefits)*100)/100;}
function compareBenefits(){
  var a=totalValue(parseFloat(document.getElementById('salaryA').value)||0, parseFloat(document.getElementById('benefitsA').value)||0);
  var b=totalValue(parseFloat(document.getElementById('salaryB').value)||0, parseFloat(document.getElementById('benefitsB').value)||0);
  var winner=a>b?'Offer A':(b>a?'Offer B':'Both equal');
  document.getElementById('out').innerHTML='<h3>BENEFITS COMPARISON</h3><p>Offer A total: '+a+'. Offer B total: '+b+'. Best: <b>'+winner+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
