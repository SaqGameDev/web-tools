
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function luckyNumber(){
  return Math.floor(Math.random()*100)+1;
}
function showLucky(){
  document.getElementById('out').innerHTML='<h3>LUCKY NUMBER</h3><p style="font-size:24px">Your lucky number is <b>'+luckyNumber()+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
