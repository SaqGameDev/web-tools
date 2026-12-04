
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function startDate(frostDate, weeksBefore){var d=new Date(frostDate); d.setDate(d.getDate()-weeksBefore*7); return d.toISOString().slice(0,10);}
function calcStart(){
  var seed=document.getElementById('seed').value.trim()||'Seeds';
  var weeks=parseInt(document.getElementById('weeks').value,10);
  var frost=document.getElementById('frost').value;
  if(isNaN(weeks)||!frost){alert('Enter weeks before frost and the last frost date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SEED STARTING — '+seed+'</h3><p>Start indoors on <b>'+startDate(frost, weeks)+'</b> ('+weeks+' weeks before the last frost on '+frost+').</p>';
  document.getElementById('out').style.display='block';
}
