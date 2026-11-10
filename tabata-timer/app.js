
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TAB={t:null, left:20, round:1, phase:'work'};
function startTabata(){
  TAB.round=1; TAB.phase='work'; TAB.left=20;
  document.getElementById('timer').style.display='block';
  showTabata();
  clearInterval(TAB.t); TAB.t=setInterval(tickTabata,1000);
}
function tickTabata(){
  TAB.left--;
  if(TAB.left<=0){
    if(TAB.phase==='work'){TAB.phase='rest'; TAB.left=10;}
    else {TAB.round++; if(TAB.round>8){stopTabata(); document.getElementById('phase').innerText='Done — 4 minutes of Tabata!'; return;} TAB.phase='work'; TAB.left=20;}
  }
  showTabata();
}
function showTabata(){
  document.getElementById('phase').innerText=TAB.phase==='work'?'WORK 20s':'REST 10s';
  document.getElementById('clock').innerText=TAB.left+'s';
  document.getElementById('round').innerText='Round '+TAB.round+' of 8';
}
function stopTabata(){clearInterval(TAB.t); document.getElementById('phase').innerText='Stopped';}
