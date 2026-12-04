
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function monthlyPay2(P, r, n){return r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function calcExtra(){
  var P=+document.getElementById('loan').value||0, annual=(+document.getElementById('rate').value||0)/100;
  var years=+document.getElementById('years').value||0, extra=+document.getElementById('extra').value||0;
  if(P<=0||years<=0){alert('Enter loan amount and term.');return;}
  var r=annual/12, n=years*12, m=monthlyPay2(P,r,n);
  var intBase=m*n-P;
  var bal=P, months=0, intPaid=0;
  while(bal>0.01&&months<1200){var interest=bal*r; var pay=Math.min(m+extra,bal+interest); intPaid+=interest; bal=bal+interest-pay; months++;}
  var yearsNew=(months/12).toFixed(1);
  var fmt=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='Normal payment: <b>$'+fmt(m,2,2)+'/mo</b> — total interest: <b>$'+fmt(intBase,0,0)+'</b><br>With $'+fmt(extra,2,2)+'/mo extra: paid off in <b>'+yearsNew+' years</b>, total interest <b>$'+fmt(intPaid,0,0)+'</b><br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">You save about $'+fmt(intBase-intPaid,0,0)+' in interest and '+(years-yearsNew).toFixed(1)+' years.</p>';
  document.getElementById('out').style.display='block';
}
