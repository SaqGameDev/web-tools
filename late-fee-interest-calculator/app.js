
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcLate(){
  var amt=+document.getElementById('amt').value||0, days=+document.getElementById('days').value||0;
  var rate=(+document.getElementById('rate').value||0)/100, fee=+document.getElementById('fee').value||0;
  if(amt<=0||days<0){alert('Enter an invoice amount and days overdue.');return;}
  var interest=amt*rate*days/365, total=amt+interest+fee;
  document.getElementById('out').innerHTML='Original invoice: $'+amt.toFixed(2)+'<br>Interest ('+days+' days): $'+interest.toFixed(2)+'<br>Flat late fee: $'+fee.toFixed(2)+'<br><b>Total now due: $'+total.toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}
