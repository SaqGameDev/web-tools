
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PC(){try{return JSON.parse(localStorage.getItem('wt_pests')||'[]');}catch(e){return [];}}
function nextTreatment(dateStr, days){var d=new Date(dateStr); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function addTreatment(){var pest=document.getElementById('pest').value.trim();
  var treatment=document.getElementById('treatment').value.trim();
  var date=document.getElementById('date').value;
  if(!pest||!treatment||!date){alert('Enter a pest, a treatment and a date.');return;}
  var a=PC(); a.push({pest:pest, treatment:treatment, date:date});
  localStorage.setItem('wt_pests', JSON.stringify(a));
  document.getElementById('pest').value=''; document.getElementById('treatment').value=''; renderPests();}
function clearTreatments(){if(confirm('Clear the pest log?')){localStorage.removeItem('wt_pests'); renderPests();}}
function renderPests(){var a=PC();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PEST CONTROL — '+a.length+' treatment(s)</h3>'
    +a.map(function(t){return '<p>'+t.pest+' — '+t.treatment+' on '+t.date+', repeat by '+nextTreatment(t.date, 14)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPests();
