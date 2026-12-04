
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function planGain(){
  var now=+document.getElementById('now').value||0, goal=+document.getElementById('goal').value||0;
  var weeks=+document.getElementById('weeks').value||0, maint=+document.getElementById('maint').value||0;
  if(goal<=now||weeks<=0||maint<=0){alert('Enter a goal above your current weight, weeks, and maintenance calories.');return;}
  var gain=goal-now, weekly=gain/weeks, surplus=Math.round(weekly*7700/7);
  var total=maint+surplus, per=Math.round(total/4);
  document.getElementById('out').innerHTML='You need to gain <b>'+gain.toFixed(1)+' kg</b> — '+weekly.toFixed(2)+' kg a week.<br>Daily surplus needed: <b>'+m(surplus,0)+' calories</b>.<br><p style="font-size:24px">Eat about <b>'+m(total,0)+' calories a day</b></p><b>Split across 4 meals:</b> about '+per+' calories each — breakfast, lunch, snack, dinner.';
  document.getElementById('out').style.display='block';
}
