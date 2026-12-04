
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function savingsProgress(saved, goal){return goal?Math.round(saved/goal*100):0;}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function showSavings(){
  var goalName=document.getElementById('goal').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  var saved=parseFloat(document.getElementById('saved').value)||0;
  if(!goalName||isNaN(amount)||amount<=0){alert('Enter a goal and an amount.');return;}
  var pct=savingsProgress(saved, amount);
  document.getElementById('out').innerHTML='<h3>SAVINGS GOAL — '+goalName+'</h3><p style="font-size:26px">Saved '+m(saved,0)+' of '+m(amount,0)+' — <b>'+pct+'%</b>.</p><p>'+(pct>=100?'Goal reached.':m(amount-saved,0)+' left to save.')+'</p>';
  document.getElementById('out').style.display='block';
}
