
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function payoff(bal, r, pay){var b=bal, m=0, intr=0;
  while(b>0.005 && m<1200){var i=b*r; intr+=i; var p=Math.min(pay, b+i); b=b+i-p; m++;}
  return {months:m, interest:intr};}
function calcCC(){
  var bal=+document.getElementById('bal').value||0, r=(+document.getElementById('apr').value||0)/100/12;
  var pay=+document.getElementById('pay').value||0;
  if(bal<=0||pay<=0){alert('Enter a balance and a payment.');return;}
  if(r>0 && pay<=bal*r){document.getElementById('out').innerHTML='Payment $'+pay+' does not cover monthly interest ($'+(bal*r).toFixed(2)+') — the balance grows. Raise the payment.';document.getElementById('out').style.display='block';return;}
  var fixed=payoff(bal, r, pay);
  var minPay=Math.max(25, bal*0.02), mins=payoff(bal, r, minPay);
  document.getElementById('out').innerHTML='With $'+pay+'/mo: <b>'+fixed.months+' months</b>, interest <b>$'+fixed.interest.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br>With minimum payments (~$'+minPay.toFixed(0)+'/mo): <b>'+mins.months+' months</b>, interest <b>$'+mins.interest.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><p style="font-size:24px;margin:8px 0 0">You save <b>$'+(mins.interest-fixed.interest).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> and <b>'+(mins.months-fixed.months)+' months</b> by paying $'+pay+' fixed.</p>';
  document.getElementById('out').style.display='block';
}
