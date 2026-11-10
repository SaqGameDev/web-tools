
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BR={t:null, left:4, phase:0, cycle:1, total:0};
var PHASES=['Breathe in','Hold','Breathe out','Hold'];
function startBreath(){
  BR.total=+document.getElementById('cycles').value||4; BR.cycle=1; BR.phase=0; BR.left=4;
  document.getElementById('timer').style.display='block';
  showBreath();
  clearInterval(BR.t); BR.t=setInterval(tickBreath,1000);
}
function tickBreath(){
  BR.left--;
  if(BR.left<=0){
    BR.phase++;
    if(BR.phase>=4){BR.phase=0; BR.cycle++; if(BR.cycle>BR.total){stopBreath(); document.getElementById('phase').innerText='Done — well done.'; return;}}
    BR.left=4;
  }
  showBreath();
}
function showBreath(){
  document.getElementById('phase').innerText=PHASES[BR.phase];
  document.getElementById('clock').innerText=BR.left+'s';
  document.getElementById('cyc').innerText='Cycle '+BR.cycle+' of '+BR.total;
}
function stopBreath(){clearInterval(BR.t); document.getElementById('phase').innerText='Stopped';}
