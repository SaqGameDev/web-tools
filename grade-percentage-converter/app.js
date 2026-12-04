
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gradeFor(pct){
  if(pct>=90){return 'A';}
  if(pct>=80){return 'B';}
  if(pct>=70){return 'C';}
  if(pct>=60){return 'D';}
  return 'F';
}
function showGrade(){
  var pct=parseFloat(document.getElementById('pct').value);
  if(isNaN(pct)||pct<0||pct>100){alert('Enter a percent from 0 to 100.');return;}
  document.getElementById('out').innerHTML='<h3>GRADE</h3><p style="font-size:26px">'+pct+'% is grade <b>'+gradeFor(pct)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
