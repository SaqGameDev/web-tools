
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
  document.getElementById('out').innerHTML='Down payment: <b>$'+down.toLocaleString()+'</b><br>Loan: $'+loan.toLocaleString()+'<br>Loan fees: $'+(loan*loanPct).toLocaleString()+'<br>Other fees: $'+other.toLocaleString()+'<br><b>Total cash to close: $'+total.toLocaleString()+'</b>';
  document.getElementById('out').style.display='block';
}
