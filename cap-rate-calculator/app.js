
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCap(){
  var value=+document.getElementById('value').value||0, income=+document.getElementById('income').value||0;
  var exp=+document.getElementById('exp').value||0;
  if(value<=0){alert('Enter the property value.');return;}
  var noi=income-exp, cap=noi/value*100;
  document.getElementById('out').innerHTML='Net operating income: <b>$'+noi.toLocaleString()+'/yr</b> ($'+income.toLocaleString()+' − $'+exp.toLocaleString()+')<br><b>Cap rate: '+cap.toFixed(2)+'%</b><br><span class="muted">Higher is better. Compare cap rates only between similar properties in similar areas.</span>';
  document.getElementById('out').style.display='block';
}
