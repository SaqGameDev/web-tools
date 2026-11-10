
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var MD={t:null, left:0, total:0};
function startMeditation(){
  var mins=+document.getElementById('mins').value||10;
  MD.total=mins*60; MD.left=MD.total;
  document.getElementById('timer').style.display='block';
  showMeditation();
  clearInterval(MD.t); MD.t=setInterval(tickMeditation,1000);
}
function tickMeditation(){
  MD.left--;
  if(MD.left<=0){stopMeditation(); document.getElementById('phase').innerText='Done — session complete.'; return;}
  showMeditation();
}
function showMeditation(){
  var m=Math.floor(MD.left/60), s=MD.left%60;
  document.getElementById('clock').innerText=m+':'+(s<10?'0':'')+s;
  document.getElementById('left').innerText='of '+Math.floor(MD.total/60)+' minutes';
}
function stopMeditation(){clearInterval(MD.t); document.getElementById('phase').innerText='Stopped';}
