
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadVaccines(){try{return JSON.parse(localStorage.getItem('wt_vaccines')||'[]');}catch(e){return [];}}
function countVaccines(){return loadVaccines().length;}
function addVaccine(){
  var vaccine=document.getElementById('vaccine').value.trim();
  var date=document.getElementById('date').value;
  if(!vaccine||!date){alert('Fill in vaccine and date.');return;}
  var list=loadVaccines(); list.push({vaccine:vaccine, date:date});
  localStorage.setItem('wt_vaccines', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VACCINATIONS</h3><p>'+list.length+' vaccination(s) recorded.</p><p>Latest: '+vaccine+' on '+date+'.</p>';
  document.getElementById('out').style.display='block';
}
