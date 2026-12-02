
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadSaved(){try{return JSON.parse(localStorage.getItem('wt_savings_goal')||'null');}catch(e){return null;}}
function showGoal(){
  var goal=+document.getElementById('goal').value||0;
  var st=loadSaved();
  var saved=st && st.goal===goal ? st.saved : (+document.getElementById('saved').value||0);
  var monthly=+document.getElementById('monthly').value||0;
  if(goal<=0){alert('Enter a goal amount.');return;}
  renderGoal(goal, saved, monthly);
  document.getElementById('dep').style.display='block';
}
function renderGoal(goal, saved, monthly){
  var pct=Math.min(100, saved/goal*100), left=Math.max(0, goal-saved);
  var months=monthly>0 ? Math.ceil(left/monthly) : Infinity;
  var date=new Date(); if(isFinite(months)) date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+pct.toFixed(1)+'% there</b></p>$'+saved.toLocaleString('en-US',{maximumFractionDigits:0})+' of $'+goal.toLocaleString('en-US',{maximumFractionDigits:0})+' saved<br>Still to save: $'+left.toLocaleString('en-US',{maximumFractionDigits:0})+'<br>'+(isFinite(months)?'At $'+monthly+'/mo you finish in <b>'+months+' months ('+date.toLocaleDateString([], {month:'long', year:'numeric'})+')</b>':'Enter a monthly amount to see your finish date.')+'<div role="progressbar" aria-valuenow="'+pct.toFixed(0)+'" aria-valuemin="0" aria-valuemax="100" aria-label="Progress toward savings goal" style="background:#334155;border-radius:6px;margin-top:10px"><div style="width:'+pct+'%;background:#2563eb;height:14px;border-radius:6px"></div></div>';
  document.getElementById('out').style.display='block';
  localStorage.setItem('wt_savings_goal', JSON.stringify({goal:goal, saved:saved}));
}
function addDeposit(){
  var goal=+document.getElementById('goal').value||0, monthly=+document.getElementById('monthly').value||0;
  var st=loadSaved(); var saved=(st?st.saved: (+document.getElementById('saved').value||0)) + (+document.getElementById('depAmt').value||0);
  document.getElementById('depAmt').value=''; renderGoal(goal, saved, monthly);
}
