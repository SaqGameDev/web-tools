
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCar(){
  var P=(+document.getElementById('price').value||0)-(+document.getElementById('down').value||0);
  var r=(+document.getElementById('rate').value||0)/100/12, n=(+document.getElementById('years').value||0)*12;
  if(P<=0||r<=0||n<=0){alert('Enter a price, rate and term.');return;}
  var m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:4px 0">Monthly payment: $'+m.toFixed(2)+'</p><p>Total paid: <b>$'+(m*n).toFixed(2)+'</b><br>Total interest: <b>$'+(m*n-P).toFixed(2)+'</b></p>';
  document.getElementById('out').style.display='block';
}
