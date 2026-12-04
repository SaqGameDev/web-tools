
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function budgetBalance(income, expenses){return Math.round((income-expenses)*100)/100;}
function m(v){return v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function calcStudentBudget(){
  var income=parseFloat(document.getElementById('income').value);
  var rent=parseFloat(document.getElementById('rent').value)||0;
  var food=parseFloat(document.getElementById('food').value)||0;
  var other=parseFloat(document.getElementById('other').value)||0;
  if(isNaN(income)){alert('Enter your monthly income.');return;}
  var left=budgetBalance(income, rent+food+other);
  document.getElementById('out').innerHTML='<h3>STUDENT BUDGET</h3><p>Income: '+m(income)+'. Out: '+m(rent+food+other)+'.</p><p style="font-size:24px">Left each month: <b>'+m(left)+'</b>.</p><p>'+(left<0?'You are spending more than you have — cut something.':left===0?'Exactly balanced — no room for surprises.':'You have room to save.')+'</p>';
  document.getElementById('out').style.display='block';
}
