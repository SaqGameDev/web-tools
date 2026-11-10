
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcTakeHome(){
  var gross=+document.getElementById('gross').value||0;
  var tax=(+document.getElementById('tax').value||0)/100, ded=+document.getElementById('ded').value||0;
  if(gross<=0){alert('Enter a gross salary.');return;}
  var taxAmt=gross*tax, net=gross-taxAmt-ded;
  document.getElementById('out').innerHTML='Take-home per year: <b>$'+net.toFixed(2)+'</b><br>Per month: <b>$'+(net/12).toFixed(2)+'</b><br>Per week: <b>$'+(net/52).toFixed(2)+'</b><br>Per working day: <b>$'+(net/260).toFixed(2)+'</b><br><br><span class="muted">Tax: $'+taxAmt.toFixed(2)+' • Other deductions: $'+ded.toFixed(2)+'</span>';
  document.getElementById('out').style.display='block';
}
