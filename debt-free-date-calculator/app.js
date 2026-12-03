
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDFD(){
  var bal=+document.getElementById('debt').value||0, r=(+document.getElementById('apr').value||0)/100/12;
  var pay=+document.getElementById('pay').value||0;
  if(bal<=0||pay<=0){alert('Enter your debt and monthly payment.');return;}
  if(r>0 && pay<=bal*r){document.getElementById('out').innerHTML='Your payment does not cover the monthly interest ($'+(bal*r).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+') — raise it or the debt never ends.';document.getElementById('out').style.display='block';return;}
  var b=bal, m=0, intr=0;
  while(b>0.005 && m<600){var i=b*r; intr+=i; b=b+i-Math.min(pay,b+i); m++;}
  var date=new Date(); date.setMonth(date.getMonth()+m);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Debt-free on <b>'+date.toLocaleDateString([], {month:'long', day:'numeric', year:'numeric'})+'</b></p>'+m+' months from now.<br>Total interest paid: <b>$'+intr.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br><span class="muted">Paying $100 more a month moves that date much sooner — try it.</span>';
  document.getElementById('out').style.display='block';
}
