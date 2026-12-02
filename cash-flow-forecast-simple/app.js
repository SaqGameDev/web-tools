
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function forecastCF(){
  var cash=+document.getElementById('start').value||0, months=+document.getElementById('months').value||0;
  var inc=+document.getElementById('inc').value||0, cost=+document.getElementById('cost').value||0;
  if(months<=0){alert('Enter months to forecast.');return;}
  var rows='', low=cash, lowM=0, bal=cash;
  for(var m=1;m<=months;m++){bal+=inc-cost; if(bal<low){low=bal; lowM=m;}
    rows+='<tr><td>Month '+m+'</td><td>$'+inc.toLocaleString()+'</td><td>$'+cost.toLocaleString()+'</td><td>$'+bal.toLocaleString()+'</td></tr>';}
  var warn=low<0?'<p style="font-size:18px;margin:12px 0 0"><b>Warning: cash goes negative in month '+lowM+' (lowest $'+low.toLocaleString()+'). Cut costs or bring income forward before then.</b></p>':'<p style="font-size:18px;margin:12px 0 0"><b>Cash stays positive — lowest point $'+low.toLocaleString()+' in month '+lowM+'.</b></p>';
  document.getElementById('out').innerHTML='<table><tr><th>Month</th><th>In</th><th>Out</th><th>Balance</th></tr>'+rows+'</table>'+warn;
  document.getElementById('out').style.display='block';
}
