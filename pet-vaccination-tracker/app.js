
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PV(){try{return JSON.parse(localStorage.getItem('wt_vaccines')||'[]');}catch(e){return [];}}
function nextVaccineDue(givenDate, months){var d=new Date(givenDate); d.setMonth(d.getMonth()+months); return d.toISOString().slice(0,10);}
function addVaccine(){var pet=document.getElementById('pet').value.trim();
  var vaccine=document.getElementById('vaccine').value.trim();
  var given=document.getElementById('given').value;
  if(!pet||!vaccine||!given){alert('Enter a pet, a vaccine and the date given.');return;}
  var a=PV(); a.push({pet:pet, vaccine:vaccine, given:given});
  localStorage.setItem('wt_vaccines', JSON.stringify(a));
  document.getElementById('pet').value=''; document.getElementById('vaccine').value=''; renderVaccines();}
function clearVaccines(){if(confirm('Clear all vaccinations?')){localStorage.removeItem('wt_vaccines'); renderVaccines();}}
function renderVaccines(){var a=PV();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VACCINATIONS — '+a.length+' recorded</h3>'
    +a.map(function(v){return '<p>'+v.pet+' — '+v.vaccine+', given '+v.given+', next due '+nextVaccineDue(v.given, 12)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderVaccines();
