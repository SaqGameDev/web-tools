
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
function planLoss(){
  var now=+document.getElementById('now').value||0, goal=+document.getElementById('goal').value||0;
  var rate=+document.getElementById('rate').value||0;
  if(now<=goal||rate<=0||rate>1){alert('Enter a goal below your current weight and a rate of 1 kg a week or less.');return;}
  var loss=now-goal, weeks=Math.ceil(loss/rate), deficit=Math.round(rate*7700/7);
  document.getElementById('out').innerHTML='You need to lose <b>'+loss.toFixed(1)+' kg</b> — at '+rate+' kg a week that is <b>'+weeks+' weeks</b>.<br><p style="font-size:24px">Daily calorie deficit needed: <b>'+m(deficit,0)+' calories</b></p>(about half from food, half from movement).';
  document.getElementById('out').style.display='block';
}
