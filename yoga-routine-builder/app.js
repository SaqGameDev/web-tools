
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var YOGA={
 flexibility:['Cat-cow — 1 min','Downward dog — 1 min','Standing forward fold — 1 min','Low lunge — 1 min each side','Seated forward fold — 2 min','Butterfly — 2 min'],
 strength:['Plank — 45s','Chair pose — 45s','Warrior II — 1 min each side','Warrior III — 30s each side','Boat pose — 30s','Bridge — 1 min'],
 calm:['Child pose — 2 min','Legs up the wall — 3 min','Supine twist — 2 min each side','Reclined butterfly — 2 min','Savasana — 5 min']};
function buildYoga(){
  var focus=document.getElementById('focus').value, level=document.getElementById('level').value;
  var mins=+document.getElementById('mins').value||20;
  var poses=YOGA[focus];
  var count=level==='beginner'?4:level==='intermediate'?5:6;
  var rows=poses.slice(0,count).map(function(p,i){return '<p>'+(i+1)+'. '+p+'</p>';}).join('');
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">YOUR ROUTINE — '+focus.toUpperCase()+' ('+level+', about '+mins+' min)</h3>'+rows+'<p class="muted">Finish with 2 minutes of slow breathing.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
