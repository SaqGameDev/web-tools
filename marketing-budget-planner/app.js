
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function budgetTotal(list){return Math.round(list.reduce(function(a,b){return a+b;},0)*100)/100;}
function makeBudget(){
  var social=parseFloat(document.getElementById('social').value);
  var ads=parseFloat(document.getElementById('ads').value);
  var email=parseFloat(document.getElementById('email').value);
  if(isNaN(social)||isNaN(ads)||isNaN(email)){alert('Fill in all three channels.');return;}
  document.getElementById('out').innerHTML='<h3>MARKETING BUDGET</h3><p>Social: '+social+'. Ads: '+ads+'. Email: '+email+'. Total: <b>'+budgetTotal([social, ads, email])+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
