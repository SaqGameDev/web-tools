
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planYear(){
  var goal=document.getElementById('goal').value.trim()||'Your goal';
  var year=+document.getElementById('year').value||2027;
  var qs=['Q1 — Jan to Mar','Q2 — Apr to Jun','Q3 — Jul to Sep','Q4 — Oct to Dec'];
  var rows=qs.map(function(q,i){return '<p><b>'+q+' '+year+':</b> '+(i+1)*25+'% done ('+(i+1)+' of 4 quarters)</p>';}).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+goal+' — '+year+'</h3>'+rows+'<p class="muted">If a quarter slips, shrink the goal — do not skip the review.</p>';
  document.getElementById('out').style.display='block';
}
