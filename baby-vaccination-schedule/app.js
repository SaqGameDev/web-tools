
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
function showVaccines(){
  var birth=document.getElementById('birth').value;
  if(!birth){alert('Enter a birth date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VACCINATION SCHEDULE — born '+birth+'</h3>'
    +'<p>6 weeks: '+addDays(birth, 42)+'</p>'
    +'<p>10 weeks: '+addDays(birth, 70)+'</p>'
    +'<p>14 weeks: '+addDays(birth, 98)+'</p>'
    +'<p>9 months: '+addDays(birth, 270)+'</p>'
    +'<p>12 months: '+addDays(birth, 365)+'</p>';
  document.getElementById('out').style.display='block';
}
