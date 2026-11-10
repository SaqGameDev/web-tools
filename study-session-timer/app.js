
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ST={t:null, left:0, phase:'study', session:1, studyMin:50, breakMin:10};
function startStudy(){
  ST.studyMin=+document.getElementById('study').value||50; ST.breakMin=+document.getElementById('brk').value||10;
  ST.phase='study'; ST.session=1; ST.left=ST.studyMin*60;
  document.getElementById('timer').style.display='block';
  showStudy();
  clearInterval(ST.t); ST.t=setInterval(tickStudy,1000);
}
function tickStudy(){
  ST.left--;
  if(ST.left<=0){
    if(ST.phase==='study'){ST.phase='break'; ST.left=ST.breakMin*60;}
    else {ST.session++; ST.phase='study'; ST.left=ST.studyMin*60;}
  }
  showStudy();
}
function showStudy(){
  var m=Math.floor(ST.left/60), s=ST.left%60;
  document.getElementById('phase').innerText=ST.phase==='study'?'STUDY':'BREAK';
  document.getElementById('clock').innerText=m+':'+(s<10?'0':'')+s;
  document.getElementById('round').innerText='Session '+ST.session;
}
function stopStudy(){clearInterval(ST.t); document.getElementById('phase').innerText='Stopped';}
