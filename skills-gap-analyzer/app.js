
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function missingSkills(have, need){
  var h=have.map(function(s){return s.trim().toLowerCase();});
  return need.filter(function(s){return h.indexOf(s.trim().toLowerCase())===-1;});
}
function analyzeGap(){
  var role=document.getElementById('role').value.trim();
  var have=document.getElementById('have').value.split(',').filter(function(s){return s.trim();});
  var need=document.getElementById('need').value.split(',').filter(function(s){return s.trim();});
  if(!role||!have.length||!need.length){alert('Fill in role, skills you have and skills the job needs.');return;}
  var missing=missingSkills(have, need);
  document.getElementById('out').innerHTML='<h3>SKILLS GAP — '+role+'</h3><p style="font-size:24px">Missing: '+(missing.length?missing.join(', '):'none — you have them all')+'.</p>';
  document.getElementById('out').style.display='block';
}
