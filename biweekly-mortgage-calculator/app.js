
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function monthlyPay(P, r, n){return r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function calcBiweekly(){
  var P=+document.getElementById('loan').value||0, annual=(+document.getElementById('rate').value||0)/100;
  var years=+document.getElementById('years').value||0;
  if(P<=0||years<=0){alert('Enter loan amount and term.');return;}
  var r=annual/12, n=years*12, m=monthlyPay(P,r,n);
  var intMonthly=m*n-P;
  var bal=P, bi=r===0?0:m/2, months=0, intBi=0;
  while(bal>0.01&&months<1200){var pay=Math.min(bi,bal+bal*annual/26); var interest=bal*annual/26; intBi+=interest; bal=bal+interest-pay; months+=0.5;}
  var yearsBi=(months/12).toFixed(1);
  var fmt=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='Monthly payment: <b>$'+fmt(m,2,2)+'</b> — total interest over '+years+' years: <b>$'+fmt(intMonthly,0,0)+'</b><br>Biweekly (half every 2 weeks): <b>$'+fmt(bi,2,2)+'</b> — paid off in about <b>'+yearsBi+' years</b>, total interest <b>$'+fmt(intBi,0,0)+'</b><br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">You save about $'+fmt(intMonthly-intBi,0,0)+' in interest and '+(years-yearsBi).toFixed(1)+' years.</p>';
  document.getElementById('out').style.display='block';
}
