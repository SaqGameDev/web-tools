
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCI(){
  var P=+document.getElementById('principal').value||0, PMT=+document.getElementById('contrib').value||0;
  var r=(+document.getElementById('rate').value||0)/100, t=+document.getElementById('years').value||0;
  if(t<=0){alert('Enter a number of years.');return;}
  var n=12, f=Math.pow(1+r/n, n*t), fv=P*f + (r>0 ? PMT*(f-1)/(r/n) : PMT*n*t);
  var paid=P+PMT*n*t;
  var rows=''; for(var y=1;y<=Math.min(t,10);y++){var fy=Math.pow(1+r/n,n*y);var v=P*fy+(r>0?PMT*(fy-1)/(r/n):PMT*n*y);rows+='<tr><td>Year '+y+'</td><td>$'+v.toLocaleString('en-US',{maximumFractionDigits:0})+'</td></tr>';}
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Future value: <b>$'+fv.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>You put in: $'+paid.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'<br>Interest earned: <b>$'+(fv-paid).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br><br><table><tr><th>Year</th><th>Balance</th></tr>'+rows+'</table>'+(t>10?'<p class="muted">First 10 years shown.</p>':'');
  document.getElementById('out').style.display='block';
}
