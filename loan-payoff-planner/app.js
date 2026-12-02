
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPayoff(){
  var bal=+document.getElementById('bal').value||0, r=(+document.getElementById('rate').value||0)/100/12;
  var pay=+document.getElementById('pay').value||0;
  if(bal<=0||pay<=0){alert('Enter a balance and a monthly payment.');return;}
  if(r>0 && pay<=bal*r){document.getElementById('out').innerHTML='Your payment of $'+pay+' does not even cover the monthly interest ($'+(bal*r).toFixed(2)+'). The balance will never fall — raise the payment.';document.getElementById('out').style.display='block';return;}
  var b=bal, months=0, interest=0;
  while(b>0 && months<600){var intr=b*r; var p=Math.min(pay, b+intr); interest+=intr; b=b+intr-p; months++;}
  var date=new Date(); date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Debt-free in: <b>'+months+' months ('+(months/12).toFixed(1)+' years)</b></p>Payoff date: <b>'+date.toLocaleDateString([], {month:'long', year:'numeric'})+'</b><br>Total interest paid: <b>$'+interest.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br>Total paid: <b>$'+(bal+interest).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b>';
  document.getElementById('out').style.display='block';
}
