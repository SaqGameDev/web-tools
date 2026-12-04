
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcHELOC(){
  var draw=+document.getElementById('draw').value||0, annual=(+document.getElementById('rate').value||0)/100;
  var repay=+document.getElementById('repay').value||0;
  if(draw<=0||repay<=0){alert('Enter the drawn amount and repayment years.');return;}
  var io=draw*annual/12, r=annual/12, n=repay*12;
  var amort=r===0?draw/n:draw*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='During the draw period (interest only): <b>$'+m(io,2,2)+'/month</b><br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">During repayment: $'+m(amort,2,2)+'/month</p>for '+repay+' years<br><b>Your payment jumps by $'+m(amort-io,2,2)+'/month when repayment starts.</b> Plan for it now.';
  document.getElementById('out').style.display='block';
}
