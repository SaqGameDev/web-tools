
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareCE(){
  var crate=+document.getElementById('crate').value||0, hrs=+document.getElementById('hrs').value||0;
  var sal=+document.getElementById('sal').value||0, on=(+document.getElementById('oncost').value||0)/100;
  var wks=+document.getElementById('weeks').value||0;
  if(crate<=0||sal<=0){alert('Enter contractor rate and employee salary.');return;}
  var conCost=crate*hrs*wks, empCost=sal*(1+on);
  document.getElementById('out').innerHTML='Contractor: <b>$'+conCost.toLocaleString()+'/yr</b> ($'+crate+'/hr × '+hrs+'h × '+wks+' wks)<br>Employee: <b>$'+empCost.toLocaleString()+'/yr</b> ($'+sal.toLocaleString()+' salary + '+(on*100).toFixed(0)+'% on-costs)<br><p style="font-size:20px;font-weight:700;margin:12px 0">'+(conCost<empCost?'Contractor is cheaper by $'+(empCost-conCost).toLocaleString()+'/yr.':'Employee is cheaper by $'+(conCost-empCost).toLocaleString()+'/yr.')+'</p><span class="muted">Cost is not everything: employees bring loyalty and control, contractors bring flexibility and no long-term commitment. Misclassifying an employee as a contractor can bring fines — check your local rules.</span>';
  document.getElementById('out').style.display='block';
}
