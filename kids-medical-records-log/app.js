
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MR(){try{return JSON.parse(localStorage.getItem('wt_medical')||'[]');}catch(e){return [];}}
function addMedical(){var date=document.getElementById('date').value;
  var reason=document.getElementById('reason').value.trim();
  if(!date||!reason){alert('Enter a date and a reason.');return;}
  var a=MR(); a.push({date:date, reason:reason, doctor:document.getElementById('doctor').value.trim()});
  localStorage.setItem('wt_medical', JSON.stringify(a));
  document.getElementById('reason').value=''; document.getElementById('doctor').value=''; renderMedical();}
function clearMedical(){if(confirm('Clear the log?')){localStorage.removeItem('wt_medical'); renderMedical();}}
function renderMedical(){var a=MR();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDICAL RECORDS — '+a.length+' visit(s)</h3>'
    +a.map(function(v){return '<p>'+v.date+' — '+v.reason+(v.doctor?' ('+v.doctor+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMedical();
