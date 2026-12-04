
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function rotateChores(roommates, chores, week){var out={}; chores.forEach(function(c,i){out[c]=roommates[(i+week-1)%roommates.length];}); return out;}
function showRotation(){
  var roommates=document.getElementById('roommates').value.split('\n').map(function(s){return s.trim();}).filter(Boolean);
  var chores=document.getElementById('chores').value.split('\n').map(function(s){return s.trim();}).filter(Boolean);
  var week=parseInt(document.getElementById('week').value,10)||1;
  if(roommates.length<2||chores.length<1){alert('Enter at least 2 roommates and 1 chore.');return;}
  var rot=rotateChores(roommates, chores, week);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHORE ROTATION — WEEK '+week+'</h3>'
    +chores.map(function(c){return '<p>'+c+': <b>'+rot[c]+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';
}
