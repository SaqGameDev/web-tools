
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function splitPay(){
  var pay=+document.getElementById('pay').value||0;
  var parts=[['Needs',+document.getElementById('needs').value||0],['Wants',+document.getElementById('wants').value||0],['Savings',+document.getElementById('save').value||0],['Extra debt payoff',+document.getElementById('debt').value||0]];
  var total=parts.reduce(function(s,p){return s+p[1];},0);
  if(pay<=0){alert('Enter a paycheck amount.');return;}
  if(total!==100){document.getElementById('out').innerHTML='Your percentages add to '+total+'% — they must add to 100%. Adjust them and try again.';document.getElementById('out').style.display='block';return;}
  document.getElementById('out').innerHTML='<table><tr><th>Bucket</th><th>Share</th><th>Amount</th></tr>'+parts.map(function(p){return '<tr><td>'+p[0]+'</td><td>'+p[1]+'%</td><td><b>$'+(pay*p[1]/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></td></tr>';}).join('')+'</table><p style="font-size:20px;margin:8px 0 0">Total split: <b>$'+pay.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>';
  document.getElementById('out').style.display='block';
}
