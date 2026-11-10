
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FS={t:null, left:0, done:0};
function startFocus(){
  var mins=+document.getElementById('mins').value||50;
  FS.left=mins*60;
  document.getElementById('timer').style.display='block';
  showFocus();
  clearInterval(FS.t); FS.t=setInterval(tickFocus,1000);
}
function tickFocus(){
  FS.left--;
  if(FS.left<=0){FS.done++; stopFocus(); document.getElementById('phase').innerText='Session complete — take a break.'; document.getElementById('done').innerText=FS.done+' session(s) done today'; return;}
  showFocus();
}
function showFocus(){
  var m=Math.floor(FS.left/60), s=FS.left%60;
  document.getElementById('clock').innerText=m+':'+(s<10?'0':'')+s;
  document.getElementById('done').innerText=FS.done+' session(s) done today';
}
function stopFocus(){clearInterval(FS.t); document.getElementById('phase').innerText='Stopped';}
