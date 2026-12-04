
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadPets(){try{return JSON.parse(localStorage.getItem('wt_pets')||'[]');}catch(e){return [];}}
function countPets(){return loadPets().length;}
function addPetRecord(){
  var pet=document.getElementById('pet').value.trim();
  var date=document.getElementById('date').value;
  var notes=document.getElementById('notes').value.trim();
  if(!pet||!date||!notes){alert('Fill in pet, date and notes.');return;}
  var list=loadPets(); list.push({pet:pet, date:date, notes:notes});
  localStorage.setItem('wt_pets', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PET RECORDS</h3><p>'+list.length+' record(s) on file.</p><p>Latest: '+pet+' on '+date+'.</p>';
  document.getElementById('out').style.display='block';
}
