
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var HIIT={t:null, left:0, round:1, phase:'work', totalRounds:0};
function hiitTotal(){var w=+document.getElementById('work').value||0, r=+document.getElementById('rest').value||0, n=+document.getElementById('rounds').value||0; return (w+r)*n;}
function startHIIT(){
  var w=+document.getElementById('work').value||0, r=+document.getElementById('rest').value||0, n=+document.getElementById('rounds').value||0;
  if(w<=0||n<=0){alert('Enter work seconds and rounds.');return;}
  HIIT.totalRounds=n; HIIT.round=1; HIIT.phase='work'; HIIT.left=w;
  document.getElementById('out').innerHTML='Total workout: <b>'+hiitTotal()+' seconds</b> ('+Math.floor(hiitTotal()/60)+' min '+hiitTotal()%60+' sec)';
  document.getElementById('out').style.display='block';
  document.getElementById('timer').style.display='block';
  showHIIT();
  clearInterval(HIIT.t); HIIT.t=setInterval(tickHIIT,1000);
}
function tickHIIT(){
  HIIT.left--;
  if(HIIT.left<=0){
    if(HIIT.phase==='work'){HIIT.phase='rest'; HIIT.left=+document.getElementById('rest').value||0;}
    else {HIIT.round++; if(HIIT.round>HIIT.totalRounds){stopHIIT(); document.getElementById('phase').innerText='Done — great work!'; return;} HIIT.phase='work'; HIIT.left=+document.getElementById('work').value||0;}
  }
  showHIIT();
}
function showHIIT(){
  document.getElementById('phase').innerText=HIIT.phase==='work'?'WORK':'REST';
  document.getElementById('clock').innerText=HIIT.left+'s';
  document.getElementById('round').innerText='Round '+HIIT.round+' of '+HIIT.totalRounds;
}
function stopHIIT(){clearInterval(HIIT.t); document.getElementById('phase').innerText='Stopped';}
