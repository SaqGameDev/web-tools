
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadMedical(){try{return JSON.parse(localStorage.getItem('wt_medical')||'[]');}catch(e){return [];}}
function countMedical(){return loadMedical().length;}
function addMedicalRecord(){
  var date=document.getElementById('date').value;
  var doctor=document.getElementById('doctor').value.trim();
  var notes=document.getElementById('notes').value.trim();
  if(!date||!doctor||!notes){alert('Fill in date, doctor and notes.');return;}
  var list=loadMedical(); list.push({date:date, doctor:doctor, notes:notes});
  localStorage.setItem('wt_medical', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDICAL RECORDS</h3><p>'+list.length+' record(s) on file.</p><p>Latest: '+date+' with '+doctor+'.</p>';
  document.getElementById('out').style.display='block';
}
