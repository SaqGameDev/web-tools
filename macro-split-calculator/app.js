
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcMacro(){
  var cal=+document.getElementById('cal').value||0;
  var p=+document.getElementById('p').value||0, c=+document.getElementById('c').value||0, f=+document.getElementById('f').value||0;
  if(cal<=0){alert('Enter daily calories.');return;}
  if(p+c+f!==100){document.getElementById('out').innerHTML='<b>Percentages add to '+(p+c+f)+'%, not 100%.</b> Adjust them to total 100.';document.getElementById('out').style.display='block';return;}
  var pg=cal*p/100/4, cg=cal*c/100/4, fg=cal*f/100/9;
  document.getElementById('out').innerHTML='At '+cal+' calories a day:<br>Protein: <b>'+Math.round(pg)+'g</b> ('+p+'%)<br>Carbs: <b>'+Math.round(cg)+'g</b> ('+c+'%)<br>Fat: <b>'+Math.round(fg)+'g</b> ('+f+'%)';
  document.getElementById('out').style.display='block';
}
