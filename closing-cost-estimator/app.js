
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcClose(){
  var price=+document.getElementById('price').value||0, downPct=(+document.getElementById('downpct').value||0)/100;
  var loanPct=(+document.getElementById('loanpct').value||0)/100, other=+document.getElementById('other').value||0;
  if(price<=0){alert('Enter the home price.');return;}
  var down=price*downPct, loan=price-down, fees=loan*loanPct+other, total=down+fees;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='Down payment: <b>$'+m(down)+'</b><br>Loan: $'+m(loan)+'<br>Loan fees: $'+m(loan*loanPct)+'<br>Other fees: $'+m(other)+'<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Total cash to close: $'+m(total)+'</p>';
  document.getElementById('out').style.display='block';
}
