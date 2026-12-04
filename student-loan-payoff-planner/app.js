
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function payoffMonths(balance, payment, annualRate){
  var r=annualRate/100/12;
  if(r===0)return Math.ceil(balance/payment);
  if(payment<=balance*r)return Infinity;
  return Math.ceil(-Math.log(1-r*balance/payment)/Math.log(1+r));
}
function m(v){return v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function calcPayoff(){
  var balance=parseFloat(document.getElementById('balance').value);
  var payment=parseFloat(document.getElementById('payment').value);
  var rate=parseFloat(document.getElementById('rate').value);
  if(isNaN(balance)||isNaN(payment)||isNaN(rate)||payment<=0){alert('Enter a balance, a payment and a rate.');return;}
  var months=payoffMonths(balance, payment, rate);
  var years=months===Infinity?'never':Math.round(months/12*10)/10;
  document.getElementById('out').innerHTML='<h3>LOAN PAYOFF</h3><p style="font-size:24px">'+(months===Infinity?'Your payment does not cover the interest — the loan will never shrink. Raise the payment.':'About <b>'+months+' months</b> ('+years+' years) to pay off '+m(balance)+' at '+m(payment)+' per month.')+'</p>';
  document.getElementById('out').style.display='block';
}
