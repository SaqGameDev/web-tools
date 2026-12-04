
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadSafes(){try{return JSON.parse(localStorage.getItem('wt_safes')||'[]');}catch(e){return [];}}
function countSafes(){return loadSafes().length;}
function addSafe(){
  var safe=document.getElementById('safe').value.trim();
  var hint=document.getElementById('hint').value.trim();
  if(!safe||!hint){alert('Fill in the safe name and where the combination is kept.');return;}
  var list=loadSafes(); list.push({safe:safe, hint:hint});
  localStorage.setItem('wt_safes', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>SAFE COMBINATIONS</h3><p style="font-size:24px">'+list.length+' safe(s) recorded.</p><p>Latest: '+safe+' — combination kept: '+hint+'.</p>';
  document.getElementById('out').style.display='block';
}
