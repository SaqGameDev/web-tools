
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcAmort(){
  var P=+document.getElementById('amt').value||0, r=(+document.getElementById('rate').value||0)/100/12;
  var n=(+document.getElementById('years').value||0)*12;
  if(P<=0||r<=0||n<=0){alert('Enter an amount, rate and term.');return;}
  var m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var bal=P, rows='';
  for(var y=1;y<=n/12;y++){var yi=0, yp=0;
    for(var i=0;i<12 && bal>0.005;i++){var intr=bal*r; var prin=Math.min(m-intr, bal); yi+=intr; yp+=prin; bal-=prin;}
    rows+='<tr><td>Year '+y+'</td><td>$'+yi.toFixed(2)+'</td><td>$'+yp.toFixed(2)+'</td><td>$'+Math.max(0,bal).toFixed(2)+'</td></tr>';}
  document.getElementById('out').innerHTML='<p style="font-size:26px;margin:0 0 8px">Monthly payment: <b>$'+m.toFixed(2)+'</b></p>Total interest: <b>$'+(m*n-P).toFixed(2)+'</b><br><br><table><tr><th>Year</th><th>Interest</th><th>Principal</th><th>Balance</th></tr>'+rows+'</table>';
  document.getElementById('out').style.display='block';
}
