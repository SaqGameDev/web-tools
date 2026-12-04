
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WARM=[
 'Leg swings — 10 each leg',
 'Walking lunges — 10 steps',
 'High knees — 30 seconds',
 'Butt kicks — 30 seconds',
 'Hip circles — 10 each way',
 'Ankle rolls — 10 each foot',
 'Arm circles — 10 each way',
 'Slow jog — 2 minutes'];
function buildWarmup(){
  var mins=+document.getElementById('mins').value||5;
  var count=mins===5?4:8;
  var rows=WARM.slice(0,count).map(function(s,i){return '<p>'+(i+1)+'. '+s+'</p>';}).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUR '+mins+'-MINUTE PRE-RUN WARM-UP</h3>'+rows+'<p class="muted">Then start the run slowly for the first kilometre.</p>';
  document.getElementById('out').style.display='block';
}
