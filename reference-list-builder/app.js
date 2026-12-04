
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadReferences(){try{return JSON.parse(localStorage.getItem('wt_references')||'[]');}catch(e){return [];}}
function countReferences(){return loadReferences().length;}
function addReference(){
  var name=document.getElementById('name').value.trim();
  var relationship=document.getElementById('relationship').value.trim();
  var contact=document.getElementById('contact').value.trim();
  if(!name||!relationship||!contact){alert('Fill in name, relationship and contact.');return;}
  var list=loadReferences(); list.push({name:name, relationship:relationship, contact:contact});
  localStorage.setItem('wt_references', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>REFERENCE LIST</h3><p style="font-size:24px">'+list.length+' reference(s) on your list.</p><p>Latest: '+name+' ('+relationship+').</p>';
  document.getElementById('out').style.display='block';
}
