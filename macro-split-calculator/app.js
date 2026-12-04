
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
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='At '+m(cal,0,0)+' calories a day:<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Protein: '+m(pg,0,0)+'g ('+p+'%) • Carbs: '+m(cg,0,0)+'g ('+c+'%) • Fat: '+m(fg,0,0)+'g ('+f+'%)</p>';
  document.getElementById('out').style.display='block';
}
