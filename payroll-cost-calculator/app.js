
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPayroll(){
  var n=+document.getElementById('count').value||0, sal=+document.getElementById('sal').value||0;
  var tax=(+document.getElementById('tax').value||0)/100, ben=+document.getElementById('ben').value||0;
  var other=+document.getElementById('other').value||0;
  if(n<=0||sal<=0){alert('Enter employees and salary.');return;}
  var salTotal=n*sal, taxTotal=salTotal*tax, benTotal=n*ben, total=salTotal+taxTotal+benTotal+other;
  document.getElementById('out').innerHTML='Salaries: <b>$'+salTotal.toLocaleString()+'/yr</b><br>Employer tax: $'+taxTotal.toLocaleString()+'/yr<br>Benefits: $'+benTotal.toLocaleString()+'/yr<br>Other: $'+other.toLocaleString()+'/yr<br><b>Total payroll cost: $'+total.toLocaleString()+'/yr ($'+(total/12).toFixed(2)+'/month)</b><br>True cost per employee: <b>$'+(total/n).toFixed(2)+'/yr</b> — vs $'+sal.toLocaleString()+' salary alone.';
  document.getElementById('out').style.display='block';
}
