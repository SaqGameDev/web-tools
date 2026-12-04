
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadProof(){try{return JSON.parse(localStorage.getItem('wt_proof')||'[]');}catch(e){return [];}}
function countProof(){return loadProof().length;}
function addProof(){
  var source=document.getElementById('source').value.trim();
  var who=document.getElementById('who').value.trim();
  var text=document.getElementById('text').value.trim();
  if(!source||!who||!text){alert('Fill in source, who and what they said.');return;}
  var list=loadProof(); list.push({source:source, who:who, text:text});
  localStorage.setItem('wt_proof', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SOCIAL PROOF</h3><p>'+list.length+' proof item(s) collected.</p><p>Latest: '+who+' on '+source+' — '+text+'.</p>';
  document.getElementById('out').style.display='block';
}
