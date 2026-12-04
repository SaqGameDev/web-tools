
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadFamily(){try{return JSON.parse(localStorage.getItem('wt_family')||'[]');}catch(e){return [];}}
function countFamily(){return loadFamily().length;}
function addFamilyMember(){
  var name=document.getElementById('name').value.trim();
  var relation=document.getElementById('relation').value.trim();
  var birth=document.getElementById('birth').value.trim();
  if(!name||!relation||!birth){alert('Fill in name, relation and birth year.');return;}
  var list=loadFamily(); list.push({name:name, relation:relation, birth:birth});
  localStorage.setItem('wt_family', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY TREE</h3><p>'+list.length+' person(s) recorded.</p><p>Latest: '+name+' ('+relation+', born '+birth+').</p>';
  document.getElementById('out').style.display='block';
}
