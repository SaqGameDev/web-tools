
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
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='Salaries: <b>$'+m(salTotal)+'/yr</b><br>Employer tax: $'+m(taxTotal)+'/yr<br>Benefits: $'+m(benTotal)+'/yr<br>Other: $'+m(other)+'/yr<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Total payroll cost: $'+m(total)+'/yr</p><p style="margin:0 0 8px">($'+m(total/12)+'/month)</p>True cost per employee: <b>$'+m(total/n)+'/yr</b> — vs $'+m(sal)+' salary alone.';
  document.getElementById('out').style.display='block';
}
