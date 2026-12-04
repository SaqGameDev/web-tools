
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DESK=[
 'Chair squats — 10 reps',
 'Seated leg raises — 10 each leg',
 'Desk push-ups — 10 reps',
 'Shoulder shrugs — 15 reps',
 'Neck stretches — 30s each side',
 'Calf raises — 15 reps',
 'Seated torso twists — 10 each side',
 'Wrist circles — 30s'];
function buildDesk(){
  var mins=+document.getElementById('mins').value||5;
  var count=mins===2?2:mins===5?4:6;
  var rows=DESK.slice(0,count).map(function(e,i){return '<p>'+(i+1)+'. '+e+'</p>';}).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUR '+mins+'-MINUTE DESK BREAK</h3>'+rows+'<p class="muted">Do one break every hour you sit.</p>';
  document.getElementById('out').style.display='block';
}
