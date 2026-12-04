
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var STRETCH={
 neck:['Neck circles — 30s each way','Shoulder rolls — 30s','Ear to shoulder — 30s each side','Chest opener — 30s'],
 back:['Cat-cow — 1 min','Child pose — 1 min','Supine twist — 30s each side','Knee to chest — 30s each side'],
 hips:['Hip flexor stretch — 30s each side','Figure-4 stretch — 30s each side','Hamstring stretch — 30s each side','Butterfly — 1 min'],
 full:['Neck circles — 30s','Shoulder rolls — 30s','Cat-cow — 1 min','Hip flexor — 30s each side','Hamstring — 30s each side','Child pose — 1 min']};
function buildStretch(){
  var area=document.getElementById('area').value, mins=+document.getElementById('mins').value||10;
  var list=STRETCH[area];
  var rows=list.map(function(s,i){return '<p>'+(i+1)+'. '+s+'</p>';}).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUR STRETCH ROUTINE — about '+mins+' minutes</h3>'+rows+'<p class="muted">Do it once a day, ideally after sitting for a long stretch.</p>';
  document.getElementById('out').style.display='block';
}
