
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PO={t:null, left:0, phase:'focus', round:1, focusMin:25, breakMin:5};
function startPomo(){
  PO.focusMin=+document.getElementById('focus').value||25; PO.breakMin=+document.getElementById('brk').value||5;
  PO.phase='focus'; PO.round=1; PO.left=PO.focusMin*60;
  document.getElementById('timer').style.display='block';
  showPomo();
  clearInterval(PO.t); PO.t=setInterval(tickPomo,1000);
}
function tickPomo(){
  PO.left--;
  if(PO.left<=0){
    if(PO.phase==='focus'){PO.phase='break'; PO.left=PO.round>=4?15*60:PO.breakMin*60;}
    else {PO.round++; if(PO.round>4){stopPomo(); document.getElementById('phase').innerText='Done — 4 pomodoros complete!'; return;} PO.phase='focus'; PO.left=PO.focusMin*60;}
  }
  showPomo();
}
function showPomo(){
  var m=Math.floor(PO.left/60), s=PO.left%60;
  document.getElementById('phase').innerText=PO.phase==='focus'?'FOCUS':'BREAK';
  document.getElementById('clock').innerText=m+':'+(s<10?'0':'')+s;
  document.getElementById('round').innerText='Pomodoro '+Math.min(PO.round,4)+' of 4';
}
function stopPomo(){clearInterval(PO.t); document.getElementById('phase').innerText='Stopped';}
