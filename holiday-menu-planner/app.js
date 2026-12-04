
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HM(){try{return JSON.parse(localStorage.getItem('wt_holidaymenu')||'[]');}catch(e){return [];}}
function addHolidayDish(){var dish=document.getElementById('dish').value.trim();
  if(!dish){alert('Enter a dish.');return;}
  var a=HM(); a.push({holiday:document.getElementById('holiday').value, dish:dish});
  localStorage.setItem('wt_holidaymenu', JSON.stringify(a));
  document.getElementById('dish').value=''; renderHoliday();}
function clearHoliday(){if(confirm('Clear the menu?')){localStorage.removeItem('wt_holidaymenu'); renderHoliday();}}
function renderHoliday(){var a=HM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOLIDAY MENU — '+a.length+' dish(es)</h3>'
    +a.map(function(d){return '<p>['+d.holiday+'] '+d.dish+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHoliday();
