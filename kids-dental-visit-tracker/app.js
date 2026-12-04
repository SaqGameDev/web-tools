
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function addDays(dateStr, days){var d=new Date(dateStr); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function showDental(){
  var last=document.getElementById('last').value;
  if(!last){alert('Enter the last visit date.');return;}
  document.getElementById('out').innerHTML='<h3>DENTAL VISIT</h3><p>Last visit: '+last+'.</p><p style="font-size:24px">Next checkup due: <b>'+addDays(last, 180)+'</b> (about 6 months).</p>';
  document.getElementById('out').style.display='block';
}
