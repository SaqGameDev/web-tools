
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PM(){try{return JSON.parse(localStorage.getItem('wt_doses')||'[]');}catch(e){return [];}}
function alreadyDosed(doses, pet, medicine, date){return doses.some(function(d){return d.pet===pet&&d.medicine===medicine&&d.date===date;});}
function addDose(){var pet=document.getElementById('pet').value.trim();
  var medicine=document.getElementById('medicine').value.trim();
  var date=document.getElementById('date').value;
  var time=document.getElementById('time').value;
  if(!pet||!medicine||!date){alert('Enter a pet, a medicine and a date.');return;}
  var a=PM();
  if(alreadyDosed(a, pet, medicine, date)){alert(pet+' already had '+medicine+' on '+date+' — do not give it again.');return;}
  a.push({pet:pet, medicine:medicine, date:date, time:time});
  localStorage.setItem('wt_doses', JSON.stringify(a));
  renderDoses();}
function clearDoses(){if(confirm('Clear the medication log?')){localStorage.removeItem('wt_doses'); renderDoses();}}
function renderDoses(){var a=PM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDICATION LOG — '+a.length+' dose(s) logged</h3>'
    +a.map(function(d){return '<p>'+d.pet+' — '+d.medicine+', '+d.date+' at '+d.time+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDoses();
